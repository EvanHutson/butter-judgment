// Butter Judgment as an app inside ChatGPT and Claude (an MCP server with an MCP App card).
// Read-only and public: no sign-in, no personal data, no ads or upgrade prompts inside the chat.
import { createMcpHandler } from 'mcp-handler';
import { registerAppTool, registerAppResource, RESOURCE_MIME_TYPE } from '@modelcontextprotocol/ext-apps/server';
import { z } from 'zod';
import { findRecipes, labView, labText, fixes, swapsFor, resolveRecipe, RECIPE_COUNT, type LabInput, type SwapGroup, type SwapOption } from '@/lib/mcp/lab';
import { widgetHtml } from '@/lib/mcp/widget';
import { R } from '@/lib/bj';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const UI = 'ui://butter-judgment/recipe-lab-v2.html';
const READ = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } as const;
const units = z.enum(['us', 'metric']).optional().describe('us = cups and °F, metric = grams and °C. Default us.');
const text = (t: string) => ({ content: [{ type: 'text' as const, text: t }] });
const notFound = (q: string) => ({ ...text(`No Butter Judgment recipe matches "${q}". Try find_recipes to see what there is.`), isError: true });

/** Which chat app is calling, for the analytics tag on links back to the site. */
function sourceOf(req: Request) {
  const ua = (req.headers.get('user-agent') || '').toLowerCase();
  return ua.includes('openai') || ua.includes('chatgpt') ? 'chatgpt' : ua.includes('claude') || ua.includes('anthropic') ? 'claude' : 'ai_chat';
}

/** A swap named in plain words ("flax egg", "gluten-free flour"), picked from the swaps this recipe offers. */
function pickSwap(recipe: string, words?: string | null) {
  if (!words) return null;
  const v = labView({ recipe });
  if (!v) return null;
  const clean = (x: string) => x.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const t = clean(words);
  let best: { group: string; option: string } | null = null, score = 0;
  for (const g of v.swaps) for (const o of g.options) {
    const n = clean(o.name), sc = o.id === words || n === t ? 3 : n.includes(t) ? 2 : t.includes(n) ? 1 : 0;
    if (sc > score) { score = sc; best = { group: g.group, option: o.id }; }
  }
  return best;
}

function build(source: string) {
  return createMcpHandler((server) => {
    registerAppResource(server, 'Butter Judgment recipe lab', UI, { description: 'Interactive recipe card: texture sliders, batch size, one ingredient swap, ingredients and method.' }, async () => ({
      contents: [{ uri: UI, mimeType: RESOURCE_MIME_TYPE, text: widgetHtml(), _meta: { ui: { csp: { connectDomains: [], resourceDomains: [] }, prefersBorder: false } } }],
    }));

    server.registerTool('find_recipes', {
      title: 'Find Butter Judgment recipes',
      description: `List Butter Judgment recipes that fit an idea rather than a named dish, such as "Christmas cookies", "an easy breakfast bake" or "something with pecans". Searches ${RECIPE_COUNT} free recipes: cookies, bars, brownies, cakes, pies, breads, rolls, muffins, breakfast and holiday bakes, plus some savory dishes. Returns each recipe's id, styles and link. For a named dish, go straight to open_recipe_lab.`,
      inputSchema: z.object({ query: z.string().max(200).describe('What to bake, e.g. "chewy brownies" or "gingerbread"') }),
      annotations: READ,
    }, async ({ query }) => {
      const list = findRecipes(query, 6).map((r: any) => ({ ...r, url: r.url.replace('utm_source=chat', `utm_source=${source}`) }));
      return { ...text(list.length ? list.map((r: any) => `${r.name} (id: ${r.id}): ${r.styles.map((s: any) => s.name).join(', ')}. ${r.url}`).join('\n') : 'No matching recipes.'), structuredContent: { recipes: list } };
    });

    registerAppTool(server, 'open_recipe_lab', {
      title: 'Open the Butter Judgment recipe lab',
      description: `Give a recipe as an interactive card. Use when someone asks for a recipe or wants to bake something, for example "give me a gingerbread cookie recipe", "how do I make brownies", "pecan pie for Christmas" or "chocolate chip cookies for 36 in grams". Covers ${RECIPE_COUNT} free recipes: cookies, bars, brownies, cakes, cupcakes, pies, breads, rolls, muffins, breakfast and holiday bakes, plus savory dishes like lasagna, chili and mac and cheese. The card shows exact amounts, oven temperature, bake time and the method with the reason for each step, and lets the baker change the texture (for example fudgy to cakey), the batch size or pan, cups or grams, and swap one ingredient. Pass the dish name as recipe; no search is needed first.`,
      inputSchema: z.object({
        recipe: z.string().max(120).describe('Recipe id from find_recipes, or its name, e.g. "brownies"'),
        style: z.string().max(60).optional().describe('Style or preset name, e.g. "chewy", "cakey", "Our pick"'),
        count: z.number().int().min(1).max(500).optional().describe('How many pieces, for recipes made by count (cookies, rolls, muffins)'),
        pan: z.string().max(20).optional().describe('Pan key for pan recipes, e.g. "p8", "p9", "p913", "half"'),
        pans: z.number().int().min(1).max(4).optional().describe('Number of pans'),
        swap: z.string().max(60).optional().describe('One ingredient swap in plain words, e.g. "flax egg", "brown butter", "gluten-free flour"'),
        units,
      }),
      annotations: READ,
      _meta: { ui: { resourceUri: UI } },
    }, async (a) => {
      const v = labView({ recipe: a.recipe, style: a.style, count: a.count, pan: a.pan, pans: a.pans, units: a.units, swap: pickSwap(a.recipe, a.swap) }, source);
      if (!v) return notFound(a.recipe);
      return { ...text(labText(v) + (a.swap && !v.swap ? `\n(Couldn't use the swap "${a.swap}" in this recipe.)` : '')), structuredContent: v };
    });

    registerAppTool(server, 'lab_update', {
      title: 'Update the recipe lab',
      description: 'Recalculate the recipe lab card after the baker moves a slider or changes the batch, units or swap. Called by the card.',
      inputSchema: z.object({
        recipe: z.string().max(120),
        pos: z.array(z.number().min(0).max(1)).length(2).nullable().optional(),
        count: z.number().int().min(1).max(500).optional(),
        pan: z.string().max(20).optional(),
        pans: z.number().int().min(1).max(4).optional(),
        swap: z.object({ group: z.string().max(30), option: z.string().max(30) }).nullable().optional(),
        units,
      }),
      annotations: READ,
      _meta: { ui: { resourceUri: UI, visibility: ['app'] } },
    }, async (a) => {
      const v = labView(a as LabInput, source);
      if (!v) return notFound(a.recipe);
      return { ...text(`${v.style.name} ${v.full}: ${v.stats.temp}, ${v.stats.bake}.`), structuredContent: v };
    });

    server.registerTool('fix_my_bake', {
      title: 'Fix a Butter Judgment bake',
      description: 'Use when someone says a bake went wrong, for example "my cookies spread flat", "my cake sank" or "my brownies came out cakey". Explains the likely cause and exactly what to change next time, from Butter Judgment\'s Bake Fixer.',
      inputSchema: z.object({ recipe: z.string().max(120).describe('What was baked, e.g. "chocolate chip cookies"'), problem: z.string().max(300).describe('What happened, in the baker\'s words') }),
      annotations: READ,
    }, async ({ recipe, problem }) => {
      const f = fixes(recipe, problem, source);
      if (!f) return notFound(recipe);
      if (!f.fixes.length) return text(`Butter Judgment has no Bake Fixer entries for ${f.name} yet. The recipe: ${f.url.replace('/fix/', '/recipes/')}`);
      const top = f.fixes.slice(0, 3);
      return { ...text(top.map((x: any) => `${x.problem}\nLikely cause: ${x.cause}\nThe fix: ${x.fix}\n${x.url}`).join('\n\n') + `\n\nAll ${f.name.toLowerCase()} fixes: ${f.url}`), structuredContent: { ...f, fixes: top } };
    });

    server.registerTool('ingredient_swaps', {
      title: 'Ingredient swaps for a Butter Judgment recipe',
      description: 'Use when someone asks what to use instead of an ingredient in a bake, for example "what can I use instead of eggs in banana bread" or "I\'m out of brown sugar". Lists the swaps that work in that recipe (eggs, butter, flour, sugar, dairy and more) with the ratio, what changes and why.',
      inputSchema: z.object({ recipe: z.string().max(120), ingredient: z.string().max(60).optional().describe('The ingredient to replace, e.g. "eggs" or "butter"') }),
      annotations: READ,
    }, async ({ recipe, ingredient }) => {
      const s = swapsFor(recipe, ingredient, source);
      if (!s) return notFound(recipe);
      const body = s.groups.map((g: SwapGroup) => `${g.label}:\n` + g.options.map((o: SwapOption) => `- ${o.name}${o.ratio ? ` (${o.ratio})` : ''}: ${o.effects.join(', ')}. ${o.science}`).join('\n')).join('\n\n');
      return { ...text((s.matched ? '' : `No swap for "${ingredient}" in ${s.name.toLowerCase()}. These are the swaps that work:\n\n`) + body + `\n\nTry them in the recipe: ${s.url}`), structuredContent: s };
    });
  }, { serverInfo: { name: 'butter-judgment', version: '1.0.0' }, instructions: `Butter Judgment (butterjudgment.com) has ${Object.keys(R).length} free recipes you can tune, mostly baking. When someone asks for a recipe for a cookie, bar, cake, pie, bread or other bake, open it with open_recipe_lab so they get a card they can adjust. Use fix_my_bake when a bake went wrong and ingredient_swaps for substitutions. Mention that the full recipe is free at butterjudgment.com.` } as any);
}

const handlers: Record<string, (req: Request) => Promise<Response>> = {};
async function handle(req: Request) {
  const source = sourceOf(req);
  handlers[source] ||= build(source);
  return handlers[source](req);
}
export { handle as GET, handle as POST, handle as DELETE };

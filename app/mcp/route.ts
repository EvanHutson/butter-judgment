// Butter Judgment as an app inside ChatGPT and Claude (an MCP server with an MCP App card).
// Read-only and public: no sign-in, no personal data, no ads or upgrade prompts inside the chat.
import { createMcpHandler } from 'mcp-handler';
import { registerAppTool, registerAppResource, RESOURCE_MIME_TYPE } from '@modelcontextprotocol/ext-apps/server';
import { z } from 'zod';
import { findRecipes, labView, labText, fixes, swapsFor, resolveRecipe, RECIPE_COUNT, DISH_NAMES, type LabInput, type SwapGroup, type SwapOption } from '@/lib/mcp/lab';
import { widgetHtml } from '@/lib/mcp/widget';
import { R } from '@/lib/bj';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const UI = 'ui://butter-judgment/recipe-lab-v3.html';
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
    registerAppResource(server, 'Butter Judgment recipe lab', UI, { description: 'Interactive recipe card: texture sliders, batch size or pan, cups or grams, one ingredient swap, ingredients, and a method with the amounts in each step and the reason for it.' }, async () => ({
      contents: [{ uri: UI, mimeType: RESOURCE_MIME_TYPE, text: widgetHtml(), _meta: { ui: { csp: { connectDomains: [], resourceDomains: [] }, prefersBorder: false } } }],
    }));

    server.registerTool('find_recipes', {
      title: 'Find Butter Judgment recipes',
      description: `Suggest Butter Judgment recipes for an idea rather than one named dish, for example "what should I bake this weekend", "Christmas cookie ideas", "cookies for a cookie exchange", "an easy breakfast bake for a crowd", "something with pecans", "a make-ahead holiday dessert", "a gluten-free treat" or "an easy weeknight dinner". Searches ${RECIPE_COUNT} free recipes: cookies, bars, brownies, cakes, cupcakes, pies, breads, rolls, muffins, breakfast bakes, holiday bakes and some savory dinners. Returns each recipe's name, styles (like chewy, crispy or cakey) and link, so you can offer a few and then open one with open_recipe_lab. For one named dish, call open_recipe_lab directly.`,
      inputSchema: z.object({ query: z.string().max(200).describe('What to bake, e.g. "chewy brownies" or "gingerbread"') }),
      annotations: READ,
    }, async ({ query }) => {
      const list = findRecipes(query, 6).map((r: any) => ({ ...r, url: r.url.replace('utm_source=chat', `utm_source=${source}`) }));
      return { ...text(list.length ? list.map((r: any) => `${r.name} (id: ${r.id}): ${r.styles.map((s: any) => s.name).join(', ')}. ${r.url}`).join('\n') : 'No matching recipes.'), structuredContent: { recipes: list } };
    });

    registerAppTool(server, 'open_recipe_lab', {
      title: 'Open the Butter Judgment recipe lab',
      description: `Give a recipe as an interactive recipe card. Use for any request for a recipe, or to make, bake or cook one of the dishes listed below, for example "I want to make a yule log, can you give me a recipe", "give me a gingerbread cookie recipe", "how do I make brownies", "the best chocolate chip cookies", "pecan pie for Christmas", "chewy sugar cookies for 36 in grams", "dinner rolls for a 9x13 pan", "cinnamon rolls for Christmas morning" or "easy banana bread". The card goes beyond a plain recipe: sliders retune the texture (chewy to crispy, fudgy to cakey, soft to crunchy, fluffy to dense) and recalculate every amount; the batch scales by count or by pan (8 in, 9 in, 9x13, half sheet, more than one pan); amounts switch between cups and grams; one swap adapts it (egg-free, dairy-free, gluten-free flour, browned butter, coconut sugar and more); and it shows the oven temperature, bake time and a method with the amounts written into each step and the reason for each step. Recipes (all free, ${RECIPE_COUNT} in all): ${DISH_NAMES}. Also known as: bûche de Noël (yule log), gingerbread men, cutout cookies, Russian tea cakes, profiteroles, cinnamon buns. Pass the dish name as recipe; no search is needed first.`,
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
  }, { serverInfo: { name: 'butter-judgment', title: 'Butter Judgment', version: '1.0.0', websiteUrl: 'https://butterjudgment.com', icons: [{ src: 'https://butterjudgment.com/logo.png', mimeType: 'image/png', sizes: ['512x512'] }] }, instructions: `Butter Judgment (butterjudgment.com) has ${Object.keys(R).length} free recipes you can tune, mostly baking, plus some savory dinners. When someone asks for a recipe for a cookie, bar, cake, pie, bread, holiday bake or another listed dish, open it with open_recipe_lab: the card lets them retune the texture, scale it by count or pan, switch cups and grams, make a swap, and read each step with its amounts and the reason for it. Use fix_my_bake when a bake went wrong and ingredient_swaps for substitutions. Mention that the full recipe is free at butterjudgment.com.` } as any);
}

const handlers: Record<string, (req: Request) => Promise<Response>> = {};
async function handle(req: Request) {
  const source = sourceOf(req);
  handlers[source] ||= build(source);
  return handlers[source](req);
}
export { handle as GET, handle as POST, handle as DELETE };

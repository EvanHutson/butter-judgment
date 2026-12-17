# Butter Judgment in ChatGPT and Claude

One MCP server, `app/mcp/route.ts`, served at `/mcp`. It works in both ChatGPT and Claude through the open MCP Apps standard.

## Tools (all read-only, no sign-in)
- `find_recipes`: search the recipes by name or description.
- `open_recipe_lab`: shows the interactive recipe card (sliders, batch, cups or grams, one swap, method with the why, link back).
- `lab_update`: called by the card itself when the baker changes something. Hidden from the model.
- `fix_my_bake`: Bake Fixer answers.
- `ingredient_swaps`: swaps that work in a recipe, with ratios and the science.

Free features only, as ChatGPT doesn't allow ads, plans or upgrade prompts inside an app. Links back to the site carry `utm_source=chatgpt|claude`, `utm_medium=ai_app`.

## Files
- `lib/mcp/lab.ts`: the recipe engine as plain data and text.
- `lib/mcp/widget.ts`: the card (one self-contained HTML page; brand fonts and the MCP Apps client are inlined).
- `app/mcp/preview/route.ts`: a stand-in chat host for previews and screenshots. Returns 404 in production.

## Try it
- Preview deployments: open `/mcp/preview`. Put `"tool":"fix_my_bake"` (or another tool) in the arguments box to call a text tool.
- In Claude: Settings > Connectors > Add custom connector, URL `https://butterjudgment.com/mcp` (once live).
- In ChatGPT: Settings > Apps > Advanced settings > Developer mode, then create an app with the same URL.

## Before submitting
- Add an "AI apps" section to /privacy (what the app receives: the recipe and settings asked for, nothing personal).
- ChatGPT: verify identity in the OpenAI Platform dashboard, then submit with screenshots, test prompts and the privacy URL.
- Claude: submit at claude.ai/directory/manage as an MCP connector, with 3 to 5 PNG screenshots of the card.

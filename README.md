# Butter Judgment

**Better bakes start with Butter Judgment.** Interactive baking recipes you can tune: Crumb Control sliders for texture, batch scaling, ingredient swaps with the science, a Bake Fixer, Ask the Butter Judge (AI), gamified reviews (Proof It) and Lab Pro subscriptions.

Stack: Next.js 15 (App Router) · Supabase (Postgres, auth, row security) · Stripe Billing · Anthropic API · Vercel.

## What's in the box

| Area | Where |
| --- | --- |
| Recipe engine (blending, scaling, units, swaps) | `lib/engine.js`, `lib/data.js`, `lib/ctx.js` (1,800+ tests in `tests/`, including the recipe accuracy audit) |
| Flat 2D bake drawings | `lib/draw.js` |
| Recipe lab page | `components/RecipeLab.tsx`, `app/recipes/[slug]` |
| Reviews + crumbs + ranks | `components/Reviews.tsx`, `components/Court.tsx`, `judge_scores` view |
| Ask the Butter Judge | `app/api/ask/route.ts` (5/day free, 50/day Pro) |
| Lab Pro billing | `app/api/stripe/*`, `components/ProPanel.tsx` |
| Ads | `components/AdSlot.tsx`, `components/Consent.tsx` (off until `NEXT_PUBLIC_ADS_ENABLED=1`) |

Recipes: 50 labs in four categories (a recipe may have one style, in which case only size and batch change) (see `lib/data.js`). **All are written from standard baker’s ratios and need test bakes; recipes with `isNew:1` show "New: test bake pending".** Remove the flag from a recipe once it passes.

Google recipe stars: each recipe page emits Recipe JSON-LD, and adds `aggregateRating` only from real on-site verdicts (the `recipe_ratings` view). Never seed reviews.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values below
npm run dev                  # http://localhost:3000
npm test                     # engine tests
npm run build
```

## Environment variables

| Name | Where to get it | Needed for |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://butterjudgment.com` | links, sitemap, Stripe return URLs |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase › Project settings › API (already in `.env.example`) | everything |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase › API › secret key. **Server only, never `NEXT_PUBLIC_`** | Stripe webhook, checkout |
| `ANTHROPIC_API_KEY` | console.anthropic.com | Ask the Butter Judge |
| `ANTHROPIC_MODEL` | default `claude-haiku-5-5` | optional |
| `STRIPE_SECRET_KEY`, `STRIPE_PRICE_MONTHLY`, `STRIPE_PRICE_YEARLY` | Stripe dashboard | Lab Pro checkout (without them /pro shows a waitlist) |
| `STRIPE_WEBHOOK_SECRET` | Stripe › Webhooks | subscription status |
| `NEXT_PUBLIC_ADS_ENABLED` | `0` or `1` | ad slots + consent banner |

Each feature switches itself off cleanly when its keys are missing, so you can launch with just Supabase.

## Launch checklist

1. **Supabase** (project `bqdpexdbydngftpsxmqn`, schema already applied)
   - Auth › URL configuration: Site URL `https://butterjudgment.com`; redirect URLs `https://butterjudgment.com/auth/callback`, `http://localhost:3000/auth/callback`, and your Vercel preview domain `/auth/callback`.
   - Auth › Providers › Google: add a Google OAuth client (redirect URI is shown on that page).
   - Auth › SMTP: set up a custom sender (Resend, Postmark…) before launch; the built-in mailer is rate-limited.
2. **Vercel**: import `EvanHutson/butter-judgment`, add the env vars, deploy.
3. **Domains**: add `butterjudgment.com` (primary) and `butterjudgement.com` + `www` variants to the Vercel project. `middleware.ts` 308-redirects the misspelling to the main domain.
4. **Stripe**: create product "Lab Pro" with two prices ($5.99/month, $39/year), put their IDs in env. Add a webhook to `https://butterjudgment.com/api/stripe/webhook` for `checkout.session.completed` and `customer.subscription.created|updated|deleted`. Turn on the customer portal (Settings › Billing › Customer portal).
5. **Anthropic**: add the API key; set a monthly spend limit in the console.
6. **Ads** (after traffic): apply to an ad network, add its script to `components/AdSlot.tsx`, then set `NEXT_PUBLIC_ADS_ENABLED=1`. Get the privacy page reviewed first.
7. **Search**: submit `https://butterjudgment.com/sitemap.xml` in Google Search Console and test a recipe URL in the Rich Results Test.
8. Have `/privacy` and `/terms` reviewed (they're templates).

## Adding a recipe

Add the recipe to `R`, `AX` and `FIX` in `lib/data.js` (copy an existing one: styles are full recipes, `AX` places them on the two slider axes), add a drawing in `lib/draw.js`, a title in `H1` in `lib/ctx.js`, run `npm test`, and add the slug to `NEW` until it's been test-baked.

**Every new recipe must pass the accuracy audit in [docs/RECIPE-AUDIT.md](docs/RECIPE-AUDIT.md)**: a manual review against sources (proportions, method, doneness and internal temperatures, allergens), then an entry in `tests/audit/registry.js`. `npm test` fails until the recipe is registered and passes every option sweep.

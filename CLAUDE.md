# DIAMODA — online store (client project)

Store for **DIAMODA** — Ukrainian women's clothing shop in **Wrocław** (Instagram @diamoda_shop_, ~6K; bio «ODZIEŻ DAMSKA | ЖІНОЧИЙ ОДЯГ · TRENDY ubrania na codzień · Wysyłka w dniu opłaty · Odbiór osobisty we Wrocławiu»; TikTok/Threads @diamoda_shop_). They resell clothes (not own production), take orders in **Instagram Direct**, ship InPost (PL) / GLS (EU), pickup in Wrocław. The owner of this repo is a developer (studio Superio) building the site for the client.

Brief (2026-11-28): expensive, premium, **classy animations**, **black + pink** (the logo = pink fur «DM» monogram on black velvet), layout like **onebyone.ua**, content from their Instagram (posts, highlights, stories).

**Talk to the user in Russian.** Site copy: **Ukrainian (default) + Polish** — switch UA/PL in the header and menu (cookie `dm_lang`, `tr("укр", "pl")` inline, data as `[uk, pl]` pairs, `pk(pair)`). Every new visible string needs both languages. Read `docs/STATUS.md` first.

## Commands
```bash
npm run build && npx next start -p 3035     # production preview (3034 is taken by another project)
npm run dev -- -p 3036                      # dev
kill $(lsof -ti tcp:3035 -sTCP:LISTEN)      # restart only our port
npm run lint && npx tsc --noEmit            # must stay clean
open -a "Google Chrome" http://localhost:3035
~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py   # catalog.py → src/data/products.json + public/images
```
`node_modules` is a symlink to `~/Desktop/nudes/node_modules` (same package.json) — the user's disk is tight.

## Data
- `scripts/catalog.py` — **the catalogue source**: 79 models picked from the Instagram carousels; names/prices/sizes/colours/facts only from the captions (`research/posts.txt`, `research/car_caps.txt`). `price` in **zł** as written in the post; `None` → «Ціна в Direct» (button opens `ig.me/m/diamoda_shop_`, orders API refuses these). Colour photos: `"CODE"` = all carousel photos, `"CODE:0,2"` = chosen ones.
- `scripts/build.py` → `src/data/products.json`, `public/images/p/<code>_<i>.webp` (960×1280), `ed/` (1440×1920 hero/editorial), `ugc/` (reel covers 540×960), `public/brand/dm-*.png` (fur monogram cut out of the avatar, use on dark only), `velvet.webp`, `src/app/icon.png`, `apple-icon.png`, `opengraph-image.jpg`. Raw IG captures (`research/raw`) were **deleted** after building; build.py falls back to the existing WebPs. New photos: capture again with Playwright (graphql interception, see memory) → `scripts/fetch_ig.py`-style download into `research/raw`, add to catalog.py, rebuild, delete raw.
- `research/ig.json` (294 posts), `hl.json` (highlights/stories), `logo-original.jpg`.
- `src/lib/catalog.ts` (categories, filters, `toCard`), `info.ts` (info pages from highlights «ДОСТАВКА»/«ОБМІН»), `reviews.ts` (quotes from highlights «ВІДГУКИ», first names), `order.ts` (delivery/contact options), `site.ts`.

## Routes
`/` (hero triptych slides + masthead, marquee, category tiles, new-in edit, bestsellers rail, velvet brand block, Pink mood (light blush section), chocolate story, suede spotlight, reviews belt, service, DIAMODA girl reel strip) · `/catalog` (?c= category|new|bestsellers, ?color=, ?sort=, ?q=) · `/product/[slug]` (?colour= Ukrainian colour name) · `/cart` · `/checkout` → `api/orders` · `/wishlist` · `/about` · `/info/[slug]`.

## Orders
`/api/orders` validates against the catalogue (prices recomputed). With `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` → message to the shop's Telegram. **Without the bot** (current state) it returns `direct: true` + the order text → the thank-you screen shows it with «Скопіювати» / «Надіслати в Direct» (the shop takes orders in Direct anyway). No online payment.

## Rules
- Never invent product facts — only from the captions. No brand-logo replicas on the site (UGG, ALO, New Balance posts were skipped on purpose).
- Clean sans only (Manrope), uppercase tracked labels — no serif/italic display fonts (user's taste).
- Never put state-driven classes on a `[data-reveal]` element — Reveal sets `data-in`.
- Playwright: inject `*{transition:none!important;animation:none!important}` + `[data-reveal]{opacity:1}` and scroll before full-page screenshots.
- next/image `qualities` are [75, 85, 90]. Check 390 px and 1440 px after visible changes.

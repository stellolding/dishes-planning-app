# 今天吃什么 — "What should I make?" app

A personal app for picking dishes I already know how to cook, by occasion. It is meant to be fun, like dealing cards, not a database or spreadsheet. (I tried Airtable with full ingredient lists before, and that was too much work.)

## Where things live

- **The app (this folder):** a Vite + React web app built from the Fan of cards design. Runs on a phone and can be added to the home screen.
  - `src/dishes.js`: the dish data (`DISHES`), course glyphs (`CATS`), occasions (`OCCS`) and pool logic. Copied from `Fan.dc.html`.
  - `src/App.jsx`: the screens and deck logic (same class methods as the Fan component: `startSlot`, `redeal`, `pick`, `commit`, `assign`, `closeAll`, `nextOpen`, `goSlot`).
  - `src/storage.js`: localStorage for the Low-carb setting and the "Cooked it" log.
  - `src/styles.css`, `src/assets/porcelain-back.svg` (the 青花 card back).
  - Run: `npm run dev` (dev server on port 5173). Build: `npm run build` → `dist/`.
  - Live: https://dishes-planning-app.vercel.app (Vercel project `dishes-planning-app`). Code: https://github.com/stellolding/dishes-planning-app (private). Pushing to `main` deploys automatically; `npx vercel deploy --prod --yes` also works from this folder.
- **Prototype:** Design canvas artifact "What Should I Make — Slot Machine & Card Fan"
  https://claude.ai/artifact/5sggW6tPSFGp22peDLauV1 (slug `2778328d-0f8e-47db-b510-4662a8703040`)
  - `project/Fan.dc.html`: **the fan of cards, the only version I use.** The app is built from it.
  - `project/Main.dc.html`: the slot machine. **Not used.** Don't update it unless I ask.
  - `Opt*.dc.html` on the "Occasion picker options" page are old explorations. I chose **option C** (a start screen of occasion tiles), and it is now built into Fan.
- **Dish list (source of truth):** project doc `claude/dish-list.md`. When I add or change a dish, update that doc and `DISHES` in `src/dishes.js` (and the `DISHES` array in `Fan.dc.html` if I'm still designing there).

## How the fan of cards works

1. **Start screen:** the title 今天吃什么, a Low-carb switch, and occasion tiles in three groups:
   - 日常 Everyday: Dinner, Lunch, Meal prep, Breakfast
   - 宴客 Special occasions: Friends over, Fancy dinner, Fancy brunch, Party, Potluck
   - 甜品 · 学习 Dessert & learning: Western, Chinese, Learn something new
   - Each tile shows how many different dishes it can deal (a dish in two courses counts once; with Low-carb on, only what would be dealt).
2. **Dealing screen:** a "‹ Occasion · Group" chip goes back. Three face-down cards are dealt, and the center of each card back shows the course character (饭 main, 菜 veg, 凉 appetizer, 汤 soup, 甜 dessert, 早 breakfast, 糖 Chinese dessert, 宴 fancy/party, 聚 potluck, 学 learn).
   - Tap a card to flip it. The other two flip after a moment, and I can tap either of them to switch.
   - **Keep** saves the dish and deals the next course. **Redeal** draws from a shrinking deck and becomes **Reshuffle** when the deck runs out. No deck count is shown.
   - **See all courses** (or "See all N" for one-course occasions) lists every course at once. I can assign one dish per course in any order, and tapping a picked dish again unpicks it. Picked dishes get a "Picked" badge (the prototype's "On the table" badge for the dealt hand was removed). **Done** deals the first course still empty.
   - The menu tray at the bottom lists each course. Tapping a row re-picks that course. A Recipe link appears when a dish has one. "Cooked it" toggles to "Logged". In the app this is saved to localStorage (`jtcsm.cooked`: date, occasion, dish names); tapping "Logged" again or changing the menu removes that entry.
3. **Low-carb switch:** only deals dishes tagged low-carb. If a course has none (desserts, for example), it says so and shows everything. The app remembers the setting.

### Occasion → courses

| Occasion | Courses (pools) |
|---|---|
| Dinner | Main (everyday) · Veg · Soup (everyday) |
| Lunch | 1 dish from my lunch list, everyday or fancy (includes lamb rib, chicken, chikhirtma and Turkish fish soups; not the tofu soup) |
| Meal prep | 1 dish from my meal-prep list (`prep` tag): everyday mains that keep, plus 豆腐包菜米纸, 西红柿炒蛋, cauliflower with bacon, edamame with tiny shrimp and 毛豆炒咸肉. See all splits it into Eastern and Western. Noodle/pasta dishes, 红烧豆腐 and 蟹黄蛋 are left out (they are in Dinner and Lunch). |
| Breakfast | 1 everyday breakfast |
| Friends over | Main (all mains + party dishes) · Veg · Appetizer (凉拌 + starters) · Soup · Dessert (Western + Chinese) |
| Fancy dinner | 1 fancy main or party dish |
| Fancy brunch | 1 fancy breakfast |
| Party | Star dish (party) · Appetizer (starters + 凉拌) · Sweet or sip (desserts + drinks) |
| Potluck | 1 dish that travels well |
| Western / Chinese dessert | 1 dessert |
| Learn something new | 1 from my want-to-learn list |

## Dish data

Each dish is `[name, courses, effort, lowCarb, note, recipeUrl]`:
- **courses:** a space-separated list of tags: `main veg cold starter soup party bfast sweet csweet drink potluck learn lunch dinner prep east west`. `lunch`/`dinner` say which of my original lists a main came from (`dinner` is no longer used by an occasion since Simple dinner was removed). `prep` puts a dish in Meal prep, and every `prep` dish also has `east` or `west`, its section in See all.
- **effort:** `e` everyday or `f` fancy. Claude sorted these. Examples: cold soba is everyday, miso soy sea bass is fancy; oatmeal is everyday, 萝卜烙 and ricotta pancakes are fancy.
- **lowCarb:** Claude decided these too. Anything built on rice, noodles, bread or potato is not low-carb.
- Family dishes ("Alex's pick" / "Stella's pick") are folded into the mains. There is no separate family occasion.

## Look and feel (Chinese aesthetic: one palette, not a mash-up)

- **Colors:** rice-paper ground `#F3ECDD`, ink text `#2B2622`, muted text `#635A4F`, cinnabar seal red `#A8322D` (the main accent and primary buttons), secondary buttons `#E6DCC8`, tray `#EAE1CF`. Group tile colors: celadon `#4F7F6E` (Everyday), cinnabar (Special), rouge `#8E3F5F` (Dessert), cobalt `#1F3F78` (Learn).
- **Type:** one serif, Noto Serif SC, for 今天吃什么, Chinese characters, dish names and section headings. Inter for everything else (buttons, labels). No other typefaces.
- **Card backs:** blue-and-white porcelain (青花), with painted flowers, rim lines, a dotted center medallion, and the course character in cobalt. In the prototype it is an uploaded SVG asset (`/_blob/d2c5fa61f2a738262d5b69eeb55a5bef`); in the app it is `src/assets/porcelain-back.svg`. The prototype's other backs (Tweaks → Card back) are not in the app.
- **Card faces:** cream porcelain, with a small red seal stamp holding the course character, the dish name in the serif, and a faint cobalt character in the background.
- **Header:** just 今天吃什么 next to the Low-carb switch. No subtitle, no "Pick the occasion" or "What should I make?".
- **Footer on the start screen:** 民以食为天 in gray serif with thin rules on each side.

### Things I didn't like (avoid)

- Bold diagonal stripes on cards (looked like a warning sign or a bee)
- Plain grid patterns pretending to be porcelain
- Outline-only cards that look like the buttons
- AI-looking illustrations (the ink-wash mountains)
- Two-layer navigation (group tabs plus chip rows)
- Redundant text: "Pick one", step counters like "1 of 3", deck counts, repeating the occasion name, instruction hints such as "Tap a card to flip it"
- Too many typefaces or sizes; generic Western UI mixed with half-Chinese styling

## Working with me

- I iterate quickly and sometimes revert. Make the change, publish it, and say briefly what changed.
- I mix English and Chinese. Reply in the language I wrote in.
- Keep the UI minimal and decide small details yourself. Offer options when a direction is unclear (like the occasion picker exploration).

## Technical notes

- **App font subset:** `src/fonts.js` builds the Google Fonts `text=` list at runtime from the dish data plus the UI characters, so new dishes need no manual step. If new UI text adds Chinese characters, add them to the `UI` string there. Noto Serif SC always loads; Noto Sans SC loads only for the 饭票 style.
- **Style variants (comparison):** `?style=porcelain|lacquer|ru|mahjong|ticket` or the switch at the bottom of the start screen; `/compare.html` shows all side by side. Overrides live in `src/styles-variants.css` (漆, 汝窑) and `src/styles-mahjong-ticket.css` (麻将, 饭票).
- **Prototype `.dc.html` rules:** `{{hole}}` lookups only (no expressions), events via handlers returned from `renderVals()`, no script-built DOM, `url()` only inside the `<helmet><style>` block. The prototype's font link still has a hand-made `text=` list: regenerate it when adding a dish with new Chinese characters there.
- The deck logic, the "See all courses" assignment (`assign`, `closeAll`, `nextOpen`) and tappable tray rows (`goSlot`) are in the Fan component's class, and in `App` in `src/App.jsx`.

## Ideas not built yet

- Use the saved "Cooked it" log so dishes I haven't made in a while can show a "Been a while" tag
- Add and edit dishes inside the app
- Let me correct everyday/fancy and low-carb tags in the app

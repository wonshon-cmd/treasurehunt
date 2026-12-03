# Treasure Hunt

Teens raid grandma's, mom's (or grandpa's) closet, snap photos, and sell the whole closet.
Buyers swipe through closets that match their size and taste, build a pile, and get 60 seconds to buy it.

One codebase, **two brands**:

| | Buyer: **TREASURE HUNT** (`/shop`) | Seller: **TREASURE SELL** (`/sell`) |
|---|---|---|
| Who | Style-driven shoppers | Teenagers clearing out family closets |
| Look | Black & white, editorial serif, pill buttons | Red zine collage, torn paper, marker type |

## Buyer flow (`/shop`)
1. **Who are you shopping for?** Women / Men / Everyone. Only closets from that section are shown.
2. **Size + taste** (vintage, 70s, workwear…).
3. **Closet feed**: closets are ranked by size match first, then shared taste. Swipe left = pass, right = open closet.
4. **Inside a closet**: swipe through every piece. Right = add to pile, left = pass.
5. **The pile**: after the last piece you get the pile priced as a bundle and a **60-second clock**.
   Go through the pile once more: right keeps, left drops. **Every swipe cuts the price 5%**,
   and there's no undo. Buy before 00:00 or the price and the pile are gone.

## Seller flow (`/sell`)
1. Whose closet (Grandma, Mom, Aunt, Grandpa, Dad, Me), women's or men's, size and vibe.
2. Photograph each piece. The camera opens on phones. Each photo is auto-cropped, auto-leveled and warmed (`src/shared/enhance.ts`), and a price is set automatically from the category and how old the closet is (`src/shared/logic.ts`).
3. Review the grid ("Photos enhanced · Prices set"), adjust prices if needed, **Publish closet**.
4. The closet goes straight into the buyer feed. Sellers keep 80%.

## Run
```bash
npm install
npm run dev
```
Open http://localhost:5173. Swipes work with touch, mouse drag, the buttons, or the ← / → keys.

## Notes
- No backend yet. Data lives in `localStorage` (`src/shared/store.ts`), so a closet published in `/sell` shows up in `/shop` on the same browser. Swap the `store` functions for API calls when there's a server.
- Four demo closets are seeded in `src/shared/seed.ts`. "reset demo data" on the home page restores them.

## Photo credits
Demo closet photos in `public/img/closets/` are CC0 (public domain) images from [StockSnap](https://stocksnap.io), found through [Openverse](https://openverse.org) and cropped to 4:5.

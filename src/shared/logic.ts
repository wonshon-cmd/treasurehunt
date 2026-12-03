import type { BuyerProfile, Category, Closet, Gender, Source } from './types';
import { SIZES } from './types';

/* ---------------- Matching: which closets to show a buyer first ---------------- */

/**
 * Closets are ranked by how well they fit the buyer: size first (a whole closet
 * tends to be one person's size), then shared taste tags.
 * Returns 0–100.
 */
export function matchScore(closet: Closet, profile: BuyerProfile): number {
  const gap = Math.abs(SIZES.indexOf(closet.size) - SIZES.indexOf(profile.size));
  const sizePts = gap === 0 ? 60 : gap === 1 ? 30 : 0;
  const shared = closet.vibes.filter((v) => profile.vibes.includes(v)).length;
  const vibePts = profile.vibes.length ? Math.min(40, (shared / Math.min(3, profile.vibes.length)) * 40) : 20;
  return Math.round(sizePts + vibePts);
}

export function rankClosets(closets: Closet[], profile: BuyerProfile): Closet[] {
  return [...closets]
    .filter((c) => c.items.length > 0)
    .filter((c) => !profile.shopFor || profile.shopFor === 'All' || c.gender === profile.shopFor)
    .sort((a, b) => matchScore(b, profile) - matchScore(a, profile) || b.createdAt - a.createdAt);
}

/* ---------------- Auto-pricing for sellers ---------------- */

const BASE: Record<Category, number> = {
  Jacket: 62,
  Coat: 84,
  Sweater: 44,
  Shirt: 28,
  Dress: 48,
  Skirt: 34,
  Pants: 38,
  Bag: 46,
  Shoes: 40,
  Accessory: 20,
};

// Older closets read as "true vintage" and fetch more.
const ERA: Record<Source, number> = {
  Grandma: 1.25,
  Grandpa: 1.2,
  Aunt: 1.1,
  Mom: 1.05,
  Dad: 1.0,
  Me: 0.8,
};

export function autoPrice(category: Category, source: Source, seed = Math.random()): number {
  const p = BASE[category] * ERA[source] * (0.9 + seed * 0.2);
  return Math.max(8, Math.round(p));
}

/** What the teen seller keeps per sale. */
export const SELLER_CUT = 0.8;

/* ---------------- Pile pricing (the 60-second decision) ---------------- */

export const PILE_SECONDS = 60;
/** Each one-way swipe in the pile knocks this much off whatever is left. */
export const SWIPE_DISCOUNT = 0.05;
/** Buying several pieces together is already cheaper than buying them one by one. */
export function bundleRate(count: number): number {
  if (count >= 5) return 0.85;
  if (count >= 3) return 0.9;
  if (count >= 2) return 0.95;
  return 1;
}

export const money = (n: number) => `$${Math.round(n).toLocaleString()}`;

export const uid = () => Math.random().toString(36).slice(2, 10);

export function closetName(source: Source): string {
  return source === 'Me' ? 'My Closet' : `${source}'s Closet`;
}

/** Default department for a closet based on whose it is. */
export function defaultGender(source: Source): Gender {
  return source === 'Grandpa' || source === 'Dad' ? 'Men' : 'Women';
}

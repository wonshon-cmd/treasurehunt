export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL';
export const SIZES: Size[] = ['XS', 'S', 'M', 'L', 'XL'];

export type Category =
  | 'Jacket'
  | 'Coat'
  | 'Sweater'
  | 'Shirt'
  | 'Dress'
  | 'Skirt'
  | 'Pants'
  | 'Bag'
  | 'Shoes'
  | 'Accessory';

export const CATEGORIES: Category[] = [
  'Jacket',
  'Coat',
  'Sweater',
  'Shirt',
  'Dress',
  'Skirt',
  'Pants',
  'Bag',
  'Shoes',
  'Accessory',
];

/** Style "taste" tags shared by sellers (describing a closet) and buyers (describing themselves). */
export const VIBES = [
  'Vintage',
  'Preppy',
  'Western',
  'Minimal',
  'Boho',
  '70s',
  '80s',
  '90s',
  'Workwear',
  'Romantic',
] as const;
export type Vibe = (typeof VIBES)[number];

export type Gender = 'Women' | 'Men';
export const GENDERS: Gender[] = ['Women', 'Men'];
/** What the buyer shops for. 'All' shows every closet. */
export type ShopFor = Gender | 'All';

export type Source = 'Grandma' | 'Mom' | 'Aunt' | 'Dad' | 'Grandpa' | 'Me';
export const SOURCES: Source[] = ['Grandma', 'Mom', 'Aunt', 'Grandpa', 'Dad', 'Me'];

export interface Item {
  id: string;
  title: string;
  category: Category;
  size: Size;
  price: number; // dollars, set automatically on upload
  image: string; // url or data URL
}

export interface Closet {
  id: string;
  name: string; // "Grandma's Closet"
  source: Source;
  gender: Gender;
  sellerName: string; // the teen who uploaded it
  city: string;
  size: Size;
  vibes: Vibe[];
  cover: string; // lifestyle "look" photo
  items: Item[];
  createdAt: number;
  mine?: boolean; // published from this device's seller app
  sold?: number; // dollars earned so far
}

export interface BuyerProfile {
  shopFor: ShopFor;
  size: Size;
  vibes: Vibe[];
}

export interface Order {
  id: string;
  closetId: string;
  closetName: string;
  items: Item[];
  total: number;
  createdAt: number;
}

import { img } from './asset';
import type { Closet } from './types';
import { MORE_CLOSETS } from './seedMore';

const DAY = 86_400_000;
const now = Date.now();

/** Demo closets so the buyer feed isn't empty on first launch. */
export const SEED_CLOSETS: Closet[] = [
  {
    id: 'grandma-ruth',
    name: "Grandma's Closet",
    source: 'Grandma',
    gender: 'Women',
    sellerName: 'Maya, 16',
    city: 'Brooklyn',
    size: 'S',
    vibes: ['Vintage', '70s', 'Preppy'],
    cover: img('look-street.jpg'),
    createdAt: now - 1 * DAY,
    items: [
      { id: 'g1', title: 'Suede trucker jacket', category: 'Jacket', size: 'S', price: 78, image: img('jacket.jpg') },
      { id: 'g2', title: 'Cable-knit fisherman sweater', category: 'Sweater', size: 'S', price: 59, image: img('sweater.jpg') },
      { id: 'g3', title: 'Wool plaid mini skirt', category: 'Skirt', size: 'S', price: 42, image: img('skirt.jpg') },
      { id: 'g4', title: 'Raw denim straight jeans', category: 'Pants', size: 'S', price: 48, image: img('jeans.jpg') },
      { id: 'g5', title: "Belted trench coat", category: 'Coat', size: 'S', price: 96, image: img('closets/g5.jpg') },
      { id: 'g6', title: "Tartan wool scarf", category: 'Accessory', size: 'S', price: 22, image: img('closets/g6.jpg') },
    ],
  },
  {
    id: 'mom-dana',
    name: "Mom's Closet",
    source: 'Mom',
    gender: 'Women',
    sellerName: 'Leo, 17',
    city: 'Philadelphia',
    size: 'M',
    vibes: ['90s', 'Minimal', 'Vintage'],
    cover: img('look-closet.jpg'),
    createdAt: now - 2 * DAY,
    items: [
      { id: 'm1', title: 'Chunky cream crewneck', category: 'Sweater', size: 'M', price: 54, image: img('sweater.jpg') },
      { id: 'm2', title: "Faded '90s mom jeans", category: 'Pants', size: 'M', price: 46, image: img('closets/m2.jpg') },
      { id: 'm3', title: "Black satin mini skirt", category: 'Skirt', size: 'M', price: 52, image: img('closets/m3.jpg') },
      { id: 'm4', title: "Grey slouchy cardigan", category: 'Sweater', size: 'M', price: 64, image: img('closets/m4.jpg') },
      { id: 'm5', title: "Floral leather shoulder bag", category: 'Bag', size: 'M', price: 58, image: img('closets/m5.jpg') },
    ],
  },
  {
    id: 'grandpa-walt',
    name: "Grandpa's Closet",
    source: 'Grandpa',
    gender: 'Men',
    sellerName: 'Sam, 15',
    city: 'Austin',
    size: 'L',
    vibes: ['Workwear', 'Western', 'Vintage'],
    cover: img('closet-rail.jpg'),
    createdAt: now - 3 * DAY,
    items: [
      { id: 'p1', title: 'Rust suede rancher jacket', category: 'Jacket', size: 'L', price: 84, image: img('jacket.jpg') },
      { id: 'p2', title: "Faded denim work shirt", category: 'Shirt', size: 'L', price: 32, image: img('closets/p2.jpg') },
      { id: 'p3', title: "Grey wool blazer", category: 'Jacket', size: 'L', price: 68, image: img('closets/p3.jpg') },
      { id: 'p4', title: "Leather brogues & silk tie", category: 'Shoes', size: 'L', price: 44, image: img('closets/p4.jpg') },
    ],
  },
  {
    id: 'aunt-bea',
    name: "Aunt Bea's Closet",
    source: 'Aunt',
    gender: 'Women',
    sellerName: 'Nora, 16',
    city: 'Chicago',
    size: 'S',
    vibes: ['Romantic', 'Boho', '70s'],
    cover: img('closets/aunt-bea-cover.jpg'),
    createdAt: now - 4 * DAY,
    items: [
      { id: 'a1', title: "White cotton prairie dress", category: 'Dress', size: 'S', price: 62, image: img('closets/a1.jpg') },
      { id: 'a2', title: "Navy ditsy floral dress", category: 'Dress', size: 'S', price: 36, image: img('closets/a2.jpg') },
      { id: 'a3', title: "Coral straw sun hat", category: 'Accessory', size: 'S', price: 48, image: img('closets/a3.jpg') },
      { id: 'a4', title: "Woven straw market bag", category: 'Bag', size: 'S', price: 40, image: img('closets/a4.jpg') },
    ],
  },
  {
    id: 'dad-mike',
    name: "Dad's Closet",
    source: 'Dad',
    gender: 'Men',
    sellerName: 'Jae, 17',
    city: 'Seattle',
    size: 'M',
    vibes: ['90s', 'Minimal', 'Workwear'],
    cover: img('closets/dad-mike-cover.jpg'),
    createdAt: now - 5 * DAY,
    items: [
      { id: 'd1', title: "Brown canvas field jacket", category: 'Coat', size: 'M', price: 72, image: img('closets/d1.jpg') },
      { id: 'd2', title: "Chambray shirt & leather belt", category: 'Shirt', size: 'M', price: 26, image: img('closets/d2.jpg') },
      { id: 'd3', title: "Dark rinse straight jeans", category: 'Pants', size: 'M', price: 44, image: img('closets/d3.jpg') },
      { id: 'd4', title: "Lace-up work boots", category: 'Shoes', size: 'M', price: 40, image: img('closets/d4.jpg') },
    ],
  },
  ...MORE_CLOSETS,
];

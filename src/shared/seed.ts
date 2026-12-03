import { garment } from './garments';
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
      { id: 'g5', title: 'Camel wool coat', category: 'Coat', size: 'S', price: 96, image: garment('coat', '#b08a5a') },
      { id: 'g6', title: 'Silk paisley scarf', category: 'Accessory', size: 'S', price: 22, image: garment('scarf', '#7a2e2a', '#e2c79a') },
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
      { id: 'm2', title: "Faded '90s mom jeans", category: 'Pants', size: 'M', price: 46, image: garment('pants', '#4d6280', '#2c3a4f') },
      { id: 'm3', title: 'Black slip dress', category: 'Dress', size: 'M', price: 52, image: garment('dress', '#1b1b1b', '#555') },
      { id: 'm4', title: 'Oversized charcoal blazer', category: 'Jacket', size: 'M', price: 64, image: garment('blazer', '#3b3b3e', '#111') },
      { id: 'm5', title: 'Leather shoulder bag', category: 'Bag', size: 'M', price: 58, image: garment('bag', '#5a3422', '#2a170e') },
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
      { id: 'p2', title: 'Flannel work shirt', category: 'Shirt', size: 'L', price: 32, image: garment('shirt', '#7b3b2b', '#2b1a12') },
      { id: 'p3', title: 'Tobacco wool blazer', category: 'Jacket', size: 'L', price: 68, image: garment('blazer', '#6b4a2e', '#2b1a12') },
      { id: 'p4', title: 'Penny loafers', category: 'Shoes', size: 'L', price: 44, image: garment('shoes', '#4a2618', '#1a0c06') },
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
    cover: garment('dress', '#9c4a3a', '#e9cfa5'),
    createdAt: now - 4 * DAY,
    items: [
      { id: 'a1', title: 'Prairie maxi dress', category: 'Dress', size: 'S', price: 62, image: garment('dress', '#9c4a3a', '#e9cfa5') },
      { id: 'a2', title: 'Embroidered peasant blouse', category: 'Shirt', size: 'S', price: 36, image: garment('shirt', '#f3ead8', '#b0563d') },
      { id: 'a3', title: 'Mohair cardigan', category: 'Sweater', size: 'S', price: 48, image: garment('sweater', '#c59a6a', '#6b4a2e') },
      { id: 'a4', title: 'Fringe suede bag', category: 'Bag', size: 'S', price: 40, image: garment('bag', '#9a6a3e', '#4a2e18') },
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
    cover: garment('coat', '#3d4a3a', '#1c231b'),
    createdAt: now - 5 * DAY,
    items: [
      { id: 'd1', title: 'Olive field coat', category: 'Coat', size: 'M', price: 72, image: garment('coat', '#3d4a3a', '#1c231b') },
      { id: 'd2', title: 'Oxford button-down', category: 'Shirt', size: 'M', price: 26, image: garment('shirt', '#cfd8e6', '#4a5a74') },
      { id: 'd3', title: 'Navy shetland crewneck', category: 'Sweater', size: 'M', price: 44, image: garment('sweater', '#1f2a44', '#0d1322') },
      { id: 'd4', title: 'Carpenter jeans', category: 'Pants', size: 'M', price: 40, image: garment('pants', '#5b6f8f', '#2c3a4f') },
    ],
  },
  ...MORE_CLOSETS,
];

import { flatlay, garment, type Kind } from './garments';
import type { Category, Closet, Gender, Size, Source, Vibe } from './types';

/** More demo closets: written as compact rows and expanded below. */
type Row = [title: string, kind: Kind, color: string, accent: string, price: number];

const CATEGORY: Record<Kind, Category> = {
  coat: 'Coat',
  blazer: 'Jacket',
  vest: 'Jacket',
  shirt: 'Shirt',
  tee: 'Shirt',
  dress: 'Dress',
  skirt: 'Skirt',
  pants: 'Pants',
  sweater: 'Sweater',
  bag: 'Bag',
  shoes: 'Shoes',
  boots: 'Shoes',
  scarf: 'Accessory',
  hat: 'Accessory',
};

const DAY = 86_400_000;
let age = 6;

function closet(
  id: string,
  name: string,
  source: Source,
  gender: Gender,
  sellerName: string,
  city: string,
  size: Size,
  vibes: Vibe[],
  backdrop: string,
  rows: Row[],
): Closet {
  return {
    id,
    name,
    source,
    gender,
    sellerName,
    city,
    size,
    vibes,
    cover: flatlay(backdrop, rows.slice(0, 3).map(([, k, c, a]) => [k, c, a])),
    createdAt: Date.now() - age++ * DAY,
    items: rows.map(([title, kind, color, accent, price], i) => ({
      id: `${id}-${i}`,
      title,
      category: CATEGORY[kind],
      size,
      price,
      image: garment(kind, color, accent),
    })),
  };
}

export const MORE_CLOSETS: Closet[] = [
  closet('nana-rose', "Nana Rose's Closet", 'Grandma', 'Women', 'Ella, 15', 'Boston', 'M', ['Romantic', 'Vintage', '80s'], '#e9d6d3', [
    ['Rose print tea dress', 'dress', '#c9727a', '#f3d9d4', 58],
    ['Pink mohair cardigan', 'sweater', '#e6a9b0', '#b56a74', 46],
    ['Cream pleated midi skirt', 'skirt', '#efe3cc', '#b9a37c', 38],
    ['Pearl-button blouse', 'shirt', '#fbf6ec', '#c9b48e', 32],
    ['Quilted chain bag', 'bag', '#2a2a2a', '#c9a45a', 64],
    ['Ballet flats', 'shoes', '#d9b3a6', '#6e4a3e', 30],
  ]),
  closet('mom-jen', "Mom's Closet", 'Mom', 'Women', 'Ava, 16', 'Los Angeles', 'XS', ['90s', 'Minimal'], '#dedad3', [
    ['Black wrap mini skirt', 'skirt', '#161616', '#444', 34],
    ['Baby tee, logo print', 'tee', '#f1f1ee', '#222', 24],
    ['Grey zip cardigan', 'sweater', '#9b9ca0', '#5a5b5e', 38],
    ['Low-rise flare jeans', 'pants', '#5d7599', '#2c3a4f', 44],
    ['Mini shoulder bag', 'bag', '#1b1b1b', '#777', 40],
    ['Square-toe mules', 'shoes', '#1b1b1b', '#555', 36],
    ['Silk scarf', 'scarf', '#e8dccb', '#1b1b1b', 20],
  ]),
  closet('grandpa-joe', "Grandpa Joe's Closet", 'Grandpa', 'Men', 'Theo, 16', 'Nashville', 'XL', ['Western', 'Workwear', 'Vintage'], '#d9cbb5', [
    ['Corduroy sherpa jacket', 'coat', '#8a5a2e', '#e9dcc3', 88],
    ['Pearl-snap western shirt', 'shirt', '#7c8fa6', '#f1ede3', 38],
    ['Roper boots', 'boots', '#5a341c', '#2a170c', 72],
    ['Selvedge work pants', 'pants', '#6b5a3e', '#3a2f1e', 46],
    ['Felt cattleman hat', 'hat', '#6a5543', '#2b1f15', 52],
    ['Wool vest', 'vest', '#4a3b2c', '#c9b48e', 34],
  ]),
  closet('dad-chris', "Dad's Closet", 'Dad', 'Men', 'Ben, 17', 'Denver', 'L', ['90s', 'Workwear'], '#dde0dc', [
    ['Duck canvas chore coat', 'coat', '#a07a3e', '#4a361a', 70],
    ['Faded band tee', 'tee', '#2e2e30', '#bdb6a6', 30],
    ['Hiking boots', 'boots', '#6b4e33', '#2e2116', 58],
    ['Relaxed carpenter jeans', 'pants', '#6f86a8', '#34445e', 42],
    ['Fleece pullover', 'sweater', '#3e5a4a', '#1d2b23', 40],
  ]),
  closet('aunt-lena', "Aunt Lena's Closet", 'Aunt', 'Women', 'Zoe, 17', 'Miami', 'M', ['Boho', '70s', 'Romantic'], '#ecdcc0', [
    ['Crochet maxi dress', 'dress', '#e8d2a6', '#a57a3c', 66],
    ['Suede fringe vest', 'vest', '#a86a3a', '#5a3218', 48],
    ['Patchwork midi skirt', 'skirt', '#b45a3c', '#e9c58c', 42],
    ['Peasant blouse', 'shirt', '#f6ecd9', '#b0563d', 30],
    ['Woven straw bag', 'bag', '#d9b97a', '#8a6a34', 34],
    ['Wide-brim felt hat', 'hat', '#7a5236', '#2e1d10', 44],
    ['Knee-high suede boots', 'boots', '#9a6a3e', '#4a2e18', 78],
  ]),
  closet('grandma-june', "Grandma June's Closet", 'Grandma', 'Women', 'Lily, 15', 'Minneapolis', 'L', ['Preppy', 'Vintage'], '#dfe3e6', [
    ['Navy wool peacoat', 'coat', '#1f2b44', '#c9a45a', 92],
    ['Fair Isle sweater', 'sweater', '#c8b48e', '#8a2e2a', 56],
    ['Tartan kilt skirt', 'skirt', '#2f4a3a', '#a2322b', 46],
    ['Oxford shirt', 'shirt', '#dfe6f0', '#5a6a84', 28],
    ['Loafers', 'shoes', '#5a2e1c', '#1a0c06', 42],
    ['Structured handbag', 'bag', '#7a2e2a', '#c9a45a', 60],
  ]),
  closet('mom-sara', "Mom's Closet", 'Mom', 'Women', 'Mia, 16', 'New York', 'S', ['Minimal', '90s'], '#e6e4e0', [
    ['Camel trench coat', 'coat', '#c19a64', '#5a4426', 98],
    ['Black slip dress', 'dress', '#141414', '#555', 54],
    ['White poplin shirt', 'shirt', '#fbfbf8', '#b8b8b2', 32],
    ['Charcoal trousers', 'pants', '#3c3c40', '#1a1a1c', 44],
    ['Cashmere crewneck', 'sweater', '#b6aa98', '#6e6354', 64],
    ['Leather tote', 'bag', '#2a1c14', '#6e4a3e', 70],
    ['Kitten heels', 'shoes', '#141414', '#444', 38],
    ['Silk twill scarf', 'scarf', '#1f2b44', '#e9dcc3', 26],
  ]),
  closet('grandpa-hal', "Grandpa Hal's Closet", 'Grandpa', 'Men', 'Eli, 17', 'Portland', 'M', ['Preppy', 'Vintage', '70s'], '#e0d8c8', [
    ['Tweed sport coat', 'blazer', '#7a6a4e', '#3a2f1e', 76],
    ['Shetland crewneck', 'sweater', '#6e7f5a', '#2f3a24', 48],
    ['Corduroy trousers', 'pants', '#9a6a3e', '#4a2e18', 40],
    ['Button-down shirt', 'shirt', '#e9e2cf', '#7c6a4a', 26],
    ['Wool flat cap', 'hat', '#5a5046', '#2a241e', 28],
    ['Wingtip brogues', 'shoes', '#6a3a1c', '#2a170c', 54],
  ]),
  closet('dad-rob', "Dad's Closet", 'Dad', 'Men', 'Noah, 15', 'Chicago', 'XL', ['90s', 'Minimal'], '#dcdcdc', [
    ['Varsity bomber', 'coat', '#1f2b44', '#e9dcc3', 72],
    ['Grey crewneck sweatshirt', 'sweater', '#9a9a9a', '#5a5a5a', 34],
    ['Pleated chinos', 'pants', '#c8b48e', '#7a6a4e', 36],
    ['Striped rugby shirt', 'tee', '#2f4a3a', '#e9dcc3', 38],
    ['Canvas sneakers', 'shoes', '#efefe9', '#333', 30],
  ]),
  closet('aunt-mo', "Aunt Mo's Closet", 'Aunt', 'Women', 'Ruby, 16', 'Atlanta', 'XL', ['80s', 'Romantic'], '#eadfe8', [
    ['Power-shoulder blazer', 'blazer', '#7a2e5a', '#2e1022', 58],
    ['Sequin party dress', 'dress', '#2b2b5a', '#c9c9e9', 62],
    ['Silk blouse', 'shirt', '#e9c9d8', '#7a2e5a', 34],
    ['High-waist trousers', 'pants', '#2a2a2a', '#555', 40],
    ['Clutch bag', 'bag', '#c9a45a', '#5a4426', 36],
    ['Pumps', 'shoes', '#7a2e2a', '#2e100e', 34],
  ]),
  closet('grandma-ida', "Grandma Ida's Closet", 'Grandma', 'Women', 'Chloe, 17', 'San Francisco', 'XS', ['Vintage', 'Minimal', '70s'], '#e4ddd0', [
    ['Wool swing coat', 'coat', '#3e5a4a', '#1d2b23', 86],
    ['Ribbed turtleneck', 'sweater', '#efe6d4', '#a89a7c', 36],
    ['A-line suede skirt', 'skirt', '#8a5a2e', '#4a2e14', 48],
    ['Shirt dress', 'dress', '#5a6a84', '#e9e2cf', 52],
    ['Kelly bag', 'bag', '#a0522d', '#3a1c0c', 74],
    ['Riding boots', 'boots', '#2a1c14', '#111', 82],
  ]),
  closet('mom-tina', "Mom's Closet", 'Mom', 'Women', 'Grace, 15', 'Houston', 'L', ['Western', '90s', 'Boho'], '#ead9c6', [
    ['Denim jacket', 'coat', '#5d7599', '#c9a45a', 48],
    ['Prairie skirt', 'skirt', '#9c4a3a', '#e9cfa5', 40],
    ['Western snap shirt', 'shirt', '#e9c58c', '#8a5a2e', 32],
    ['Cowboy boots', 'boots', '#7a3e1c', '#3a1c0c', 88],
    ['Concho belt bag', 'bag', '#5a341c', '#c9c9c9', 38],
    ['Bootcut jeans', 'pants', '#4d6280', '#2c3a4f', 42],
  ]),
  closet('dad-luis', "Dad's Closet", 'Dad', 'Men', 'Mateo, 16', 'San Diego', 'S', ['90s', 'Boho'], '#e3e6df', [
    ['Camp-collar shirt', 'shirt', '#3a6a7a', '#e9dcc3', 30],
    ['Surf tee', 'tee', '#e9dcc3', '#3a6a7a', 22],
    ['Baggy skate jeans', 'pants', '#6f86a8', '#34445e', 38],
    ['Knit vest', 'vest', '#c8a06a', '#6a4a26', 30],
    ['Bucket hat', 'hat', '#2f4a3a', '#1d2b23', 18],
  ]),
  closet('grandpa-sol', "Grandpa Sol's Closet", 'Grandpa', 'Men', 'Ezra, 17', 'Philadelphia', 'L', ['Preppy', 'Minimal'], '#e6e1d6', [
    ['Charcoal overcoat', 'coat', '#3b3b3e', '#111', 96],
    ['Navy blazer, brass buttons', 'blazer', '#1f2b44', '#c9a45a', 70],
    ['Cable cardigan', 'sweater', '#c8b48e', '#6a5a3e', 50],
    ['Grey flannel trousers', 'pants', '#7a7a7e', '#3c3c40', 44],
    ['Penny loafers', 'shoes', '#4a2618', '#1a0c06', 48],
    ['Fedora', 'hat', '#3a3530', '#151210', 40],
    ['Cashmere scarf', 'scarf', '#7a2e2a', '#e2c79a', 28],
  ]),
  closet('me-kai', 'My Closet', 'Me', 'Men', 'Kai, 16', 'Seattle', 'M', ['90s', 'Workwear'], '#dfe0dc', [
    ['Work jacket', 'coat', '#3e4a3a', '#c9a45a', 46],
    ['Thermal long-sleeve', 'tee', '#d9cbb5', '#8a7a5e', 18],
    ['Double-knee pants', 'pants', '#8a6a3e', '#3a2f1e', 36],
    ['Beanie', 'hat', '#7a2e2a', '#3a1210', 12],
    ['Work boots', 'boots', '#7a5236', '#2e1d10', 50],
  ]),
];

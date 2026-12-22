import type { CategoryId, PizzaSize, Product } from '../types';
import { asset } from '../utils/asset';

export const categories: { id: CategoryId; image: string }[] = [
  { id: 'pizza', image: asset('images/cat-pizza.jpg') },
  { id: 'kebab', image: asset('images/cat-kebab.jpg') },
  { id: 'shawarma', image: asset('images/cat-shawarma.jpg') },
  { id: 'bakery', image: asset('images/cat-bakery.jpg') },
];

export const pizzaSizes: PizzaSize[] = [
  { id: 's', priceFactor: 0.78, weightFactor: 0.7 },
  { id: 'm', priceFactor: 1, weightFactor: 1 },
  { id: 'l', priceFactor: 1.55, weightFactor: 1.75 },
];

const image = (name: string) => asset(`images/${name}.jpg`);

export const products: Product[] = [
  { id: 'margherita', category: 'pizza', weight: 430, price: 189, image: image('margherita'), badges: ['veggie'] },
  { id: 'pepperoni', category: 'pizza', weight: 480, price: 239, image: image('pepperoni'), badges: ['hit', 'spicy'] },
  { id: 'four-cheese', category: 'pizza', weight: 460, price: 259, image: image('four-cheese'), badges: ['veggie'] },
  { id: 'veggie', category: 'pizza', weight: 500, price: 215, image: image('veggie'), badges: ['veggie'] },
  { id: 'rucola', category: 'pizza', weight: 510, price: 249, image: image('rucola'), badges: ['new'] },

  { id: 'lula', category: 'kebab', weight: 220, price: 195, image: image('lula'), badges: ['hit'] },
  { id: 'shashlik', category: 'kebab', weight: 280, price: 229, image: image('shashlik'), badges: [] },
  { id: 'skewers', category: 'kebab', weight: 200, price: 165, image: image('skewers'), badges: ['new'] },

  { id: 'shawarma-chicken', category: 'shawarma', weight: 380, price: 139, image: image('shawarma-chicken'), badges: ['hit'] },
  { id: 'doner-wrap', category: 'shawarma', weight: 420, price: 169, image: image('doner-wrap'), badges: ['spicy'] },

  { id: 'khachapuri-adjar', category: 'bakery', weight: 370, price: 185, image: image('khachapuri-adjar'), badges: ['hit', 'veggie'] },
  { id: 'khachapuri-imereti', category: 'bakery', weight: 400, price: 169, image: image('khachapuri-imereti'), badges: ['veggie'] },
  { id: 'samsa', category: 'bakery', weight: 260, price: 118, image: image('samsa'), badges: [] },
  { id: 'samosa', category: 'bakery', weight: 240, price: 109, image: image('samosa'), badges: ['veggie', 'spicy'] },
  { id: 'pirozhki', category: 'bakery', weight: 270, price: 85, image: image('pirozhki'), badges: ['veggie'] },
  { id: 'pretzel', category: 'bakery', weight: 180, price: 95, image: image('pretzel'), badges: ['veggie'] },
  { id: 'puff-spinach', category: 'bakery', weight: 150, price: 89, image: image('puff-spinach'), badges: ['new', 'veggie'] },
  { id: 'borek', category: 'bakery', weight: 280, price: 129, image: image('borek'), badges: ['new', 'veggie'] },
];

export const productsById = new Map<string, Product>(products.map((product) => [product.id, product]));

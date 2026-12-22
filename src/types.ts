export type CategoryId = 'pizza' | 'kebab' | 'shawarma' | 'bakery';

export type MenuFilter = CategoryId | 'all' | 'favorites';

export type Badge = 'new' | 'hit' | 'spicy' | 'veggie';

export type ProductId =
  | 'margherita' | 'pepperoni' | 'four-cheese' | 'veggie' | 'rucola'
  | 'lula' | 'shashlik' | 'skewers'
  | 'shawarma-chicken' | 'doner-wrap'
  | 'khachapuri-adjar' | 'khachapuri-imereti' | 'samsa' | 'samosa' | 'pirozhki' | 'pretzel' | 'puff-spinach' | 'borek';

/** Texts live in src/i18n, here are only language-independent facts. */
export interface Product {
  id: ProductId;
  category: CategoryId;
  /** Portion weight in grams; for pizzas this is the 30 cm size. */
  weight: number;
  /** Price in hryvnias; for pizzas this is the 30 cm size. */
  price: number;
  image: string;
  badges: Badge[];
}

export interface PizzaSize {
  id: 's' | 'm' | 'l';
  priceFactor: number;
  weightFactor: number;
}

/** Only ids are stored: names and prices are always taken from the current menu. */
export interface CartItem {
  productId: string;
  size?: PizzaSize['id'];
  quantity: number;
}

export interface CartLine {
  key: string;
  name: string;
  details: string;
  image: string;
  unitPrice: number;
  quantity: number;
}

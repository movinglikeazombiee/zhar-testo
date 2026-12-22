import type { Badge, CategoryId, PizzaSize, ProductId } from '../types';
import { money } from './money';

interface Chapter {
  title: string;
  text: string[];
  alt: string;
}

/** The English dictionary defines the shape: the other languages must match it. */
export const en = {
  meta: {
    title: 'Ember & Dough — pizza, kebabs and savoury bakes delivered',
    description:
      'Wood-fired pizza, charcoal kebabs, shawarma, khachapuri, samsa and other savoury bakes. Pick your dishes and order delivery.',
  },
  brand: { name: 'Ember&Dough', sub: 'hot bakery', home: 'Ember and Dough — back to top' },

  ...money('en-GB', 'GBP'),
  weight: (grams: number) => `${grams} g`,
  sizes: { s: '25 cm', m: '30 cm', l: '40 cm' } as Record<PizzaSize['id'], string>,
  badges: { new: 'New', hit: 'Popular', spicy: 'Spicy', veggie: 'Meat-free' } as Record<Badge, string>,
  hours: 'Daily 10:00 – 23:00',

  skipToContent: 'Skip to content',
  header: {
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menu: 'Menu',
    sections: 'Menu sections',
    search: 'Search the menu',
    language: 'Site language',
    new: 'New',
    about: 'About us',
    catering: 'Catering',
    contacts: 'Delivery & contacts',
    favorites: (count: number) => `Favourites: ${count}`,
    cart: (count: number) => `Cart: ${count} ${count === 1 ? 'item' : 'items'}`,
  },

  hero: {
    script: 'Oven-fresh',
    title: 'Great pizza, kebabs and savoury bakes at a tasty price',
    lead: 'We make our own dough, light the coals in the morning and cook only after you order.',
    order: 'Order now',
    pizzaAlt: 'Pepperoni pizza seen from above',
    kebabAlt: 'Kebabs on skewers',
    tagScript: 'just now',
    tag: 'from the oven',
  },
  heat: {
    script: 'the heat of our oven',
    title: 'At 450 degrees a pizza is ready in ninety seconds',
    text: 'That gives a puffy, charred crust and a juicy middle. Get it delivered or pick it up hot, right by the oven.',
  },
  values: { title: 'Dough, fire and a fair price', script: 'the things we care about' },

  categoriesTitle: 'Categories',
  choose: 'Choose',
  categories: {
    pizza: { title: 'Pizza', tagline: 'wood-fired', note: 'Dough rests for 48 hours, bakes in ninety seconds' },
    kebab: { title: 'Kebabs', tagline: 'off the coals', note: 'Marinated overnight, grilled after you order' },
    shawarma: { title: 'Shawarma', tagline: 'filling and quick', note: 'Thin lavash, juicy meat and our own sauces' },
    bakery: { title: 'Bakery', tagline: 'savoury and hot', note: 'Khachapuri, samsa, pies, pretzels and puffs' },
  } as Record<CategoryId, { title: string; tagline: string; note: string }>,

  story: {
    script: 'how we cook',
    title: 'Craft tested by fire',
    chapters: [
      {
        title: 'Dough that is allowed to sleep',
        text: [
          'We mix flour, water, salt and just a little yeast, then let the dough rest in the cold for two days.',
          'It turns out light and fragrant, and never sits heavy after dinner.',
        ],
        alt: 'A baker tossing dough by the oven',
      },
      {
        title: 'Real fire, not reheating',
        text: [
          'Pizza and khachapuri bake in a wood-fired oven, kebabs grill over charcoal. Nothing waits under a heat lamp.',
        ],
        alt: 'A pizza going into a wood-fired oven',
      },
      {
        title: 'Fair prices, no middlemen',
        text: [
          'We make dough and sauces ourselves and buy vegetables and meat from regular suppliers. Fewer links, lower markup.',
        ],
        alt: 'A cook carving meat from a spit',
      },
    ] as Chapter[],
  },

  novelties: {
    script: 'Hot finds',
    title: 'New and popular, any day',
  },

  menu: {
    script: 'pick what you like',
    title: 'Our menu',
    all: 'Full menu',
    favorites: 'Favourites',
    category: 'Category',
    search: 'Search the menu',
    placeholder: 'Try: cheese, chicken…',
    found: (count: number) => `Dishes found: ${count}`,
    noFavorites: 'Dishes you mark with a heart will show up here.',
    nothing: 'Nothing found. Try another word.',
    showAll: 'Show the full menu',
  },

  card: {
    addFavorite: (name: string) => `Add to favourites: ${name}`,
    size: (name: string) => `Size: ${name}`,
    add: 'Add',
  },

  products: {
    margherita: { name: 'Margherita', description: 'Tomato sauce, mozzarella, fresh basil and olive oil.' },
    pepperoni: { name: 'Pepperoni', description: 'Lots of pepperoni, mozzarella and a zesty tomato sauce.' },
    'four-cheese': { name: 'Four Cheese', description: 'Mozzarella, blue cheese, parmesan and cheddar on a cream base.' },
    veggie: { name: 'Garden', description: 'Courgette, mushrooms, olives, onion and herbs.' },
    rucola: { name: 'Rocket', description: 'Cherry tomatoes, mushrooms, jalapeño and a pile of fresh rocket.' },
    lula: { name: 'Beef Lula Kebab', description: 'Minced beef with onion and cumin, served with lavash.' },
    shashlik: { name: 'Shashlik with Vegetables', description: 'Pork on a skewer with pepper, onion and courgette.' },
    skewers: { name: 'Chicken Skewers', description: 'Thigh in a yoghurt marinade with paprika and garlic.' },
    'shawarma-chicken': { name: 'Chicken Shawarma', description: 'Grilled chicken, cabbage, cucumber, tomato and garlic sauce.' },
    'doner-wrap': { name: 'Veal Döner', description: 'Veal off the spit, vegetables, fries and hot sauce.' },
    'khachapuri-adjar': { name: 'Adjarian Khachapuri', description: 'A dough boat with sulguni cheese, egg and butter.' },
    'khachapuri-imereti': { name: 'Imeretian Khachapuri', description: 'A round flatbread with stretchy cheese inside.' },
    samsa: { name: 'Beef Samsa', description: 'Flaky pastry, chopped beef, onion and sesame. 2 pieces.' },
    samosa: { name: 'Vegetable Samosas', description: 'Crisp triangles with potato and peas. 4 pieces.' },
    pirozhki: { name: 'Potato Pirozhki', description: 'Baked, with fried onion and dill. 3 pieces.' },
    pretzel: { name: 'Bavarian Pretzels', description: 'Coarse salt and a soft middle. 2 pieces.' },
    'puff-spinach': { name: 'Spinach Puff', description: 'Spinach, sun-dried tomatoes and feta in puff pastry.' },
    borek: { name: 'Cheese Börek', description: 'Coiled pies made of thin pastry. 4 pieces.' },
  } as Record<ProductId, { name: string; description: string }>,

  catering: {
    script: 'parties and offices',
    title: 'We feed big groups',
    text: 'We will put together pizza, kebabs and bakes for your number of guests. Call a day ahead and everything arrives hot and on time.',
    call: 'Call to order',
  },

  subscribe: {
    title: 'Subscribe and hear about new dishes first',
    text: 'Once a week: what is new in the oven and current discounts.',
    email: 'Email',
    placeholder: 'Your email',
    button: 'Subscribe',
    done: 'Thank you! This is a demo site, so your address was not sent anywhere.',
  },

  footer: {
    about: 'Pizza, kebabs and savoury bakes. Cooked after you order.',
    menu: 'Menu',
    pages: 'Pages',
    delivery: 'Delivery & payment',
    deliveryPrice: (price: string) => `Delivery ${price}`,
    freeFrom: (price: string) => `Free from ${price}`,
    pickup: 'Pickup is free',
    payment: 'Cash or card on receipt',
    contacts: 'Contacts',
    address: '1 Pekarnaya St.',
    note: 'Demo site: the name, address, phone number and prices are made up, and orders are not sent anywhere. Photos: Pexels.',
  },

  contacts: { script: 'we are close by' },

  floating: {
    call: 'Call us',
    promoLabel: 'Offer',
    promo: (price: string) => `Free delivery on orders from ${price}`,
    hide: 'Hide offer',
  },

  toast: {
    added: (name: string) => `Added to cart: ${name}`,
    limit: (max: number) => `Maximum ${max} of one item`,
  },

  cart: {
    title: 'Cart',
    checkout: 'Checkout',
    accepted: 'Order received',
    back: 'Back to cart',
    close: 'Close cart',
    thanks: (name: string, num: number, total: string) => `Thank you, ${name}! Order no. ${num}, ${total}.`,
    demo: 'This is a demo site: the order was not sent and nobody will cook it.',
    ok: 'OK',
    empty: 'Nothing here yet. Time to pick something hot.',
    toMenu: 'Go to the menu',
    missing: (price: string) => `${price} more for free delivery`,
    free: 'Delivery is free',
    progress: 'Progress to free delivery',
    less: (name: string) => `Fewer: ${name}`,
    more: (name: string) => `More: ${name}`,
    remove: (name: string) => `Remove: ${name}`,
    items: 'Dishes',
    delivery: 'Delivery',
    deliveryFree: 'free',
    total: 'Total',
    order: 'Check out',
  },

  checkout: {
    method: 'How to get it',
    delivery: 'Delivery',
    pickup: 'Pickup',
    name: 'Name',
    phone: 'Phone',
    address: 'Address',
    comment: 'Comment (optional)',
    errors: {
      name: 'Tell us what to call you',
      phone: 'Check the number: some digits are missing',
      address: 'Enter the street and house number',
    },
    submit: (total: string) => `Place order: ${total}`,
  },
};

export type Dictionary = typeof en;

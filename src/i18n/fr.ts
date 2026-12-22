import type { Dictionary } from './en';
import { money } from './money';

export const fr: Dictionary = {
  meta: {
    title: 'Ember & Dough — pizzas, kebabs et feuilletés salés livrés',
    description: 'Pizza au feu de bois, kebabs au charbon, shawarma, khatchapouri, samsa et autres fournées salées. Choisissez vos plats et faites-vous livrer.',
  },
  brand: { name: 'Ember&Dough', sub: 'boulangerie chaude', home: 'Ember and Dough — retour à l’accueil' },

  ...money('fr-FR', 'EUR'),
  weight: (grams) => `${grams} g`,
  sizes: { s: '25 cm', m: '30 cm', l: '40 cm' },
  badges: { new: 'Nouveau', hit: 'Populaire', spicy: 'Épicé', veggie: 'Sans viande' },
  hours: 'Tous les jours 10:00 – 23:00',

  skipToContent: 'Aller au contenu',
  header: {
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    menu: 'Carte',
    sections: 'Rubriques de la carte',
    search: 'Chercher dans la carte',
    language: 'Langue du site',
    new: 'Nouveautés',
    about: 'À propos',
    catering: 'Traiteur',
    contacts: 'Livraison et contact',
    favorites: (count) => `Favoris : ${count}`,
    cart: (count) => `Panier : ${count} ${count < 2 ? 'article' : 'articles'}`,
  },

  hero: {
    script: 'Tout chaud',
    title: 'Pizzas, kebabs et fournées salées à prix savoureux',
    lead: 'Nous pétrissons notre pâte, allumons les braises dès le matin et cuisinons après votre commande.',
    order: 'Commander',
    pizzaAlt: 'Pizza pepperoni vue de dessus',
    kebabAlt: 'Kebabs en brochettes',
    tagScript: 'à l’instant',
    tag: 'sorti du four',
  },
  heat: {
    script: 'la chaleur de notre four',
    title: 'À 450 degrés, la pizza est prête en quatre-vingt-dix secondes',
    text: 'Le bord gonfle et dore, le centre reste moelleux. Faites-vous livrer ou venez la chercher brûlante, au pied du four.',
  },
  values: { title: 'La pâte, le feu et le juste prix', script: 'ce qui compte pour nous' },

  categoriesTitle: 'Catégories',
  choose: 'Choisir',
  categories: {
    pizza: { title: 'Pizzas', tagline: 'au feu de bois', note: 'La pâte repose 48 heures et cuit en 90 secondes' },
    kebab: { title: 'Kebabs', tagline: 'sortis des braises', note: 'Marinés la veille, grillés à la commande' },
    shawarma: { title: 'Shawarma', tagline: 'copieux et rapide', note: 'Lavash fin, viande juteuse et sauces maison' },
    bakery: { title: 'Fournil', tagline: 'salé et chaud', note: 'Khatchapouri, samsa, petits pâtés, bretzels et feuilletés' },
  },

  story: {
    script: 'notre façon de faire',
    title: 'Un savoir-faire éprouvé par le feu',
    chapters: [
      {
        title: 'Une pâte qu’on laisse dormir',
        text: [
          'Farine, eau, sel et très peu de levure, puis deux jours de repos au frais.',
          'La pâte devient légère, parfumée et ne pèse pas après le dîner.',
        ],
        alt: 'Un boulanger lance la pâte près du four',
      },
      {
        title: 'Un vrai feu, pas du réchauffé',
        text: ['Pizzas et khatchapouri cuisent au feu de bois, les kebabs grillent au charbon. Rien n’attend sous une lampe chauffante.'],
        alt: 'Une pizza enfournée dans un four à bois',
      },
      {
        title: 'Des prix justes, sans intermédiaires',
        text: ['Pâte et sauces sont faites maison, légumes et viande viennent de fournisseurs réguliers. Moins de maillons, moins de marge.'],
        alt: 'Un cuisinier découpe la viande à la broche',
      },
    ],
  },

  novelties: { script: 'Découvertes chaudes', title: 'Nouveautés et succès du quotidien' },

  menu: {
    script: 'faites votre choix',
    title: 'Notre carte',
    all: 'Toute la carte',
    favorites: 'Favoris',
    category: 'Catégorie',
    search: 'Chercher dans la carte',
    placeholder: 'Ex. : fromage, poulet…',
    found: (count) => `Plats trouvés : ${count}`,
    noFavorites: 'Les plats marqués d’un cœur apparaîtront ici.',
    nothing: 'Rien trouvé. Essayez un autre mot.',
    showAll: 'Voir toute la carte',
  },

  card: {
    addFavorite: (name) => `Ajouter aux favoris : ${name}`,
    size: (name) => `Taille : ${name}`,
    add: 'Ajouter',
  },

  products: {
    margherita: { name: 'Margherita', description: 'Sauce tomate, mozzarella, basilic frais et huile d’olive.' },
    pepperoni: { name: 'Pepperoni', description: 'Beaucoup de pepperoni, mozzarella et sauce tomate relevée.' },
    'four-cheese': { name: 'Quatre fromages', description: 'Mozzarella, bleu, parmesan et cheddar sur base crème.' },
    veggie: { name: 'Potagère', description: 'Courgette, champignons, olives, oignon et herbes.' },
    rucola: { name: 'Roquette', description: 'Tomates cerises, champignons, jalapeño et roquette fraîche à foison.' },
    lula: { name: 'Lula kebab de bœuf', description: 'Bœuf haché, oignon et cumin, servi avec du lavash.' },
    shashlik: { name: 'Chachlik aux légumes', description: 'Porc en brochette avec poivron, oignon et courgette.' },
    skewers: { name: 'Brochettes de poulet', description: 'Cuisse marinée au yaourt, paprika et ail.' },
    'shawarma-chicken': { name: 'Shawarma au poulet', description: 'Poulet grillé, chou, concombre, tomate et sauce à l’ail.' },
    'doner-wrap': { name: 'Döner de veau', description: 'Veau à la broche, légumes, frites et sauce piquante.' },
    'khachapuri-adjar': { name: 'Khatchapouri adjare', description: 'Barque de pâte au fromage soulgouni, œuf et beurre.' },
    'khachapuri-imereti': { name: 'Khatchapouri iméréthien', description: 'Galette ronde au fromage filant.' },
    samsa: { name: 'Samsa au bœuf', description: 'Pâte feuilletée, bœuf haché, oignon et sésame. 2 pièces.' },
    samosa: { name: 'Samoussas aux légumes', description: 'Triangles croustillants, pommes de terre et petits pois. 4 pièces.' },
    pirozhki: { name: 'Pirojki aux pommes de terre', description: 'Cuits au four, oignon frit et aneth. 3 pièces.' },
    pretzel: { name: 'Bretzels bavarois', description: 'Gros sel et cœur moelleux. 2 pièces.' },
    'puff-spinach': { name: 'Feuilleté aux épinards', description: 'Épinards, tomates séchées et feta en pâte feuilletée.' },
    borek: { name: 'Börek au fromage', description: 'Rouleaux de pâte fine. 4 pièces.' },
  },

  catering: {
    script: 'fête ou bureau',
    title: 'Nous régalons les grandes tablées',
    text: 'Nous composons pizzas, kebabs et fournées selon le nombre d’invités. Appelez la veille, tout arrive chaud et à l’heure.',
    call: 'Appeler et commander',
  },

  subscribe: {
    title: 'Abonnez-vous et découvrez les nouveautés en premier',
    text: 'Une fois par semaine : les nouveautés du four et les remises en cours.',
    email: 'E-mail',
    placeholder: 'Votre e-mail',
    button: 'S’abonner',
    done: 'Merci ! Ceci est un site de démonstration, votre adresse n’a pas été envoyée.',
  },

  footer: {
    about: 'Pizzas, kebabs et fournées salées, préparés à la commande.',
    menu: 'Carte',
    pages: 'Pages',
    delivery: 'Livraison et paiement',
    deliveryPrice: (price) => `Livraison ${price}`,
    freeFrom: (price) => `Offerte dès ${price}`,
    pickup: 'Retrait gratuit',
    payment: 'Espèces ou carte à la réception',
    contacts: 'Contact',
    address: '1, rue Pekarnaya',
    note: 'Site de démonstration : le nom, l’adresse, le téléphone et les prix sont fictifs, aucune commande n’est envoyée. Photos : Pexels.',
  },

  contacts: { script: 'tout près de vous' },

  floating: {
    call: 'Appelez-nous',
    promoLabel: 'Offre',
    promo: (price) => `Livraison offerte dès ${price}`,
    hide: 'Masquer l’offre',
  },

  toast: {
    added: (name) => `Ajouté au panier : ${name}`,
    limit: (max) => `${max} pièces maximum par article`,
  },

  cart: {
    title: 'Panier',
    checkout: 'Validation',
    accepted: 'Commande reçue',
    back: 'Retour au panier',
    close: 'Fermer le panier',
    thanks: (name, num, total) => `Merci, ${name} ! Commande n° ${num}, ${total}.`,
    demo: 'Ceci est un site de démonstration : la commande n’a pas été envoyée et ne sera pas préparée.',
    ok: 'OK',
    empty: 'Encore vide. C’est le moment de choisir quelque chose de chaud.',
    toMenu: 'Voir la carte',
    missing: (price) => `Plus que ${price} pour la livraison offerte`,
    free: 'Livraison offerte',
    progress: 'Progression vers la livraison offerte',
    less: (name) => `Moins : ${name}`,
    more: (name) => `Plus : ${name}`,
    remove: (name) => `Retirer : ${name}`,
    items: 'Plats',
    delivery: 'Livraison',
    deliveryFree: 'offerte',
    total: 'Total',
    order: 'Commander',
  },

  checkout: {
    method: 'Mode de réception',
    delivery: 'Livraison',
    pickup: 'Retrait',
    name: 'Nom',
    phone: 'Téléphone',
    address: 'Adresse',
    comment: 'Commentaire (facultatif)',
    errors: {
      name: 'Indiquez comment vous appeler',
      phone: 'Vérifiez le numéro : il manque des chiffres',
      address: 'Indiquez la rue et le numéro',
    },
    submit: (total) => `Commander : ${total}`,
  },
};

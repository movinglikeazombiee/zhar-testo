import type { Dictionary } from './en';
import { money } from './money';

export const de: Dictionary = {
  meta: {
    title: 'Ember & Dough — Pizza, Kebab und herzhaftes Gebäck mit Lieferung',
    description: 'Pizza aus dem Holzofen, Kebab vom Grill, Shawarma, Chatschapuri, Samsa und anderes herzhaftes Gebäck. Gerichte wählen und liefern lassen.',
  },
  brand: { name: 'Ember&Dough', sub: 'heiße Bäckerei', home: 'Ember and Dough — zur Startseite' },

  ...money('de-DE', 'EUR'),
  weight: (grams) => `${grams} g`,
  sizes: { s: '25 cm', m: '30 cm', l: '40 cm' },
  badges: { new: 'Neu', hit: 'Beliebt', spicy: 'Scharf', veggie: 'Ohne Fleisch' },
  hours: 'Täglich 10:00 – 23:00',

  skipToContent: 'Zum Inhalt',
  header: {
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    menu: 'Speisekarte',
    sections: 'Bereiche der Speisekarte',
    search: 'Speisekarte durchsuchen',
    language: 'Sprache der Website',
    new: 'Neues',
    about: 'Über uns',
    catering: 'Catering',
    contacts: 'Lieferung & Kontakt',
    favorites: (count) => `Favoriten: ${count}`,
    cart: (count) => `Warenkorb: ${count} Artikel`,
  },

  hero: {
    script: 'Ofenfrisch',
    title: 'Beste Pizza, Kebabs und herzhaftes Gebäck zum leckeren Preis',
    lead: 'Den Teig machen wir selbst, die Kohlen glühen ab morgens, gekocht wird erst nach deiner Bestellung.',
    order: 'Jetzt bestellen',
    pizzaAlt: 'Pepperoni-Pizza von oben',
    kebabAlt: 'Kebabs am Spieß',
    tagScript: 'gerade',
    tag: 'aus dem Ofen',
  },
  heat: {
    script: 'die Glut unseres Ofens',
    title: 'Bei 450 Grad ist die Pizza in neunzig Sekunden fertig',
    text: 'So wird der Rand luftig mit Röstflecken und die Mitte saftig. Lass liefern oder hol sie heiß direkt am Ofen ab.',
  },
  values: { title: 'Teig, Feuer und ein fairer Preis', script: 'das ist uns wichtig' },

  categoriesTitle: 'Kategorien',
  choose: 'Auswählen',
  categories: {
    pizza: { title: 'Pizza', tagline: 'aus dem Holzofen', note: 'Der Teig ruht 48 Stunden und backt neunzig Sekunden' },
    kebab: { title: 'Kebabs', tagline: 'direkt vom Grill', note: 'Über Nacht mariniert, nach deiner Bestellung gegrillt' },
    shawarma: { title: 'Shawarma', tagline: 'schnell und sättigend', note: 'Dünnes Lavash, saftiges Fleisch und eigene Soßen' },
    bakery: { title: 'Gebäck', tagline: 'herzhaft und heiß', note: 'Chatschapuri, Samsa, Piroggen, Brezeln und Blätterteig' },
  },

  story: {
    script: 'so kochen wir',
    title: 'Handwerk, vom Feuer geprüft',
    chapters: [
      {
        title: 'Teig, der schlafen darf',
        text: [
          'Wir mischen Mehl, Wasser, Salz und nur wenig Hefe und lassen den Teig dann zwei Tage kalt ruhen.',
          'So wird er leicht, aromatisch und liegt nach dem Essen nicht schwer im Magen.',
        ],
        alt: 'Ein Bäcker wirft am Ofen den Teig in die Luft',
      },
      {
        title: 'Echtes Feuer statt Aufwärmen',
        text: ['Pizza und Chatschapuri backen im Holzofen, Kebabs grillen über Holzkohle. Nichts wartet unter der Wärmelampe.'],
        alt: 'Eine Pizza kommt in den Holzofen',
      },
      {
        title: 'Faire Preise ohne Zwischenhändler',
        text: ['Teig und Soßen machen wir selbst, Gemüse und Fleisch kommen von festen Lieferanten. Weniger Glieder, weniger Aufschlag.'],
        alt: 'Ein Koch schneidet Fleisch vom Spieß',
      },
    ],
  },

  novelties: { script: 'Heiße Entdeckungen', title: 'Neues und Beliebtes für jeden Tag' },

  menu: {
    script: 'such dir was aus',
    title: 'Unsere Speisekarte',
    all: 'Alles',
    favorites: 'Favoriten',
    category: 'Kategorie',
    search: 'Speisekarte durchsuchen',
    placeholder: 'Suche: Käse, Hähnchen…',
    found: (count) => `Gefundene Gerichte: ${count}`,
    noFavorites: 'Gerichte mit Herz erscheinen hier.',
    nothing: 'Nichts gefunden. Versuch ein anderes Wort.',
    showAll: 'Ganze Speisekarte zeigen',
  },

  card: {
    addFavorite: (name) => `Zu Favoriten: ${name}`,
    size: (name) => `Größe: ${name}`,
    add: 'Hinzufügen',
  },

  products: {
    margherita: { name: 'Margherita', description: 'Tomatensoße, Mozzarella, frisches Basilikum und Olivenöl.' },
    pepperoni: { name: 'Pepperoni', description: 'Viel Pepperoni, Mozzarella und würzige Tomatensoße.' },
    'four-cheese': { name: 'Vier Käse', description: 'Mozzarella, Blauschimmelkäse, Parmesan und Cheddar auf Sahnebasis.' },
    veggie: { name: 'Gartenpizza', description: 'Zucchini, Champignons, Oliven, Zwiebeln und Kräuter.' },
    rucola: { name: 'Rucola', description: 'Kirschtomaten, Pilze, Jalapeño und viel frischer Rucola.' },
    lula: { name: 'Rinder-Lula-Kebab', description: 'Gehacktes Rind mit Zwiebel und Kreuzkümmel, mit Lavash.' },
    shashlik: { name: 'Schaschlik mit Gemüse', description: 'Schwein am Spieß mit Paprika, Zwiebel und Zucchini.' },
    skewers: { name: 'Hähnchenspieße', description: 'Keule in Joghurtmarinade mit Paprika und Knoblauch.' },
    'shawarma-chicken': { name: 'Hähnchen-Shawarma', description: 'Grillhähnchen, Kohl, Gurke, Tomate und Knoblauchsoße.' },
    'doner-wrap': { name: 'Kalbs-Döner', description: 'Kalb vom Spieß, Gemüse, Pommes und scharfe Soße.' },
    'khachapuri-adjar': { name: 'Adscharisches Chatschapuri', description: 'Teigschiffchen mit Sulguni-Käse, Ei und Butter.' },
    'khachapuri-imereti': { name: 'Imeretisches Chatschapuri', description: 'Rundes Fladenbrot mit zart ziehendem Käse.' },
    samsa: { name: 'Samsa mit Rind', description: 'Blätterteig, gehacktes Fleisch, Zwiebel und Sesam. 2 Stück.' },
    samosa: { name: 'Gemüse-Samosas', description: 'Knusprige Dreiecke mit Kartoffeln und Erbsen. 4 Stück.' },
    pirozhki: { name: 'Kartoffel-Piroggen', description: 'Gebacken, mit Röstzwiebeln und Dill. 3 Stück.' },
    pretzel: { name: 'Bayerische Brezeln', description: 'Grobes Salz und weiche Mitte. 2 Stück.' },
    'puff-spinach': { name: 'Spinat-Blätterteigtasche', description: 'Spinat, getrocknete Tomaten und Feta in Blätterteig.' },
    borek: { name: 'Börek mit Käse', description: 'Gerollte Teilchen aus dünnem Teig. 4 Stück.' },
  },

  catering: {
    script: 'Feier oder Büro',
    title: 'Wir machen große Runden satt',
    text: 'Wir stellen Pizza, Kebabs und Gebäck passend zur Gästezahl zusammen. Ruf einen Tag vorher an, alles kommt heiß und pünktlich.',
    call: 'Anrufen und bestellen',
  },

  subscribe: {
    title: 'Abonniere und erfahre Neues zuerst',
    text: 'Einmal pro Woche: was neu aus dem Ofen kommt und welche Rabatte gelten.',
    email: 'E-Mail',
    placeholder: 'Deine E-Mail',
    button: 'Abonnieren',
    done: 'Danke! Dies ist eine Demoseite, deine Adresse wurde nicht gesendet.',
  },

  footer: {
    about: 'Pizza, Kebabs und herzhaftes Gebäck. Zubereitet nach deiner Bestellung.',
    menu: 'Speisekarte',
    pages: 'Seiten',
    delivery: 'Lieferung & Zahlung',
    deliveryPrice: (price) => `Lieferung ${price}`,
    freeFrom: (price) => `Kostenlos ab ${price}`,
    pickup: 'Abholung kostenlos',
    payment: 'Bar oder mit Karte bei Erhalt',
    contacts: 'Kontakt',
    address: 'Pekarnaya-Straße 1',
    note: 'Demoseite: Name, Adresse, Telefon und Preise sind erfunden, Bestellungen werden nicht versendet. Fotos: Pexels.',
  },

  contacts: { script: 'ganz in der Nähe' },

  floating: {
    call: 'Ruf uns an',
    promoLabel: 'Angebot',
    promo: (price) => `Gratis Lieferung ab ${price}`,
    hide: 'Angebot ausblenden',
  },

  toast: {
    added: (name) => `Im Warenkorb: ${name}`,
    limit: (max) => `Maximal ${max} Stück pro Artikel`,
  },

  cart: {
    title: 'Warenkorb',
    checkout: 'Kasse',
    accepted: 'Bestellung erhalten',
    back: 'Zurück zum Warenkorb',
    close: 'Warenkorb schließen',
    thanks: (name, num, total) => `Danke, ${name}! Bestellung Nr. ${num}, ${total}.`,
    demo: 'Dies ist eine Demoseite: Die Bestellung wurde nicht gesendet und wird nicht zubereitet.',
    ok: 'OK',
    empty: 'Noch leer. Zeit, etwas Heißes auszusuchen.',
    toMenu: 'Zur Speisekarte',
    missing: (price) => `Noch ${price} bis zur Gratislieferung`,
    free: 'Lieferung kostenlos',
    progress: 'Fortschritt zur Gratislieferung',
    less: (name) => `Weniger: ${name}`,
    more: (name) => `Mehr: ${name}`,
    remove: (name) => `Entfernen: ${name}`,
    items: 'Gerichte',
    delivery: 'Lieferung',
    deliveryFree: 'kostenlos',
    total: 'Gesamt',
    order: 'Zur Kasse',
  },

  checkout: {
    method: 'Wie möchtest du es bekommen?',
    delivery: 'Lieferung',
    pickup: 'Abholung',
    name: 'Name',
    phone: 'Telefon',
    address: 'Adresse',
    comment: 'Kommentar (optional)',
    errors: {
      name: 'Wie dürfen wir dich nennen?',
      phone: 'Bitte Nummer prüfen: Ziffern fehlen',
      address: 'Straße und Hausnummer angeben',
    },
    submit: (total) => `Bestellen: ${total}`,
  },
};

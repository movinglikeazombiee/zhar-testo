import type { Dictionary } from './en';
import { money } from './money';

const plural = new Intl.PluralRules('pl-PL');
const itemForms: Partial<Record<Intl.LDMLPluralRule, string>> = { one: 'produkt', few: 'produkty' };

export const pl: Dictionary = {
  meta: {
    title: 'Ember & Dough — pizza, kebaby i wytrawne wypieki z dostawą',
    description: 'Pizza z pieca opalanego drewnem, kebaby z węgla, shawarma, chaczapuri, samsa i inne wytrawne wypieki. Wybierz dania i zamów dostawę.',
  },
  brand: { name: 'Ember&Dough', sub: 'gorąca piekarnia', home: 'Ember and Dough — na początek' },

  ...money('pl-PL', 'PLN'),
  weight: (grams) => `${grams} g`,
  sizes: { s: '25 cm', m: '30 cm', l: '40 cm' },
  badges: { new: 'Nowość', hit: 'Hit', spicy: 'Ostre', veggie: 'Bez mięsa' },
  hours: 'Codziennie 10:00 – 23:00',

  skipToContent: 'Przejdź do treści',
  header: {
    openMenu: 'Otwórz menu',
    closeMenu: 'Zamknij menu',
    menu: 'Menu',
    sections: 'Działy menu',
    search: 'Szukaj w menu',
    language: 'Język strony',
    new: 'Nowości',
    about: 'O nas',
    catering: 'Catering',
    contacts: 'Dostawa i kontakt',
    favorites: (count) => `Ulubione: ${count}`,
    cart: (count) => `Koszyk: ${count} ${itemForms[plural.select(count)] ?? 'produktów'}`,
  },

  hero: {
    script: 'Prosto z pieca',
    title: 'Najlepsza pizza, kebaby i wytrawne wypieki w smacznej cenie',
    lead: 'Sami wyrabiamy ciasto, od rana rozpalamy węgle i gotujemy dopiero po Twoim zamówieniu.',
    order: 'Zamów',
    pizzaAlt: 'Pizza pepperoni widziana z góry',
    kebabAlt: 'Kebaby na szpadkach',
    tagScript: 'przed chwilą',
    tag: 'z pieca',
  },
  heat: {
    script: 'żar naszego pieca',
    title: 'W 450 stopniach pizza jest gotowa w półtorej minuty',
    text: 'Dzięki temu brzegi są puszyste i przypieczone, a środek soczysty. Zamów z dostawą albo odbierz gorącą prosto od pieca.',
  },
  values: { title: 'Ciasto, ogień i uczciwa cena', script: 'to dla nas ważne' },

  categoriesTitle: 'Kategorie',
  choose: 'Wybierz',
  categories: {
    pizza: { title: 'Pizza', tagline: 'z pieca na drewno', note: 'Ciasto dojrzewa 48 godzin, piecze się półtorej minuty' },
    kebab: { title: 'Kebaby', tagline: 'prosto z węgli', note: 'Marynujemy od wieczora, grillujemy po zamówieniu' },
    shawarma: { title: 'Shawarma', tagline: 'sycąco i szybko', note: 'Cienki lawasz, soczyste mięso i nasze sosy' },
    bakery: { title: 'Wypieki', tagline: 'wytrawne i gorące', note: 'Chaczapuri, samsa, pierożki, precle i ciasto francuskie' },
  },

  story: {
    script: 'jak gotujemy',
    title: 'Rzemiosło sprawdzone ogniem',
    chapters: [
      {
        title: 'Ciasto, któremu dajemy pospać',
        text: [
          'Mieszamy mąkę, wodę, sól i odrobinę drożdży, a potem przez dwie doby trzymamy ciasto w chłodzie.',
          'Jest lekkie, pachnące i nie ciąży po kolacji.',
        ],
        alt: 'Piekarz podrzuca ciasto przy piecu',
      },
      {
        title: 'Prawdziwy ogień, nie odgrzewanie',
        text: ['Pizzę i chaczapuri pieczemy w piecu na drewno, kebaby na węglu. Nic nie czeka pod lampą.'],
        alt: 'Pizza trafia do pieca na drewno',
      },
      {
        title: 'Uczciwa cena bez pośredników',
        text: ['Ciasto i sosy robimy sami, warzywa i mięso bierzemy od stałych dostawców. Mniej ogniw, mniejsza marża.'],
        alt: 'Kucharz kroi mięso z rożna',
      },
    ],
  },

  novelties: { script: 'Gorące odkrycia', title: 'Nowości i hity na każdy dzień' },

  menu: {
    script: 'wybierz, co lubisz',
    title: 'Nasze menu',
    all: 'Całe menu',
    favorites: 'Ulubione',
    category: 'Kategoria',
    search: 'Szukaj w menu',
    placeholder: 'Szukaj: ser, kurczak…',
    found: (count) => `Znalezione dania: ${count}`,
    noFavorites: 'Tu pojawią się dania oznaczone serduszkiem.',
    nothing: 'Nic nie znaleziono. Spróbuj innego słowa.',
    showAll: 'Pokaż całe menu',
  },

  card: {
    addFavorite: (name) => `Do ulubionych: ${name}`,
    size: (name) => `Rozmiar: ${name}`,
    add: 'Dodaj',
  },

  products: {
    margherita: { name: 'Margherita', description: 'Sos pomidorowy, mozzarella, świeża bazylia i oliwa.' },
    pepperoni: { name: 'Pepperoni', description: 'Dużo pepperoni, mozzarella i wyrazisty sos pomidorowy.' },
    'four-cheese': { name: 'Cztery sery', description: 'Mozzarella, ser pleśniowy, parmezan i cheddar na śmietanowym spodzie.' },
    veggie: { name: 'Ogrodowa', description: 'Cukinia, pieczarki, oliwki, cebula i zioła.' },
    rucola: { name: 'Z rukolą', description: 'Pomidorki koktajlowe, grzyby, jalapeño i mnóstwo świeżej rukoli.' },
    lula: { name: 'Lula kebab wołowy', description: 'Siekana wołowina z cebulą i kuminem, podawana z lawaszem.' },
    shashlik: { name: 'Szaszłyk z warzywami', description: 'Wieprzowina na szpadzie z papryką, cebulą i cukinią.' },
    skewers: { name: 'Szaszłyki z kurczaka', description: 'Udko w marynacie jogurtowej z papryką i czosnkiem.' },
    'shawarma-chicken': { name: 'Shawarma z kurczakiem', description: 'Kurczak z grilla, kapusta, ogórek, pomidor i sos czosnkowy.' },
    'doner-wrap': { name: 'Döner z cielęciną', description: 'Cielęcina z rożna, warzywa, frytki i ostry sos.' },
    'khachapuri-adjar': { name: 'Chaczapuri adżarskie', description: 'Łódeczka z ciasta z serem sulguni, jajkiem i masłem.' },
    'khachapuri-imereti': { name: 'Chaczapuri imeretyńskie', description: 'Okrągły placek z ciągnącym się serem.' },
    samsa: { name: 'Samsa z wołowiną', description: 'Ciasto francuskie, siekane mięso, cebula i sezam. 2 sztuki.' },
    samosa: { name: 'Samosy warzywne', description: 'Chrupiące trójkąty z ziemniakami i groszkiem. 4 sztuki.' },
    pirozhki: { name: 'Pierożki z ziemniakami', description: 'Pieczone, ze smażoną cebulą i koperkiem. 3 sztuki.' },
    pretzel: { name: 'Precle bawarskie', description: 'Gruba sól i miękki środek. 2 sztuki.' },
    'puff-spinach': { name: 'Ciastko francuskie ze szpinakiem', description: 'Szpinak, suszone pomidory i feta w cieście francuskim.' },
    borek: { name: 'Börek z serem', description: 'Zwijane paszteciki z cienkiego ciasta. 4 sztuki.' },
  },

  catering: {
    script: 'impreza lub biuro',
    title: 'Nakarmimy dużą ekipę',
    text: 'Skomponujemy zestaw pizzy, kebabów i wypieków pod liczbę gości. Zadzwoń dzień wcześniej, a wszystko dotrze gorące i na czas.',
    call: 'Zadzwoń i zamów',
  },

  subscribe: {
    title: 'Zapisz się i poznawaj nowości jako pierwszy',
    text: 'Raz w tygodniu: co nowego w piecu i jakie są zniżki.',
    email: 'E-mail',
    placeholder: 'Twój e-mail',
    button: 'Zapisz się',
    done: 'Dziękujemy! To strona demonstracyjna, adres nigdzie nie został wysłany.',
  },

  footer: {
    about: 'Pizza, kebaby i wytrawne wypieki. Robimy je po zamówieniu.',
    menu: 'Menu',
    pages: 'Strony',
    delivery: 'Dostawa i płatność',
    deliveryPrice: (price) => `Dostawa ${price}`,
    freeFrom: (price) => `Gratis od ${price}`,
    pickup: 'Odbiór osobisty gratis',
    payment: 'Gotówką lub kartą przy odbiorze',
    contacts: 'Kontakt',
    address: 'ul. Piekarnaya 1',
    note: 'Strona demonstracyjna: nazwa, adres, telefon i ceny są zmyślone, zamówienia nigdzie nie trafiają. Zdjęcia: Pexels.',
  },

  contacts: { script: 'jesteśmy blisko' },

  floating: {
    call: 'Zadzwoń do nas',
    promoLabel: 'Promocja',
    promo: (price) => `Darmowa dostawa od ${price}`,
    hide: 'Ukryj promocję',
  },

  toast: {
    added: (name) => `Dodano do koszyka: ${name}`,
    limit: (max) => `Maksymalnie ${max} sztuk jednej pozycji`,
  },

  cart: {
    title: 'Koszyk',
    checkout: 'Zamówienie',
    accepted: 'Zamówienie przyjęte',
    back: 'Wróć do koszyka',
    close: 'Zamknij koszyk',
    thanks: (name, num, total) => `Dziękujemy, ${name}! Zamówienie nr ${num}, ${total}.`,
    demo: 'To strona demonstracyjna: zamówienie nie zostało wysłane i nikt go nie przygotuje.',
    ok: 'OK',
    empty: 'Jeszcze pusto. Czas wybrać coś gorącego.',
    toMenu: 'Przejdź do menu',
    missing: (price) => `Do darmowej dostawy brakuje ${price}`,
    free: 'Darmowa dostawa',
    progress: 'Postęp do darmowej dostawy',
    less: (name) => `Mniej: ${name}`,
    more: (name) => `Więcej: ${name}`,
    remove: (name) => `Usuń: ${name}`,
    items: 'Dania',
    delivery: 'Dostawa',
    deliveryFree: 'gratis',
    total: 'Razem',
    order: 'Zamawiam',
  },

  checkout: {
    method: 'Sposób odbioru',
    delivery: 'Dostawa',
    pickup: 'Odbiór osobisty',
    name: 'Imię',
    phone: 'Telefon',
    address: 'Adres',
    comment: 'Komentarz (opcjonalnie)',
    errors: {
      name: 'Napisz, jak się do Ciebie zwracać',
      phone: 'Sprawdź numer: brakuje cyfr',
      address: 'Podaj ulicę i numer domu',
    },
    submit: (total) => `Zamów: ${total}`,
  },
};

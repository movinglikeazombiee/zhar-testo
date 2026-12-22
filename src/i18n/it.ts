import type { Dictionary } from './en';
import { money } from './money';

export const it: Dictionary = {
  meta: {
    title: 'Ember & Dough — pizza, kebab e salati da forno a domicilio',
    description: 'Pizza nel forno a legna, kebab alla brace, shawarma, khachapuri, samsa e altri salati da forno. Scegli i piatti e ordina a domicilio.',
  },
  brand: { name: 'Ember&Dough', sub: 'forno caldo', home: 'Ember and Dough — torna all’inizio' },

  ...money('it-IT', 'EUR'),
  weight: (grams) => `${grams} g`,
  sizes: { s: '25 cm', m: '30 cm', l: '40 cm' },
  badges: { new: 'Novità', hit: 'Più amato', spicy: 'Piccante', veggie: 'Senza carne' },
  hours: 'Tutti i giorni 10:00 – 23:00',

  skipToContent: 'Vai al contenuto',
  header: {
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    menu: 'Menù',
    sections: 'Sezioni del menù',
    search: 'Cerca nel menù',
    language: 'Lingua del sito',
    new: 'Novità',
    about: 'Chi siamo',
    catering: 'Catering',
    contacts: 'Consegna e contatti',
    favorites: (count) => `Preferiti: ${count}`,
    cart: (count) => `Carrello: ${count} ${count === 1 ? 'articolo' : 'articoli'}`,
  },

  hero: {
    script: 'Appena sfornato',
    title: 'La migliore pizza, kebab e salati da forno a un prezzo gustoso',
    lead: 'Impastiamo noi, accendiamo la brace al mattino e cuciniamo solo dopo il tuo ordine.',
    order: 'Ordina ora',
    pizzaAlt: 'Pizza al salame piccante vista dall’alto',
    kebabAlt: 'Kebab allo spiedo',
    tagScript: 'appena',
    tag: 'sfornata',
  },
  heat: {
    script: 'il calore del nostro forno',
    title: 'A 450 gradi la pizza è pronta in novanta secondi',
    text: 'Così il cornicione è soffice e maculato e il centro resta succoso. Fattela portare o ritirala calda accanto al forno.',
  },
  values: { title: 'Impasto, fuoco e prezzo onesto', script: 'ciò che conta per noi' },

  categoriesTitle: 'Categorie',
  choose: 'Scegli',
  categories: {
    pizza: { title: 'Pizza', tagline: 'dal forno a legna', note: 'L’impasto riposa 48 ore e cuoce in 90 secondi' },
    kebab: { title: 'Kebab', tagline: 'dalla brace', note: 'Marinati dalla sera prima, grigliati su ordinazione' },
    shawarma: { title: 'Shawarma', tagline: 'sazia e veloce', note: 'Lavash sottile, carne succosa e salse nostre' },
    bakery: { title: 'Forno', tagline: 'salato e caldo', note: 'Khachapuri, samsa, fagottini, brezel e sfoglie' },
  },

  story: {
    script: 'come cuciniamo',
    title: 'Un mestiere messo alla prova dal fuoco',
    chapters: [
      {
        title: 'Un impasto lasciato dormire',
        text: [
          'Farina, acqua, sale e pochissimo lievito, poi due giorni di riposo al fresco.',
          'Diventa leggero, profumato e non appesantisce dopo cena.',
        ],
        alt: 'Un pizzaiolo fa volare l’impasto vicino al forno',
      },
      {
        title: 'Fuoco vero, niente di riscaldato',
        text: ['Pizza e khachapuri cuociono nel forno a legna, i kebab sulla brace. Niente aspetta sotto una lampada.'],
        alt: 'Una pizza entra nel forno a legna',
      },
      {
        title: 'Prezzi onesti senza intermediari',
        text: ['Impasto e salse li facciamo noi, verdure e carne arrivano da fornitori fissi. Meno passaggi, meno ricarico.'],
        alt: 'Un cuoco taglia la carne dallo spiedo',
      },
    ],
  },

  novelties: { script: 'Scoperte calde', title: 'Novità e preferiti di ogni giorno' },

  menu: {
    script: 'scegli il tuo gusto',
    title: 'Il nostro menù',
    all: 'Tutto il menù',
    favorites: 'Preferiti',
    category: 'Categoria',
    search: 'Cerca nel menù',
    placeholder: 'Cerca: formaggio, pollo…',
    found: (count) => `Piatti trovati: ${count}`,
    noFavorites: 'Qui compariranno i piatti segnati con il cuore.',
    nothing: 'Nessun risultato. Prova un’altra parola.',
    showAll: 'Mostra tutto il menù',
  },

  card: {
    addFavorite: (name) => `Aggiungi ai preferiti: ${name}`,
    size: (name) => `Dimensione: ${name}`,
    add: 'Aggiungi',
  },

  products: {
    margherita: { name: 'Margherita', description: 'Pomodoro, mozzarella, basilico fresco e olio d’oliva.' },
    pepperoni: { name: 'Diavola', description: 'Tanto salame piccante, mozzarella e pomodoro saporito.' },
    'four-cheese': { name: 'Quattro formaggi', description: 'Mozzarella, erborinato, parmigiano e cheddar su base di panna.' },
    veggie: { name: 'Ortolana', description: 'Zucchine, champignon, olive, cipolla ed erbe.' },
    rucola: { name: 'Rucola', description: 'Pomodorini, funghi, jalapeño e tanta rucola fresca.' },
    lula: { name: 'Lula kebab di manzo', description: 'Manzo macinato con cipolla e cumino, servito con lavash.' },
    shashlik: { name: 'Shashlik con verdure', description: 'Maiale allo spiedo con peperone, cipolla e zucchine.' },
    skewers: { name: 'Spiedini di pollo', description: 'Coscia marinata allo yogurt con paprika e aglio.' },
    'shawarma-chicken': { name: 'Shawarma di pollo', description: 'Pollo grigliato, cavolo, cetriolo, pomodoro e salsa all’aglio.' },
    'doner-wrap': { name: 'Döner di vitello', description: 'Vitello allo spiedo, verdure, patatine e salsa piccante.' },
    'khachapuri-adjar': { name: 'Khachapuri agiaro', description: 'Barchetta di pasta con formaggio sulguni, uovo e burro.' },
    'khachapuri-imereti': { name: 'Khachapuri imeretino', description: 'Focaccia rotonda dal cuore filante.' },
    samsa: { name: 'Samsa di manzo', description: 'Pasta sfoglia, carne tritata, cipolla e sesamo. 2 pezzi.' },
    samosa: { name: 'Samosa di verdure', description: 'Triangoli croccanti con patate e piselli. 4 pezzi.' },
    pirozhki: { name: 'Pirozhki di patate', description: 'Al forno, con cipolla fritta e aneto. 3 pezzi.' },
    pretzel: { name: 'Brezel bavaresi', description: 'Sale grosso e cuore morbido. 2 pezzi.' },
    'puff-spinach': { name: 'Sfoglia agli spinaci', description: 'Spinaci, pomodori secchi e feta in pasta sfoglia.' },
    borek: { name: 'Börek al formaggio', description: 'Rotolini di pasta sottile. 4 pezzi.' },
  },

  catering: {
    script: 'festa o ufficio',
    title: 'Sfamiamo le grandi compagnie',
    text: 'Componiamo pizza, kebab e salati in base al numero degli ospiti. Chiama un giorno prima: arriverà tutto caldo e puntuale.',
    call: 'Chiama e ordina',
  },

  subscribe: {
    title: 'Iscriviti e scopri per primo le novità',
    text: 'Una volta a settimana: cosa c’è di nuovo in forno e quali sconti.',
    email: 'E-mail',
    placeholder: 'La tua e-mail',
    button: 'Iscriviti',
    done: 'Grazie! Questo è un sito dimostrativo: l’indirizzo non è stato inviato.',
  },

  footer: {
    about: 'Pizza, kebab e salati da forno, cucinati dopo l’ordine.',
    menu: 'Menù',
    pages: 'Pagine',
    delivery: 'Consegna e pagamento',
    deliveryPrice: (price) => `Consegna ${price}`,
    freeFrom: (price) => `Gratis da ${price}`,
    pickup: 'Ritiro gratuito',
    payment: 'Contanti o carta alla consegna',
    contacts: 'Contatti',
    address: 'Via Pekarnaya, 1',
    note: 'Sito dimostrativo: nome, indirizzo, telefono e prezzi sono inventati e gli ordini non vengono inviati. Foto: Pexels.',
  },

  contacts: { script: 'a due passi da te' },

  floating: {
    call: 'Chiamaci',
    promoLabel: 'Offerta',
    promo: (price) => `Consegna gratis da ${price}`,
    hide: 'Nascondi l’offerta',
  },

  toast: {
    added: (name) => `Aggiunto al carrello: ${name}`,
    limit: (max) => `Massimo ${max} pezzi per articolo`,
  },

  cart: {
    title: 'Carrello',
    checkout: 'Cassa',
    accepted: 'Ordine ricevuto',
    back: 'Torna al carrello',
    close: 'Chiudi il carrello',
    thanks: (name, num, total) => `Grazie, ${name}! Ordine n. ${num}, ${total}.`,
    demo: 'Questo è un sito dimostrativo: l’ordine non è stato inviato e non verrà preparato.',
    ok: 'OK',
    empty: 'Ancora vuoto. È ora di scegliere qualcosa di caldo.',
    toMenu: 'Vai al menù',
    missing: (price) => `Mancano ${price} alla consegna gratuita`,
    free: 'Consegna gratuita',
    progress: 'Avanzamento verso la consegna gratuita',
    less: (name) => `Meno: ${name}`,
    more: (name) => `Più: ${name}`,
    remove: (name) => `Rimuovi: ${name}`,
    items: 'Piatti',
    delivery: 'Consegna',
    deliveryFree: 'gratis',
    total: 'Totale',
    order: 'Vai alla cassa',
  },

  checkout: {
    method: 'Come riceverlo',
    delivery: 'Consegna',
    pickup: 'Ritiro',
    name: 'Nome',
    phone: 'Telefono',
    address: 'Indirizzo',
    comment: 'Commento (facoltativo)',
    errors: {
      name: 'Dicci come chiamarti',
      phone: 'Controlla il numero: mancano cifre',
      address: 'Indica via e numero civico',
    },
    submit: (total) => `Ordina: ${total}`,
  },
};

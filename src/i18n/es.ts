import type { Dictionary } from './en';
import { money } from './money';

export const es: Dictionary = {
  meta: {
    title: 'Ember & Dough — pizzas, kebabs y masas saladas a domicilio',
    description: 'Pizza al horno de leña, kebabs a la brasa, shawarma, jachapuri, samsa y otras masas saladas. Elige tus platos y pide a domicilio.',
  },
  brand: { name: 'Ember&Dough', sub: 'horno caliente', home: 'Ember and Dough — volver al inicio' },

  ...money('es-ES', 'EUR'),
  weight: (grams) => `${grams} g`,
  sizes: { s: '25 cm', m: '30 cm', l: '40 cm' },
  badges: { new: 'Nuevo', hit: 'Favorito', spicy: 'Picante', veggie: 'Sin carne' },
  hours: 'Todos los días 10:00 – 23:00',

  skipToContent: 'Ir al contenido',
  header: {
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    menu: 'Carta',
    sections: 'Secciones de la carta',
    search: 'Buscar en la carta',
    language: 'Idioma del sitio',
    new: 'Novedades',
    about: 'Nosotros',
    catering: 'Catering',
    contacts: 'Envío y contacto',
    favorites: (count) => `Favoritos: ${count}`,
    cart: (count) => `Carrito: ${count} ${count === 1 ? 'producto' : 'productos'}`,
  },

  hero: {
    script: 'Recién horneado',
    title: 'Las mejores pizzas, kebabs y masas saladas a un precio sabroso',
    lead: 'Hacemos nuestra masa, encendemos las brasas por la mañana y cocinamos cuando haces tu pedido.',
    order: 'Pedir ahora',
    pizzaAlt: 'Pizza de pepperoni vista desde arriba',
    kebabAlt: 'Kebabs en brochetas',
    tagScript: 'recién',
    tag: 'salido del horno',
  },
  heat: {
    script: 'el calor de nuestro horno',
    title: 'A 450 grados la pizza está lista en noventa segundos',
    text: 'Así el borde queda esponjoso y tostado y el centro jugoso. Te la llevamos o la recoges caliente junto al horno.',
  },
  values: { title: 'Masa, fuego y precio justo', script: 'lo que nos importa' },

  categoriesTitle: 'Categorías',
  choose: 'Elegir',
  categories: {
    pizza: { title: 'Pizzas', tagline: 'al horno de leña', note: 'La masa reposa 48 horas y se hornea en 90 segundos' },
    kebab: { title: 'Kebabs', tagline: 'de las brasas', note: 'Marinados desde la víspera, asados al pedir' },
    shawarma: { title: 'Shawarma', tagline: 'rápido y contundente', note: 'Lavash fino, carne jugosa y salsas propias' },
    bakery: { title: 'Horneados', tagline: 'salados y calientes', note: 'Jachapuri, samsa, empanadillas, pretzels y hojaldres' },
  },

  story: {
    script: 'cómo cocinamos',
    title: 'Oficio probado por el fuego',
    chapters: [
      {
        title: 'Una masa a la que dejamos dormir',
        text: [
          'Mezclamos harina, agua, sal y muy poca levadura, y la dejamos dos días en frío.',
          'Queda ligera, aromática y no pesa después de cenar.',
        ],
        alt: 'Un panadero lanza la masa junto al horno',
      },
      {
        title: 'Fuego de verdad, nada recalentado',
        text: ['Las pizzas y el jachapuri van al horno de leña y los kebabs a la brasa. Nada espera bajo una lámpara.'],
        alt: 'Una pizza entra en el horno de leña',
      },
      {
        title: 'Precio justo sin intermediarios',
        text: ['La masa y las salsas son nuestras; la verdura y la carne, de proveedores fijos. Menos eslabones, menos margen.'],
        alt: 'Un cocinero corta carne del asador',
      },
    ],
  },

  novelties: { script: 'Hallazgos calientes', title: 'Novedades y favoritos para cada día' },

  menu: {
    script: 'elige a tu gusto',
    title: 'Nuestra carta',
    all: 'Toda la carta',
    favorites: 'Favoritos',
    category: 'Categoría',
    search: 'Buscar en la carta',
    placeholder: 'Busca: queso, pollo…',
    found: (count) => `Platos encontrados: ${count}`,
    noFavorites: 'Aquí aparecerán los platos marcados con un corazón.',
    nothing: 'No hay resultados. Prueba otra palabra.',
    showAll: 'Ver toda la carta',
  },

  card: {
    addFavorite: (name) => `Añadir a favoritos: ${name}`,
    size: (name) => `Tamaño: ${name}`,
    add: 'Añadir',
  },

  products: {
    margherita: { name: 'Margarita', description: 'Salsa de tomate, mozzarella, albahaca fresca y aceite de oliva.' },
    pepperoni: { name: 'Pepperoni', description: 'Mucho pepperoni, mozzarella y salsa de tomate sabrosa.' },
    'four-cheese': { name: 'Cuatro quesos', description: 'Mozzarella, queso azul, parmesano y cheddar sobre base de nata.' },
    veggie: { name: 'Huertana', description: 'Calabacín, champiñones, aceitunas, cebolla y hierbas.' },
    rucola: { name: 'Rúcula', description: 'Tomates cherry, setas, jalapeño y un montón de rúcula fresca.' },
    lula: { name: 'Lula kebab de ternera', description: 'Carne picada con cebolla y comino, servida con lavash.' },
    shashlik: { name: 'Shashlik con verduras', description: 'Cerdo en brocheta con pimiento, cebolla y calabacín.' },
    skewers: { name: 'Brochetas de pollo', description: 'Muslo en marinada de yogur con pimentón y ajo.' },
    'shawarma-chicken': { name: 'Shawarma de pollo', description: 'Pollo a la parrilla, col, pepino, tomate y salsa de ajo.' },
    'doner-wrap': { name: 'Döner de ternera', description: 'Ternera del asador, verduras, patatas fritas y salsa picante.' },
    'khachapuri-adjar': { name: 'Jachapuri adjario', description: 'Barquita de masa con queso suluguni, huevo y mantequilla.' },
    'khachapuri-imereti': { name: 'Jachapuri imeretio', description: 'Torta redonda con queso fundente.' },
    samsa: { name: 'Samsa de ternera', description: 'Hojaldre, carne picada, cebolla y sésamo. 2 unidades.' },
    samosa: { name: 'Samosas de verduras', description: 'Triángulos crujientes de patata y guisantes. 4 unidades.' },
    pirozhki: { name: 'Pirozhki de patata', description: 'Horneados, con cebolla frita y eneldo. 3 unidades.' },
    pretzel: { name: 'Pretzels bávaros', description: 'Sal gruesa y centro tierno. 2 unidades.' },
    'puff-spinach': { name: 'Hojaldre de espinacas', description: 'Espinacas, tomates secos y feta en hojaldre.' },
    borek: { name: 'Börek de queso', description: 'Rollitos de masa fina. 4 unidades.' },
  },

  catering: {
    script: 'fiesta u oficina',
    title: 'Damos de comer a grupos grandes',
    text: 'Preparamos pizzas, kebabs y horneados según el número de invitados. Llama un día antes y todo llegará caliente y puntual.',
    call: 'Llamar y pedir',
  },

  subscribe: {
    title: 'Suscríbete y entérate antes de las novedades',
    text: 'Una vez por semana: qué hay nuevo en el horno y qué descuentos hay.',
    email: 'Correo electrónico',
    placeholder: 'Tu correo',
    button: 'Suscribirse',
    done: '¡Gracias! Este es un sitio de demostración, así que tu dirección no se ha enviado.',
  },

  footer: {
    about: 'Pizzas, kebabs y masas saladas. Cocinamos cuando pides.',
    menu: 'Carta',
    pages: 'Páginas',
    delivery: 'Envío y pago',
    deliveryPrice: (price) => `Envío ${price}`,
    freeFrom: (price) => `Gratis desde ${price}`,
    pickup: 'Recogida gratis',
    payment: 'Efectivo o tarjeta al recibir',
    contacts: 'Contacto',
    address: 'Calle Pekarnaya, 1',
    note: 'Sitio de demostración: el nombre, la dirección, el teléfono y los precios son inventados y los pedidos no se envían. Fotos: Pexels.',
  },

  contacts: { script: 'muy cerca de ti' },

  floating: {
    call: 'Llámanos',
    promoLabel: 'Oferta',
    promo: (price) => `Envío gratis desde ${price}`,
    hide: 'Ocultar oferta',
  },

  toast: {
    added: (name) => `Añadido al carrito: ${name}`,
    limit: (max) => `Máximo ${max} unidades por producto`,
  },

  cart: {
    title: 'Carrito',
    checkout: 'Tu pedido',
    accepted: 'Pedido recibido',
    back: 'Volver al carrito',
    close: 'Cerrar el carrito',
    thanks: (name, num, total) => `¡Gracias, ${name}! Pedido n.º ${num}, ${total}.`,
    demo: 'Este es un sitio de demostración: el pedido no se ha enviado y nadie lo preparará.',
    ok: 'Vale',
    empty: 'Aún está vacío. Es hora de elegir algo caliente.',
    toMenu: 'Ir a la carta',
    missing: (price) => `Faltan ${price} para el envío gratis`,
    free: 'Envío gratis',
    progress: 'Progreso hasta el envío gratis',
    less: (name) => `Menos: ${name}`,
    more: (name) => `Más: ${name}`,
    remove: (name) => `Quitar: ${name}`,
    items: 'Platos',
    delivery: 'Envío',
    deliveryFree: 'gratis',
    total: 'Total',
    order: 'Hacer el pedido',
  },

  checkout: {
    method: 'Cómo recibirlo',
    delivery: 'A domicilio',
    pickup: 'Recogida',
    name: 'Nombre',
    phone: 'Teléfono',
    address: 'Dirección',
    comment: 'Comentario (opcional)',
    errors: {
      name: 'Dinos cómo llamarte',
      phone: 'Revisa el número: faltan cifras',
      address: 'Indica la calle y el número',
    },
    submit: (total) => `Pedir: ${total}`,
  },
};

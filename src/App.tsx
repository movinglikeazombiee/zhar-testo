import { useCallback, useEffect, useRef, useState } from 'react';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import CartDrawer from './components/overlays/CartDrawer';
import Catering from './components/sections/Catering';
import Categories from './components/sections/Categories';
import Heat from './components/sections/Heat';
import Hero from './components/sections/Hero';
import Menu from './components/sections/Menu';
import Story from './components/sections/Story';
import Values from './components/sections/Values';
import Floating from './components/ui/Floating';
import Toast, { useToast } from './components/ui/Toast';
import { useCart, type NewCartItem } from './hooks/useCart';
import { navigate, useRoute, type Route } from './hooks/useRoute';
import { useStoredState } from './hooks/useStoredState';
import { useI18n } from './i18n/I18nContext';
import CategoryPage from './pages/CategoryPage';
import ContactsPage from './pages/ContactsPage';
import FavoritesPage from './pages/FavoritesPage';
import NewPage from './pages/NewPage';
import { MAX_QUANTITY } from './utils/cart';

const parseIds = (stored: unknown) =>
  Array.isArray(stored) ? stored.filter((id): id is string => typeof id === 'string') : [];

export default function App() {
  const { t } = useI18n();
  const route = useRoute();
  const cart = useCart();
  const [favorites, setFavorites] = useStoredState('zhar-testo:favorites', parseIds);
  const [cartOpen, setCartOpen] = useState(false);
  const { toast, showToast } = useToast();
  const main = useRef<HTMLElement>(null);
  const shownRoute = useRef(route);
  const wantsSearch = useRef(false);

  const pageTitles: Record<Route, string | null> = {
    home: null,
    menu: t.menu.title,
    pizza: t.categories.pizza.title,
    kebab: t.categories.kebab.title,
    shawarma: t.categories.shawarma.title,
    bakery: t.categories.bakery.title,
    new: t.header.new,
    favorites: t.menu.favorites,
    about: t.header.about,
    catering: t.header.catering,
    contacts: t.header.contacts,
  };
  const pageTitle = pageTitles[route];

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} — ${t.brand.name}` : t.meta.title;
  }, [pageTitle, t]);

  const focusSearch = () => document.getElementById('menu-search')?.focus({ preventScroll: true });

  // A new page starts at the top, and the keyboard focus moves into it.
  useEffect(() => {
    if (shownRoute.current === route) return;
    shownRoute.current = route;
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (wantsSearch.current) focusSearch();
    else main.current?.focus({ preventScroll: true });
    wantsSearch.current = false;
  }, [route]);

  const openSearch = () => {
    if (route === 'menu') return focusSearch();
    wantsSearch.current = true;
    navigate('menu');
  };

  const addToCart = (item: NewCartItem, name: string) => {
    showToast(cart.add(item) ? t.toast.added(name) : t.toast.limit(MAX_QUANTITY));
  };

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavorites((current) =>
        current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
      );
    },
    [setFavorites],
  );

  const productProps = { favorites, onToggleFavorite: toggleFavorite, onAdd: addToCart };

  const renderPage = () => {
    switch (route) {
      case 'home':
        return (
          <>
            <Hero />
            <Categories />
          </>
        );
      case 'menu':
        return <Menu {...productProps} />;
      case 'new':
        return <NewPage {...productProps} />;
      case 'favorites':
        return <FavoritesPage {...productProps} />;
      case 'about':
        return (
          <>
            <Values />
            <Story />
            <Heat />
          </>
        );
      case 'catering':
        return <Catering />;
      case 'contacts':
        return <ContactsPage />;
      default:
        return <CategoryPage key={route} id={route} {...productProps} />;
    }
  };

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          // "#main" must not replace the page address.
          event.preventDefault();
          main.current?.focus();
        }}
      >
        {t.skipToContent}
      </a>
      <Header
        route={route}
        cartCount={cart.count}
        favoritesCount={favorites.length}
        onSearch={openSearch}
        onCart={() => setCartOpen(true)}
      />
      <main id="main" ref={main} tabIndex={-1}>
        {renderPage()}
      </main>
      <Footer />
      <Floating />
      <CartDrawer open={cartOpen} cart={cart} onClose={() => setCartOpen(false)} onBrowse={() => navigate('menu')} />
      <Toast toast={toast} />
    </>
  );
}

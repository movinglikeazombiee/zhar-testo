import { useCallback, useState } from 'react';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import CartDrawer from './components/overlays/CartDrawer';
import Catering from './components/sections/Catering';
import Categories from './components/sections/Categories';
import Heat from './components/sections/Heat';
import Hero from './components/sections/Hero';
import Menu from './components/sections/Menu';
import Novelties from './components/sections/Novelties';
import Story from './components/sections/Story';
import Subscribe from './components/sections/Subscribe';
import Values from './components/sections/Values';
import Floating from './components/ui/Floating';
import Toast, { useToast } from './components/ui/Toast';
import { useCart, type NewCartItem } from './hooks/useCart';
import { useStoredState } from './hooks/useStoredState';
import { useI18n } from './i18n/I18nContext';
import type { MenuFilter } from './types';
import { MAX_QUANTITY } from './utils/cart';
import { scrollToSection } from './utils/format';

const parseIds = (stored: unknown) =>
  Array.isArray(stored) ? stored.filter((id): id is string => typeof id === 'string') : [];

export default function App() {
  const { t } = useI18n();
  const cart = useCart();
  const [favorites, setFavorites] = useStoredState('zhar-testo:favorites', parseIds);
  const [filter, setFilter] = useState<MenuFilter>('all');
  const [query, setQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const { toast, showToast } = useToast();

  const addToCart = (item: NewCartItem, name: string) => {
    showToast(
      cart.add(item) ? t.toast.added(name) : t.toast.limit(MAX_QUANTITY),
    );
  };

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavorites((current) =>
        current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
      );
    },
    [setFavorites],
  );

  const openMenu = (next: MenuFilter) => {
    setFilter(next);
    setQuery('');
    scrollToSection('menu');
  };

  const openSearch = () => {
    setFilter('all');
    scrollToSection('menu');
    document.getElementById('menu-search')?.focus({ preventScroll: true });
  };

  const productProps = { favorites, onToggleFavorite: toggleFavorite, onAdd: addToCart };

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>
      <Header
        cartCount={cart.count}
        favoritesCount={favorites.length}
        onCategory={openMenu}
        onSearch={openSearch}
        onCart={() => setCartOpen(true)}
      />
      <main id="main">
        <Hero />
        <Heat />
        <Categories onSelect={openMenu} />
        <Values />
        <Story />
        <Novelties {...productProps} />
        <Menu
          {...productProps}
          filter={filter}
          query={query}
          onFilterChange={setFilter}
          onQueryChange={setQuery}
        />
        <Catering />
        <Subscribe />
      </main>
      <Footer onCategory={openMenu} />
      <Floating />
      <CartDrawer open={cartOpen} cart={cart} onClose={() => setCartOpen(false)} onBrowse={() => openMenu('all')} />
      <Toast toast={toast} />
    </>
  );
}

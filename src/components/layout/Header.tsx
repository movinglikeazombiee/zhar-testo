import { useState } from 'react';
import { Heart, Menu as MenuIcon, Search, ShoppingCart, X } from 'lucide-react';
import { categories } from '../../data/menu';
import { href, navigate, type Route } from '../../hooks/useRoute';
import { useI18n } from '../../i18n/I18nContext';
import LanguageSwitch from '../ui/LanguageSwitch';
import Logo from '../ui/Logo';
import Modal from '../ui/Modal';

interface HeaderProps {
  route: Route;
  cartCount: number;
  favoritesCount: number;
  onSearch: () => void;
  onCart: () => void;
}

export default function Header({ route, cartCount, favoritesCount, onSearch, onCart }: HeaderProps) {
  const [navOpen, setNavOpen] = useState(false);
  const { t } = useI18n();

  const link = (target: Route, label: string) => (
    <li key={target}>
      <a href={href(target)} aria-current={route === target ? 'page' : undefined} onClick={() => setNavOpen(false)}>
        {label}
      </a>
    </li>
  );

  const menuLinks = (
    <>
      {categories.map(({ id }) => link(id, t.categories[id].title))}
      {link('menu', t.header.menu)}
    </>
  );
  const pageLinks = (
    <>
      {link('new', t.header.new)}
      {link('about', t.header.about)}
      {link('catering', t.header.catering)}
      {link('contacts', t.header.contacts)}
    </>
  );

  return (
    <header className="header">
      <div className="header__inner container">
        <button type="button" className="icon-button header__burger" onClick={() => setNavOpen(true)} aria-label={t.header.openMenu}>
          <MenuIcon aria-hidden="true" />
        </button>
        <Logo />

        <div className="header__top">
          <span>{t.hours}</span>
          <a className="header__phone" href="tel:0800000000">
            0 800 000 000
          </a>
          <ul className="header__pages">{pageLinks}</ul>
        </div>

        <nav className="header__nav" aria-label={t.header.sections}>
          <ul>{menuLinks}</ul>
        </nav>

        <div className="header__actions">
          <LanguageSwitch />
          <button type="button" className="icon-button header__search" onClick={onSearch} aria-label={t.header.search}>
            <Search aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-button header__favorites"
            onClick={() => navigate('favorites')}
            aria-label={t.header.favorites(favoritesCount)}
          >
            <Heart aria-hidden="true" />
            {favoritesCount > 0 && <span className="counter">{favoritesCount}</span>}
          </button>
          <button
            type="button"
            className="icon-button icon-button--cart"
            onClick={onCart}
            aria-label={t.header.cart(cartCount)}
          >
            <ShoppingCart aria-hidden="true" />
            <span className="counter" key={cartCount}>
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      <Modal open={navOpen} onClose={() => setNavOpen(false)} className="modal--left" labelledBy="nav-title">
        <div className="drawer__head">
          <h2 id="nav-title">{t.header.menu}</h2>
          <button type="button" className="icon-button" onClick={() => setNavOpen(false)} aria-label={t.header.closeMenu}>
            <X aria-hidden="true" />
          </button>
        </div>
        <ul className="mobile-nav">{menuLinks}</ul>
        <ul className="mobile-nav mobile-nav--small">
          {pageLinks}
          {link('favorites', t.menu.favorites)}
          <li>
            <a href="tel:0800000000">0 800 000 000</a>
          </li>
        </ul>
      </Modal>
    </header>
  );
}

import { useState } from 'react';
import { Heart, Menu as MenuIcon, Search, ShoppingCart, X } from 'lucide-react';
import { categories } from '../../data/menu';
import type { MenuFilter } from '../../types';
import { useI18n } from '../../i18n/I18nContext';
import LanguageSwitch from '../ui/LanguageSwitch';
import Logo from '../ui/Logo';
import Modal from '../ui/Modal';

interface HeaderProps {
  cartCount: number;
  favoritesCount: number;
  onCategory: (filter: MenuFilter) => void;
  onSearch: () => void;
  onCart: () => void;
}

export default function Header({ cartCount, favoritesCount, onCategory, onSearch, onCart }: HeaderProps) {
  const [navOpen, setNavOpen] = useState(false);
  const { t } = useI18n();
  const pageLinks = [
    { href: '#story', label: t.header.about },
    { href: '#catering', label: t.header.catering },
    { href: '#footer', label: t.header.contacts },
  ];

  const go = (filter: MenuFilter) => {
    setNavOpen(false);
    // Wait for the dialog to close, otherwise the page is still scroll-locked.
    requestAnimationFrame(() => onCategory(filter));
  };

  const categoryButtons = (
    <>
      {categories.map((category) => (
        <li key={category.id}>
          <button type="button" onClick={() => go(category.id)}>
            {t.categories[category.id].title}
          </button>
        </li>
      ))}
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
          <ul className="header__pages">
            {pageLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="header__nav" aria-label={t.header.sections}>
          <ul>{categoryButtons}</ul>
        </nav>

        <div className="header__actions">
          <LanguageSwitch />
          <button type="button" className="icon-button header__search" onClick={onSearch} aria-label={t.header.search}>
            <Search aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-button header__favorites"
            onClick={() => onCategory('favorites')}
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
        <ul className="mobile-nav">{categoryButtons}</ul>
        <ul className="mobile-nav mobile-nav--small">
          {pageLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setNavOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="tel:0800000000">0 800 000 000</a>
          </li>
        </ul>
      </Modal>
    </header>
  );
}

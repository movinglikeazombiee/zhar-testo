import { useRef } from 'react';
import type { ProductActions } from '../components/ProductCard';
import ProductGrid from '../components/ProductGrid';
import { products } from '../data/menu';
import { href } from '../hooks/useRoute';
import { useI18n } from '../i18n/I18nContext';

export default function FavoritesPage(actions: ProductActions) {
  const { t } = useI18n();
  const title = useRef<HTMLHeadingElement>(null);
  const chosen = products.filter((product) => actions.favorites.includes(product.id));

  return (
    <section className="section section--white">
      <div className="container">
        <header className="section__head">
          <h1 ref={title} tabIndex={-1}>
            {t.menu.favorites}
          </h1>
        </header>
        {chosen.length > 0 ? (
          <ProductGrid
            products={chosen}
            {...actions}
            onToggleFavorite={(id) => {
              // The card disappears together with the focused button.
              title.current?.focus({ preventScroll: true });
              actions.onToggleFavorite(id);
            }}
          />
        ) : (
          <div className="empty">
            <p>{t.menu.noFavorites}</p>
            <a className="button" href={href('menu')}>
              {t.menu.showAll}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

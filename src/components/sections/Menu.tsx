import { Search } from 'lucide-react';
import { categories, products } from '../../data/menu';
import { useI18n } from '../../i18n/I18nContext';
import type { MenuFilter } from '../../types';
import ProductCard, { type ProductActions } from '../ProductCard';

const normalize = (text: string) => text.toLowerCase().replaceAll('ё', 'е').trim();

const focusTitle = () => document.getElementById('menu-title')?.focus({ preventScroll: true });

type MenuProps = ProductActions & {
  filter: MenuFilter;
  query: string;
  onFilterChange: (filter: MenuFilter) => void;
  onQueryChange: (query: string) => void;
};

export default function Menu({ filter, query, onFilterChange, onQueryChange, ...actions }: MenuProps) {
  const { t } = useI18n();
  const tabs: { id: MenuFilter; title: string }[] = [
    { id: 'all', title: t.menu.all },
    ...categories.map(({ id }) => ({ id, title: t.categories[id].title })),
    { id: 'favorites', title: t.menu.favorites },
  ];
  const needle = normalize(query);
  const visible = products.filter((product) => {
    const inTab =
      filter === 'all' ||
      (filter === 'favorites' ? actions.favorites.includes(product.id) : product.category === filter);
    return inTab && normalize(`${t.products[product.id].name} ${t.products[product.id].description}`).includes(needle);
  });

  return (
    <section className="section section--white" id="menu" aria-labelledby="menu-title">
      <div className="container">
        <header className="section__head">
          <p className="script">{t.menu.script}</p>
          <h2 id="menu-title" tabIndex={-1}>{t.menu.title}</h2>
        </header>

        <div className="toolbar">
          <div className="tabs" role="group" aria-label={t.menu.category}>
            {tabs.map((tab) => (
              <button key={tab.id} type="button" aria-pressed={tab.id === filter} onClick={() => onFilterChange(tab.id)}>
                {tab.title}
              </button>
            ))}
          </div>
          <label className="search">
            <Search size={18} aria-hidden="true" />
            <span className="visually-hidden">{t.menu.search}</span>
            <input
              id="menu-search"
              type="search"
              placeholder={t.menu.placeholder}
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
            />
          </label>
        </div>

        <p className="visually-hidden" role="status">
          {t.menu.found(visible.length)}
        </p>

        {visible.length > 0 ? (
          <ul className="grid">
            {visible.map((product) => (
              <li key={product.id}>
                <ProductCard
                  product={product}
                  {...actions}
                  onToggleFavorite={(id) => {
                    // In the favorites tab the card is removed together with the focused button.
                    if (filter === 'favorites') focusTitle();
                    actions.onToggleFavorite(id);
                  }}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty">
            <p>
              {filter === 'favorites' && !needle
                ? t.menu.noFavorites
                : t.menu.nothing}
            </p>
            <button
              type="button"
              className="button"
              onClick={() => {
                focusTitle();
                onFilterChange('all');
                onQueryChange('');
              }}
            >
              {t.menu.showAll}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

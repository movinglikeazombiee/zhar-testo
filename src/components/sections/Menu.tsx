import { useState } from 'react';
import { Search } from 'lucide-react';
import { categories, products } from '../../data/menu';
import { useI18n } from '../../i18n/I18nContext';
import type { MenuFilter } from '../../types';
import type { ProductActions } from '../ProductCard';
import ProductGrid from '../ProductGrid';

/** Lets "doner" find "döner" and "lopata" find "łopata". */
const normalize = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('ł', 'l').trim();

const focusTitle = () => document.getElementById('menu-title')?.focus({ preventScroll: true });

export default function Menu(actions: ProductActions) {
  const [filter, setFilter] = useState<MenuFilter>('all');
  const [query, setQuery] = useState('');
  const { t } = useI18n();
  const tabs: { id: MenuFilter; title: string }[] = [
    { id: 'all', title: t.menu.all },
    ...categories.map(({ id }) => ({ id, title: t.categories[id].title })),
  ];
  const needle = normalize(query);
  const visible = products.filter((product) => {
    const inTab = filter === 'all' || product.category === filter;
    return inTab && normalize(`${t.products[product.id].name} ${t.products[product.id].description}`).includes(needle);
  });

  return (
    <section className="section section--white" id="menu" aria-labelledby="menu-title">
      <div className="container">
        <header className="section__head">
          <p className="script">{t.menu.script}</p>
          <h1 id="menu-title" tabIndex={-1}>{t.menu.title}</h1>
        </header>

        <div className="toolbar">
          <div className="tabs" role="group" aria-label={t.menu.category}>
            {tabs.map((tab) => (
              <button key={tab.id} type="button" aria-pressed={tab.id === filter} onClick={() => setFilter(tab.id)}>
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
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>

        <p className="visually-hidden" role="status">
          {t.menu.found(visible.length)}
        </p>

        {visible.length > 0 ? (
          <ProductGrid products={visible} {...actions} />
        ) : (
          <div className="empty">
            <p>
              {t.menu.nothing}
            </p>
            <button
              type="button"
              className="button"
              onClick={() => {
                focusTitle();
                setFilter('all');
                setQuery('');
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

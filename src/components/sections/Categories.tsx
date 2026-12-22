import { categories } from '../../data/menu';
import { useI18n } from '../../i18n/I18nContext';
import type { MenuFilter } from '../../types';

export default function Categories({ onSelect }: { onSelect: (filter: MenuFilter) => void }) {
  const { t } = useI18n();

  return (
    <section className="section" aria-labelledby="categories-title">
      <div className="container">
        <h2 id="categories-title" className="visually-hidden">
          {t.categoriesTitle}
        </h2>
        <ul className="categories">
          {categories.map((category) => (
            <li key={category.id} className="category reveal">
              <img src={category.image} alt="" width="720" height="720" loading="lazy" />
              <div className="category__body">
                <h3>{t.categories[category.id].title}</h3>
                <p className="script">{t.categories[category.id].tagline}</p>
                <p className="category__note">{t.categories[category.id].note}</p>
                <button type="button" className="button" onClick={() => onSelect(category.id)}>
                  {t.choose}
                  <span className="visually-hidden">: {t.categories[category.id].title}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import type { ProductActions } from '../components/ProductCard';
import ProductGrid from '../components/ProductGrid';
import { categories, products } from '../data/menu';
import { useI18n } from '../i18n/I18nContext';
import type { CategoryId } from '../types';

export default function CategoryPage({ id, ...actions }: ProductActions & { id: CategoryId }) {
  const { t } = useI18n();
  const { title, tagline, note } = t.categories[id];
  const image = categories.find((category) => category.id === id)?.image;

  return (
    <>
      <header className="banner">
        <div className="container banner__inner">
          <div>
            <p className="script">{tagline}</p>
            <h1>{title}</h1>
            <p className="banner__note">{note}</p>
          </div>
          <img src={image} alt="" width="720" height="720" />
        </div>
      </header>
      <div className="section section--white">
        <div className="container">
          <ProductGrid products={products.filter((product) => product.category === id)} {...actions} />
        </div>
      </div>
    </>
  );
}

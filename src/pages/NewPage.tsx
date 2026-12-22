import type { ProductActions } from '../components/ProductCard';
import ProductGrid from '../components/ProductGrid';
import { products } from '../data/menu';
import { useI18n } from '../i18n/I18nContext';

const featured = products.filter((product) => product.badges.includes('new') || product.badges.includes('hit'));

export default function NewPage(actions: ProductActions) {
  const { t } = useI18n();

  return (
    <section className="section section--white">
      <div className="container">
        <header className="section__head">
          <p className="script">{t.novelties.script}</p>
          <h1>{t.novelties.title}</h1>
        </header>
        <ProductGrid products={featured} {...actions} />
      </div>
    </section>
  );
}

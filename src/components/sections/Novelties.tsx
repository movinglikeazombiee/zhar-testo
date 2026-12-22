import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../../data/menu';
import { useI18n } from '../../i18n/I18nContext';
import ProductCard, { type ProductActions } from '../ProductCard';

const featured = products.filter((product) => product.badges.includes('new') || product.badges.includes('hit'));

export default function Novelties(props: ProductActions) {
  const { t } = useI18n();
  const track = useRef<HTMLUListElement>(null);

  const scroll = (direction: 1 | -1) => {
    const list = track.current;
    list?.scrollBy({ left: direction * list.clientWidth * 0.8 });
  };

  return (
    <section className="section" aria-labelledby="novelties-title">
      <div className="container">
        <header className="section__head section__head--row">
          <div>
            <p className="script">{t.novelties.script}</p>
            <h2 id="novelties-title">{t.novelties.title}</h2>
          </div>
          <div className="slider-controls">
            <button type="button" onClick={() => scroll(-1)} aria-label={t.novelties.previous}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label={t.novelties.next}>
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </header>
        <ul className="slider" ref={track}>
          {featured.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} {...props} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

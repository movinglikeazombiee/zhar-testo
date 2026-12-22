import { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { pizzaSizes } from '../data/menu';
import { useI18n } from '../i18n/I18nContext';
import type { NewCartItem } from '../hooks/useCart';
import type { PizzaSize, Product } from '../types';
import { productPrice, productWeight } from '../utils/cart';

export interface ProductActions {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAdd: (item: NewCartItem, name: string) => void;
}

type ProductCardProps = ProductActions & { product: Product };

export default function ProductCard({ product, favorites, onToggleFavorite, onAdd }: ProductCardProps) {
  const { t } = useI18n();
  const [chosenSize, setChosenSize] = useState<PizzaSize['id']>('m');
  const size = product.category === 'pizza' ? chosenSize : undefined;
  const favorite = favorites.includes(product.id);
  const { name, description } = t.products[product.id];

  return (
    <article className="card">
      <div className="card__media">
        <img src={product.image} alt={name} width="720" height="540" loading="lazy" />
        <ul className="card__badges">
          {product.badges.map((badge) => (
            <li key={badge} className={`badge badge--${badge}`}>
              {t.badges[badge]}
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="card__favorite"
          aria-pressed={favorite}
          aria-label={t.card.addFavorite(name)}
          onClick={() => onToggleFavorite(product.id)}
        >
          <Heart size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="card__body">
        <h3>{name}</h3>
        <p className="card__description">{description}</p>
        {size && (
          <div className="sizes" role="group" aria-label={t.card.size(name)}>
            {pizzaSizes.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={option.id === size}
                onClick={() => setChosenSize(option.id)}
              >
                {t.sizes[option.id]}
              </button>
            ))}
          </div>
        )}
        <p className="card__weight">{t.weight(productWeight(product, size))}</p>
        <div className="card__footer">
          <p className="card__price">{t.price(t.convert(productPrice(product, size)))}</p>
          <button
            type="button"
            className="button button--small"
            onClick={() => onAdd({ productId: product.id, size }, name)}
          >
            <Plus size={18} aria-hidden="true" />
            {t.card.add}
            <span className="visually-hidden">: {name}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

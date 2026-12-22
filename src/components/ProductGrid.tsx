import type { Product } from '../types';
import ProductCard, { type ProductActions } from './ProductCard';

export default function ProductGrid({ products, ...actions }: ProductActions & { products: Product[] }) {
  return (
    <ul className="grid">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} {...actions} />
        </li>
      ))}
    </ul>
  );
}

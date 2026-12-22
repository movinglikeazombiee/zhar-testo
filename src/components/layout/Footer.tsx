import { categories } from '../../data/menu';
import type { MenuFilter } from '../../types';
import { DELIVERY_PRICE, FREE_DELIVERY_FROM } from '../../utils/cart';
import { useI18n } from '../../i18n/I18nContext';
import Logo from '../ui/Logo';

export default function Footer({ onCategory }: { onCategory: (filter: MenuFilter) => void }) {
  const { t } = useI18n();

  return (
    <footer className="footer" id="footer">
      <div className="container footer__grid">
        <div>
          <Logo />
          <p>{t.footer.about}</p>
        </div>
        <div>
          <h2>{t.footer.menu}</h2>
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <button type="button" onClick={() => onCategory(category.id)}>
                  {t.categories[category.id].title}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{t.footer.delivery}</h2>
          <ul>
            <li>{t.footer.deliveryPrice(t.price(DELIVERY_PRICE))}</li>
            <li>{t.footer.freeFrom(t.price(FREE_DELIVERY_FROM))}</li>
            <li>{t.footer.pickup}</li>
            <li>{t.footer.payment}</li>
          </ul>
        </div>
        <div>
          <h2>{t.footer.contacts}</h2>
          <ul>
            <li>
              <a href="tel:0800000000">0 800 000 000</a>
            </li>
            <li>{t.footer.address}</li>
            <li>{t.hours}</li>
          </ul>
        </div>
      </div>
      <p className="container footer__note">
        {t.footer.note}
      </p>
    </footer>
  );
}

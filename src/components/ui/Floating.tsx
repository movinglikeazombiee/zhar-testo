import { useRef, useState } from 'react';
import { Phone, X } from 'lucide-react';
import { FREE_DELIVERY_FROM } from '../../utils/cart';
import { useI18n } from '../../i18n/I18nContext';

export default function Floating() {
  const { t } = useI18n();
  const [promoVisible, setPromoVisible] = useState(true);

  const call = useRef<HTMLAnchorElement>(null);

  return (
    <>
      <a ref={call} className="call-button" href="tel:0800000000" aria-label={t.floating.call}>
        <Phone size={22} aria-hidden="true" />
      </a>
      {promoVisible && (
        <aside className="promo" aria-label={t.floating.promoLabel}>
          <a href="#/menu">
            {t.floating.promo(t.price(t.convert(FREE_DELIVERY_FROM)))} <span aria-hidden="true">»</span>
          </a>
          <button type="button" onClick={() => {
              setPromoVisible(false);
              call.current?.focus();
            }} aria-label={t.floating.hide}>
            <X size={16} aria-hidden="true" />
          </button>
        </aside>
      )}
    </>
  );
}

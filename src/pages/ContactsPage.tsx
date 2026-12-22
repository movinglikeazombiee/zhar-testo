import Subscribe from '../components/sections/Subscribe';
import { useI18n } from '../i18n/I18nContext';
import { DELIVERY_PRICE, FREE_DELIVERY_FROM } from '../utils/cart';

export default function ContactsPage() {
  const { t } = useI18n();

  return (
    <>
      <section className="section section--white">
        <div className="container">
          <header className="section__head">
            <p className="script">{t.contacts.script}</p>
            <h1>{t.header.contacts}</h1>
          </header>
          <div className="info">
            <div className="info__card">
              <h2>{t.footer.delivery}</h2>
              <ul>
                <li>{t.footer.deliveryPrice(t.price(t.convert(DELIVERY_PRICE)))}</li>
                <li>{t.footer.freeFrom(t.price(t.convert(FREE_DELIVERY_FROM)))}</li>
                <li>{t.footer.pickup}</li>
                <li>{t.footer.payment}</li>
              </ul>
            </div>
            <div className="info__card">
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
        </div>
      </section>
      <Subscribe />
    </>
  );
}

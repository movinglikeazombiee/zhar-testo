import { categories } from '../../data/menu';
import { href } from '../../hooks/useRoute';
import { useI18n } from '../../i18n/I18nContext';
import Logo from '../ui/Logo';

export default function Footer() {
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
                <a href={href(category.id)}>
                  {t.categories[category.id].title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{t.footer.pages}</h2>
          <ul>
            <li>
              <a href={href('new')}>{t.header.new}</a>
            </li>
            <li>
              <a href={href('about')}>{t.header.about}</a>
            </li>
            <li>
              <a href={href('catering')}>{t.header.catering}</a>
            </li>
            <li>
              <a href={href('contacts')}>{t.header.contacts}</a>
            </li>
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

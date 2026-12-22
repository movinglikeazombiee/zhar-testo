import { asset } from '../../utils/asset';
import { useI18n } from '../../i18n/I18nContext';

export default function Catering() {
  const { t } = useI18n();

  return (
    <section className="catering" id="catering" aria-labelledby="catering-title">
      <img src={asset('images/catering.jpg')} alt="" width="1200" height="800" loading="lazy" />
      <div className="container">
        <div className="catering__card reveal">
          <p className="script">{t.catering.script}</p>
          <h2 id="catering-title">{t.catering.title}</h2>
          <p>
            {t.catering.text}
          </p>
          <a className="button" href="tel:0800000000">
            {t.catering.call}
          </a>
        </div>
      </div>
    </section>
  );
}

import { useI18n } from '../../i18n/I18nContext';

export default function Heat() {
  const { t } = useI18n();

  return (
    <section className="heat section--white">
      <div className="container heat__inner">
        <p className="heat__number" aria-hidden="true">
          450°
        </p>
        <p className="script heat__script" aria-hidden="true">
          {t.heat.script}
        </p>
        <h2>{t.heat.title}</h2>
        <p>
          {t.heat.text}
        </p>
      </div>
    </section>
  );
}

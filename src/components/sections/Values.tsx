import { useI18n } from '../../i18n/I18nContext';

export default function Values() {
  const { t } = useI18n();

  return (
    <section className="values section--white">
      <div className="container reveal">
        <h2 className="values__title">{t.values.title}</h2>
        <p className="script values__script">{t.values.script}</p>
      </div>
    </section>
  );
}

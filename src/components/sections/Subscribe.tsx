import { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';

// Defined outside the component: an inline ref would take focus again on every language change.
const focusOnMount = (node: HTMLParagraphElement | null) => node?.focus();

export default function Subscribe() {
  const { t } = useI18n();
  const [done, setDone] = useState(false);

  return (
    <section className="section subscribe" aria-labelledby="subscribe-title">
      <div className="container reveal">
        <h2 id="subscribe-title">{t.subscribe.title}</h2>
        <p>{t.subscribe.text}</p>
        {done ? (
          <p className="subscribe__done" tabIndex={-1} ref={focusOnMount}>
            {t.subscribe.done}
          </p>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setDone(true);
            }}
          >
            <label className="visually-hidden" htmlFor="subscribe-email">
              {t.subscribe.email}
            </label>
            <input id="subscribe-email" type="email" required autoComplete="email" placeholder={t.subscribe.placeholder} />
            <button type="submit" className="button">
              {t.subscribe.button}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

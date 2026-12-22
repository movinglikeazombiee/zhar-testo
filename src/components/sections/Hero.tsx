import { useI18n } from '../../i18n/I18nContext';

/** Fixed positions so the decoration looks the same on every render. */
const crumbs = [
  { top: '8%', left: '48%', size: 9, color: '#c23616' },
  { top: '14%', left: '93%', size: 14, color: '#3f7a2a' },
  { top: '30%', left: '52%', size: 6, color: '#8a5a2b' },
  { top: '72%', left: '47%', size: 12, color: '#3f7a2a' },
  { top: '84%', left: '57%', size: 7, color: '#c23616' },
  { top: '78%', left: '95%', size: 10, color: '#8a5a2b' },
  { top: '90%', left: '12%', size: 8, color: '#8a5a2b' },
  { top: '10%', left: '6%', size: 7, color: '#c23616' },
];

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="hero">
      {crumbs.map((crumb) => (
        <span
          key={`${crumb.top}-${crumb.left}`}
          className="crumb"
          aria-hidden="true"
          style={{
            top: crumb.top,
            left: crumb.left,
            width: crumb.size,
            height: crumb.size,
            background: crumb.color,
          }}
        />
      ))}
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="script hero__script">{t.hero.script}</p>
          <h1>{t.hero.title}</h1>
          <p className="hero__lead">
            {t.hero.lead}
          </p>
          <div className="hero__actions">
            <a className="button" href="#menu">
              {t.hero.order}
            </a>
          </div>
        </div>
        <div className="hero__visual">
          <img
  className="hero__pizza"
  src={`${import.meta.env.BASE_URL}images/hero-pizza.jpg`}
  alt={t.hero.pizzaAlt}
  width="1200"
  height="1200"
/>

<img
  className="hero__side"
  src={`${import.meta.env.BASE_URL}images/hero-kebab.jpg`}
  alt={t.hero.kebabAlt}
  width="500"
  height="500"
/>
          <p className="hero__tag">
            <span className="script">{t.hero.tagScript}</span>
            {t.hero.tag}
          </p>
        </div>
      </div>
    </section>
  );
}

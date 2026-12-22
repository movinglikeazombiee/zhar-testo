import { useI18n } from '../../i18n/I18nContext';

import { asset } from '../../utils/asset';

/** Same order as `story.chapters` in the dictionaries. */
const images = [asset('images/story-dough.jpg'), asset('images/story-oven.jpg'), asset('images/story-doner.jpg')];

export default function Story() {
  const { t } = useI18n();

  return (
    <section className="section story" id="story" aria-labelledby="story-title">
      <div className="container">
        <header className="section__head">
          <p className="script">{t.story.script}</p>
          <h2 id="story-title">{t.story.title}</h2>
        </header>
        {t.story.chapters.map((chapter, index) => (
          <article key={images[index]} className="story__row reveal">
            <img src={images[index]} alt={chapter.alt} loading="lazy" />
            <div>
              <h3>{chapter.title}</h3>
              {chapter.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

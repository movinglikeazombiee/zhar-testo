import { languages, useI18n, type Language } from '../../i18n/I18nContext';

/** A native select: compact enough for a phone header, keyboard support comes for free. */
export default function LanguageSwitch() {
  const { language, setLanguage, t } = useI18n();

  return (
    <select
      className="language"
      aria-label={t.header.language}
      value={language}
      onChange={(event) => setLanguage(event.target.value as Language)}
    >
      {languages.map((option) => (
        <option key={option.id} value={option.id} aria-label={option.name}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

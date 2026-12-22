import type { Language } from '../../i18n/I18nContext';

/** Drawn as SVG because Windows does not show flag emoji. */
const flags: Record<Language, React.ReactNode> = {
  en: (
    <>
      <path fill="#012169" d="M0 0h30v20H0z" />
      <path stroke="#fff" strokeWidth="4" d="m0 0 30 20M30 0 0 20" />
      <path stroke="#c8102e" strokeWidth="1.6" d="m0 0 30 20M30 0 0 20" />
      <path stroke="#fff" strokeWidth="6.5" d="M15 0v20M0 10h30" />
      <path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30" />
    </>
  ),
  de: (
    <>
      <path d="M0 0h30v20H0z" />
      <path fill="#d00" d="M0 6.67h30V20H0z" />
      <path fill="#ffce00" d="M0 13.33h30V20H0z" />
    </>
  ),
  fr: (
    <>
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path fill="#0055a4" d="M0 0h10v20H0z" />
      <path fill="#ef4135" d="M20 0h10v20H20z" />
    </>
  ),
  es: (
    <>
      <path fill="#aa151b" d="M0 0h30v20H0z" />
      <path fill="#f1bf00" d="M0 5h30v10H0z" />
    </>
  ),
  it: (
    <>
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path fill="#009246" d="M0 0h10v20H0z" />
      <path fill="#ce2b37" d="M20 0h10v20H20z" />
    </>
  ),
  pl: (
    <>
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path fill="#dc143c" d="M0 10h30v10H0z" />
    </>
  ),
};

export default function Flag({ language }: { language: Language }) {
  return (
    <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
      {flags[language]}
    </svg>
  );
}

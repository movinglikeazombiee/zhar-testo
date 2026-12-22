import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { languages, useI18n } from '../../i18n/I18nContext';
import Flag from './Flag';

export default function LanguageSwitch() {
  const { language, setLanguage, t } = useI18n();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const current = languages.find((option) => option.id === language)!;

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  return (
    <div
      ref={root}
      className="language"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) close();
      }}
      onBlur={(event) => {
        // Tabbing out of the list closes it. Clicks outside are handled above.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={toggle}
        type="button"
        className="language__toggle"
        aria-expanded={open}
        aria-controls="language-list"
        aria-label={`${t.header.language}: ${current.name}`}
        onClick={() => setOpen(!open)}
      >
        <Flag language={language} />
        <span className="language__code">{current.label}</span>
        <ChevronDown className="language__arrow" size={16} aria-hidden="true" />
      </button>
      {open && (
        <ul id="language-list" className="language__list">
          {languages.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                lang={option.id}
                aria-current={option.id === language || undefined}
                onClick={() => {
                  setLanguage(option.id);
                  close();
                }}
              >
                <Flag language={option.id} />
                {option.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

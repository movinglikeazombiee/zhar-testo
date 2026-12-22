import { asset } from '../../utils/asset';
import { useI18n } from '../../i18n/I18nContext';

export default function Logo() {
  const { t } = useI18n();

  return (
    <a className="logo" href="#main" aria-label={t.brand.home}>
      <img src={asset('favicon.svg')} alt="" width="44" height="44" />
      <span className="logo__name">{t.brand.name}</span>
      <span className="logo__sub">{t.brand.sub}</span>
    </a>
  );
}

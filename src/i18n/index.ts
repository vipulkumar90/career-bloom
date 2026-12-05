import i18n from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'
import { ja } from './ja'
import { DEFAULT_NAMES, useProfile } from '../store/profile'

void i18n.use(initReactI18next).init({
  lng: 'ja',
  fallbackLng: 'ja',
  resources: { ja: { translation: ja } },
  interpolation: { escapeValue: false },
})

// Story and UI text use {{player}} {{companion}} {{town}} {{office}}; this hook fills them in.
export function useT() {
  const { t } = useTranslation()
  const p = useProfile()
  const names = {
    player: p.displayName || 'あなた',
    companion: p.companionName || DEFAULT_NAMES.companion,
    town: p.townName || DEFAULT_NAMES.town,
    office: p.officeName || DEFAULT_NAMES.office,
  }
  return (k: string, extra?: Record<string, string>) => t(k, { ...names, ...extra }) as string
}

export default i18n

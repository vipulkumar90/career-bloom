import { useT } from '../i18n'

export default function Medals() {
  const t = useT()
  return (
    <main>
      <h1>{t('medals.title')}</h1>
      <p>{t('medals.empty')}</p>
    </main>
  )
}

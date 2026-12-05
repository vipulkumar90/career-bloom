import { useT } from '../i18n'

// Placeholder: the real journey map is built from approved comp B in the design build phase.
export default function Home() {
  const t = useT()
  return (
    <main>
      <h1>{t('home.greeting')}</h1>
      <p>{t('home.today')}</p>
    </main>
  )
}

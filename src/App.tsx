import { BrowserRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect, useState } from 'react'
import { useAudioStart } from './audio'
import { useSession } from './auth/useSession'
import { useT } from './i18n'
import { reloadStores } from './store/account'
import { useProfile } from './store/profile'
import { useProgress } from './store/progress'
import MedalToast from './screens/MedalToast'
import Home from './screens/Home'
import Login from './screens/Login'
import Onboarding from './screens/Onboarding'

const LessonPlayer = lazy(() => import('./lesson/LessonPlayer'))
const Check = lazy(() => import('./screens/Check'))
const Episode = lazy(() => import('./screens/Episode'))
const Medals = lazy(() => import('./screens/Medals'))
const Profile = lazy(() => import('./screens/Profile'))
const Water = lazy(() => import('./screens/Water'))

function Shell() {
  const t = useT()
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const on = () => setOnline(true),
      off = () => setOnline(false)
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    return () => {
      window.removeEventListener('online', on)
      window.removeEventListener('offline', off)
    }
  }, [])
  useAudioStart()
  const { pathname } = useLocation()
  const inLesson = pathname.startsWith('/lesson/')
  const tabs = [
    ['/', 'tabs.map', 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6zM9 4v14M15 6v14'],
    ['/water', 'tabs.water', 'M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z'],
    ['/medals', 'tabs.medals', 'M12 14a5 5 0 100-10 5 5 0 000 10zM8.5 14L6 21l6-3 6 3-2.5-7'],
    ['/profile', 'tabs.profile', 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.6-7 8-7s8 3 8 7'],
  ] as const
  return (
    <>
      {!online && (
        <p className="offline" role="status">
          {t('offline')}
        </p>
      )}
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/medals" element={<Medals />} />
          <Route path="/episode/:id" element={<Episode />} />
          <Route path="/water" element={<Water />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/lesson/:id" element={<LessonPlayer />} />
          <Route path="/check" element={<Check />} />
        </Routes>
      </Suspense>
      {!inLesson && <MedalToast key={pathname} />}
      {!inLesson && (
        <nav className="tabs" aria-label="main">
          {tabs.map(([to, label, d]) => (
            <NavLink key={to} to={to} end>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={d} />
              </svg>
              {t(label)}
            </NavLink>
          ))}
        </nav>
      )}
    </>
  )
}

const STORES = [useProfile, useProgress]
const loaded = () => STORES.every((s) => s.persist.hasHydrated())

export default function App() {
  const t = useT()
  const { session, ready, profile } = useSession()
  // Stays true: re-reading the stores later must not take the current screen away.
  const [hydrated, setHydrated] = useState(loaded)
  const onboarded = useProfile((s) => s.onboarded)
  useEffect(() => {
    const check = () => loaded() && setHydrated(true)
    const offs = STORES.map((s) => s.persist.onFinishHydration(check))
    check() // They may have finished between the first render and this effect.
    return () => offs.forEach((off) => off())
  }, [])
  // The second tap of a double tap must not press the button that takes the first one's place.
  useEffect(() => {
    const once = (e: MouseEvent) => {
      if (e.detail < 2 || !(e.target as Element).closest('.actions, .water-opts, .link')) return
      e.preventDefault()
      e.stopPropagation()
    }
    document.addEventListener('click', once, true)
    return () => document.removeEventListener('click', once, true)
  }, [])
  // Another window (Chrome tab next to the installed app) may have saved newer progress.
  useEffect(() => {
    const onVis = () => !document.hidden && void reloadStores()
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const preview = import.meta.env.DEV && new URLSearchParams(location.search).has('preview')
  if (preview)
    return (
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    )
  const loading = (
    <main className="narrow">
      <p role="status">{t('loading')}</p>
    </main>
  )
  if (!ready || !hydrated) return loading
  if (!session) return <Login />
  if (!onboarded && profile === 'unknown') return loading
  if (!onboarded && profile === 'error')
    return (
      <main className="narrow">
        <p role="alert">{t('profileError')}</p>
        <button type="button" onClick={() => location.reload()}>
          {t('retry')}
        </button>
      </main>
    )
  if (!onboarded) return <Onboarding />
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  )
}

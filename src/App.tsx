import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useSession } from './auth/useSession'
import { useT } from './i18n'
import { useProfile } from './store/profile'
import Check from './screens/Check'
import Home from './screens/Home'
import Login from './screens/Login'
import Medals from './screens/Medals'
import Onboarding from './screens/Onboarding'
import Profile from './screens/Profile'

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
  const tabs = [
    ['/', 'tabs.map'],
    ['/medals', 'tabs.medals'],
    ['/profile', 'tabs.profile'],
  ] as const
  return (
    <>
      {!online && (
        <p className="offline" role="status">
          {t('offline')}
        </p>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/medals" element={<Medals />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/check" element={<Check />} />
      </Routes>
      <nav className="tabs" aria-label="main">
        {tabs.map(([to, label]) => (
          <NavLink key={to} to={to} end>
            {t(label)}
          </NavLink>
        ))}
      </nav>
    </>
  )
}

export default function App() {
  const { session, ready } = useSession()
  const hydrated = useProfile.persist.hasHydrated()
  const onboarded = useProfile((s) => s.onboarded)
  const [, force] = useState(0)
  useEffect(() => useProfile.persist.onFinishHydration(() => force((n) => n + 1)), [])

  if (!ready || !hydrated) return null
  if (!session) return <Login />
  if (!onboarded) return <Onboarding />
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  )
}

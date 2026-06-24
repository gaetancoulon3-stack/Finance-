import { useState } from 'react'
import { BottomNav } from './components/BottomNav'
import { ToastHost } from './components/ToastHost'
import { TopBar } from './components/TopBar'
import { TAB_TITLES, type TabId } from './lib/nav'
import { Challenges } from './pages/Challenges'
import { Courses } from './pages/Courses'
import { Dashboard } from './pages/Dashboard'
import { Profile } from './pages/Profile'
import { SkillTree } from './pages/SkillTree'

export default function App() {
  const [tab, setTab] = useState<TabId>('dashboard')

  return (
    <div className="relative mx-auto min-h-dvh max-w-md px-4 pb-28">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-10 size-72 rounded-full bg-brand-500/15 blur-3xl dark:bg-brand-500/20" />
        <div className="absolute -right-24 top-1/3 size-72 rounded-full bg-fuchsia-500/10 blur-3xl dark:bg-fuchsia-600/15" />
      </div>

      <TopBar />

      <main key={tab} className="animate-rise">
        <h1 className="sr-only">{TAB_TITLES[tab]}</h1>
        {tab === 'dashboard' && <Dashboard onNavigate={setTab} />}
        {tab === 'challenges' && <Challenges />}
        {tab === 'courses' && <Courses />}
        {tab === 'skills' && <SkillTree />}
        {tab === 'profile' && <Profile />}
      </main>

      <BottomNav active={tab} onChange={setTab} />
      <ToastHost />
    </div>
  )
}

export type Tab = 'home' | 'discover' | 'foryou' | 'library' | 'downloads'

const tabs: { id: Tab; label: string; path: string }[] = [
  { id: 'home', label: 'Home', path: 'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z' },
  { id: 'discover', label: 'Discover', path: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm3.5 5.5-2 5-5 2 2-5z' },
  { id: 'foryou', label: 'For you', path: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z' },
  { id: 'library', label: 'Library', path: 'M4 4v16M9 4v16M14 5l6 15' },
  { id: 'downloads', label: 'Downloads', path: 'M12 4v11m0 0l-4-4m4 4l4-4M5 20h14' },
]

export default function TabBar({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-ash bg-ink pb-[env(safe-area-inset-bottom)]">
      {tabs.map((t) => {
        const on = tab === t.id
        return (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            aria-current={on ? 'page' : undefined}
            className={`relative flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] ${on ? 'text-bone' : 'text-mute'}`}
          >
            {on && <span className="absolute inset-x-4 top-0 h-0.5 bg-maroon" />}
            <svg viewBox="0 0 24 24" className="size-5" fill={on && t.id !== 'library' && t.id !== 'downloads' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={t.path} />
            </svg>
            {t.label}
          </button>
        )
      })}
    </nav>
  )
}

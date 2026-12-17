import { usePlayer } from '../PlayerContext'

const Btn = ({ onClick, label, children }: { onClick: () => void; label: string; children: React.ReactNode }) => (
  <button onClick={onClick} aria-label={label} className="grid size-10 place-items-center rounded-full text-bone">
    {children}
  </button>
)

export default function PlayerBar() {
  const { current, playing, progress, toggle, next, prev, seek } = usePlayer()
  if (!current) return null
  const isYt = current.source === 'youtube'

  return (
    <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-20 border-t border-ash bg-slate">
      {/* YouTube videos need a visible player; it stays collapsed for Audius tracks */}
      <div className={isYt ? 'flex justify-end px-3 pt-2' : 'h-0 overflow-hidden'}>
        <div id="yt-host" />
      </div>
      <input
        type="range"
        min={0}
        max={1}
        step={0.001}
        value={progress}
        onChange={(e) => seek(Number(e.target.value))}
        aria-label="Seek"
        className="block h-1 w-full accent-[#7a1d2c]"
      />
      <div className="flex items-center gap-3 px-3 py-2">
        {current.thumbnail ? (
          <img src={current.thumbnail} alt="" className="size-10 shrink-0 rounded-sm object-cover" />
        ) : (
          <span className="size-10 shrink-0 rounded-sm bg-ash" />
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{current.title}</p>
          <p className="truncate text-xs text-mute">{current.artist}</p>
        </div>
        <div className="flex shrink-0 items-center">
          <Btn onClick={prev} label="Previous">
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
          </Btn>
          <button onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="grid size-11 place-items-center rounded-full bg-maroon text-bone">
            {playing ? (
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M7 4l13 8-13 8z" /></svg>
            )}
          </button>
          <Btn onClick={next} label="Next">
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M16 5h2v14h-2zM4 5l11 7-11 7z" /></svg>
          </Btn>
        </div>
      </div>
    </div>
  )
}

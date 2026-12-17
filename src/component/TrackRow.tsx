import { useState } from 'react'
import { Track, tkey } from '../types'
import { usePlayer } from '../PlayerContext'
import { useApp } from '../AppContext'
import { audiusStreamUrl } from '../api'
import { saveOffline } from '../offline'

export function DownloadButton({ track }: { track: Track }) {
  const { downloads, addDownload } = useApp()
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const done = downloads.some((d) => tkey(d) === tkey(track))
  if (track.source !== 'audius') return null

  const run = async () => {
    if (done || busy) return
    setBusy(true)
    setFailed(false)
    try {
      await saveOffline(track, await audiusStreamUrl(track.id))
      addDownload(track)
    } catch {
      setFailed(true)
    }
    setBusy(false)
  }

  return (
    <button
      onClick={run}
      aria-label={done ? 'Downloaded' : 'Download'}
      className={`grid size-9 place-items-center rounded-full text-sm ${done ? 'text-olive' : failed ? 'text-maroon' : 'text-mute'}`}
    >
      {busy ? '...' : done ? '✓' : failed ? '!' : '↓'}
    </button>
  )
}

export default function TrackRow({ track, list, index }: { track: Track; list: Track[]; index: number }) {
  const { play, current } = usePlayer()
  const { isLiked, toggleLike, setPickTrack } = useApp()
  const on = !!current && tkey(current) === tkey(track)
  const liked = isLiked(track)

  return (
    <div className="flex items-center gap-1 py-1.5">
      <button onClick={() => play(list, index)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
        {track.thumbnail ? (
          <img src={track.thumbnail} alt="" loading="lazy" className="size-12 shrink-0 rounded-sm bg-ash object-cover" />
        ) : (
          <span className="size-12 shrink-0 rounded-sm bg-ash" />
        )}
        <span className="min-w-0">
          <span className={`block truncate text-sm font-bold ${on ? 'text-olive' : 'text-bone'}`}>{track.title}</span>
          <span className="flex items-center gap-1.5 text-xs text-mute">
            <span className="truncate">{track.artist}</span>
            <span className="shrink-0 rounded-sm bg-ash px-1 text-[10px] text-bone">
              {track.source === 'audius' ? 'Audius' : 'YouTube'}
            </span>
          </span>
        </span>
      </button>
      <button
        onClick={() => toggleLike(track)}
        aria-label={liked ? 'Remove from liked' : 'Like'}
        className={`grid size-9 place-items-center rounded-full ${liked ? 'text-maroon' : 'text-mute'}`}
      >
        {liked ? '♥' : '♡'}
      </button>
      <button
        onClick={() => setPickTrack(track)}
        aria-label="Add to playlist"
        className="grid size-9 place-items-center rounded-full text-lg text-mute"
      >
        +
      </button>
      <DownloadButton track={track} />
    </div>
  )
}

import { useState } from 'react'
import { useApp } from '../AppContext'
import { Section, TrackList } from '../components/Bits'
import { usePlayer } from '../PlayerContext'

export default function Library() {
  const { liked, playlists, createPlaylist, removeFromPlaylist, deletePlaylist } = useApp()
  const { play } = usePlayer()
  const [view, setView] = useState<'liked' | 'playlists'>('liked')
  const [open, setOpen] = useState<string | null>(null)
  const [name, setName] = useState('')
  const pl = playlists.find((p) => p.id === open)

  const pill = (on: boolean) =>
    `rounded-full px-4 py-1.5 text-sm font-bold ${on ? 'bg-maroon text-bone' : 'bg-ash text-mute'}`

  return (
    <>
      <h1 className="mb-4 mt-2 font-display text-3xl font-bold leading-tight">Library</h1>
      <div className="mb-5 flex gap-2">
        <button className={pill(view === 'liked')} onClick={() => { setView('liked'); setOpen(null) }}>Liked</button>
        <button className={pill(view === 'playlists')} onClick={() => setView('playlists')}>Playlists</button>
      </div>

      {view === 'liked' && <TrackList tracks={liked} empty="Songs you like with the heart show up here." />}

      {view === 'playlists' && !pl && (
        <>
          <div className="mb-4 flex gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="New playlist name"
              className="min-w-0 flex-1 rounded-sm bg-ash px-3 py-2 text-sm text-bone placeholder:text-mute"
            />
            <button
              disabled={!name.trim()}
              onClick={() => { createPlaylist(name.trim()); setName('') }}
              className="rounded-sm bg-maroon px-4 text-sm font-bold disabled:opacity-40"
            >
              Create
            </button>
          </div>
          {playlists.length === 0 && <p className="text-sm text-mute">No playlists yet. Make one above, or tap + on any song.</p>}
          {playlists.map((p) => (
            <button key={p.id} onClick={() => setOpen(p.id)} className="flex w-full items-center justify-between border-b border-ash py-3 text-left">
              <span className="font-bold">{p.name}</span>
              <span className="text-xs text-mute">{p.tracks.length} songs</span>
            </button>
          ))}
        </>
      )}

      {view === 'playlists' && pl && (
        <Section title={pl.name}>
          <div className="mb-3 flex gap-2 text-sm">
            <button onClick={() => setOpen(null)} className="rounded-sm bg-ash px-3 py-1.5">Back</button>
            {pl.tracks.length > 0 && (
              <button onClick={() => play(pl.tracks, 0)} className="rounded-sm bg-maroon px-3 py-1.5 font-bold">Play all</button>
            )}
            <button
              onClick={() => { if (confirm('Delete this playlist?')) { deletePlaylist(pl.id); setOpen(null) } }}
              className="ml-auto rounded-sm px-3 py-1.5 text-mute"
            >
              Delete
            </button>
          </div>
          <TrackList tracks={pl.tracks} empty="Empty. Tap + on any song to add it here." />
          {pl.tracks.length > 0 && (
            <button
              onClick={() => { const t = pl.tracks[pl.tracks.length - 1]; removeFromPlaylist(pl.id, t) }}
              className="mt-3 text-xs text-mute"
            >
              Remove last song
            </button>
          )}
        </Section>
      )}
    </>
  )
}

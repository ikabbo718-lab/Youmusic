import { useState } from 'react'
import { useApp } from '../AppContext'

export default function PlaylistPicker() {
  const { pickTrack, setPickTrack, playlists, createPlaylist, addToPlaylist } = useApp()
  const [name, setName] = useState('')
  if (!pickTrack) return null
  const close = () => { setPickTrack(null); setName('') }

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/70" onClick={close}>
      <div
        className="max-h-[70dvh] w-full overflow-y-auto rounded-t-lg bg-slate p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-display text-lg font-bold">Add to playlist</h3>
        <p className="mb-3 truncate text-xs text-mute">{pickTrack.title}</p>
        {playlists.map((p) => (
          <button
            key={p.id}
            onClick={() => { addToPlaylist(p.id, pickTrack); close() }}
            className="flex w-full items-center justify-between border-b border-ash py-3 text-left text-sm"
          >
            {p.name}
            <span className="text-xs text-mute">{p.tracks.length} songs</span>
          </button>
        ))}
        <div className="mt-3 flex gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New playlist name"
            className="min-w-0 flex-1 rounded-sm bg-ash px-3 py-2 text-sm text-bone placeholder:text-mute"
          />
          <button
            disabled={!name.trim()}
            onClick={() => { createPlaylist(name.trim(), pickTrack); close() }}
            className="rounded-sm bg-maroon px-4 text-sm font-bold disabled:opacity-40"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  )
}

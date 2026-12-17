import { useEffect, useState } from 'react'
import { useApp } from '../AppContext'
import { searchAudius } from '../api'
import { removeOffline } from '../offline'
import { Section, TrackList, Status } from '../components/Bits'
import { useAsync } from '../hooks'
import { Track } from '../types'

export default function Downloads() {
  const { downloads, removeDownload } = useApp()
  const [q, setQ] = useState('')
  const [dq, setDq] = useState('')
  useEffect(() => {
    const t = setTimeout(() => setDq(q), 400)
    return () => clearTimeout(t)
  }, [q])
  const res = useAsync(() => searchAudius(dq), [dq], [] as Track[])

  return (
    <>
      <h1 className="mb-4 mt-2 font-display text-3xl font-bold leading-tight">Downloads</h1>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search songs to download"
        className="mb-5 w-full rounded-sm bg-ash px-3 py-2.5 text-sm text-bone placeholder:text-mute"
      />

      {dq.trim() && (
        <Section title="Results">
          <Status loading={res.loading} error={res.error} />
          <TrackList tracks={res.data} empty="Nothing found. Try another name." />
        </Section>
      )}

      <Section title="On this device">
        <TrackList tracks={downloads} empty="Downloaded songs play offline from here. Search above and tap the arrow." />
        {downloads.length > 0 && (
          <button
            onClick={async () => {
              if (!confirm('Remove all offline copies?')) return
              for (const d of downloads) { await removeOffline(d.id); removeDownload(d) }
            }}
            className="mt-2 text-xs text-mute"
          >
            Remove all offline copies
          </button>
        )}
      </Section>
    </>
  )
}

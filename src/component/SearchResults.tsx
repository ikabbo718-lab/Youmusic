import { useEffect, useState } from 'react'
import { hasYtKey, searchAudius, searchYouTube } from '../api'
import { useAsync } from '../hooks'
import { Section, TrackList, Status } from './Bits'
import { Track } from '../types'

export default function SearchResults({ q }: { q: string }) {
  const [dq, setDq] = useState(q)
  useEffect(() => {
    const t = setTimeout(() => setDq(q), 400)
    return () => clearTimeout(t)
  }, [q])

  const a = useAsync(() => searchAudius(dq), [dq], [] as Track[])
  const y = useAsync(() => searchYouTube(dq), [dq], [] as Track[])

  return (
    <>
      <Section title="Audius">
        <Status loading={a.loading} error={a.error} />
        {!a.loading && !a.error && <TrackList tracks={a.data} empty="No songs found." />}
      </Section>
      <Section title="YouTube">
        {hasYtKey() ? (
          <>
            <Status loading={y.loading} error={y.error} />
            {!y.loading && !y.error && <TrackList tracks={y.data} empty="No videos found." />}
          </>
        ) : (
          <p className="py-2 text-sm text-mute">Add a YouTube API key in Settings to search videos too.</p>
        )}
      </Section>
    </>
  )
}

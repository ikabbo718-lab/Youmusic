import { hasYtKey, trendingAudius, trendingYouTube } from '../api'
import { useAsync } from '../hooks'
import { Section, TrackList, Status } from '../components/Bits'
import { Track } from '../types'

export default function Discover({ onSearch }: { onSearch: (q: string) => void }) {
  const trend = useAsync(trendingAudius, [], [] as Track[])
  const yt = useAsync(trendingYouTube, [], [] as Track[])

  const mostPlayed = [...trend.data].sort((a, b) => (b.plays ?? 0) - (a.plays ?? 0)).slice(0, 10)
  const artists = Array.from(new Map(trend.data.map((t) => [t.artist, t])).values()).slice(0, 12)

  return (
    <>
      <h1 className="mb-6 mt-2 font-display text-3xl font-bold leading-tight">Discover</h1>
      <Status loading={trend.loading} error={trend.error} />

      {artists.length > 0 && (
        <Section title="Artists on the rise">
          <div className="-mx-3 flex gap-3 overflow-x-auto px-3 pb-1">
            {artists.map((a) => (
              <button key={a.artist} onClick={() => onSearch(a.artist)} className="w-24 shrink-0 text-center">
                {a.thumbnail ? (
                  <img src={a.thumbnail} alt="" loading="lazy" className="size-24 rounded-full bg-ash object-cover" />
                ) : (
                  <span className="block size-24 rounded-full bg-ash" />
                )}
                <span className="mt-1 block truncate text-xs">{a.artist}</span>
              </button>
            ))}
          </div>
        </Section>
      )}

      <Section title="Trending now">
        <TrackList tracks={trend.data.slice(0, 10)} />
      </Section>
      <Section title="Most played">
        <TrackList tracks={mostPlayed} />
      </Section>

      <Section title="Popular music videos">
        {hasYtKey() ? (
          <>
            <Status loading={yt.loading} error={yt.error} />
            <TrackList tracks={yt.data} />
          </>
        ) : (
          <p className="py-2 text-sm text-mute">Add a YouTube API key in Settings to see trending videos here.</p>
        )}
      </Section>
    </>
  )
}

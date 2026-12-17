import { useApp } from '../AppContext'
import { trendingAudius } from '../api'
import { useAsync } from '../hooks'
import { Section, TrackList, Status } from '../components/Bits'
import { Track } from '../types'

export default function Home() {
  const { history, liked } = useApp()
  const trend = useAsync(trendingAudius, [], [] as Track[])

  return (
    <>
      <h1 className="mb-6 mt-2 font-display text-3xl font-bold leading-tight">Play something</h1>
      {history.length > 0 && (
        <Section title="Recently played">
          <TrackList tracks={history.slice(0, 6)} />
        </Section>
      )}
      {liked.length > 0 && (
        <Section title="Your liked songs">
          <TrackList tracks={liked.slice(0, 5)} />
        </Section>
      )}
      <Section title="Trending this week">
        <Status loading={trend.loading} error={trend.error} />
        <TrackList tracks={trend.data.slice(0, 8)} />
      </Section>
      {!history.length && !liked.length && (
        <p className="text-sm text-mute">Search above to find a song. Tap the heart on anything you want to keep.</p>
      )}
    </>
  )
}

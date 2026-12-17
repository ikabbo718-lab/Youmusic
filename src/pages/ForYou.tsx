import { useApp } from '../AppContext'
import { searchAudius, trendingAudius } from '../api'
import { useAsync } from '../hooks'
import { Section, TrackList, Status } from '../components/Bits'
import { Track, tkey } from '../types'

export default function ForYou() {
  const { liked, history } = useApp()
  const seeds = Array.from(new Set([...liked, ...history].map((t) => t.artist))).slice(0, 3)
  const known = new Set([...liked, ...history].map(tkey))

  const recs = useAsync(
    async () => {
      if (!seeds.length) return trendingAudius()
      const lists = await Promise.all(seeds.map((s) => searchAudius(s)))
      const seen = new Set<string>()
      return lists
        .flat()
        .filter((t) => !known.has(tkey(t)) && !seen.has(tkey(t)) && seen.add(tkey(t)))
        .slice(0, 25)
    },
    [seeds.join('|')],
    [] as Track[],
  )

  return (
    <>
      <h1 className="mb-1 mt-2 font-display text-3xl font-bold leading-tight">For you</h1>
      <p className="mb-6 text-sm text-mute">
        {seeds.length ? `Based on ${seeds.join(', ')}` : 'Like a few songs and this page starts matching your taste.'}
      </p>
      <Section title={seeds.length ? 'More like what you play' : 'Start here'}>
        <Status loading={recs.loading} error={recs.error} />
        <TrackList tracks={recs.data} />
      </Section>
    </>
  )
}

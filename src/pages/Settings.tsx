import { useApp } from '../AppContext'

export default function Settings({ onClose }: { onClose: () => void }) {
  const { ytKey, setYtKey, resetAll } = useApp()
  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-ink px-4 pb-24 pt-[calc(1rem+env(safe-area-inset-top))]">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">Settings</h1>
        <button onClick={onClose} className="rounded-sm bg-ash px-4 py-2 text-sm">Close</button>
      </div>

      <label className="mb-1 block text-sm font-bold" htmlFor="ytkey">YouTube API key</label>
      <p className="mb-2 text-xs text-mute">
        Needed to search and play YouTube videos. It is saved only on this phone, never in your code. Make it in Google Cloud Console and restrict it to your site address.
      </p>
      <input
        id="ytkey"
        value={ytKey}
        onChange={(e) => setYtKey(e.target.value.trim())}
        placeholder="Paste key here"
        autoCapitalize="off"
        autoCorrect="off"
        className="mb-8 w-full rounded-sm bg-ash px-3 py-2.5 text-sm text-bone placeholder:text-mute"
      />

      <p className="mb-1 text-sm font-bold">Your data</p>
      <p className="mb-2 text-xs text-mute">Likes, playlists and history are stored on this device only.</p>
      <button
        onClick={() => { if (confirm('Clear likes, playlists, history and download list?')) resetAll() }}
        className="rounded-sm bg-maroon-d px-4 py-2 text-sm"
      >
        Clear my data
      </button>
    </div>
  )
}

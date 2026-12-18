import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom"
import Pane from "../Pane"
import ListenerComments from "../ListenerComments"
import { LikeButton, AddToPlaylist } from "../SongItem"
import { useApi } from "@experience/lib/profile"
import { usePlayer } from "@experience/lib/player"
import { SideSlot, songPath } from "@experience/lib/slot"

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`

function Stars({ info, onRate }) {
  const [hover, setHover] = useState(0)
  const r = info.rating
  if (r.unavailable) return <p role="status">Ratings unavailable</p>
  const shown = hover || r.mine
  return (
    <section className="song-rating" data-testid="song-rating">
      <h3 className="side-h">Rating</h3>
      <div className="stars" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" className={`star ${n <= shown ? "on" : ""}`} aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
            onMouseEnter={() => setHover(n)} onClick={() => onRate(n)} data-testid={`song-star-${n}`}>★</button>
        ))}
      </div>
      <p className="rating-meta" data-testid="song-rating-meta">
        {r.mine ? "Your rating: " + r.mine + " of 5" : "Rate this song"}
      </p>
    </section>
  )
}

function Controls({ song, info, queue, trackId }) {
  const player = usePlayer()
  const navigate = useNavigate()
  const id = trackId || `it-${info.key}`
  const current = player.track?.id === id
  const playing = current && player.isPlaying
  const idx = queue.findIndex((q) => q.title === song.title && q.artist === song.artist)
  const step = (d) => { const q = queue[idx + d]; if (q) navigate(songPath(q), { replace: true, state: { queue } }) }
  const canPlay = Boolean(info.preview)
  const toggle = () => trackId
    ? player.play({ id: trackId, title: song.title, artist_name: song.artist, has_cover: true })
    : player.playSong({ id: info.key, title: song.title, artist: song.artist, artwork: info.cover, preview_url: info.preview })
  const dur = current ? player.duration || 30 : 30
  return (
    <div className="song-controls" data-testid="song-controls">
      <div className="ctrl-row">
        <button type="button" className="ctrl" onClick={() => step(-1)} disabled={idx <= 0} aria-label="Previous song" data-testid="song-prev">
          <svg viewBox="0 0 24 24"><path d="M18 5 8 12l10 7z" /><path d="M5 5v14" className="bar" /></svg>
        </button>
        <button type="button" className="ctrl big" onClick={toggle} disabled={!canPlay} aria-label={playing ? "Pause preview" : "Play preview"} data-testid="song-play">
          {playing ? <svg viewBox="0 0 24 24"><path d="M7 5v14M17 5v14" className="bar" /></svg> : <svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" /></svg>}
        </button>
        <button type="button" className="ctrl" onClick={() => step(1)} disabled={idx < 0 || idx >= queue.length - 1} aria-label="Next song" data-testid="song-next">
          <svg viewBox="0 0 24 24"><path d="M6 5l10 7-10 7z" /><path d="M19 5v14" className="bar" /></svg>
        </button>
      </div>
      <input type="range" disabled={!canPlay} min="0" max={dur} step="0.1" value={current ? player.time : 0} onChange={(e) => current && player.seek(Number(e.target.value))}
        aria-label="Preview position" data-testid="song-progress" />
      <div className="ctrl-times"><span>{fmt(current ? player.time : 0)}</span><span>{canPlay ? `${fmt(dur)} preview` : "No preview"}</span></div>
      {player.error && current && <p className="status">{player.error}</p>}
    </div>
  )
}

export default function SongPage() {
  const api = useApi()
  const player = usePlayer()
  const [params] = useSearchParams()
  const { state } = useLocation()
  const song = { title: params.get("title") || "", artist: params.get("artist") || "" }
  const trackId = params.get("track")
  const queue = state?.queue || []
  const [info, setInfo] = useState(null)
  const [notice, setNotice] = useState("")
  const [view, setView] = useState("listen")
  const [trackCover, setTrackCover] = useState("")

  useEffect(() => {
    let active = true
    setNotice(""); setInfo(null); setView("listen")
    api(`/songs/info?title=${encodeURIComponent(song.title)}&artist=${encodeURIComponent(song.artist)}`).then((r) => r.json()).then(d => { if(active) setInfo(d) }).catch(() => { if(active) setNotice("Song information unavailable.") })
    return () => { active = false }
  }, [api, song.title, song.artist])
  useEffect(() => {
    if (!trackId) return setTrackCover("")
    let url = ""
    api(`/tracks/${trackId}/cover`).then((r) => r.blob()).then((b) => setTrackCover((url = URL.createObjectURL(b)))).catch(() => {})
    return () => url && URL.revokeObjectURL(url)
  }, [api, trackId])
  const { stop } = player
  useEffect(() => () => stop(), [stop, song.title, song.artist])

  const rate = async (stars) => {
    try {
    const r = await (await api("/songs/rate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...song, stars }) })).json()
    setInfo((i) => ({ ...i, rating: r }))
    setNotice("")
    } catch { setNotice("Could not save your rating.") }
  }
  const cover = trackCover || info?.cover
  const item = trackId ? { kind: "track", ref_id: trackId, title: song.title, artist: song.artist, artwork: "", preview_url: "" }
    : { kind: "song", ref_id: info?.key || "", title: song.title, artist: song.artist, artwork: info?.cover || "", preview_url: "" }

  return (
    <>
      <SideSlot tone="navy">
        <div className="song-side" data-testid="song-side">
          <div className="song-cover tone-teal">{cover && <img src={cover} alt={`${song.title} cover`} data-testid="song-cover" />}</div>
          <h2 className="song-name" data-testid="song-title">{song.title}</h2>
          <Link className="song-artist" state={{songs:[song,...queue]}} to={`/artist?name=${encodeURIComponent(song.artist)}`} data-testid="song-artist">
            {song.artist}{info?.album ? `, ${info.album}` : ""}
          </Link>
          {info && <div className="song-actions"><LikeButton item={item} /><AddToPlaylist item={item} /></div>}
          {notice && <p role="status">{notice}</p>}
          {info ? <Controls song={song} info={info} queue={queue} trackId={trackId} /> : !notice && <p className="loc-loading">Loading…</p>}
          <div className="side-line" />
          {info && <Stars info={info} onRate={rate} />}
          <div className="side-line" />
          <button type="button" className={`song-comments-link ${view === "comments" ? "on" : ""}`} data-testid="song-comments-link"
            onClick={() => setView(view === "comments" ? "listen" : "comments")}>
            <span className="side-h">Comments</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={view === "comments" ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} /></svg>
          </button>
        </div>
      </SideSlot>
      <Pane tone="ink" title={view === "comments" ? "Comments" : "Listen On"} titleClass="teal" testId="song-page">
        {view === "comments" ? (
          <ListenerComments songKey={info?.key} songTitle={`${song.title} · ${song.artist}`} />
        ) : (
          <div className="listen-links" data-testid="song-links">
            <p className="pane-muted">Search for this song on a streaming service.</p>
            {(info?.links || []).map((l) => (
              <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" data-testid={`song-link-${l.name.toLowerCase().replace(/\s+/g, "-")}`}>
                <span>{l.name}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
              </a>
            ))}
            {!info && !notice && <p className="pane-muted">Finding where to listen…</p>}
          </div>
        )}
      </Pane>
    </>
  )
}

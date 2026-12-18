import { useEffect, useState } from "react"
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom"
import Pane from "../Pane"
import SongList from "../SongList"
import { useApi } from "@experience/lib/profile"
import { useLibrary } from "@experience/lib/library"
import { SideSlot, SideTitle, useCover } from "@experience/lib/slot"

const toSong = (it) => ({ title: it.title, artist: it.artist, cover: it.artwork, track_id: it.kind === "track" ? it.ref_id : undefined })

export function PlaylistCover({ playlist, fallbackSong, className = "song-cover" }) {
  const api = useApi()
  const [url, setUrl] = useState("")
  const first = useCover(fallbackSong?.title, fallbackSong?.artist, fallbackSong?.cover)
  useEffect(() => {
    if (!playlist?.has_cover) return
    let made = ""
    api(`/me/playlists/${playlist.id}/cover`).then((r) => r.blob()).then((b) => setUrl((made = URL.createObjectURL(b)))).catch(() => {})
    return () => made && URL.revokeObjectURL(made)
  }, [api, playlist?.id, playlist?.has_cover])
  const src = url || first
  return <div className={`${className} tone-purple`}>{src ? <img src={src} alt="" /> : <span className="cover-glyph">♪</span>}</div>
}

export function PlaylistPage() {
  const { id } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const lib = useLibrary()
  const user = id === "liked" ? { name: "Liked Songs", items: lib.likes, liked: true } : lib.playlists.find((p) => p.id === id)
  const list = id === "view" ? state?.list : user && { name: user.name, sub: `${user.items.length} songs`, songs: user.items.map(toSong) }
  if (!list) return <Pane tone="purple" title="Playlist" testId="playlist-page"><p className="pane-muted">{id === "view" ? "This list isn't available anymore." : "Loading…"}</p></Pane>
  const removable = user && !user.legacy && !user.liked && id !== "view"

  return (
    <>
      <SideSlot tone="purple">
        <div className="song-side" data-testid="playlist-side">
          <PlaylistCover playlist={removable ? user : null} fallbackSong={list.songs[0]} />
          <h2 className="song-name" data-testid="playlist-name">{list.name}</h2>
          <p className="song-artist">{list.sub || `${list.songs.length} songs`}</p>
          {removable && (
            <button type="button" className="ghost-btn side-btn" onClick={async () => { if (!window.confirm("Delete this playlist?")) return; await lib.deletePlaylist(user.id); navigate("/profile") }}
              data-testid="playlist-delete">Delete playlist</button>
          )}
        </div>
      </SideSlot>
      <Pane tone="ink-purple" title="Songs" titleClass="yellow" testId="playlist-page">
        {list.songs.length ? (
          <SongList songs={list.songs} numbered testId="playlist-songs"
            extra={removable ? (s) => (
              <button type="button" className="row-x" aria-label="Remove from playlist" data-testid="playlist-remove-song"
                onClick={() => lib.removeFromPlaylist(user.id, user.items.find((it) => it.title === s.title && it.artist === s.artist))}>×</button>
            ) : undefined} />
        ) : <p className="pane-muted">{user?.liked ? "Tap the heart on any song page to save it here." : "Add songs with the + on any song page."}</p>}
      </Pane>
    </>
  )
}

export function ArtistPage() {
  const api = useApi()
  const { state } = useLocation()
  const [params] = useSearchParams()
  const name = params.get("name") || ""
  const [data, setData] = useState(null)
  const [error, setError] = useState("")
  useEffect(() => {
    let active = true
    setData(null); setError("")
    api(`/songs/artist?name=${encodeURIComponent(name)}`).then((r) => r.json()).then(d => {
      const related = (state?.songs || []).filter(song => song.artist?.toLowerCase() === name.toLowerCase())
      if (active) setData({...d, top:[...new Map([...related, ...d.top].map(song => [song.title, song])).values()]})
    }).catch((e) => active && setError(e.message))
    return () => { active = false }
  }, [api, name, state])

  return (
    <>
      <SideSlot tone="purple">
        <div className="song-side" data-testid="artist-side">
          <div className="song-cover round tone-teal">{data?.picture && <img src={data.picture} alt={name} data-testid="artist-picture" />}</div>
          <SideTitle testId="artist-name">{data?.name || name}</SideTitle>
          {data?.fans != null && <p className="song-artist center">{data.fans.toLocaleString()} fans</p>}
        </div>
      </SideSlot>
      <Pane tone="ink-purple" title="Songs" titleClass="yellow" testId="artist-page">
        {error ? <p className="pane-muted">{error}</p> : !data ? <p className="pane-muted">Loading…</p> :
          !data.top.length ? <p className="pane-muted">No songs available for this artist yet.</p> : <SongList songs={data.top} numbered testId="artist-songs" />}
      </Pane>
    </>
  )
}

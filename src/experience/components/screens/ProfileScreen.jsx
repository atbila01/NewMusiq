import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Screen from "./Screen"
import { PlaylistCover } from "./MusicPages"
import { useApi } from "@experience/lib/profile"
import { useLibrary } from "@experience/lib/library"

const first = (items) => items?.[0] && { title: items[0].title, artist: items[0].artist, cover: items[0].artwork }

function CreatePlaylistModal({ onClose }) {
  const lib = useLibrary()
  const [name, setName] = useState("")
  const [cover, setCover] = useState(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState("")
  async function create(e) {
    e.preventDefault()
    if (!name.trim()) return setErr("Give your playlist a name.")
    setBusy(true)
    try { await lib.createPlaylist(name.trim(), cover); onClose() } catch (x) { setErr(x.message); setBusy(false) }
  }
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal-card" onClick={(e) => e.stopPropagation()} onSubmit={create} data-testid="playlist-modal">
        <h2>New playlist</h2>
        <label className="file-pick big cover-pick playlist-cover-pick">
          {cover ? <img src={URL.createObjectURL(cover)} alt="Cover preview" /> : <span>Add a cover</span>}
          <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => setCover(e.target.files?.[0] || null)} data-testid="playlist-cover-input" />
        </label>
        <label htmlFor="pl-name">Name</label>
        <input id="pl-name" autoFocus maxLength={60} value={name} onChange={(e) => setName(e.target.value)} data-testid="playlist-name-input" />
        <p className="status">{err}</p>
        <div className="modal-actions">
          <button type="button" className="ghost-btn" onClick={onClose} data-testid="playlist-modal-cancel">Cancel</button>
          <button type="submit" disabled={busy} data-testid="playlist-create-button">{busy ? "Creating…" : "Create"}</button>
        </div>
      </form>
    </div>
  )
}

function SideList({ onNew }) {
  const lib = useLibrary()
  const navigate = useNavigate()
  const rows = [{ id: "liked", name: "Liked Songs", items: lib.likes }, ...lib.playlists]
  return (
    <div className="side-list" data-testid="profile-side-playlists">
      <div className="loc-section-head"><h3>Playlists</h3>
        <button type="button" className="loc-all" onClick={onNew} data-testid="playlist-add-button">+ New</button></div>
      {rows.map((p) => (
        <button key={p.id} type="button" className="side-row" onClick={() => navigate(`/playlist/${p.id}`)} data-testid={`side-playlist-${p.id}`}>
          <PlaylistCover playlist={p.id === "liked" ? null : p} fallbackSong={first(p.items)} className="side-row-art" />
          <span><strong>{p.name}</strong><em>{p.items.length} songs</em></span>
        </button>
      ))}
    </div>
  )
}

export default function ProfileScreen() {
  const api = useApi()
  const navigate = useNavigate()
  const lib = useLibrary()
  const [visits, setVisits] = useState([])
  const [modal, setModal] = useState(false)
  useEffect(() => { api("/me/visits").then((r) => r.json()).then((d) => Array.isArray(d) && setVisits(d)).catch(() => {}) }, [api])
  const cards = [{ id: "liked", name: "Liked Songs", items: lib.likes }, ...lib.playlists]

  return (
    <Screen title="My Profile" testId="profile-screen" tone="purple" side={<SideList onNew={() => setModal(true)} />}>
      {modal && <CreatePlaylistModal onClose={() => setModal(false)} />}
      <h2 className="pane-h yellow">Your Playlists</h2>
      <div className="card-grid" data-testid="profile-playlists">
        {cards.map((p) => (
          <button key={p.id} type="button" className="card-tile" onClick={() => navigate(`/playlist/${p.id}`)} data-testid={`playlist-${p.id}`}>
            <PlaylistCover playlist={p.id === "liked" ? null : p} fallbackSong={first(p.items)} className="card-art" />
            <strong>{p.name}</strong><em>{p.items.length} songs</em>
          </button>
        ))}
        <button type="button" className="card-tile add" onClick={() => setModal(true)} data-testid="playlist-add-card">
          <span className="card-art add-art">+</span><strong>New playlist</strong>
        </button>
      </div>
      <h2 className="pane-h yellow">Most Visited Places</h2>
      {visits.length ? <div className="rp-chips" data-testid="profile-places">{visits.map((v) => (
        <button key={v.country + v.state} type="button" className="rp-chip" data-testid="profile-place"
          onClick={() => navigate("/", { state: { focus: v } })}>{v.state || v.country}<span>{v.count}</span></button>
      ))}</div> : <p className="pane-muted">Tap places on the globe to explore their music.</p>}
    </Screen>
  )
}

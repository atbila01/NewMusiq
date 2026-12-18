import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Screen from "./Screen"
import Icon from "../Icon"
import SongList from "../SongList"
import { useApi } from "@experience/lib/profile"

export default function SearchScreen() {
  const api = useApi()
  const navigate = useNavigate()
  const [mode, setMode] = useState("songs")
  const [q, setQ] = useState(() => new URLSearchParams(window.location.search).get("q") || new URLSearchParams(window.location.search).get("artist") || "")
  const [res, setRes] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (mode !== "songs" || q.trim().length < 2) return
    const t = setTimeout(async () => {
      setBusy(true)
      try { setRes(await (await api(`/search?q=${encodeURIComponent(q.trim())}`)).json()) } catch { setRes({ songs: [], releases: [] }) }
      setBusy(false)
    }, 450)
    return () => clearTimeout(t)
  }, [q, mode, api])

  async function findByLyrics(e) {
    e?.preventDefault()
    if (mode !== "lyrics" || q.trim().length < 3) return
    setBusy(true)
    try { setRes(await (await api("/search/lyrics", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: q.trim() }) })).json()) }
    catch (err) { setRes({ songs: [], message: err.message }) }
    setBusy(false)
  }

  const side = (
    <div className="side-search">
      <form className="search-bar" onSubmit={findByLyrics}>
        <Icon name="search" />
        <input value={q} onChange={(e) => setQ(e.target.value)} data-testid="search-input"
          placeholder={mode === "songs" ? "Songs or artists" : "Type lyrics you remember…"} />
      </form>
      {mode === "lyrics" && <button type="button" className="side-btn" onClick={findByLyrics} data-testid="search-lyrics-submit">Find song</button>}
      <nav className="side-menu">
        {[["songs", "Songs & artists"], ["lyrics", "By lyrics"]].map(([m, l]) => (
          <button key={m} type="button" className={mode === m ? "active" : ""} data-testid={`search-mode-${m}`}
            onClick={() => { setMode(m); setRes(null) }}>{l}</button>
        ))}
      </nav>
      <p className="pane-muted">Voice identification is unavailable.</p>
    </div>
  )
  const releases = (res?.releases || []).map((t) => ({ title: t.title, artist: t.artist_name, track_id: t.id }))
  return (
    <Screen title="Search" testId="search-screen" side={side} tone="purple">
      {busy && <p className="pane-muted">Searching…</p>}
      {!res && !busy && <p className="pane-muted">Type in the search box on the left to find songs and artists.</p>}
      {res?.heard && <p className="pane-muted" data-testid="search-heard">We heard: “{res.heard}”</p>}
      {res?.message && <p className="status" data-testid="search-message">{res.message}</p>}
      {res?.artists?.length > 0 && (
        <>
          <h2 className="pane-h yellow">Artists</h2>
          <div className="artist-row" data-testid="search-artists">
            {res.artists.map((a) => (
              <button key={a.name} type="button" className="loc-tile round" onClick={() => navigate(a.artist_id ? "/artists/"+a.artist_id : `/artist?name=${encodeURIComponent(a.name)}`)} data-testid="search-artist">
                <span className="loc-art tone-teal">{a.picture && <img src={a.picture} alt="" />}</span><strong>{a.name}</strong>
              </button>
            ))}
          </div>
        </>
      )}
      {releases.length > 0 && <><h2 className="pane-h yellow">On NewMusiq</h2><SongList songs={releases} testId="search-releases" /></>}
      {res && (
        <>
          <h2 className="pane-h yellow">{mode === "lyrics" ? "Best Matches" : "Songs"}</h2>
          {(res.songs ?? []).length ? <SongList songs={res.songs} testId="search-results" />
            : !busy && <p className="pane-muted" data-testid="search-empty">No songs found.</p>}
        </>
      )}
    </Screen>
  )
}

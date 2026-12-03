import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import Icon from "./Icon"
import { findCountryLocation } from "@experience/lib/earthMaps"
import { findStateLocation, suggestPlaces } from "@experience/lib/regions"
import { useRegion } from "@experience/lib/region"
import { useApi } from "@experience/lib/profile"
import { usePlayer } from "@experience/lib/player"
import { itemFromTrack, itemFromVideo, playItem } from "@experience/lib/library"

export default function GlobeSearch({ onLocate }) {
  const api = useApi()
  const { setRegion } = useRegion()
  const player = usePlayer()
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [music, setMusic] = useState(null)
  const box = useRef(null)
  const q = query.trim()
  const places = suggestPlaces(q)

  useEffect(() => {
    setMusic(null)
    if (q.length < 2) return
    let alive = true
    const t = setTimeout(() => {
      api(`/search?q=${encodeURIComponent(q)}`).then((r) => r.json()).then(d => { if (alive) setMusic(d) }).catch(() => { if (alive) setMusic({ songs: [], releases: [] }) })
    }, 450)
    return () => { alive = false; clearTimeout(t) }
  }, [q, api])

  useEffect(() => {
    const onDoc = (e) => { if (!box.current?.contains(e.target)) setOpen(false) }
    document.addEventListener("pointerdown", onDoc)
    return () => document.removeEventListener("pointerdown", onDoc)
  }, [])

  function goPlace(p) {
    const loc = (p.state && findStateLocation(p.state)) || findCountryLocation(p.country)
    if (loc) onLocate({ ...loc, key: Date.now() })
    setRegion({ country: p.country, state: p.state })
    setQuery(p.state || p.country)
    setOpen(false)
  }
  const play = (item) => { playItem(player, item); setOpen(false) }
  const songs = [...(music?.releases || []).slice(0, 2).map(itemFromTrack), ...(music?.songs || []).slice(0, 4).map(itemFromVideo)]

  return (
    <div className="globe-search-wrap" ref={box}>
      <form className="globe-search" data-testid="globe-search-form" role="search"
        onSubmit={(e) => { e.preventDefault(); if (places[0]) goPlace(places[0]); else if (q) navigate(`/search?q=${encodeURIComponent(q)}`) }}>
        <input type="search" aria-label="Search the globe" placeholder="Search the Globe" value={query} autoComplete="off"
          data-testid="globe-search-input" onKeyDown={e => { if (e.key === "Escape") setOpen(false) }} onFocus={() => setOpen(true)} onChange={(e) => { setQuery(e.target.value); setOpen(true) }} />
        <Icon name="search" />
      </form>
      {open && q.length >= 2 && (
        <div className="gs-drop" data-testid="globe-search-dropdown">
          {places.length > 0 && <p className="gs-label">Places</p>}
          {places.map((p) => (
            <button key={p.label} type="button" className="gs-row" onClick={() => goPlace(p)} data-testid="globe-search-place">
              <span className="gs-dot tone-teal" /><strong>{p.label}</strong>
            </button>
          ))}
          <p className="gs-label">Songs &amp; artists</p>
          {(music?.artists || []).slice(0, 3).map(a => <button className="gs-row" type="button" key={a.artist_id} onClick={() => navigate(`/artists/${a.artist_id}`)}>{a.name}</button>)}
          {!music ? <p className="gs-muted">Searching…</p> : songs.length === 0 ? <p className="gs-muted">No songs found.</p> : songs.map((it) => (
            <button key={`${it.kind}-${it.ref_id}`} type="button" className="gs-row" onClick={() => play(it)} data-testid="globe-search-song">
              {it.artwork ? <img src={it.artwork} alt="" /> : <span className="gs-dot tone-orange" />}
              <span><strong>{it.title}</strong><em>{it.artist}</em></span>
            </button>
          ))}
          <button type="button" className="gs-all" onClick={() => navigate(`/search?q=${encodeURIComponent(q)}`)} data-testid="globe-search-see-all">
            See all results for “{q}”
          </button>
        </div>
      )}
    </div>
  )
}

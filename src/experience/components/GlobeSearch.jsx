import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import Icon from "./Icon"
import { findCountryLocation } from "@experience/lib/earthMaps"
import { findStateLocation, suggestPlaces } from "@experience/lib/regions"

import { useApi } from "@experience/lib/profile"
import { useRegion } from "@experience/lib/region"
import { songPath } from "@experience/lib/slot"

export default function GlobeSearch({ onLocate }) {
  const api = useApi()
  const { setRegion } = useRegion()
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
  const go = (path) => { setOpen(false); navigate(path) }
  const songs = [...(music?.releases || []).slice(0, 2).map((t) => ({ title: t.title, artist: t.artist_name, track_id: t.id })), ...(music?.songs || []).slice(0, 4).map(s => s.video_id ? { title:s.title, artist:s.channel } : s)]
  const artists = (music?.artists || []).slice(0, 2)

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
          {!music ? <p className="gs-muted">Searching…</p> : !artists.length && songs.length === 0 ? <p className="gs-muted">No songs found.</p> : <>
            {artists.map((a) => (
              <button key={a.name} type="button" className="gs-row" onClick={() => go(a.artist_id ? "/artists/"+a.artist_id : `/artist?name=${encodeURIComponent(a.name)}`)} data-testid="globe-search-artist">
                {a.picture ? <img src={a.picture} alt="" className="round" /> : <span className="gs-dot tone-purple" />}
                <span><strong>{a.name}</strong><em>Artist</em></span>
              </button>
            ))}
            {songs.map((s, i) => (
              <button key={`${s.artist}-${s.title}-${i}`} type="button" className="gs-row" onClick={() => go(songPath(s))} data-testid="globe-search-song">
                {s.cover ? <img src={s.cover} alt="" /> : <span className="gs-dot tone-orange" />}
                <span><strong>{s.title}</strong><em>{s.artist}</em></span>
              </button>
            ))}
          </>}
          <button type="button" className="gs-all" onClick={() => navigate(`/search?q=${encodeURIComponent(q)}`)} data-testid="globe-search-see-all">
            See all results for “{q}”
          </button>
        </div>
      )}
    </div>
  )
}

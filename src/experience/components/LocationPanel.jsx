import { useNavigate } from "react-router-dom"
import { useRegion } from "@experience/lib/region"
import { songPath, useCover } from "@experience/lib/slot"

const TONES = ["teal", "purple", "yellow", "orange", "navy", "teal"]

function Tile({ tone, title, sub, song, onClick, testId, round }) {
  const cover = useCover(song?.title, song?.artist)
  return (
    <button type="button" className={`loc-tile ${round ? "round" : ""}`} onClick={onClick} data-testid={testId}>
      <span className={`loc-art tone-${tone}`} aria-hidden="true">{cover && <img src={cover} alt="" loading="lazy" />}</span>
      <strong>{title}</strong>
      {sub && <em>{sub}</em>}
    </button>
  )
}

function Section({ title, children, testId, onAll }) {
  return (
    <section className="loc-section" data-testid={testId}>
      <div className="loc-section-head">
        <h3>{title}</h3>
        {onAll && <button type="button" className="loc-all" onClick={onAll} data-testid={`${testId}-all`}>See all</button>}
      </div>
      {children}
    </section>
  )
}

export default function LocationPanel() {
  const navigate = useNavigate()
  const { region, isWorld, setRegion, info } = useRegion()
  const { data, error, retry } = info
  const name = region.state || region.country
  const artists = data ? [...new Map(data.top_songs.map((s) => [s.artist.split(/,| feat\.| & /i)[0].trim(), s])).entries()].slice(0, 4) : []
  const queue = data?.top_songs.map((s) => ({ title: s.title, artist: s.artist })) || []
  const openSong = (s) => navigate(songPath(s), { state: { queue } })
  const openList = (list) => navigate("/playlist/view", { state: { list } })

  return (
    <div className="loc-panel" data-testid="location-panel">
      <h2 className="loc-title" data-testid="location-name">{name}</h2>
      <div className="loc-rule" aria-hidden="true" />
      {!isWorld && <button type="button" className="loc-reset" onClick={() => setRegion(null)} data-testid="location-reset">← Back to worldwide</button>}
      {!data ? (
        <div className="loc-loading" data-testid="location-loading">
          <p>{error || "Finding this week's music…"}</p>
          {error && error.indexOf("Building") !== 0 && <button type="button" className="loc-all" onClick={retry} data-testid="location-retry">Try again</button>}
        </div>
      ) : (
        <>
          <p className="rp-muted" role="status">{data.source}{data.week ? ` · ${data.week}` : ""}{data.methodology ? " · AI selections, unreviewed" : ""}{data.notice ? ` · ${data.notice}` : ""}</p>
          <Section title="Top Genres" testId="loc-genres">
            <div className="loc-grid">
              {data.top_genres.slice(0, 3).map((g, i) => (
                <Tile key={g.name} tone={TONES[i]} title={g.name} sub={g.songs.slice(0, 2).map((s) => s.artist).join(", ")} song={g.songs[0]}
                  onClick={() => openList({ name: g.name, sub: `${name} · ${g.description || "Top genre this week"}`, songs: g.songs })} testId={`loc-genre-${i}`} />
              ))}
            </div>
          </Section>
          <Section title={data.week ? "Weekly picks" : "Songs"} testId="loc-songs"
            onAll={() => openList({ name: `Top Songs · ${name}`, sub: "Regional selections", songs: data.top_songs })}>
            <div className="loc-grid">
              {data.top_songs.slice(0, 3).map((s, i) => (
                <Tile key={`${s.artist}-${s.title}`} tone={TONES[i + 3]} title={s.title} sub={s.artist} song={s} onClick={() => openSong(s)} testId={`loc-song-${i}`} />
              ))}
            </div>
          </Section>
          <Section title="Artists" testId="loc-artists">
            <div className="loc-grid four">
              {artists.map(([artist, s], i) => (
                <Tile key={artist} round tone={["purple", "teal", "yellow", "orange"][i]} title={artist} song={s}
                  onClick={() => navigate(`/artist?name=${encodeURIComponent(artist)}`, { state: { songs: queue } })} testId={`loc-artist-${i}`} />
              ))}
            </div>
          </Section>
        </>
      )}
    </div>
  )
}

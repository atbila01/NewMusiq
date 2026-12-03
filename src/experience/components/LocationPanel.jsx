import { useRegion } from "@experience/lib/region"

const TONES = ["teal", "purple", "yellow", "orange", "navy", "red"]

function Tile({ tone, title, sub, onClick, testId, round }) {
  return (
    <button type="button" className={`loc-tile ${round ? "round" : ""}`} onClick={onClick} data-testid={testId}>
      <span className={`loc-art tone-${tone}`} aria-hidden="true">{round ? (title || "?").slice(0, 1) : ""}</span>
      <strong>{title}</strong>
      {sub && <em>{sub}</em>}
    </button>
  )
}

function Section({ title, onAll, children, testId }) {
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
  const { region, isWorld, setRegion, info, open } = useRegion()
  const { data, error, retry } = info
  const name = region.state || region.country
  const artists = data ? [...new Map(data.top_songs.map((s) => [s.artist.split(/,| feat\.| & /i)[0].trim(), s])).entries()].slice(0, 4) : []

  return (
    <div className="loc-panel" data-testid="location-panel">
      <h2 className="loc-title" data-testid="location-name">{name}</h2>
      <div className="loc-rule" aria-hidden="true" />
      {!isWorld && (
        <button type="button" className="loc-reset" onClick={() => setRegion(null)} data-testid="location-reset">Back to worldwide</button>
      )}
      {!data ? (
        <div className="loc-loading" data-testid="location-loading">
          <p>{error || "Finding this week's music…"}</p>
          {error && error.indexOf("Building") !== 0 && <button type="button" className="loc-all" onClick={retry} data-testid="location-retry">Try again</button>}
        </div>
      ) : (
        <>
          <p className="rp-muted" role="status">{data.source}{data.week ? ` · ${data.week}` : ""}{data.methodology ? " · AI selections, unreviewed" : ""}{data.notice ? ` · ${data.notice}` : ""}</p>
          <Section title="Genres" testId="loc-genres" onAll={() => open({ type: "overview" })}>
            <div className="loc-grid">
              {data.top_genres.slice(0, 3).map((g, i) => (
                <Tile key={g.name} tone={TONES[i]} title={g.name} sub={g.songs.slice(0, 2).map((s) => s.artist).join(", ")}
                  onClick={() => open({ type: "playlist", genre: g })} testId={`loc-genre-${i}`} />
              ))}
            </div>
          </Section>
          <Section title={data.week ? "Weekly picks" : "Songs"} testId="loc-songs" onAll={() => open({ type: "songs" })}>
            <div className="loc-grid">
              {data.top_songs.slice(0, 3).map((s, i) => (
                <Tile key={`${s.artist}-${s.title}`} tone={TONES[(i + 3) % 6]} title={s.title} sub={s.artist}
                  onClick={() => open({ type: "video", song: s })} testId={`loc-song-${i}`} />
              ))}
            </div>
          </Section>
          <Section title="Artists" testId="loc-artists">
            <div className="loc-grid four">
              {artists.map(([artist, s], i) => (
                <Tile key={artist} round tone={["purple", "teal", "yellow", "orange"][i]} title={artist}
                  onClick={() => open({ type: "video", song: s })} testId={`loc-artist-${i}`} />
              ))}
            </div>
          </Section>
        </>
      )}
    </div>
  )
}

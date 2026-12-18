import { useNavigate } from "react-router-dom"
import { songPath, useCover } from "@experience/lib/slot"

export function SongRow({ song, rank, queue, extra, testId = "song-row" }) {
  const navigate = useNavigate()
  const cover = useCover(song.title, song.artist, song.cover || song.artwork)
  return (
    <div className="song-row" data-testid={testId}>
      {rank && <span className="song-rank">{rank}</span>}
      <button type="button" className="song-row-main" onClick={() => navigate(songPath(song), { state: { queue } })}>
        <span className="song-row-art tone-teal">{cover && <img src={cover} alt="" loading="lazy" />}</span>
        <span className="song-row-text"><strong>{song.title}</strong><em>{song.artist}{song.local_tie ? ` · ${song.local_tie}` : ""}</em></span>
      </button>
      {extra}
    </div>
  )
}

export default function SongList({ songs, numbered, extra, testId = "song-list" }) {
  songs = songs.map(s => s.video_id ? {title:s.title, artist:s.channel, cover:s.thumbnail} : s)
  const queue = songs.map((s) => ({ title: s.title, artist: s.artist, track_id: s.track_id }))
  return (
    <div className="song-rows" data-testid={testId}>
      {songs.map((s, i) => <SongRow key={`${s.artist}-${s.title}-${i}`} song={s} rank={numbered ? i + 1 : null} queue={queue} extra={extra?.(s)} />)}
    </div>
  )
}

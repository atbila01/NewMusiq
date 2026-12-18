import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"
import { PlayerProvider } from "@experience/lib/player"
import { LibraryProvider } from "@experience/lib/library"
import { RegionProvider } from "@experience/lib/region"
import { SlotProvider } from "@experience/lib/slot"

function Shell() {
  return (
    <main className="player-page" data-testid="player-page">
      <Sidebar />
      <section className="now-playing">
        <Outlet />
      </section>
    </main>
  )
}

export default function PlayerScreen() {
  return (
    <PlayerProvider><LibraryProvider><RegionProvider><SlotProvider><Shell /></SlotProvider></RegionProvider></LibraryProvider></PlayerProvider>
  )
}

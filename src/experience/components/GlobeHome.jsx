import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { findCountryLocation } from "@experience/lib/earthMaps"
import { findRegion, findStateLocation } from "@experience/lib/regions"
import { useRegion } from "@experience/lib/region"
import GlobeSearch from "./GlobeSearch"
import EarthGlobe from "./EarthGlobe"
import RegionDetail from "./RegionPopup"
import WelcomeTour from "./WelcomeTour"

export default function GlobeHome() {
  const [globeLocation, setGlobeLocation] = useState(null)
  const { setRegion } = useRegion()
  const location = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    const st = location.state
    if (!st) return
    if (st.focus) {
      const loc = (st.focus.state && findStateLocation(st.focus.state)) || findCountryLocation(st.focus.country)
      if (loc) setGlobeLocation({ ...loc, key: Date.now() })
      setRegion({ country: st.focus.country, state: st.focus.state || "" })
    }
    if (st.openPlayer) setTimeout(() => window.dispatchEvent(new Event("nm-open-player")), 300)
    navigate(".", { replace: true, state: null })
  }, [location.state, navigate, setRegion])

  return (
    <div className="home-main" data-testid="home-main">
      <header className="player-header">
        <GlobeSearch onLocate={setGlobeLocation} />
      </header>
      <div className="player-content">
        <EarthGlobe targetLocation={globeLocation}
          onRegionClick={({ lat, lon }) => { const r = findRegion(lon, lat); if (r) setRegion(r) }} />
        <RegionDetail />
      </div>
      <WelcomeTour />
    </div>
  )
}

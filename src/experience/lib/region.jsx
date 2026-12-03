import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { useApi } from "@experience/lib/profile"

export const WORLDWIDE = { country: "Worldwide", state: "" }
const RegionContext = createContext(null)

export function useFetch(path) {
  const api = useApi()
  const [data, setData] = useState(null)
  const [error, setError] = useState("")
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!path) return
    let alive = true, timer
    setData(null); setError("")
    api(path).then((r) => r.json()).then((d) => alive && setData(d)).catch((e) => {
      if (!alive) return
      setError(e.message)
      if (e.status === 503) timer = setTimeout(() => setN((x) => x + 1), 8000)
    })
    return () => { alive = false; clearTimeout(timer) }
  }, [api, path, n])
  return { data, error, retry: () => setN((x) => x + 1) }
}

export function RegionProvider({ children }) {
  const api = useApi()
  const [region, setRegionState] = useState(WORLDWIDE)
  const [stack, setStack] = useState([])
  const isWorld = region.country === WORLDWIDE.country
  const params = `country=${encodeURIComponent(region.country)}&state=${encodeURIComponent(region.state)}`
  const info = useFetch(`/music/region?${params}`)

  useEffect(() => {
    setStack([])
    if (isWorld) return
    api("/me/visits", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(region) }).catch(() => {})
  }, [params]) // eslint-disable-line react-hooks/exhaustive-deps

  const setRegion = useCallback((r) => setRegionState(r || WORLDWIDE), [])
  const open = useCallback((view) => setStack((s) => [...s, view]), [])
  const back = useCallback(() => setStack((s) => s.slice(0, -1)), [])
  const close = useCallback(() => setStack([]), [])
  return (
    <RegionContext.Provider value={{ region, isWorld, setRegion, info, view: stack[stack.length - 1], depth: stack.length, open, back, close }}>
      {children}
    </RegionContext.Provider>
  )
}

export const useRegion = () => useContext(RegionContext)

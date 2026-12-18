import { useEffect, useState } from "react"
import { NavLink, useLocation, useNavigate } from "react-router-dom"
import Icon from "./Icon"
import { initials, useApi, useProfile } from "@experience/lib/profile"
import { useSlot } from "@experience/lib/slot"

export function Avatar({ className = "profile-avatar", testId }) {
  const { profile, photoUrl } = useProfile()
  return (
    <div className={className} data-testid={testId}>
      {photoUrl ? <img src={photoUrl} alt="" className="profile-avatar-img" /> : initials(profile?.username)}
    </div>
  )
}

function useUnread() {
  const api = useApi()
  const { pathname } = useLocation()
  const [count, setCount] = useState(0)
  useEffect(() => {
    const load = () => api("/messages/unread").then((r) => r.json()).then((d) => setCount(d.count)).catch(() => {})
    load()
    const t = setInterval(load, 30000)
    return () => clearInterval(t)
  }, [api, pathname])
  return count
}

function BottomIcons() {
  const unread = useUnread()
  const items = [["messages", "chat", "Messages"], ["studio", "studio", "Artist Studio"], ["settings", "settings", "Settings"]]
  return (
    <nav className="side-icons" aria-label="Quick links">
      {items.map(([to, icon, label]) => (
        <NavLink key={to} to={`/${to}`} aria-label={label} title={label} className={({ isActive }) => (isActive ? "active" : "")}
          data-testid={`nav-icon-${to}`}>
          <Icon name={icon} />
          {to === "messages" && unread > 0 && <span className="side-badge" data-testid="messages-unread-badge">{unread}</span>}
        </NavLink>
      ))}
    </nav>
  )
}

export default function Sidebar() {
  const { profile } = useProfile()
  const { setEl, tone } = useSlot()
  const navigate = useNavigate()
  return (
    <aside className={`player-sidebar side-tone-${tone}`} data-testid="side-panel">
      <button type="button" className="side-profile" onClick={() => navigate("/profile")} data-testid="sidebar-profile">
        <Avatar className="side-avatar" testId="sidebar-avatar" />
        <span>
          <strong data-testid="sidebar-display-name">{profile?.username}</strong>
          <em data-testid="sidebar-plan-name">{profile?.plan_name || "Listener"}</em>
        </span>
      </button>
      <div className="side-line" />
      <div className="side-middle" ref={setEl} />
      <div className="side-line" />
      <BottomIcons />
    </aside>
  )
}

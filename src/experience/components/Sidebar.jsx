import { useEffect, useState } from "react"
import { NavLink, useLocation, useNavigate } from "react-router-dom"
import Icon from "./Icon"
import LocationPanel from "./LocationPanel"
import { initials, useApi, useProfile } from "@experience/lib/profile"

const LINKS = [
  { label: "Explore the Globe", to: "/" },
  { label: "Search", to: "/search" },
  { label: "My Profile", to: "/profile" },
  { label: "Messages", to: "/messages" },
  { label: "Artist Studio", to: "/studio" },
  { label: "Settings", to: "/settings" },
  { label: "Contact Us", to: "/contact" },
  { label: "Admin", to: "/admin", admin: true },
]
const TITLES = { search: "Search", profile: "My Profile", messages: "Messages", studio: "Artist Studio", settings: "Settings", contact: "Contact Us", admin: "Admin" }
const slug = (s) => s.toLowerCase().replace(/\s+/g, "-")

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

function NavPanel({ section }) {
  const { role } = useProfile()
  return (
    <div className="side-nav" data-testid="side-nav">
      <h2 className="loc-title" data-testid="side-screen-title">{TITLES[section] || "NewMusiq"}</h2>
      <div className="loc-rule" aria-hidden="true" />
      <nav aria-label="Main navigation">
        {LINKS.filter((l) => !l.admin || role === "admin").map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === "/"} className={({ isActive }) => (isActive ? "active" : "")}
            data-testid={`nav-${slug(l.label)}`}>{l.label}</NavLink>
        ))}
      </nav>
    </div>
  )
}

function BottomIcons() {
  const unread = useUnread()
  const items = [["messages", "contact", "Messages"], ["studio", "studio", "Artist Studio"], ["settings", "settings", "Settings"]]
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
  const navigate = useNavigate()
  const section = useLocation().pathname.split("/")[1]
  return (
    <aside className="player-sidebar" data-testid="side-panel">
      <button type="button" className="side-profile" onClick={() => navigate("/profile")} data-testid="sidebar-profile">
        <Avatar className="side-avatar" testId="sidebar-avatar" />
        <span>
          <strong data-testid="sidebar-display-name">{profile?.username}</strong>
          <em data-testid="sidebar-plan-name">{profile?.plan_name || "Listener"}</em>
        </span>
      </button>
      <div className="side-line" />
      <div className="side-middle">{section ? <NavPanel section={section} /> : <><LocationPanel /><NavPanel section="" /></>}</div>
      <div className="side-line" />
      <BottomIcons />
    </aside>
  )
}

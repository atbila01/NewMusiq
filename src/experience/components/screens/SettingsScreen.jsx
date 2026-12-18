import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useClerk } from "@experience/lib/auth"
import Screen from "./Screen"
import AccountSettings from "../AccountSettings"
import { AdminPanel } from "./AdminScreen"
import { useProfile } from "@experience/lib/profile"

function Row({ title, hint, children }) {
  return <div className="set-row"><div><strong>{title}</strong>{hint && <span>{hint}</span>}</div>{children}</div>
}

function Account() {
  const navigate = useNavigate()
  const { profile } = useProfile()
  return (
    <section className="set-group" data-testid="settings-account">
      <Row title={profile?.username} hint={profile?.email}>
        <button type="button" className="ghost-btn" onClick={() => navigate("/complete-profile")} data-testid="settings-edit-profile">Edit profile</button>
      </Row>
      <AccountSettings />
    </section>
  )
}

function Subscription() {
  const navigate = useNavigate()
  const { profile } = useProfile()
  return (
    <section className="set-group" data-testid="settings-subscription">
      <Row title="Current plan" hint={profile?.plan_name || "No plan"}>
        <button type="button" className="ghost-btn" onClick={() => navigate("/subscribe")} data-testid="settings-manage-plan">Change plan</button>
      </Row>
    </section>
  )
}

export default function SettingsScreen() {
  const { role } = useProfile()
  const { signOut } = useClerk()
  const sections = [["account", "Account"], ["subscription", "Subscription"], ...(role === "admin" ? [["admin", "Admin"]] : [])]
  const [tab, setTab] = useState(role === "admin" && new URLSearchParams(window.location.search).get("tab") === "admin" ? "admin" : "account")
  const label = sections.find(([k]) => k === tab)?.[1] || "Account"
  const side = (
    <nav className="side-menu" aria-label="Settings sections">
      {sections.map(([k, l]) => (
        <button key={k} type="button" className={tab === k ? "active" : ""} onClick={() => setTab(k)} data-testid={`settings-tab-${k}`}>{l}</button>
      ))}
      <button type="button" onClick={() => signOut({ redirectUrl: "/sign-in" })} data-testid="settings-sign-out">Sign out</button>
    </nav>
  )
  return (
    <Screen title="Settings" testId="settings-screen" side={side} tone="navy-deep">
      <h2 className="pane-h yellow">{label}</h2>
      {tab === "account" ? <Account /> : tab === "subscription" ? <Subscription /> : role === "admin" ? <AdminPanel /> : <Account />}
    </Screen>
  )
}

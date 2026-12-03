import { useCallback, useEffect, useRef, useState } from "react"
import { BILLING_PLANS } from "../../../../supabase/functions/_shared/billing-plans.js"
import Screen from "./Screen"
import UpgradeCard from "../UpgradeCard"
import { initials, useApi, useProfile } from "@experience/lib/profile"

const when = (iso) => new Date(iso).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })

function PersonPic({ username, hasPhoto }) {
  const api = useApi()
  const [src, setSrc] = useState("")
  useEffect(() => {
    if (!hasPhoto) return
    let url = ""
    api(`/users/${encodeURIComponent(username)}/photo`).then((r) => r.blob()).then((b) => setSrc((url = URL.createObjectURL(b)))).catch(() => {})
    return () => url && URL.revokeObjectURL(url)
  }, [api, username, hasPhoto])
  return <span className="msg-pic" aria-hidden="true">{src ? <img src={src} alt="" /> : initials(username)}</span>
}

function NewChat({ onPick }) {
  const api = useApi()
  const [q, setQ] = useState("")
  const [list, setList] = useState([])
  useEffect(() => {
    if (!q.trim()) return setList([])
    const t = setTimeout(() => api(`/messages/users?q=${encodeURIComponent(q.trim())}`).then((r) => r.json()).then(setList).catch(() => setList([])), 300)
    return () => clearTimeout(t)
  }, [q, api])
  return (
    <div className="msg-new">
      <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Find a listener by username" placeholder="Message someone by username" data-testid="messages-user-search" />
      {list.map((u) => (
        <button key={u.username} type="button" className="msg-thread" onClick={() => { onPick(u.username); setQ("") }} data-testid="messages-user-result">
          <PersonPic username={u.username} hasPhoto={u.has_photo} /><span><strong>@{u.username}</strong></span>
        </button>
      ))}
    </div>
  )
}

function Conversation({ username, onSent }) {
  const api = useApi()
  const [data, setData] = useState(null)
  const [text, setText] = useState("")
  const [error, setError] = useState("")
  const end = useRef(null)
  const load = useCallback(() => api(`/messages/with/${encodeURIComponent(username)}`).then((r) => r.json()).then(setData).catch((e) => setError(e.message)), [api, username])
  useEffect(() => { setData(null); load(); const t = setInterval(load, 6000); return () => clearInterval(t) }, [load])
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }) }, [data?.messages?.length])

  async function send(e) {
    e.preventDefault()
    if (!text.trim()) return
    try {
      const m = await (await api(`/messages/with/${encodeURIComponent(username)}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) })).json()
      setData((d) => ({ ...d, messages: [...(d?.messages || []), m] }))
      setText(""); setError(""); onSent()
    } catch (err) { setError(err.message) }
  }

  return (
    <div className="msg-convo" data-testid="messages-conversation">
      <header><h2 data-testid="messages-convo-name">@{username}</h2></header>
      <div className="msg-list">
        {!data ? <p className="rp-muted">{error || "Loading…"}</p> : data.messages.length === 0 ? <p className="rp-muted">Say hello to @{username}.</p> :
          data.messages.map((m) => (
            <div key={m.id} className={`msg-bubble ${m.mine ? "mine" : ""}`} data-testid="messages-bubble">
              <p>{m.text}</p><span>{when(m.created_at)}</span>
            </div>
          ))}
        <div ref={end} />
      </div>
      {error && data && <p className="status" data-testid="messages-error">{error}</p>}
      <form className="msg-compose" onSubmit={send}>
        <input value={text} maxLength={1000} onChange={(e) => setText(e.target.value)} aria-label="Message" placeholder="Write a message…" data-testid="messages-input" />
        <button type="submit" data-testid="messages-send">Send</button>
      </form>
    </div>
  )
}

function Inbox() {
  const api = useApi()
  const [threads, setThreads] = useState(null)
  const [active, setActive] = useState("")
  const load = useCallback(() => api("/messages/threads").then((r) => r.json()).then(setThreads).catch(() => setThreads([])), [api])
  useEffect(() => { load(); const t = setInterval(load, 15000); return () => clearInterval(t) }, [load])
  return (
    <div className="msg-layout">
      <aside className="msg-threads" data-testid="messages-threads">
        <NewChat onPick={setActive} />
        {threads === null ? <p className="rp-muted">Loading…</p> : threads.length === 0 ? <p className="rp-muted">No conversations yet.</p> :
          threads.map((t) => (
            <button key={t.username} type="button" className={`msg-thread ${active === t.username ? "active" : ""}`}
              onClick={() => { setActive(t.username); setTimeout(load, 500) }} data-testid="messages-thread">
              <PersonPic username={t.username} hasPhoto={t.has_photo} />
              <span><strong>@{t.username}</strong><em>{t.last.mine ? "You: " : ""}{t.last.text}</em></span>
              {t.unread > 0 && <b className="side-badge static">{t.unread}</b>}
            </button>
          ))}
      </aside>
      {active ? <Conversation key={active} username={active} onSent={load} /> : (
        <div className="msg-convo empty"><p className="rp-muted">Pick a conversation or message someone by username.</p></div>
      )}
    </div>
  )
}

function Replies() {
  const api = useApi()
  const [list, setList] = useState(null)
  useEffect(() => { api("/me/comment-replies").then((r) => r.json()).then(setList).catch(() => setList([])) }, [api])
  if (!list) return <p className="rp-muted">Loading…</p>
  if (!list.length) return <p className="rp-muted" data-testid="replies-empty">No replies to your comments yet.</p>
  return (
    <div className="msg-replies" data-testid="replies-list">
      {list.map((r) => (
        <article key={r.id} className="msg-reply" data-testid="reply-item">
          <p className="msg-quote">Your comment: “{r.your_comment}”</p>
          <p><strong>@{r.display_name}</strong> replied: {r.message}</p>
          <span>{when(r.created_at)}</span>
        </article>
      ))}
    </div>
  )
}

export default function MessagesScreen() {
  const { profile } = useProfile()
  const [tab, setTab] = useState("messages")
  const pro = (profile?.plan_level || 0) >= 2
  return (
    <Screen kicker="Talk music" title="Messages" testId="messages-screen">
      {!pro ? (
        <UpgradeCard plan="Listener" testId="messages-upgrade" title="Chat with listeners and artists"
          text={`${BILLING_PLANS.listener.name} (${(BILLING_PLANS.listener.cents / 100).toFixed(2)}/mo) includes private messages and replies to your comments.`} />
      ) : (
        <>
          <div className="search-modes">
            {[["messages", "Private messages"], ["replies", "Comment replies"]].map(([k, l]) => (
              <button key={k} type="button" className={tab === k ? "active" : ""} onClick={() => setTab(k)} data-testid={`messages-tab-${k}`}>{l}</button>
            ))}
          </div>
          {tab === "messages" ? <Inbox /> : <Replies />}
        </>
      )}
    </Screen>
  )
}

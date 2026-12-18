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
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="New message: search a username" data-testid="messages-user-search" />
      {list.map((u) => (
        <button key={u.username} type="button" className="thread-row" onClick={() => { onPick(u.username); setQ("") }} data-testid="messages-user-result">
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
      <header className="msg-convo-head"><PersonPic username={username} hasPhoto={data?.has_photo} /><h2 data-testid="messages-convo-name">{username}</h2></header>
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

function Replies() {
  const api = useApi()
  const [list, setList] = useState(null)
  useEffect(() => { api("/me/comment-replies").then((r) => r.json()).then(setList).catch(() => setList([])) }, [api])
  if (!list) return <p className="pane-muted">Loading…</p>
  if (!list.length) return <p className="pane-muted" data-testid="replies-empty">No replies to your comments yet.</p>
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

const day = (iso) => new Date(iso).toLocaleString([], { month: "short", day: "numeric" })
const time = (iso) => new Date(iso).toLocaleString([], { hour: "numeric", minute: "2-digit" }).replace(" ", "").toLowerCase()

function Threads({ threads, active, onPick }) {
  return (
    <div className="side-threads" data-testid="messages-threads">
      <NewChat onPick={onPick} />
      <button type="button" className={`thread-row ${active === "@replies" ? "active" : ""}`} onClick={() => onPick("@replies")} data-testid="messages-tab-replies">
        <span className="msg-pic tone-red">↩</span>
        <span className="thread-text"><strong>Comment replies</strong><em>Replies to your song comments</em></span>
      </button>
      {threads === null ? <p className="loc-loading">Loading…</p> : threads.length === 0 ? <p className="loc-loading">No conversations yet.</p> :
        threads.map((t) => (
          <button key={t.username} type="button" className={`thread-row ${active === t.username ? "active" : ""}`} onClick={() => onPick(t.username)} data-testid="messages-thread">
            <PersonPic username={t.username} hasPhoto={t.has_photo} />
            <span className="thread-text">
              <strong>{t.username}</strong>
              <em>{t.last.mine ? "You: " : ""}{t.last.text}</em>
              <time>{day(t.last.created_at)}&nbsp;&nbsp;{time(t.last.created_at)}</time>
            </span>
            {t.unread > 0 && <b className="side-badge static">{t.unread}</b>}
          </button>
        ))}
    </div>
  )
}

function Upgrade() {
  return (
    <Screen title="Messages" testId="messages-screen">
      <UpgradeCard plan="Listener" testId="messages-upgrade" title="Chat with listeners and artists"
        text={BILLING_PLANS.listener.name + " includes private messages and comment replies."} />
    </Screen>
  )
}

export default function MessagesScreen() {
  const api = useApi()
  const { profile } = useProfile()
  const pro = (profile?.plan_level || 0) >= 2
  const [threads, setThreads] = useState(null)
  const [active, setActive] = useState("")
  const load = useCallback(() => api("/messages/threads").then((r) => r.json()).then(setThreads).catch(() => setThreads([])), [api])
  useEffect(() => { if (!pro) return; load(); const t = setInterval(load, 15000); return () => clearInterval(t) }, [load, pro])
  if (!pro) return <Upgrade />
  const pick = (u) => { setActive(u); setTimeout(load, 600) }
  return (
    <Screen title="Messages" testId="messages-screen" side={<Threads threads={threads} active={active} onPick={pick} />}>
      {active === "@replies" ? <><h2 className="pane-h yellow">Comment Replies</h2><Replies /></>
        : active ? <Conversation key={active} username={active} onSent={load} /> : null}
    </Screen>
  )
}

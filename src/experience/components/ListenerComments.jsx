import { useEffect, useState } from "react"
import UpgradeCard from "./UpgradeCard"
import { initials, useApi, useProfile } from "@experience/lib/profile"

const dateFmt = new Intl.DateTimeFormat("en", { month: "short", day: "numeric" })

export default function ListenerComments({ songKey, songTitle = "" }) {
  const { profile } = useProfile()
  if ((profile?.plan_level || 0) < 2) {
    return (
      <section className="listener-comments" data-testid="listener-comments">
        <div className="comments-heading">
          <div>
            <p className="player-kicker">Listener room</p>
            <h2>Comments</h2>
          </div>
        </div>
        <UpgradeCard plan="Listener" testId="comments-upgrade" title="Join the conversation"
          text="The Listener plan includes comments and replies." />
      </section>
    )
  }
  if (!songKey) return <p className="pane-muted">Loading comments…</p>
  return <CommentsRoom key={songKey} songKey={songKey} songTitle={songTitle} />
}

function CommentsRoom({ songKey, songTitle }) {
  const api = useApi()
  const [comments, setComments] = useState([])
  const [feedback, setFeedback] = useState("")
  const [status, setStatus] = useState("")
  const [sending, setSending] = useState(false)
  const [replyTo, setReplyTo] = useState(null)

  useEffect(() => {
    api(`/comments?song=${encodeURIComponent(songKey)}`).then((r) => r.json()).then(setComments).catch(() => {})
  }, [api, songKey])

  async function submit(e) {
    e.preventDefault()
    const message = feedback.trim()
    if (!message) return setStatus("Write a comment before sending.")
    setSending(true)
    try {
      const res = await api("/comments", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message, parent_id: replyTo?.id, song_key: songKey, song_title: songTitle }),
      })
      const comment = await res.json()
      setComments((c) => [comment, ...c])
      setFeedback("")
      setReplyTo(null)
      setStatus(replyTo ? "Reply sent — it's awaiting review." : "Thanks — your comment is awaiting review.")
    } catch (err) {
      setStatus(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="listener-comments" aria-labelledby="comments-title" data-testid="listener-comments">
      <div className="comments-heading">
        <div>
          <p className="player-kicker">Listener room</p>
          <h2 id="comments-title">Comments</h2>
        </div>
        <span data-testid="comments-count">{comments.length}</span>
      </div>
      <div className="comment-list" data-testid="comment-list">
        {comments.length === 0 ? (
          <div className="comments-empty">
            <strong>Start the conversation</strong>
            <span>Be the first listener to share a thought.</span>
          </div>
        ) : comments.map((c) => (
          <article className="listener-comment" key={c.id} data-testid="comment-item">
            <div className="comment-avatar" aria-hidden="true">{initials(c.display_name)}</div>
            <div>
              <div className="comment-meta">
                <strong>{c.display_name}</strong>
                <span>{c.pending ? "Pending review" : dateFmt.format(new Date(c.created_at))}</span>
              </div>
              {c.reply_to && <p className="comment-reply-to">Replying to @{c.reply_to}</p>}
              <p>{c.message}</p>
              {!c.pending && (
                <button type="button" className="text-link comment-reply-btn" data-testid="comment-reply-button"
                  onClick={() => { setReplyTo(c); document.getElementById("listener-feedback")?.focus() }}>Reply</button>
              )}
            </div>
          </article>
        ))}
      </div>
      <form className="feedback-form" onSubmit={submit} data-testid="comment-form">
        <label htmlFor="listener-feedback">{replyTo ? `Reply to ${replyTo.display_name}` : "Join the conversation"}</label>
        {replyTo && (
          <p className="comment-replying" data-testid="comment-replying">
            Replying to @{replyTo.display_name}
            <button type="button" className="text-link" onClick={() => setReplyTo(null)} data-testid="comment-reply-cancel">Cancel</button>
          </p>
        )}
        <div className="comment-composer">
          <textarea id="listener-feedback" name="feedback" maxLength={600} rows={1} placeholder="Add your feedback..."
            value={feedback} data-testid="comment-input" onChange={(e) => { setFeedback(e.target.value); setStatus("") }} />
          <button type="submit" disabled={sending} data-testid="comment-submit-button">{sending ? "Sending..." : "Post"}</button>
        </div>
        <div className="feedback-form-footer">
          <p className="feedback-status" aria-live="polite" data-testid="comment-status">{status}</p>
          <span>{feedback.length}/600</span>
        </div>
      </form>
    </section>
  )
}

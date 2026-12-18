import { Link, useNavigate } from "react-router-dom"

export default function AuthLayout({ mode = "login", title, backTo, aside, footer, children }) {
  const navigate = useNavigate()
  const isCreate = mode === "create"
  const back = backTo === undefined ? (isCreate ? "/sign-in" : null) : backTo

  return (
    <main className={`login-page ${isCreate ? "create-mode" : ""} ${aside ? "with-aside" : ""}`} data-testid={`auth-page-${mode}`}>
      <section className="login-panel" aria-label="Account">
        {back && (
          <button className="account-back" type="button" data-testid="auth-back-button" onClick={() => navigate(back)}>
            <span aria-hidden="true" />
            Back
          </button>
        )}
        <div className="login-shell">
          <Link className="wordmark nm-logo-link" to="/" aria-label="NewMusiq home" data-testid="auth-wordmark"><span className="nm-logo" aria-hidden="true" /></Link>
          <div className="form-block">
            <p className="eyebrow">Your music home</p>
            {title && <h1 data-testid="auth-title">{title}</h1>}
            <div className="clerk-slot">{children}</div>
            {footer}
          </div>
        </div>
      </section>
      <section className={`brand-panel ${aside ? "plans-panel" : ""}`} aria-label={aside ? "Subscription plans" : "Explore the world through music"}>
        {aside || (
          <>
            <span className="nm-clef" role="img" aria-label="NewMusiq treble clef globe logo" data-testid="auth-clef-logo" />
            <p>Explore the World Through Music</p>
          </>
        )}
      </section>
    </main>
  )
}

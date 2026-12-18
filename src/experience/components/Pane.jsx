import { useNavigate } from "react-router-dom"

export function useClose() {
  const navigate = useNavigate()
  return () => (window.history.state?.idx > 0 ? navigate(-1) : navigate("/"))
}

export default function Pane({ tone = "purple", title, titleClass = "", children, testId, actions }) {
  const close = useClose()
  return (
    <div className={`pane pane-${tone}`} data-testid={testId}>
      <div className="pane-deco" aria-hidden="true" />
      <button type="button" className="pane-close" aria-label="Close" onClick={close} data-testid="pane-close">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
      </button>
      <div className="pane-body">
        {(title || actions) && (
          <header className="pane-head">
            {title && <h1 className={`pane-title ${titleClass}`}>{title}</h1>}
            {actions}
          </header>
        )}
        {children}
      </div>
    </div>
  )
}

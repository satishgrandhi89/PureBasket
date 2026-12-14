// Shows the small notification messages in the corner of the screen.
export default function Toast({ toasts }) {
  return (
    <div className="toast-wrap" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`} role="status">
          <span className="toast-icon"><i className={`fa-solid ${t.type === 'error' ? 'fa-exclamation' : 'fa-check'}`} /></span>
          {t.message}
        </div>
      ))}
    </div>
  )
}

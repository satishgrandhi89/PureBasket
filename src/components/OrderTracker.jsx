import { ORDER_STEPS, formatDate, formatTime } from '../context/OrdersContext.jsx'

// Shows the delivery steps of one order. Steps already reached are filled in green.
export default function OrderTracker({ order }) {
  if (order.status === 'Cancelled') {
    return <p className="cancelled-note"><i className="fa-solid fa-circle-xmark" /> This order was cancelled.</p>
  }
  const reached = ORDER_STEPS.indexOf(order.status)
  return (
    <ol className="tracker">
      {ORDER_STEPS.map((step, i) => {
        const entry = order.history.find((h) => h.status === step)
        return (
          <li key={step} className={i <= reached ? 'done' : ''}>
            <span className="tracker-dot">{i <= reached ? <i className="fa-solid fa-check" /> : i + 1}</span>
            <strong>{step}</strong>
            <small>{entry ? `${formatDate(entry.at)}, ${formatTime(entry.at)}` : 'Pending'}</small>
          </li>
        )
      })}
    </ol>
  )
}

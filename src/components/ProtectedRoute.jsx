import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Only shows its children when the simulated admin session exists.
// NOTE: this is front-end only and NOT secure. Real sites must check on a server.
export default function ProtectedRoute({ children }) {
  const { isAdmin } = useAuth()
  return isAdmin ? children : <Navigate to="/login" replace />
}

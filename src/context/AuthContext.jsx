import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

// DEMO authentication only. Real websites must verify passwords on a secure server.
// - Registered customers are kept only in memory (they disappear on refresh).
// - No password is ever saved in localStorage.
// - We save just the logged-in customer's name/email in sessionStorage so refresh keeps you signed in.
const DEMO_CUSTOMER = { name: 'Demo Customer', email: 'demo@purebasket.com', password: 'Demo@123' }
const ADMIN = { email: 'admin@freshmart.com', password: 'Admin@123' }

export function AuthProvider({ children }) {
  const [users, setUsers] = useState([DEMO_CUSTOMER])
  const [user, setUser] = useState(() => JSON.parse(sessionStorage.getItem('pb_user') || 'null'))
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem('pb_admin') === 'yes')

  const register = (name, email, password) => {
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: 'This email is already registered.' }
    }
    setUsers([...users, { name, email, password }])
    return { ok: true }
  }

  const login = (email, password) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (!found) return { ok: false }
    const safeUser = { name: found.name, email: found.email } // no password stored
    setUser(safeUser)
    sessionStorage.setItem('pb_user', JSON.stringify(safeUser))
    return { ok: true, name: found.name }
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem('pb_user')
  }

  const adminLogin = (email, password) => {
    if (email === ADMIN.email && password === ADMIN.password) {
      setIsAdmin(true)
      sessionStorage.setItem('pb_admin', 'yes')
      return true
    }
    return false
  }

  const adminLogout = () => {
    setIsAdmin(false)
    sessionStorage.removeItem('pb_admin')
  }

  return (
    <AuthContext.Provider value={{ user, isAdmin, register, login, logout, adminLogin, adminLogout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

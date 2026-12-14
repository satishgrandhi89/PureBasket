import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

// ONE login form for everyone.
// - Admin details  -> admin session starts and we open the admin dashboard.
// - Customer details -> customer login and we open the home page.
export default function Login() {
  const { login, adminLogin } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state && location.state.from // e.g. '/checkout' when a guest tried to buy
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Enter a valid email address.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')

    // 1) Try the admin account first.
    if (adminLogin(email.trim(), password)) {
      showToast('Admin login successful')
      return navigate('/admin/dashboard')
    }

    // 2) Otherwise try a customer account.
    const result = login(email.trim(), password)
    if (result.ok) {
      showToast(`Login successful. Welcome, ${result.name}!`)
      return navigate(from || '/', { replace: true })
    }

    setError('Invalid email or password.')
    showToast('Invalid login credentials', 'error')
  }

  return (
    <div className="container page auth-page">
      <form className="form-card auth-card" onSubmit={handleSubmit} noValidate>
        <h1>Login</h1>
        <p className="muted">{from ? 'Please login to continue with your order.' : 'Customers and admins log in here.'}</p>
        {error && <p className="error-box" role="alert">{error}</p>}
        <div className="field">
          <label htmlFor="l-email">Email address</label>
          <input id="l-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError('') }} placeholder="name@example.com" />
        </div>
        <div className="field">
          <label htmlFor="l-pass">Password</label>
          <input id="l-pass" type={show ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value); setError('') }} />
        </div>
        <label className="check"><input type="checkbox" checked={show} onChange={() => setShow(!show)} /> Show password</label>
        <button className="btn btn-primary btn-block" type="submit">Login</button>
        <p className="center">New here? <Link to="/register" state={location.state}>Create an account</Link></p>
      </form>
    </div>
  )
}

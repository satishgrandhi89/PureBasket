import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

export default function Register() {
  const { register } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  const update = (field) => (e) => { setForm({ ...form, [field]: e.target.value }); setError('') }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.name.trim().length < 3) return setError('Enter your full name (at least 3 characters).')
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Enter a valid email address.')
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    const result = register(form.name.trim(), form.email, form.password)
    if (!result.ok) return setError(result.message)
    showToast('Registration successful. Please log in.')
    navigate('/login', { state: location.state })
  }

  return (
    <div className="container page auth-page">
      <form className="form-card auth-card" onSubmit={handleSubmit} noValidate>
        <h1>Create account</h1>
        <p className="muted">Join PureBasket in a few seconds.</p>
        {error && <p className="error-box" role="alert">{error}</p>}
        <div className="field"><label htmlFor="r-name">Full name</label><input id="r-name" value={form.name} onChange={update('name')} /></div>
        <div className="field"><label htmlFor="r-email">Email address</label><input id="r-email" type="email" value={form.email} onChange={update('email')} /></div>
        <div className="field"><label htmlFor="r-pass">Password</label><input id="r-pass" type={show ? 'text' : 'password'} value={form.password} onChange={update('password')} /></div>
        <div className="field"><label htmlFor="r-conf">Confirm password</label><input id="r-conf" type={show ? 'text' : 'password'} value={form.confirm} onChange={update('confirm')} /></div>
        <label className="check"><input type="checkbox" checked={show} onChange={() => setShow(!show)} /> Show passwords</label>
        <button className="btn btn-primary btn-block" type="submit">Register</button>
        <p className="center">Already have an account? <Link to="/login" state={location.state}>Login</Link></p>
      </form>
    </div>
  )
}

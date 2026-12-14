import { useState } from 'react'
import { useToast } from '../context/ToastContext.jsx'

export default function Contact() {
  const { showToast } = useToast()
  const empty = { name: '', email: '', subject: '', message: '' }
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = {}
    if (form.name.trim().length < 3) found.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Enter a valid email address.'
    if (form.subject.trim().length < 3) found.subject = 'Enter a subject.'
    if (form.message.trim().length < 10) found.message = 'Message must be at least 10 characters.'
    setErrors(found)
    if (Object.keys(found).length > 0) return
    showToast('Message sent. We will reply soon.') // no backend: the form only simulates sending
    setForm(empty)
  }

  return (
    <div className="container page">
      <h1>Contact us</h1>
      <div className="contact-layout">
        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <div className="field"><label htmlFor="ct-name">Your name</label><input id="ct-name" value={form.name} onChange={update('name')} />{errors.name && <p className="error-text">{errors.name}</p>}</div>
          <div className="field"><label htmlFor="ct-email">Email address</label><input id="ct-email" type="email" value={form.email} onChange={update('email')} />{errors.email && <p className="error-text">{errors.email}</p>}</div>
          <div className="field"><label htmlFor="ct-subject">Subject</label><input id="ct-subject" value={form.subject} onChange={update('subject')} />{errors.subject && <p className="error-text">{errors.subject}</p>}</div>
          <div className="field"><label htmlFor="ct-msg">Message</label><textarea id="ct-msg" rows="5" value={form.message} onChange={update('message')} />{errors.message && <p className="error-text">{errors.message}</p>}</div>
          <button className="btn btn-primary btn-lg" type="submit"><i className="fa-solid fa-paper-plane" /> Send message</button>
        </form>
        <aside className="info-card">
          <h2>Visit or call us</h2>
          <p><i className="fa-solid fa-envelope" /> <strong>Email</strong><br />hello@purebasket.example</p>
          <p><i className="fa-solid fa-phone" /> <strong>Phone</strong><br />+91 98765 43210</p>
          <p><i className="fa-solid fa-location-dot" /> <strong>Address</strong><br />12 Market Road, Hyderabad, Telangana 500001</p>
          <p><i className="fa-solid fa-clock" /> <strong>Hours</strong><br />Every day, 7 am to 10 pm</p>
        </aside>
      </div>
    </div>
  )
}

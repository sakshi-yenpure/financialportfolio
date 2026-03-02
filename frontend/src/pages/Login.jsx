import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API } from '../lib/api.js'
import { setToken } from '../lib/auth.js'

export default function Login() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const tokens = await API.token({ username: email, password })
      setToken(tokens)
      navigate('/portfolio')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-left">
        <h1 className="hero-title">Welcome back</h1>
        <p className="hero-sub">Sign in to manage your portfolio and track markets.</p>
      </div>
      <div className="auth-right">
        <div className="auth-card glass">
          <h2 style={{marginTop:0}}>Login</h2>
          <div className="social-row">
            <button type="button" className="social-btn"><span>G</span> Continue with Google</button>
            <button type="button" className="social-btn"><span></span> Continue with Apple</button>
          </div>
          {error && <div className="error">{error}</div>}
          <form onSubmit={submit} className="form" autoComplete="off">
            <input placeholder="Full name" value={name} onChange={(e)=>setName(e.target.value)} name="login-name" autoComplete="off" autoCorrect="off" autoCapitalize="none" />
            <input placeholder="Phone number" value={phone} onChange={(e)=>setPhone(e.target.value)} name="login-phone" autoComplete="off" autoCorrect="off" autoCapitalize="none" />
            <input placeholder="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} name="login-email" autoComplete="off" autoCorrect="off" autoCapitalize="none" />
            <input placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} name="login-password" autoComplete="new-password" autoCorrect="off" autoCapitalize="none" />
            <button className="btn" type="submit">Login</button>
          </form>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API } from '../lib/api.js'
import { setToken } from '../lib/auth.js'

export default function Signup() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [ok, setOk] = useState(false)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setOk(false)
    try {
      if (!name.trim()) return setError('Enter your name')
      if (!phone.trim()) return setError('Enter your phone number')
      await API.signup({ name, phone, email, password })
      // Auto-login after signup
      const tokens = await API.token({ username: email, password })
      setToken(tokens)
      setOk(true)
      navigate('/portfolio')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-left">
        <h1 className="hero-title">Create your free account</h1>
        <p className="hero-sub">Explore powerful tools for tracking and managing your investments.</p>
      </div>
      <div className="auth-right">
        <div className="auth-card glass">
          <h2 style={{marginTop:0}}>Sign up</h2>
          <div className="social-row">
            <button type="button" className="social-btn"><span>G</span> Continue with Google</button>
            <button type="button" className="social-btn"><span></span> Continue with Apple</button>
          </div>
          {ok && <div className="ok">Account created</div>}
          {error && <div className="error">{error}</div>}
          <form onSubmit={submit} className="form" autoComplete="off">
            <input placeholder="Full name" value={name} onChange={(e)=>setName(e.target.value)} name="signup-name" autoComplete="off" autoCorrect="off" autoCapitalize="none" />
            <input placeholder="Phone number" value={phone} onChange={(e)=>setPhone(e.target.value)} name="signup-phone" autoComplete="off" autoCorrect="off" autoCapitalize="none" />
            <input placeholder="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} name="signup-email" autoComplete="off" autoCorrect="off" autoCapitalize="none" />
            <input placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} name="signup-password" autoComplete="new-password" autoCorrect="off" autoCapitalize="none" />
            <button className="btn" type="submit">Create account</button>
          </form>
        </div>
      </div>
    </div>
  )
}

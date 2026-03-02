import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Sector from './pages/Sector.jsx'
import News from './pages/News.jsx'
import Profile from './pages/Profile.jsx'
import { getToken, clearToken } from './lib/auth.js'

function Navbar() {
  const navigate = useNavigate()
  const token = getToken()
  const logout = () => {
    clearToken()
    navigate('/login')
  }
  return (
    <header className="header glass">
      <div className="hdr-left">
        <div className="logo">MY FINANCE</div>
        <div className="search">
          <input placeholder="Search stocks" />
        </div>
      </div>
      <div className="hdr-right">
        <Link className="icon-btn" to="/portfolio">Portfolio</Link>
        <Link className="icon-btn" to="/news">News</Link>
        <Link className="icon-btn" to="/signup">Signup</Link>
        <Link className="icon-btn" to="/profile">My Profile</Link>
        <button className="icon-btn">🔔</button>
      </div>
    </header>
  )
}

function Protected({ children }) {
  const token = getToken()
  if (!token) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <div className="app">
      <div className="gradient-bg"/>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="/portfolio" element={<Protected><Portfolio /></Protected>} />
          <Route path="/portfolio/:sector" element={<Protected><Sector /></Protected>} />
          <Route path="/news" element={<News />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  )
}

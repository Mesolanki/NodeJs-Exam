import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <div className="user-avatar" style={{ background: 'var(--primary-color)' }}>TM</div>
        TaskPro
      </Link>
      
      <div className="navbar-links">
        {user ? (
          <div className="nav-user">
            <NavLink to="/tasks" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Dashboard</NavLink>
            <div className="user-profile-summary">
                <span className="user-avatar">{user.name.charAt(0).toUpperCase()}</span>
                <span className="username">{user.name}</span>
            </div>
            <button onClick={onLogout} className="btn-logout" title="Logout">
                <i>Logout</i>
            </button>
          </div>
        ) : (
          <>
            <NavLink to="/login" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Login</NavLink>
            <NavLink to="/signup" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Get Started</NavLink>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar


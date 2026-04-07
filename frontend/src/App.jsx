import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './Pages/Login'
import Signup from './Pages/SignUp'
import TaskPage from './Pages/TaskPage'
import './App.css'

const App = () => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const handleLogin = (userData, token) => {
    const userWithToken = { ...userData, token }
    setUser(userWithToken)
    localStorage.setItem('user', JSON.stringify(userWithToken))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="container">
        <Routes>
          <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/tasks" />} />
          <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/tasks" />} />
          <Route path="/tasks" element={user ? <TaskPage user={user} /> : <Navigate to="/login" />} />
          <Route path="/" element={<Navigate to={user ? "/tasks" : "/login"} />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

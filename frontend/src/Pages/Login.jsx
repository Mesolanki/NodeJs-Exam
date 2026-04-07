import React, { useState } from 'react'
import api from '../api'
import { useNavigate, Link } from 'react-router-dom'

const Login = ({ onLogin }) => {
    const [formData, setFormData] = useState({ name: '', password: '' })
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)
        try {
            const response = await api.post('/user/login', formData)
            if (response.data.user && response.data.token) {
                onLogin(response.data.user, response.data.token)
                navigate('/tasks')
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card glass-effect">
                <div className="auth-header">
                    <h2>Welcome Back</h2>
                    <p>Enter your details to access your tasks</p>
                </div>
                {error && <div className="error-badge">{error}</div>}
                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label>Username</label>
                        <input 
                            type="text" 
                            autoComplete="username"
                            value={formData.name} 
                            onChange={(e) => setFormData({...formData, name: e.target.value})} 
                            required 
                            placeholder="e.g. john_doe"
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input 
                            type="password" 
                            autoComplete="current-password"
                            value={formData.password} 
                            onChange={(e) => setFormData({...formData, password: e.target.value})} 
                            required 
                            placeholder="••••••••"
                        />
                    </div>
                    <button type="submit" className="btn-primary" disabled={isLoading}>
                        {isLoading ? 'Logging in...' : 'Login'}
                    </button>
                </form>
                <div className="auth-footer">
                    <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Login

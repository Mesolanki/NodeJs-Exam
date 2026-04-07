import React, { useState } from 'react'
import api from '../api'
import { useNavigate, Link } from 'react-router-dom'

const Signup = () => {
    const [formData, setFormData] = useState({ name: '', password: '', roles: ['user'] })
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)
        try {
            await api.post('/user/add', formData)
            navigate('/login')
        } catch (err) {
            setError(err.response?.data?.message || 'Signup failed. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card glass-effect">
                <div className="auth-header">
                    <h2>Create Account</h2>
                    <p>Join us to manage your tasks efficiently</p>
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
                            placeholder="Choose a unique username"
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input 
                            type="password" 
                            autoComplete="new-password"
                            value={formData.password} 
                            onChange={(e) => setFormData({...formData, password: e.target.value})} 
                            required 
                            placeholder="••••••••"
                        />
                    </div>
                    <div className="form-group">
                        <label>Role</label>
                        <select 
                            value={formData.roles[0]} 
                            onChange={(e) => setFormData({...formData, roles: [e.target.value]})}
                            className="role-select"
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <button type="submit" className="btn-primary" disabled={isLoading}>
                        {isLoading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>
                <div className="auth-footer">
                    <p>Already have an account? <Link to="/login">Login</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Signup

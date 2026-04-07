import React, { useState, useEffect, useCallback } from 'react'
import api from '../api'

const TaskPage = ({ user }) => {
    const [tasks, setTasks] = useState([])
    const [newTask, setNewTask] = useState({ title: '', description: '', status: 'pending' })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [editingId, setEditingId] = useState(null)

    const fetchTasks = useCallback(async () => {
        setLoading(true)
        setError('')
        try {
            const response = await api.get('/tasks')
            setTasks(response.data)
        } catch (err) {
            console.error('Error fetching tasks', err)
            setError('Failed to load tasks. Please try again.')
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchTasks()
    }, [fetchTasks])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        try {
            if (editingId) {
                await api.put(`/tasks/${editingId}`, newTask)
                setEditingId(null)
            } else {
                await api.post('/tasks/add', { ...newTask, assignedTo: user.name })
            }
            setNewTask({ title: '', description: '', status: 'pending' })
            fetchTasks()
        } catch (err) {
            console.error('Error saving task', err)
            setError('Failed to save task. Please check your permissions.')
        }
    }

    const handleEditClick = (task) => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setEditingId(task._id)
        setNewTask({ 
            title: task.title, 
            description: task.description, 
            status: task.status 
        })
    }

    const handleDeleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        setError('')
        try {
            await api.delete(`/tasks/${id}`)
            fetchTasks()
        } catch (err) {
            console.error('Error deleting task', err)
            setError('Failed to delete task. Only admins can delete tasks.')
        }
    }

    const isAdmin = user.roles && user.roles.includes('admin');

    return (
        <div className="task-page-container">
            <header className="page-header glass-effect">
                <div className="header-content">
                    <h1>Task Dashboard</h1>
                    <div className="user-info">
                        <span className="welcome-text">Welcome, <strong>{user.name}</strong></span>
                        <span className={`role-badge ${isAdmin ? 'admin' : 'user'}`}>
                            {isAdmin ? 'Administrator' : 'Contributor'}
                        </span>
                    </div>
                </div>
            </header>

            {error && <div className="error-banner">{error}</div>}

            <div className="task-content-layout">
                {isAdmin && (
                    <aside className="task-sidebar">
                        <div className="card glass-effect sticky-form">
                            <h3>{editingId ? 'Edit Task' : 'Create New Task'}</h3>
                            <form onSubmit={handleSubmit} className="task-form">
                                <div className="form-group">
                                    <label>Task Title</label>
                                    <input
                                        type="text"
                                        value={newTask.title}
                                        onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                        required
                                        placeholder="What needs to be done?"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea
                                        value={newTask.description}
                                        onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                                        placeholder="Add more details..."
                                        rows="4"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Priority Status</label>
                                    <select
                                        value={newTask.status}
                                        onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="in-progress">In Progress</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </div>
                                <div className="form-actions">
                                    <button type="submit" className="btn-primary full-width">
                                        {editingId ? 'Update Task' : 'Add Task'}
                                    </button>
                                    {editingId && (
                                        <button 
                                            type="button" 
                                            className="btn-secondary full-width" 
                                            onClick={() => {
                                                setEditingId(null)
                                                setNewTask({ title: '', description: '', status: 'pending' })
                                            }}
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </aside>
                )}

                <main className={`task-main ${!isAdmin ? 'full-width' : ''}`}>
                    <div className="card glass-effect">
                        <div className="card-header">
                            <h3>Active Tasks</h3>
                            <span className="task-count">{tasks.length} total</span>
                        </div>
                        
                        {loading && tasks.length === 0 ? (
                            <div className="loading-state">
                                <div className="spinner"></div>
                                <p>Syncing tasks...</p>
                            </div>
                        ) : (
                            <div className="task-grid">
                                {tasks.map(task => (
                                    <div key={task._id} className={`task-card status-${task.status}`}>
                                        <div className="task-badge">{task.status.replace('-', ' ')}</div>
                                        <div className="task-card-body">
                                            <h4>{task.title}</h4>
                                            <p>{task.description || 'No description provided.'}</p>
                                            {task.assignedTo && (
                                                <div className="task-meta">
                                                    <span>Assigned to: {task.assignedTo}</span>
                                                </div>
                                            )}
                                        </div>
                                        {isAdmin && (
                                            <div className="task-card-actions">
                                                <button className="btn-icon btn-edit" title="Edit Task" onClick={() => handleEditClick(task)}>
                                                    <i>✎</i>
                                                </button>
                                                <button className="btn-icon btn-delete" title="Delete Task" onClick={() => handleDeleteTask(task._id)}>
                                                    <i>✕</i>
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                                {tasks.length === 0 && (
                                    <div className="empty-state">
                                        <div className="empty-icon">📂</div>
                                        <p>No tasks found. {isAdmin ? 'Start by creating one!' : 'Check back later.'}</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    )
}

export default TaskPage
import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1';

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '' });

  // 1. Auth: Register/Login
  const handleAuth = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/users/login' : '/users';
    try {
      const { data } = await axios.post(`${API_URL}${endpoint}`, formData);
      localStorage.setItem('token', data.token);
      setToken(data.token);
      alert('Success!');
    } catch (err) {
      alert(err.response?.data?.message || 'Error occurred');
    }
  };

  // 2. CRUD: Get Tasks
  const fetchTasks = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/tasks`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(data);
    } catch (err) { console.error(err); }
  };

  // 3. CRUD: Create Task
  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/tasks`, newTask, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewTask({ title: '', description: '' });
      fetchTasks();
    } catch (err) { alert('Failed to create task'); }
  };

  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);

  if (!token) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px', margin: 'auto' }}>
          {!isLogin && <input placeholder="Name" onChange={e => setFormData({...formData, name: e.target.value})} />}
          <input placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
          <input type="password" placeholder="Password" onChange={e => setFormData({...formData, password: e.target.value})} />
          <button type="submit">{isLogin ? 'Login' : 'Sign Up'}</button>
        </form>
        <p onClick={() => setIsLogin(!isLogin)} style={{ cursor: 'pointer', color: 'blue' }}>
          {isLogin ? 'Need an account? Register' : 'Have an account? Login'}
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Task Dashboard</h1>
      <button onClick={() => { localStorage.removeItem('token'); setToken(''); }}>Logout</button>
      
      <form onSubmit={handleCreateTask} style={{ marginTop: '20px' }}>
        <h3>Create New Task</h3>
        <input placeholder="Title" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} required />
        <input placeholder="Description" value={newTask.description} onChange={e => setNewTask({...newTask, description: e.target.value})} required />
        <button type="submit">Add Task</button>
      </form>

      <div style={{ marginTop: '20px' }}>
        <h3>Your Tasks</h3>
        {tasks.map(task => (
          <div key={task._id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
            <h4>{task.title}</h4>
            <p>{task.description}</p>
            <small>Status: {task.status}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
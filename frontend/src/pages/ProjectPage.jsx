import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProjectPage() {
  const { id } = useParams();
  const { authFetch } = useAuth();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [taskError, setTaskError] = useState('');
  const [memberError, setMemberError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [projectData, taskData] = await Promise.all([
          authFetch(`/projects/${id}`),
          authFetch('/tasks'),
        ]);
        setProject(projectData);
        setTasks(taskData.filter((task) => task.projectId === id));
      } catch (err) {
        setTaskError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [authFetch, id]);

  const handleCreateTask = async (event) => {
    event.preventDefault();
    setTaskError('');
    try {
      const newTask = await authFetch('/tasks', {
        method: 'POST',
        body: JSON.stringify({ title, description, dueDate: dueDate || undefined, projectId: id, assignedToId: null }),
      });
      setTasks((prev) => [newTask, ...prev]);
      setTitle('');
      setDescription('');
      setDueDate('');
    } catch (err) {
      setTaskError(err.message);
    }
  };

  const handleInvite = async (event) => {
    event.preventDefault();
    setMemberError('');
    try {
      await authFetch(`/projects/${id}/members`, {
        method: 'POST',
        body: JSON.stringify({ email: memberEmail }),
      });
      setMemberEmail('');
      const refreshed = await authFetch(`/projects/${id}`);
      setProject(refreshed);
    } catch (err) {
      setMemberError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
          <p style={{ color: '#94a3b8' }}>Loading project details...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❌</div>
        <p>Project not found</p>
      </div>
    );
  }

  return (
    <div className="container project-page">
      <div style={{ marginBottom: '1rem' }}>
        <button onClick={() => navigate('/')} style={{ background: 'transparent', color: '#06b6d4', border: '1px solid rgba(6, 182, 212, 0.3)', marginBottom: '1.5rem' }}>
          ← Back to Dashboard
        </button>
      </div>

      <section className="section-card">
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ margin: '0 0 0.5rem' }}>📌 {project.name}</h1>
          <p style={{ margin: '0', color: '#94a3b8', fontSize: '1rem' }}>{project.description || 'No description provided'}</p>
        </div>
        <div className="meta-row">
          <span>👤 Owner: {project.owner?.name}</span>
          <span>📧 {project.owner?.email}</span>
          <span>📅 Due: {project.dueDate || 'No deadline'}</span>
        </div>
      </section>

      <section className="section-card">
        <h2>👥 Team Members ({project.members.length})</h2>
        <div className="project-page" style={{ marginBottom: '1.5rem' }}>
          {project.members.length === 0 ? (
            <p style={{ color: '#94a3b8', margin: '1rem 0' }}>No team members yet. Invite someone to collaborate!</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {project.members.map((member) => (
                <li key={member.id} style={{ padding: '0.8rem', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <strong>{member.name}</strong> · <span style={{ color: '#94a3b8' }}>{member.email}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        
        <form className="small-form" onSubmit={handleInvite}>
          <div>
            <label>Invite Team Member by Email</label>
            <input
              placeholder="colleague@company.com"
              value={memberEmail}
              onChange={(e) => setMemberEmail(e.target.value)}
              type="email"
              required
            />
          </div>
          <button type="submit" style={{ width: '100%' }}>Send Invite</button>
        </form>
        {memberError && <div className="error">{memberError}</div>}
      </section>

      <section className="section-card">
        <h2>➕ Create New Task</h2>
        <form className="small-form" onSubmit={handleCreateTask}>
          <div>
            <label>Task Title</label>
            <input 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              placeholder="What needs to be done?" 
              required 
            />
          </div>
          <div>
            <label>Description</label>
            <textarea 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              placeholder="Add details about this task" 
              style={{ resize: 'vertical', minHeight: '80px' }}
            />
          </div>
          <div>
            <label>Due Date</label>
            <input 
              type="date" 
              value={dueDate} 
              onChange={(e) => setDueDate(e.target.value)} 
            />
          </div>
          <button type="submit" style={{ width: '100%' }}>Create Task</button>
        </form>
        {taskError && <div className="error">{taskError}</div>}
      </section>

      <section className="section-card">
        <h2>📋 Project Tasks ({tasks.length})</h2>
        {tasks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
            <p>No tasks yet. Create one to get started!</p>
          </div>
        ) : (
          <div className="item-grid">
            {tasks.map((task) => (
              <div key={task.id} className="task-card">
                <h3>✓ {task.title}</h3>
                <p>{task.description || 'No description'}</p>
                <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
                  <span style={{ display: 'inline-block', background: 'rgba(139, 92, 246, 0.2)', padding: '0.3rem 0.8rem', borderRadius: '8px', fontSize: '0.85rem', color: '#a78bfa', fontWeight: 600 }}>
                    {task.status || 'todo'}
                  </span>
                </div>
                <div className="meta-row">
                  <span>👤 {task.assignee?.name || 'Unassigned'}</span>
                  <span>📅 {task.dueDate || 'Unscheduled'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

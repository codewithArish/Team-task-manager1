import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function DashboardPage() {
  const { authFetch, user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [projectDueDate, setProjectDueDate] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [summaryData, projectsData, tasksData] = await Promise.all([
          authFetch('/dashboard/summary'),
          authFetch('/projects'),
          authFetch('/tasks'),
        ]);
        setSummary(summaryData);
        setProjects(projectsData);
        setTasks(tasksData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [authFetch]);

  const handleCreateProject = async (event) => {
    event.preventDefault();
    setError('');
    try {
      const project = await authFetch('/projects', {
        method: 'POST',
        body: JSON.stringify({ name: projectName, description: projectDescription, dueDate: projectDueDate || undefined }),
      });
      setProjects((prev) => [project, ...prev]);
      setProjectName('');
      setProjectDescription('');
      setProjectDueDate('');
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
          <p style={{ color: '#94a3b8' }}>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}! 👋</h1>
        <p>{user?.role === 'ADMIN' ? '🔐 Administrator' : '👤 Team Member'}</p>
      </div>

      {error && <div className="error" style={{ marginBottom: '2rem' }}>{error}</div>}

      <section className="summary-grid">
        <div className="card">
          <h2>📊 Projects</h2>
          <p>{summary ? summary.projectCount : '--'}</p>
        </div>
        <div className="card">
          <h2>✓ Tasks</h2>
          <p>{summary ? summary.taskCount : '--'}</p>
        </div>
        <div className="card">
          <h2>⏱️ Overdue</h2>
          <p>{summary ? summary.overdueCount : '--'}</p>
        </div>
      </section>

      <section className="section-card">
        <h2>🚀 Create New Project</h2>
        <form className="small-form" onSubmit={handleCreateProject}>
          <div>
            <label>Project Name</label>
            <input 
              value={projectName} 
              onChange={(e) => setProjectName(e.target.value)} 
              placeholder="Enter project name" 
              required 
            />
          </div>
          <div>
            <label>Description</label>
            <textarea 
              value={projectDescription} 
              onChange={(e) => setProjectDescription(e.target.value)} 
              placeholder="What is this project about?" 
              style={{ resize: 'vertical', minHeight: '80px' }}
            />
          </div>
          <div>
            <label>Due Date</label>
            <input 
              type="date" 
              value={projectDueDate} 
              onChange={(e) => setProjectDueDate(e.target.value)} 
            />
          </div>
          <button type="submit" style={{ width: '100%' }}>Create Project</button>
        </form>
      </section>

      <section className="section-card">
        <h2>📁 Active Projects</h2>
        {projects.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
            <p>No projects yet. Create one to get started!</p>
          </div>
        ) : (
          <div className="item-grid">
            {projects.map((project) => (
              <Link key={project.id} to={`/projects/${project.id}`} className="project-card">
                <h3>📌 {project.name}</h3>
                <p>{project.description || 'No description provided'}</p>
                <div className="meta-row">
                  <span>👤 {project.owner?.name || 'Unknown'}</span>
                  <span>📅 {project.dueDate || 'No deadline'}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="section-card">
        <h2>📋 Recent Tasks</h2>
        {tasks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
            <p>No tasks yet. Start by creating a project and adding tasks!</p>
          </div>
        ) : (
          <div className="item-grid">
            {tasks.slice(0, 8).map((task) => (
              <div key={task.id} className="task-card">
                <h3>✓ {task.title}</h3>
                <p>{task.description || 'No description'}</p>
                <div style={{ marginTop: '1rem' }}>
                  <span style={{ display: 'inline-block', background: 'rgba(6, 182, 212, 0.2)', padding: '0.3rem 0.8rem', borderRadius: '8px', fontSize: '0.85rem', color: '#06b6d4', fontWeight: 600 }}>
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

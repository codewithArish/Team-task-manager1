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

  useEffect(() => {
    Promise.all([authFetch('/dashboard/summary'), authFetch('/projects'), authFetch('/tasks')])
      .then(([summaryData, projectsData, tasksData]) => {
        setSummary(summaryData);
        setProjects(projectsData);
        setTasks(tasksData);
      })
      .catch((err) => setError(err.message));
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

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}</h1>
        <p>Your role: {user?.role}</p>
      </div>

      {error && <div className="error">{error}</div>}

      <section className="summary-grid">
        <div className="card">
          <h2>Projects</h2>
          <p>{summary ? summary.projectCount : '--'}</p>
        </div>
        <div className="card">
          <h2>Tasks</h2>
          <p>{summary ? summary.taskCount : '--'}</p>
        </div>
        <div className="card">
          <h2>Overdue</h2>
          <p>{summary ? summary.overdueCount : '--'}</p>
        </div>
      </section>

      <section className="card section-card">
        <h2>Create a Project</h2>
        <form className="small-form" onSubmit={handleCreateProject}>
          <input value={projectName} onChange={(e) => setProjectName(e.target.value)} placeholder="Project name" required />
          <input value={projectDescription} onChange={(e) => setProjectDescription(e.target.value)} placeholder="Description" />
          <input type="date" value={projectDueDate} onChange={(e) => setProjectDueDate(e.target.value)} />
          <button type="submit">Create Project</button>
        </form>
      </section>

      <section className="section-card">
        <h2>Active Projects</h2>
        {projects.length === 0 ? (
          <p>No projects yet. Create one to get started.</p>
        ) : (
          <div className="item-grid">
            {projects.map((project) => (
              <Link key={project.id} to={`/projects/${project.id}`} className="project-card">
                <h3>{project.name}</h3>
                <p>{project.description || 'No description'}</p>
                <div className="meta-row">
                  <span>{project.owner?.name || 'Owner unknown'}</span>
                  <span>{project.dueDate || 'No due date'}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="section-card">
        <h2>Recent Tasks</h2>
        {tasks.length === 0 ? (
          <p>No tasks found.</p>
        ) : (
          <div className="item-grid">
            {tasks.slice(0, 8).map((task) => (
              <div key={task.id} className="task-card">
                <h3>{task.title}</h3>
                <p>Status: {task.status}</p>
                <p>Due: {task.dueDate || 'No due date'}</p>
                <p>Assigned: {task.assignee?.name || 'Unassigned'}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

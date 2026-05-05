import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProjectPage() {
  const { id } = useParams();
  const { authFetch } = useAuth();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [assignedToEmail, setAssignedToEmail] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [taskError, setTaskError] = useState('');
  const [memberError, setMemberError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      const [projectData, taskData] = await Promise.all([
        authFetch(`/projects/${id}`),
        authFetch('/tasks'),
      ]);
      setProject(projectData);
      setTasks(taskData.filter((task) => task.projectId === id));
    };

    loadData().catch(() => {});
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

  if (!project) {
    return <div className="container"><p>Loading project…</p></div>;
  }

  return (
    <div className="container project-page">
      <div className="section-card">
        <h1>{project.name}</h1>
        <p>{project.description || 'This project does not have a description yet.'}</p>
        <div className="meta-row">
          <span>Owner: {project.owner?.name}</span>
          <span>Due: {project.dueDate || 'No due date'}</span>
        </div>
      </div>

      <section className="section-card">
        <h2>Team Members</h2>
        <ul>
          {project.members.map((member) => (
            <li key={member.id}>{member.name} — {member.email}</li>
          ))}
        </ul>
        <form className="small-form" onSubmit={handleInvite}>
          <input
            placeholder="Invite by email"
            value={memberEmail}
            onChange={(e) => setMemberEmail(e.target.value)}
            type="email"
            required
          />
          <button type="submit">Invite member</button>
        </form>
        {memberError && <div className="error">{memberError}</div>}
      </section>

      <section className="section-card">
        <h2>Create Task</h2>
        <form className="small-form" onSubmit={handleCreateTask}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" required />
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          <button type="submit">Create task</button>
        </form>
        {taskError && <div className="error">{taskError}</div>}
      </section>

      <section className="section-card">
        <h2>Tasks</h2>
        {tasks.length === 0 ? (
          <p>No tasks added yet.</p>
        ) : (
          <div className="item-grid">
            {tasks.map((task) => (
              <div key={task.id} className="task-card">
                <h3>{task.title}</h3>
                <p>{task.description || 'No description'}</p>
                <p>Status: {task.status}</p>
                <p>Due: {task.dueDate || 'Unscheduled'}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

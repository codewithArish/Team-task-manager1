const jwt = require('jsonwebtoken');
const { User, ProjectMember, Project, Task } = require('../models');

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace(/^Bearer\s+/i, '');

  if (!token) {
    return res.status(401).json({ error: 'Missing authorization token' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'taskflow-secret');
    User.findByPk(payload.userId).then((user) => {
      if (!user) {
        return res.status(401).json({ error: 'Invalid token' });
      }
      req.user = user;
      next();
    });
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

function requireAdmin(req, res, next) {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

async function ensureProjectAccess(user, projectId) {
  if (user.role === 'ADMIN') return true;
  const membership = await ProjectMember.findOne({
    where: { userId: user.id, projectId },
  });
  return Boolean(membership);
}

async function ensureTaskAccess(user, taskId) {
  if (user.role === 'ADMIN') return true;
  const task = await Task.findByPk(taskId);
  if (!task) return false;
  if (task.assignedToId === user.id || task.createdById === user.id) return true;
  return ensureProjectAccess(user, task.projectId);
}

module.exports = {
  authenticate,
  requireAdmin,
  ensureProjectAccess,
  ensureTaskAccess,
};

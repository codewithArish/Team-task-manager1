const express = require('express');
const { body, validationResult } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const { Task, Project, ProjectMember, User } = require('../models');

const router = express.Router();

async function getProjectMemberIds(projectId) {
  const memberships = await ProjectMember.findAll({ where: { projectId } });
  return memberships.map((m) => m.userId);
}

async function canAccessProject(user, projectId) {
  if (user.role === 'ADMIN') return true;
  const membership = await ProjectMember.findOne({ where: { projectId, userId: user.id } });
  return Boolean(membership);
}

async function canModifyTask(user, task) {
  if (user.role === 'ADMIN') return true;
  if (task.createdById === user.id) return true;
  const project = await Project.findByPk(task.projectId);
  return project && project.ownerId === user.id;
}

router.use(authenticate);

router.get('/', async (req, res, next) => {
  try {
    if (req.user.role === 'ADMIN') {
      const tasks = await Task.findAll({ include: [{ model: User, as: 'assignee', attributes: ['id', 'name', 'email'] }] });
      return res.json(tasks);
    }

    const memberProjects = await ProjectMember.findAll({ where: { userId: req.user.id } });
    const projectIds = memberProjects.map((membership) => membership.projectId);

    const tasks = await Task.findAll({
      where: { projectId: projectIds.length ? projectIds : null },
      include: [{ model: User, as: 'assignee', attributes: ['id', 'name', 'email'] }],
    });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
});

router.post(
  '/',
  body('title').trim().notEmpty().withMessage('Task title is required'),
  body('projectId').notEmpty().withMessage('Project ID is required'),
  body('status').optional().isIn(['todo', 'in-progress', 'done']).withMessage('Invalid status'),
  body('dueDate').optional().isDate().withMessage('Due date must be valid'),
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    try {
      const { title, description, status, dueDate, projectId, assignedToId } = req.body;
      const project = await Project.findByPk(projectId);
      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }
      const canAccess = await canAccessProject(req.user, projectId);
      if (!canAccess) {
        return res.status(403).json({ error: 'Project access denied' });
      }

      if (assignedToId) {
        const members = await getProjectMemberIds(projectId);
        if (!members.includes(assignedToId)) {
          return res.status(400).json({ error: 'Assigned user must be a member of the project' });
        }
      }

      const task = await Task.create({
        title,
        description: description || null,
        status: status || 'todo',
        dueDate: dueDate || null,
        projectId,
        assignedToId: assignedToId || null,
        createdById: req.user.id,
      });
      res.status(201).json(task);
    } catch (error) {
      next(error);
    }
  }
);

router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id, {
      include: [
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'creator', attributes: ['id', 'name', 'email'] },
      ],
    });
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    const canAccess = await canAccessProject(req.user, task.projectId);
    if (!canAccess) {
      return res.status(403).json({ error: 'Task access denied' });
    }
    res.json(task);
  } catch (error) {
    next(error);
  }
});

router.put(
  '/:id',
  body('title').optional().trim().notEmpty().withMessage('Task title is required'),
  body('status').optional().isIn(['todo', 'in-progress', 'done']).withMessage('Invalid status'),
  body('dueDate').optional().isDate().withMessage('Due date must be valid'),
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    try {
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }
      if (!(await canModifyTask(req.user, task))) {
        return res.status(403).json({ error: 'You are not permitted to update this task' });
      }

      if (req.body.assignedToId) {
        const members = await getProjectMemberIds(task.projectId);
        if (!members.includes(req.body.assignedToId)) {
          return res.status(400).json({ error: 'Assigned user must be part of the project' });
        }
      }

      await task.update({
        title: req.body.title || task.title,
        description: req.body.description ?? task.description,
        status: req.body.status || task.status,
        dueDate: req.body.dueDate || task.dueDate,
        assignedToId: req.body.assignedToId ?? task.assignedToId,
      });
      res.json(task);
    } catch (error) {
      next(error);
    }
  }
);

router.delete('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    if (!(await canModifyTask(req.user, task))) {
      return res.status(403).json({ error: 'You are not permitted to delete this task' });
    }
    await task.destroy();
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

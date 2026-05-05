const express = require('express');
const { body, validationResult } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const { User, Project, ProjectMember, Task } = require('../models');

const router = express.Router();

async function findProjectOrFail(projectId) {
  const project = await Project.findByPk(projectId, {
    include: [
      { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
      { model: User, as: 'members', attributes: ['id', 'name', 'email'], through: { attributes: [] } },
      { model: Task, as: 'tasks' },
    ],
  });
  if (!project) {
    const error = new Error('Project not found');
    error.status = 404;
    throw error;
  }
  return project;
}

function isProjectOwner(user, project) {
  return project.ownerId === user.id || user.role === 'ADMIN';
}

async function isProjectMember(user, projectId) {
  if (user.role === 'ADMIN') return true;
  const membership = await ProjectMember.findOne({ where: { userId: user.id, projectId } });
  return Boolean(membership);
}

router.use(authenticate);

router.get('/', async (req, res, next) => {
  try {
    if (req.user.role === 'ADMIN') {
      const projects = await Project.findAll({
        include: [{ model: User, as: 'owner', attributes: ['id', 'name', 'email'] }],
      });
      return res.json(projects);
    }

    const memberProjects = await Project.findAll({
      include: [
        { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
        {
          model: User,
          as: 'members',
          where: { id: req.user.id },
          attributes: [],
          through: { attributes: [] },
        },
      ],
    });
    const ownedProjects = await Project.findAll({ where: { ownerId: req.user.id }, include: [{ model: User, as: 'owner', attributes: ['id', 'name', 'email'] }] });
    const combined = [...ownedProjects, ...memberProjects].filter((project, index, array) => array.findIndex((p) => p.id === project.id) === index);
    res.json(combined);
  } catch (error) {
    next(error);
  }
});

router.post(
  '/',
  body('name').trim().notEmpty().withMessage('Project name is required'),
  body('description').optional().trim(),
  body('dueDate').optional().isDate().withMessage('Due date must be a valid date'),
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    try {
      const { name, description, dueDate } = req.body;
      const project = await Project.create({ name, description, dueDate: dueDate || null, ownerId: req.user.id });
      await ProjectMember.create({ userId: req.user.id, projectId: project.id });
      res.status(201).json(project);
    } catch (error) {
      next(error);
    }
  }
);

router.get('/:id', async (req, res, next) => {
  try {
    const project = await findProjectOrFail(req.params.id);
    const canAccess = await isProjectMember(req.user, project.id);
    if (!canAccess) {
      return res.status(403).json({ error: 'Project access denied' });
    }
    res.json(project);
  } catch (error) {
    next(error);
  }
});

router.put(
  '/:id',
  body('name').optional().trim().notEmpty().withMessage('Project name is required'),
  body('description').optional().trim(),
  body('dueDate').optional().isDate().withMessage('Due date must be a valid date'),
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    try {
      const project = await findProjectOrFail(req.params.id);
      if (!isProjectOwner(req.user, project)) {
        return res.status(403).json({ error: 'You must be the project owner to edit' });
      }
      const { name, description, dueDate } = req.body;
      await project.update({ name: name || project.name, description: description ?? project.description, dueDate: dueDate || project.dueDate });
      res.json(project);
    } catch (error) {
      next(error);
    }
  }
);

router.delete('/:id', async (req, res, next) => {
  try {
    const project = await findProjectOrFail(req.params.id);
    if (!isProjectOwner(req.user, project)) {
      return res.status(403).json({ error: 'You must be the project owner to delete' });
    }
    await project.destroy();
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.post(
  '/:id/members',
  body('email').isEmail().withMessage('Valid member email is required'),
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    try {
      const project = await findProjectOrFail(req.params.id);
      if (!isProjectOwner(req.user, project)) {
        return res.status(403).json({ error: 'Only the project owner or admin can invite members' });
      }

      const user = await User.findOne({ where: { email: req.body.email } });
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      if (user.id === project.ownerId) {
        return res.status(400).json({ error: 'Owner is already a project member' });
      }

      const [member] = await ProjectMember.findOrCreate({ where: { userId: user.id, projectId: project.id } });
      res.status(201).json({ id: member.id, userId: user.id, projectId: project.id });
    } catch (error) {
      next(error);
    }
  }
);

router.delete('/:id/members/:userId', async (req, res, next) => {
  try {
    const project = await findProjectOrFail(req.params.id);
    if (!isProjectOwner(req.user, project)) {
      return res.status(403).json({ error: 'Only the project owner or admin can remove members' });
    }
    if (req.params.userId === project.ownerId) {
      return res.status(400).json({ error: 'Cannot remove the project owner' });
    }

    const deleted = await ProjectMember.destroy({ where: { projectId: project.id, userId: req.params.userId } });
    if (!deleted) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

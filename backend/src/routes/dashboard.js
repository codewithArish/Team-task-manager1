const express = require('express');
const { authenticate } = require('../middleware/auth');
const { Task, Project, ProjectMember } = require('../models');
const { Op } = require('sequelize');

const router = express.Router();
router.use(authenticate);

router.get('/summary', async (req, res, next) => {
  try {
    const whereForTasks = {};
    const projectWhere = {};

    if (req.user.role !== 'ADMIN') {
      const memberships = await ProjectMember.findAll({ where: { userId: req.user.id } });
      const projectIds = memberships.map((membership) => membership.projectId);
      whereForTasks.projectId = projectIds.length ? projectIds : null;
      projectWhere.id = projectIds.length ? projectIds : null;
    }

    const [todoCount, inProgressCount, doneCount, overdueCount, projectCount] = await Promise.all([
      Task.count({ where: { ...whereForTasks, status: 'todo' } }),
      Task.count({ where: { ...whereForTasks, status: 'in-progress' } }),
      Task.count({ where: { ...whereForTasks, status: 'done' } }),
      Task.count({ where: { ...whereForTasks, dueDate: { [Op.lt]: new Date().toISOString().slice(0, 10) }, status: { [Op.not]: 'done' } } }),
      Project.count({ where: projectWhere }),
    ]);

    res.json({
      projectCount,
      taskCount: todoCount + inProgressCount + doneCount,
      statusCounts: { todo: todoCount, 'in-progress': inProgressCount, done: doneCount },
      overdueCount,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

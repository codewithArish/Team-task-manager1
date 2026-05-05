const bcrypt = require('bcryptjs');
const { Sequelize } = require('sequelize');
const UserModel = require('./User');
const ProjectModel = require('./Project');
const TaskModel = require('./Task');
const ProjectMemberModel = require('./ProjectMember');

const isPostgres = Boolean(process.env.DATABASE_URL);

const sequelize = isPostgres
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect: 'postgres',
      protocol: 'postgres',
      dialectOptions: {
        ssl: process.env.NODE_ENV === 'production' ? { require: true, rejectUnauthorized: false } : false,
      },
      logging: false,
    })
  : new Sequelize({
      dialect: 'sqlite',
      storage: './backend/database.sqlite',
      logging: false,
    });

const User = UserModel(sequelize);
const Project = ProjectModel(sequelize);
const Task = TaskModel(sequelize);
const ProjectMember = ProjectMemberModel(sequelize);

User.hasMany(Project, { foreignKey: 'ownerId', as: 'ownedProjects' });
Project.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

User.belongsToMany(Project, {
  through: ProjectMember,
  foreignKey: 'userId',
  otherKey: 'projectId',
  as: 'memberProjects',
});
Project.belongsToMany(User, {
  through: ProjectMember,
  foreignKey: 'projectId',
  otherKey: 'userId',
  as: 'members',
});

Project.hasMany(Task, { foreignKey: 'projectId', as: 'tasks' });
Task.belongsTo(Project, { foreignKey: 'projectId', as: 'project' });

User.hasMany(Task, { foreignKey: 'assignedToId', as: 'assignedTasks' });
Task.belongsTo(User, { foreignKey: 'assignedToId', as: 'assignee' });

User.hasMany(Task, { foreignKey: 'createdById', as: 'createdTasks' });
Task.belongsTo(User, { foreignKey: 'createdById', as: 'creator' });

async function seedAdminUser() {
  const existingAdmins = await User.count();
  if (existingAdmins === 0) {
    const passwordHash = await bcrypt.hash('Admin123!', 10);
    await User.create({
      name: 'Admin',
      email: 'admin@taskflow.com',
      passwordHash,
      role: 'ADMIN',
    });
    console.log('Seeded default admin user: admin@taskflow.com / Admin123!');
  }
}

module.exports = {
  sequelize,
  User,
  Project,
  Task,
  ProjectMember,
  seedAdminUser,
};

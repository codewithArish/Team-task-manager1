const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define(
    'Task',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('todo', 'in-progress', 'done'),
        allowNull: false,
        defaultValue: 'todo',
      },
      dueDate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      projectId: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      assignedToId: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      createdById: {
        type: DataTypes.UUID,
        allowNull: false,
      },
    },
    {
      tableName: 'tasks',
      timestamps: true,
    }
  );
};

const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const AttemptAnswer = sequelize.define('AttemptAnswer', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  attempt_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'tentatives', key: 'id' },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  },
  question_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'questions', key: 'id' },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  },
  choice_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'choices', key: 'id' },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  },
  is_correct: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { tableName: 'attempt_answers', underscored: true });

module.exports = AttemptAnswer;

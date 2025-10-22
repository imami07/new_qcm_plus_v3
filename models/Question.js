const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Question = sequelize.define('Question', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  questionnaire_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'questionnaires', key: 'id' },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  },
  enonce: { type: DataTypes.TEXT, allowNull: false },
  type: { type: DataTypes.ENUM('single','multiple'), defaultValue: 'single' },
  points: { type: DataTypes.FLOAT, defaultValue: 1 }
}, { tableName: 'questions', underscored: true });

module.exports = Question;

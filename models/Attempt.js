const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Attempt = sequelize.define('Attempt', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'users', key: 'id' },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  },
  questionnaire_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'questionnaires', key: 'id' },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  },
  score: { type: DataTypes.FLOAT, defaultValue: 0 },
  started_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  finished_at: { type: DataTypes.DATE },
  status: { type: DataTypes.ENUM('en_cours','terminee','annulee'), defaultValue: 'en_cours' }
}, { tableName: 'tentatives', underscored: true });

module.exports = Attempt;

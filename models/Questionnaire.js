const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Questionnaire = sequelize.define('Questionnaire', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  titre: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  duree_minutes: { type: DataTypes.INTEGER, defaultValue: 30 },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
  tableName: 'questionnaires',
  underscored: true
});

module.exports = Questionnaire;

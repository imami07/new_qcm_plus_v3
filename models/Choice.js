const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Choice = sequelize.define('Choice', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  question_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'questions', key: 'id' },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
  },
  libelle: { type: DataTypes.STRING, allowNull: false },
  is_correct: { type: DataTypes.BOOLEAN, defaultValue: false },
  ordre: { type: DataTypes.INTEGER, allowNull: true }
}, { tableName: 'choices', underscored: true });

module.exports = Choice;

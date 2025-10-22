// models/index.js
const sequelize = require('../config/db');

const User = require('./User');
const Questionnaire = require('./Questionnaire');
const Question = require('./Question');
const Choice = require('./Choice');
const Attempt = require('./Attempt');
const AttemptAnswer = require('./AttemptAnswer');

/* ========= Associations avec cascade ========= */

// Questionnaire → Questions
Questionnaire.hasMany(Question, {
  foreignKey: 'questionnaire_id',
  as: 'questions',
  onDelete: 'CASCADE',
  hooks: true,
});
Question.belongsTo(Questionnaire, {
  foreignKey: 'questionnaire_id',
  as: 'questionnaire',
});

// Question → Choices
Question.hasMany(Choice, {
  foreignKey: 'question_id',
  as: 'choices',
  onDelete: 'CASCADE',
  hooks: true,
});
Choice.belongsTo(Question, {
  foreignKey: 'question_id',
  as: 'question',
});

// User → Attempts
User.hasMany(Attempt, {
  foreignKey: 'user_id',
  as: 'attempts',
  onDelete: 'CASCADE',
  hooks: true,
});
Attempt.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user',
});

// Questionnaire → Attempts
Questionnaire.hasMany(Attempt, {
  foreignKey: 'questionnaire_id',
  as: 'attempts',
  onDelete: 'CASCADE',
  hooks: true,
});
Attempt.belongsTo(Questionnaire, {
  foreignKey: 'questionnaire_id',
  as: 'questionnaire',
});

// Attempt → AttemptAnswers
Attempt.hasMany(AttemptAnswer, {
  foreignKey: 'attempt_id',
  as: 'answers',
  onDelete: 'CASCADE',
  hooks: true,
});
AttemptAnswer.belongsTo(Attempt, {
  foreignKey: 'attempt_id',
  as: 'attempt',
});

// AttemptAnswer → Question / Choice
AttemptAnswer.belongsTo(Question, {
  foreignKey: 'question_id',
  as: 'question',
});
AttemptAnswer.belongsTo(Choice, {
  foreignKey: 'choice_id',
  as: 'choice',
});

module.exports = {
  sequelize,
  User,
  Questionnaire,
  Question,
  Choice,
  Attempt,
  AttemptAnswer,
};

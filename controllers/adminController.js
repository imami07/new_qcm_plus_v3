// controllers/adminController.js
const { sequelize, Questionnaire, Question, Choice, Attempt, AttemptAnswer } = require('../models');

exports.dashboard = async (req, res) => {
  const count = await Questionnaire.count();
  res.render('admin/dashboard', { count });
};

exports.listQuestionnaires = async (_req, res) => {
  const items = await Questionnaire.findAll({ order: [['id', 'DESC']] });
  res.render('admin/questionnaires/index', { items });
};

exports.showCreateQuestionnaire = (_req, res) => {
  res.render('admin/questionnaires/form', { item: null });
};

exports.createQuestionnaire = async (req, res) => {
  const { titre, description, duree_minutes, is_active } = req.body;
  await Questionnaire.create({
    titre,
    description,
    duree_minutes: Number(duree_minutes || 30),
    is_active: !!is_active
  });
  res.redirect('/admin/questionnaires');
};

exports.showEditQuestionnaire = async (req, res) => {
  const item = await Questionnaire.findByPk(req.params.id);
  if (!item) return res.sendStatus(404);
  res.render('admin/questionnaires/form', { item });
};

exports.updateQuestionnaire = async (req, res) => {
  const item = await Questionnaire.findByPk(req.params.id);
  if (!item) return res.sendStatus(404);
  const { titre, description, duree_minutes, is_active } = req.body;
  await item.update({
    titre,
    description,
    duree_minutes: Number(duree_minutes || 30),
    is_active: !!is_active
  });
  res.redirect('/admin/questionnaires');
};

// controllers/adminController.js
exports.deleteQuestionnaire = async (req, res) => {
  await Questionnaire.destroy({ where: { id: req.params.id } });
  res.redirect('/admin/questionnaires');
};

const { Question, Choice, Questionnaire } = require('../models');

exports.list = async (req, res) => {
  const qcm = await Questionnaire.findByPk(req.params.qcmId);
  if (!qcm) return res.sendStatus(404);
  const questions = await Question.findAll({ where: { questionnaire_id: qcm.id }, order: [['id','ASC']] });
  res.render('admin/questions/index', { qcm, questions });
};

exports.showCreate = async (req, res) => {
  const qcm = await Questionnaire.findByPk(req.params.qcmId);
  if (!qcm) return res.sendStatus(404);
  res.render('admin/questions/form', { qcm, item: null });
};

exports.create = async (req, res) => {
  const { enonce, type, points } = req.body;
  await Question.create({ questionnaire_id: req.params.qcmId, enonce, type, points: Number(points||1) });
  res.redirect(`/admin/questionnaires/${req.params.qcmId}/questions`);
};

exports.showEdit = async (req, res) => {
  const qcm = await Questionnaire.findByPk(req.params.qcmId);
  const item = await Question.findByPk(req.params.id);
  if (!qcm || !item) return res.sendStatus(404);
  res.render('admin/questions/form', { qcm, item });
};

exports.update = async (req, res) => {
  const item = await Question.findByPk(req.params.id);
  if (!item) return res.sendStatus(404);
  const { enonce, type, points } = req.body;
  await item.update({ enonce, type, points: Number(points||1) });
  res.redirect(`/admin/questionnaires/${req.params.qcmId}/questions`);
};

exports.remove = async (req, res) => {
  const item = await Question.findByPk(req.params.id);
  if (item) await item.destroy();
  res.redirect(`/admin/questionnaires/${req.params.qcmId}/questions`);
};

// Choix
exports.choices = async (req, res) => {
  const q = await Question.findByPk(req.params.id);
  if (!q) return res.sendStatus(404);
  const choices = await Choice.findAll({ where: { question_id: q.id }, order: [['ordre','ASC'],['id','ASC']] });
  res.render('admin/questions/choices', { q, choices });
};

exports.addChoice = async (req, res) => {
  const { libelle, is_correct, ordre } = req.body;
  await Choice.create({ question_id: req.params.id, libelle, is_correct: !!is_correct, ordre: ordre ? Number(ordre) : null });
  res.redirect(`/admin/questions/${req.params.id}/choices`);
};

exports.updateChoice = async (req, res) => {
  const c = await Choice.findByPk(req.params.choiceId);
  if (!c) return res.sendStatus(404);
  const { libelle, is_correct, ordre } = req.body;
  await c.update({ libelle, is_correct: !!is_correct, ordre: ordre ? Number(ordre) : null });
  res.redirect(`/admin/questions/${c.question_id}/choices`);
};

exports.deleteChoice = async (req, res) => {
  const c = await Choice.findByPk(req.params.choiceId);
  if (!c) return res.sendStatus(404);
  const qid = c.question_id;
  await c.destroy();
  res.redirect(`/admin/questions/${qid}/choices`);
};

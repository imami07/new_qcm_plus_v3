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

// Afficher le formulaire d'import CSV
exports.showImportQuestionnaire = (_req, res) => {
  res.render('admin/questionnaires/import', { error: null, success: null });
};

// Importer un questionnaire depuis un fichier CSV
exports.importQuestionnaire = async (req, res) => {
  try {
    if (!req.file) {
      return res.render('admin/questionnaires/import', {
        error: 'Aucun fichier n\'a été uploadé',
        success: null
      });
    }

    const fs = require('fs');
    const csv = require('csv-parser');
    const path = require('path');

    const rows = [];
    const filePath = req.file.path;

    // Lire et parser le CSV
    await new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (row) => rows.push(row))
        .on('end', resolve)
        .on('error', reject);
    });

    // Supprimer le fichier temporaire
    fs.unlinkSync(filePath);

    if (rows.length === 0) {
      return res.render('admin/questionnaires/import', {
        error: 'Le fichier CSV est vide',
        success: null
      });
    }

    // Grouper les données par questionnaire et question
    const questionnairesMap = new Map();

    for (const row of rows) {
      const qTitle = row.questionnaire_titre?.trim();
      const qDesc = row.questionnaire_description?.trim() || '';
      const qDuree = parseInt(row.questionnaire_duree) || 30;
      const questionEnonce = row.question_enonce?.trim();
      const questionType = row.question_type?.trim() || 'single';
      const questionPoints = parseFloat(row.question_points) || 1;
      const choixLibelle = row.choix_libelle?.trim();
      const choixIsCorrect = row.choix_is_correct === '1' || row.choix_is_correct === 'true' || row.choix_is_correct === 'TRUE';

      if (!qTitle || !questionEnonce || !choixLibelle) {
        continue; // Skip invalid rows
      }

      if (!questionnairesMap.has(qTitle)) {
        questionnairesMap.set(qTitle, {
          titre: qTitle,
          description: qDesc,
          duree_minutes: qDuree,
          questions: new Map()
        });
      }

      const questionnaire = questionnairesMap.get(qTitle);

      if (!questionnaire.questions.has(questionEnonce)) {
        questionnaire.questions.set(questionEnonce, {
          enonce: questionEnonce,
          type: questionType,
          points: questionPoints,
          choices: []
        });
      }

      const question = questionnaire.questions.get(questionEnonce);
      question.choices.push({
        libelle: choixLibelle,
        is_correct: choixIsCorrect,
        ordre: question.choices.length + 1
      });
    }

    // Créer les questionnaires, questions et choix dans la base de données
    let importedCount = 0;
    let totalQuestions = 0;

    for (const [, qData] of questionnairesMap) {
      const questionnaire = await Questionnaire.create({
        titre: qData.titre,
        description: qData.description,
        duree_minutes: qData.duree_minutes,
        is_active: true
      });

      for (const [, questionData] of qData.questions) {
        const question = await Question.create({
          questionnaire_id: questionnaire.id,
          enonce: questionData.enonce,
          type: questionData.type,
          points: questionData.points
        });

        totalQuestions++;

        for (const choiceData of questionData.choices) {
          await Choice.create({
            question_id: question.id,
            libelle: choiceData.libelle,
            is_correct: choiceData.is_correct,
            ordre: choiceData.ordre
          });
        }
      }

      importedCount++;
    }

    res.render('admin/questionnaires/import', {
      error: null,
      success: `Import réussi ! ${importedCount} questionnaire(s) et ${totalQuestions} question(s) ont été créés.`
    });

  } catch (error) {
    console.error('Erreur lors de l\'import:', error);
    res.render('admin/questionnaires/import', {
      error: `Erreur lors de l'import: ${error.message}`,
      success: null
    });
  }
};

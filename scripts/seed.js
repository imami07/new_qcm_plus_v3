require('dotenv').config();
const { sequelize, User, Questionnaire, Question, Choice } = require('../models');

(async () => {
  try {
    await sequelize.sync({ force: true });

    const admin = await User.create({
      login: 'admin',
      password_hash: 'admin123',
      first_name: 'Admin',
      last_name: 'Système',
      company: 'NewQCM',
      role: 'admin'
    });

    const qcm = await Questionnaire.create({
      titre: 'Initiation JavaScript',
      description: 'QCM de base',
      duree_minutes: 20,
      is_active: true
    });

    const q1 = await Question.create({
      questionnaire_id: qcm.id,
      enonce: 'Quelle commande affiche dans la console ?',
      type: 'single', points: 1
    });
    await Choice.bulkCreate([
      { question_id: q1.id, libelle: 'console.log()', is_correct: true, ordre: 1 },
      { question_id: q1.id, libelle: 'print()',       is_correct: false, ordre: 2 },
      { question_id: q1.id, libelle: 'echo()',        is_correct: false, ordre: 3 },
    ]);

    const q2 = await Question.create({
      questionnaire_id: qcm.id,
      enonce: 'Quels sont des types primitifs JS ?',
      type: 'multiple', points: 2
    });
    await Choice.bulkCreate([
      { question_id: q2.id, libelle: 'string',  is_correct: true, ordre: 1 },
      { question_id: q2.id, libelle: 'number',  is_correct: true, ordre: 2 },
      { question_id: q2.id, libelle: 'object',  is_correct: false, ordre: 3 },
      { question_id: q2.id, libelle: 'boolean', is_correct: true, ordre: 4 },
    ]);

    console.log('Seed OK:', { admin: admin.id, qcm: qcm.id });
    process.exit(0);
  } catch (e) {
    console.error('Seed error:', e);
    process.exit(1);
  }
})();

require('dotenv').config();
const { sequelize, User, Questionnaire, Question, Choice } = require('../models');

(async () => {
  try {
    await sequelize.authenticate();
    const tables = await sequelize.getQueryInterface().showAllTables();
    console.log('Tables:', tables);
    console.log('Users:', await User.count());
    console.log('Questionnaires:', await Questionnaire.count());
    console.log('Questions:', await Question.count());
    console.log('Choices:', await Choice.count());
    const qs = await Questionnaire.findAll({ limit: 5 });
    console.log('Sample QCM:', qs.map(q=>({id:q.id,titre:q.titre,actif:q.is_active})));
  } catch (e) {
    console.error(e);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
})();

require('dotenv').config();
const { sequelize } = require('../models');

(async () => {
  try {
    const tables = ['questionnaires','questions','choices','tentatives','attempt_answers','users'];
    for (const t of tables) {
      const [rows] = await sequelize.query(`PRAGMA foreign_key_list(${t});`);
      console.log(`\n== ${t} ==`);
      console.table(rows);
    }
  } catch (e) {
    console.error(e);
  } finally {
    await sequelize.close();
  }
})();

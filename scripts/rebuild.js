require('dotenv').config();
const { sequelize } = require('../models');

(async () => {
  try {
    await sequelize.query('PRAGMA foreign_keys = ON;');
    await sequelize.sync({ force: true }); // recrée TOUT avec les FKs et CASCADE
    console.log('✅ Schéma recréé avec CASCADE');
  } catch (e) {
    console.error(e);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
})();

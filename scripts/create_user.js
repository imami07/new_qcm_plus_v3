require('dotenv').config();
const { sequelize, User } = require('../models');

(async () => {
  try {
    await sequelize.authenticate();
    const u = await User.create({
      login: 'stagiaire1',
      password_hash: 'test1234', // sera hashé par le hook
      first_name: 'Stagiaire',
      last_name: 'Test',
      company: 'NewQCM',
      role: 'stagiaire'
    });
    console.log('OK:', { id: u.id, login: u.login, role: u.role });
  } catch (e) {
    console.error('ERR:', e);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
})();

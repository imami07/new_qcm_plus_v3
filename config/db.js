const { Sequelize } = require('sequelize');
const path = require('path');

// Configuration SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  define: {
    timestamps: true,
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
});

// Test de connexion
sequelize.authenticate()
  .then(() => console.log('✅ Base de données SQLite connectée'))
  .catch(err => console.error('❌ Erreur connexion BDD:', err));

module.exports = sequelize;
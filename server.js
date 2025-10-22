require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const morgan = require('morgan');

const { sequelize } = require('./models');

(async () => {
  try {
    await sequelize.query('PRAGMA foreign_keys = ON;');
    if (process.env.NODE_ENV !== 'production') {
      await sequelize.sync(); 
    }
    console.log('🗄️ Schéma synchronisé');
  } catch (err) {
    console.error('Sync error:', err);
    process.exit(1);
  }
})();

const app = express();
const PORT = process.env.PORT || 3000;

// EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Sessions
app.use(session({
  secret: process.env.SESSION_SECRET || 'secret_key_dev',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, httpOnly: true, maxAge: 1000 * 60 * 60 * 24 }
}));

// Exposer la session aux vues
app.use((req, res, next) => {
  res.locals.session = req.session;
  next();
});

// Routes
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const adminUserRoutes = require('./routes/adminUserRoutes');   // CRUD stagiaires
const questionRoutes = require('./routes/questionRoutes');     // Questions/Choix
const stagiaireRoutes = require('./routes/stagiaireRoutes');   // Espace stagiaire (liste QCM)

app.use(authRoutes);
app.use(adminRoutes);
app.use(adminUserRoutes);
app.use(questionRoutes);
app.use(stagiaireRoutes);

// Racine: redirection par rôle
app.get('/', (req, res) => {
  if (req.session?.userId) {
    return res.redirect(req.session.role === 'admin' ? '/admin' : '/stagiaire');
  }
  return res.redirect('/login');
});

// Démarrage
app.listen(PORT, () => {
  console.log('╔════════════════════════════════════════════╗');
  console.log('║        NEW_QCM_PLUS_V3 - SERVEUR           ║');
  console.log('╠════════════════════════════════════════════╣');
  console.log(`║ 🚀 URL: http://localhost:${PORT}              ║`);
  console.log(`║ 📁 Environnement: ${process.env.NODE_ENV || 'development'}              ║`);
  console.log(`║ 🔧 Node.js: ${process.version}                        ║`);
  console.log('║ ✅ Statut: Opérationnel                    ║');
  console.log('╚════════════════════════════════════════════╝');
});

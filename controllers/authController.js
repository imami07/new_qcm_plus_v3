const { User } = require('../models');

exports.showLogin = (_req, res) => {
  res.render('auth/login', { error: null });
};

exports.login = async (req, res) => {
  const { login, password } = req.body;

  const user = await User.findOne({ where: { login } });
  if (!user || !(await user.validatePassword(password))) {
    return res.status(401).render('auth/login', { error: 'Identifiants invalides.' });
  }

  req.session.userId = user.id;
  req.session.role = user.role;

  return res.redirect(user.role === 'admin' ? '/admin' : '/stagiaire');
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
};

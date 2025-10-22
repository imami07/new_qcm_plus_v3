const { User, Attempt } = require('../models');

exports.list = async (req, res) => {
  const items = await User.findAll({ where: { role: 'stagiaire' }, order: [['id','DESC']] });
  res.render('admin/stagiaires/index', { items, msg: req.query.msg || null, err: req.query.err || null });
};

exports.showCreate = (_req, res) => {
  res.render('admin/stagiaires/form', { item: null });
};

exports.create = async (req, res) => {
  const { login, password, first_name, last_name, company } = req.body;
  try {
    await User.create({
      login,
      password_hash: password || 'changeme',
      first_name,
      last_name,
      company,
      role: 'stagiaire'
    });
    return res.redirect('/admin/stagiaires?msg=CREATED');
  } catch (e) {
    return res.status(400).render('admin/stagiaires/form', { item: null, error: e?.errors?.[0]?.message || 'Erreur' });
  }
};

exports.showEdit = async (req, res) => {
  const item = await User.findByPk(req.params.id);
  if (!item || item.role !== 'stagiaire') return res.sendStatus(404);
  res.render('admin/stagiaires/form', { item });
};

exports.update = async (req, res) => {
  const item = await User.findByPk(req.params.id);
  if (!item || item.role !== 'stagiaire') return res.sendStatus(404);
  const { login, first_name, last_name, company } = req.body;
  await item.update({ login, first_name, last_name, company });
  res.redirect('/admin/stagiaires?msg=UPDATED');
};

exports.resetPassword = async (req, res) => {
  const item = await User.findByPk(req.params.id);
  if (!item || item.role !== 'stagiaire') return res.sendStatus(404);
  const { password } = req.body;
  await item.update({ password_hash: password || 'changeme' }); // hook hash déjà présent
  res.redirect('/admin/stagiaires?msg=PWRESET');
};

exports.remove = async (req, res) => {
  const item = await User.findByPk(req.params.id);
  if (!item || item.role !== 'stagiaire') return res.sendStatus(404);
  const hasAttempts = await Attempt.count({ where: { user_id: item.id } });
  if (hasAttempts > 0) {
    return res.redirect('/admin/stagiaires?err=HAS_ATTEMPTS');
  }
  await item.destroy();
  res.redirect('/admin/stagiaires?msg=DELETED');
};

module.exports = (roles = []) => (req, res, next) => {
  if (!req.session?.userId) return res.redirect('/login');
  if (roles.length && !roles.includes(req.session.role)) return res.status(403).send('Accès refusé');
  next();
};

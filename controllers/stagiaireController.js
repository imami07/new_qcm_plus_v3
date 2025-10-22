const { Questionnaire } = require('../models');

exports.dashboard = async (_req, res) => {
  const qcms = await Questionnaire.findAll({
    where: { is_active: true },
    order: [['id', 'DESC']]
  });
  res.render('stagiaire/dashboard', { qcms });
};

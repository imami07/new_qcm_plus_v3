const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/requireAuth');
const ua = require('../controllers/userAdminController');

router.get('/admin/stagiaires',               requireAuth(['admin']), ua.list);
router.get('/admin/stagiaires/new',           requireAuth(['admin']), ua.showCreate);
router.post('/admin/stagiaires',              requireAuth(['admin']), ua.create);
router.get('/admin/stagiaires/:id/edit',      requireAuth(['admin']), ua.showEdit);
router.post('/admin/stagiaires/:id',          requireAuth(['admin']), ua.update);
router.post('/admin/stagiaires/:id/resetpw',  requireAuth(['admin']), ua.resetPassword);
router.post('/admin/stagiaires/:id/delete',   requireAuth(['admin']), ua.remove);

module.exports = router;

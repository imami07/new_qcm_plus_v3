const express = require('express');
const router = express.Router();

const requireAuth = require('../middleware/requireAuth');
const admin = require('../controllers/adminController');

router.get('/admin', requireAuth(['admin']), admin.dashboard);

router.get('/admin/questionnaires', requireAuth(['admin']), admin.listQuestionnaires);
router.get('/admin/questionnaires/new', requireAuth(['admin']), admin.showCreateQuestionnaire);
router.post('/admin/questionnaires', requireAuth(['admin']), admin.createQuestionnaire);
router.get('/admin/questionnaires/:id/edit', requireAuth(['admin']), admin.showEditQuestionnaire);
router.post('/admin/questionnaires/:id', requireAuth(['admin']), admin.updateQuestionnaire);
router.post('/admin/questionnaires/:id/delete', requireAuth(['admin']), admin.deleteQuestionnaire);

module.exports = router;

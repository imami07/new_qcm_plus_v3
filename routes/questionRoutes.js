const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/requireAuth');
const qc = require('../controllers/questionController');

// Questions d’un questionnaire
router.get('/admin/questionnaires/:qcmId/questions', requireAuth(['admin']), qc.list);
router.get('/admin/questionnaires/:qcmId/questions/new', requireAuth(['admin']), qc.showCreate);
router.post('/admin/questionnaires/:qcmId/questions', requireAuth(['admin']), qc.create);
router.get('/admin/questionnaires/:qcmId/questions/:id/edit', requireAuth(['admin']), qc.showEdit);
router.post('/admin/questionnaires/:qcmId/questions/:id', requireAuth(['admin']), qc.update);
router.post('/admin/questionnaires/:qcmId/questions/:id/delete', requireAuth(['admin']), qc.remove);

// Choix d’une question
router.get('/admin/questions/:id/choices', requireAuth(['admin']), qc.choices);
router.post('/admin/questions/:id/choices', requireAuth(['admin']), qc.addChoice);
router.post('/admin/questions/:id/choices/:choiceId', requireAuth(['admin']), qc.updateChoice);
router.post('/admin/questions/:id/choices/:choiceId/delete', requireAuth(['admin']), qc.deleteChoice);

module.exports = router;

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

// Configuration de multer pour l'upload de fichiers CSV
const storage = multer.diskStorage({
  destination: function (_req, _file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (_req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'questionnaire-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  fileFilter: function (_req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext !== '.csv') {
      return cb(new Error('Seuls les fichiers CSV sont acceptés'));
    }
    cb(null, true);
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB max
  }
});

const requireAuth = require('../middleware/requireAuth');
const admin = require('../controllers/adminController');

router.get('/admin', requireAuth(['admin']), admin.dashboard);

router.get('/admin/questionnaires', requireAuth(['admin']), admin.listQuestionnaires);
router.get('/admin/questionnaires/new', requireAuth(['admin']), admin.showCreateQuestionnaire);
router.post('/admin/questionnaires', requireAuth(['admin']), admin.createQuestionnaire);
router.get('/admin/questionnaires/import', requireAuth(['admin']), admin.showImportQuestionnaire);
router.post('/admin/questionnaires/import', requireAuth(['admin']), upload.single('csvfile'), admin.importQuestionnaire);
router.get('/admin/questionnaires/:id/edit', requireAuth(['admin']), admin.showEditQuestionnaire);
router.post('/admin/questionnaires/:id', requireAuth(['admin']), admin.updateQuestionnaire);
router.post('/admin/questionnaires/:id/delete', requireAuth(['admin']), admin.deleteQuestionnaire);

module.exports = router;

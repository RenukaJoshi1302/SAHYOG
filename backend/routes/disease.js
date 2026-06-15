const express = require('express');
const router = express.Router();
const { analyzeDisease, getAnalysisHistory, getAnalysisById } = require('../controllers/diseaseController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/analyze', protect, upload.single('image'), analyzeDisease);
router.get('/history', protect, getAnalysisHistory);
router.get('/:id', protect, getAnalysisById);

module.exports = router;

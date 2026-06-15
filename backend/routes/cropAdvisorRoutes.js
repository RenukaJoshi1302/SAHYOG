const express = require('express');
const router = express.Router();
const {
  analyzeForAdvisor,
  getAdvisorHistory,
  getAdvisorById,
  deleteAdvisorRecord,
  toggleFavorite
} = require('../controllers/cropAdvisorController');
const { protect } = require('../middleware/auth');

router.post('/analyze', protect, analyzeForAdvisor);
router.get('/history', protect, getAdvisorHistory);
router.get('/:id', protect, getAdvisorById);
router.delete('/:id', protect, deleteAdvisorRecord);
router.put('/:id/favorite', protect, toggleFavorite);

module.exports = router;

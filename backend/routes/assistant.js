const express = require('express');
const router = express.Router();
const { chat, getChatHistory, getChatSession } = require('../controllers/assistantController');
const { protect } = require('../middleware/auth');

router.post('/chat', protect, chat);
router.get('/history', protect, getChatHistory);
router.get('/session/:sessionId', protect, getChatSession);

module.exports = router;

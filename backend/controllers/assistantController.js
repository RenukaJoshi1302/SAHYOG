const ChatHistory = require('../models/ChatHistory');
const User = require('../models/User');
const { chatWithAssistant } = require('../services/groqService');
const crypto = require('crypto');

const chat = async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    
    if (!message || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message is required' });
    }
    
    if (message.length > 2000) {
      return res.status(400).json({ error: 'Message is too long' });
    }

    const currentSessionId = sessionId || crypto.randomUUID();
    
    // Get or create chat session
    let chatSession = await ChatHistory.findOne({
      user: req.user._id,
      sessionId: currentSessionId,
      isActive: true
    });

    if (!chatSession) {
      chatSession = await ChatHistory.create({
        user: req.user._id,
        sessionId: currentSessionId,
        messages: [],
        topic: message.substring(0, 50)
      });
    }

    // Keep last 10 messages for context
    const recentMessages = chatSession.messages.slice(-10);
    
    // Get AI response
    const language = req.headers['x-language'] || 'en';
    const aiResponse = await chatWithAssistant(recentMessages, message, language);

    // Save both messages
    chatSession.messages.push(
      { role: 'user', content: message },
      { role: 'assistant', content: aiResponse }
    );
    await chatSession.save();

    // Update user stats
    await User.findByIdAndUpdate(req.user._id, { $inc: { totalChats: 1 } });

    res.json({
      response: aiResponse,
      sessionId: currentSessionId,
      messageCount: chatSession.messages.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Assistant error: ' + error.message });
  }
};

const getChatHistory = async (req, res) => {
  try {
    const sessions = await ChatHistory.find({ user: req.user._id })
      .sort({ updatedAt: -1 })
      .limit(20)
      .select('sessionId topic messages createdAt updatedAt');
    
    res.json({ sessions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getChatSession = async (req, res) => {
  try {
    const session = await ChatHistory.findOne({
      sessionId: req.params.sessionId,
      user: req.user._id
    });
    if (!session) return res.status(404).json({ error: 'Session not found' });
    res.json({ session });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { chat, getChatHistory, getChatSession };

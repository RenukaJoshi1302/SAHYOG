const mongoose = require('mongoose');

const chatHistorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  sessionId: { type: String, required: true },
  messages: [{
    role: { type: String, enum: ['user', 'assistant'], required: true },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
  }],
  topic: { type: String },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

chatHistorySchema.index({ sessionId: 1 });
chatHistorySchema.index({ user: 1, updatedAt: -1 });

module.exports = mongoose.model('ChatHistory', chatHistorySchema);

const mongoose = require('mongoose');

const diseaseAnalysisSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  imagePath: { type: String },
  imageUrl: { type: String },
  imageBase64: { type: String }, // stored for history display
  cropType: { type: String },
  analysisResult: {
    disease: { type: String },
    confidence: { type: Number },
    severity: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'] },
    isHealthy: { type: Boolean, default: false },
    symptoms: [String],
    causes: [String],
    prevention: [String],
    treatment: [String],
    fertilizers: [String],
    medicines: [String],
    additionalInfo: { type: String }
  },
  rawResponse: { type: String },
  status: { type: String, enum: ['processing', 'completed', 'failed'], default: 'processing' },
  processingTime: { type: Number }
}, { timestamps: true });

diseaseAnalysisSchema.index({ user: 1, status: 1, createdAt: -1 });

module.exports = mongoose.model('DiseaseAnalysis', diseaseAnalysisSchema);

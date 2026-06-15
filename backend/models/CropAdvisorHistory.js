const mongoose = require('mongoose');

const cropAdvisorHistorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  inputs: {
    // Step 1: Location
    state: { type: String, default: 'Maharashtra' },
    district: { type: String },
    taluka: { type: String },
    village: { type: String },
    season: { type: String },
    // Step 2: Land
    landArea: { type: Number },
    landAreaUnit: { type: String, default: 'acres' },
    landType: { type: String },
    landTopography: { type: String },
    irrigationAvailable: { type: Boolean },
    waterSource: { type: String },
    waterQuantity: { type: String },
    // Step 3: Soil
    soilType: { type: String },
    soilColor: { type: String },
    soilPH: { type: Number },
    nitrogenLevel: { type: String },
    phosphorusLevel: { type: String },
    potassiumLevel: { type: String },
    organicMatter: { type: String },
    // Step 4: Climate
    avgTemperature: { type: Number },
    annualRainfall: { type: Number },
    humidity: { type: String },
    windCondition: { type: String },
    weatherCondition: { type: String },
    // Step 5: Preferences
    budget: { type: String },
    expectedProfitLevel: { type: String },
    cropDurationPreference: { type: String },
    organicFarming: { type: Boolean },
    riskTolerance: { type: String },
    previousCrop: { type: String }
  },
  recommendation: {
    bestCrop: { type: String },
    confidence: { type: Number },
    cropEmoji: { type: String },
    whySuitable: { type: String },
    expectedYield: { type: String },
    cultivationDuration: { type: String },
    waterRequirement: { type: String },
    fertilizerRecommendations: [String],
    estimatedInvestment: { type: String },
    potentialProfit: { type: String },
    netProfit: { type: String },
    risks: [String],
    alternativeCrops: [
      {
        name: { type: String },
        emoji: { type: String },
        confidence: { type: Number },
        reason: { type: String },
        duration: { type: String },
        profit: { type: String }
      }
    ],
    marketDemand: { type: String },
    seasonSuitability: { type: String },
    specialPrecautions: [String],
    aiReasoning: { type: String },
    difficultyLevel: { type: String },
    sustainabilityScore: { type: Number },
    farmerTips: [String]
  },
  isFavorite: { type: Boolean, default: false },
  status: { type: String, enum: ['processing', 'completed', 'failed'], default: 'processing' }
}, { timestamps: true });

cropAdvisorHistorySchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('CropAdvisorHistory', cropAdvisorHistorySchema);

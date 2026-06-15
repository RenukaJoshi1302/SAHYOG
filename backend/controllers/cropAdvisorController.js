const CropAdvisorHistory = require('../models/CropAdvisorHistory');
const { analyzeCropForAdvisor } = require('../services/geminiCropAdvisorService');

// POST /api/crop-advisor/analyze
const analyzeForAdvisor = async (req, res) => {
  let record;
  try {
    const inputs = req.body;
    const language = req.headers['x-language'] || 'en';

    // Create a placeholder record immediately
    record = await CropAdvisorHistory.create({
      user: req.user._id,
      inputs,
      status: 'processing'
    });

    // Call Gemini
    const recommendation = await analyzeCropForAdvisor(inputs, language);

    // Save final result
    record.recommendation = recommendation;
    record.status = 'completed';
    await record.save();

    res.json({
      success: true,
      id: record._id,
      recommendation,
      inputs
    });
  } catch (error) {
    if (record) {
      record.status = 'failed';
      await record.save();
    }
    console.error('Crop Advisor Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Crop analysis failed: ' + error.message });
  }
};

// GET /api/crop-advisor/history
const getAdvisorHistory = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [analyses, total] = await Promise.all([
      CropAdvisorHistory.find({ user: req.user._id, status: 'completed' })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select('inputs.district inputs.season inputs.landArea recommendation.bestCrop recommendation.cropEmoji recommendation.confidence recommendation.netProfit isFavorite createdAt'),
      CropAdvisorHistory.countDocuments({ user: req.user._id, status: 'completed' })
    ]);

    res.json({ analyses, total, page, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/crop-advisor/:id
const getAdvisorById = async (req, res) => {
  try {
    const analysis = await CropAdvisorHistory.findOne({
      _id: req.params.id,
      user: req.user._id
    });
    if (!analysis) return res.status(404).json({ error: 'Analysis not found' });
    res.json({ analysis });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE /api/crop-advisor/:id
const deleteAdvisorRecord = async (req, res) => {
  try {
    const analysis = await CropAdvisorHistory.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });
    if (!analysis) return res.status(404).json({ error: 'Analysis not found' });
    res.json({ success: true, message: 'Record deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/crop-advisor/:id/favorite
const toggleFavorite = async (req, res) => {
  try {
    const analysis = await CropAdvisorHistory.findOne({
      _id: req.params.id,
      user: req.user._id
    });
    if (!analysis) return res.status(404).json({ error: 'Analysis not found' });
    analysis.isFavorite = !analysis.isFavorite;
    await analysis.save();
    res.json({ success: true, isFavorite: analysis.isFavorite });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  analyzeForAdvisor,
  getAdvisorHistory,
  getAdvisorById,
  deleteAdvisorRecord,
  toggleFavorite
};

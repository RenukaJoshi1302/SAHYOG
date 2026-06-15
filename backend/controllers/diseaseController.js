const fs = require('fs');
const path = require('path');
const DiseaseAnalysis = require('../models/DiseaseAnalysis');
const User = require('../models/User');
const { analyzeCropDisease } = require('../services/groqService');

const analyzeDisease = async (req, res) => {
  const startTime = Date.now();
  
  if (!req.file) {
    return res.status(400).json({ error: 'Please upload an image' });
  }

  let analysis;
  try {
    analysis = await DiseaseAnalysis.create({
      user: req.user._id,
      imagePath: req.file.path,
      imageUrl: `/uploads/${req.file.filename}`,
      cropType: req.body.cropType || '',
      status: 'processing'
    });

    // Resize image with sharp - smaller thumbnail for history, larger for AI analysis
    const sharp = require('sharp');
    
    const [thumbnailBuffer, analysisBuffer] = await Promise.all([
      sharp(req.file.path).resize(120, 120, { fit: 'cover' }).jpeg({ quality: 70 }).toBuffer(),
      sharp(req.file.path).resize(800, 800, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 80 }).toBuffer()
    ]);

    const thumbnailBase64 = `data:image/jpeg;base64,${thumbnailBuffer.toString('base64')}`;
    const imageBase64 = analysisBuffer.toString('base64');
    
    // Save thumbnail to DB record
    analysis.imageBase64 = thumbnailBase64;
    await analysis.save();
      
    // Clean up original file
    fs.unlink(req.file.path, (err) => {
      if (err) console.error('Failed to delete original image:', err);
    });
    
    const language = req.headers['x-language'] || 'en';
    const result = await analyzeCropDisease(imageBase64, req.body.cropType, language);
    
    const processingTime = Date.now() - startTime;
    
    analysis.analysisResult = result;
    analysis.status = 'completed';
    analysis.processingTime = processingTime;
    await analysis.save();

    await User.findByIdAndUpdate(req.user._id, { $inc: { totalAnalyses: 1 } });

    res.json({
      message: 'Analysis complete',
      analysisId: analysis._id,
      result,
      imageUrl: analysis.imageUrl,
      imageBase64: thumbnailBase64,
      processingTime
    });
  } catch (error) {
    if (analysis) {
      analysis.status = 'failed';
      await analysis.save();
    }
    // Attempt cleanup on error as well
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: 'Analysis failed: ' + error.message });
  }
};

const getAnalysisHistory = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [analyses, total] = await Promise.all([
      DiseaseAnalysis.find({ user: req.user._id, status: 'completed' })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select('-rawResponse'),
      DiseaseAnalysis.countDocuments({ user: req.user._id, status: 'completed' })
    ]);

    res.json({
      analyses,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAnalysisById = async (req, res) => {
  try {
    const analysis = await DiseaseAnalysis.findOne({
      _id: req.params.id,
      user: req.user._id
    });
    if (!analysis) return res.status(404).json({ error: 'Analysis not found' });
    res.json({ analysis });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { analyzeDisease, getAnalysisHistory, getAnalysisById };

const DiseaseAnalysis = require('../models/DiseaseAnalysis');
const ChatHistory = require('../models/ChatHistory');
const User = require('../models/User');

const getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;
    
    // Group analyses by day for weekly activity
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const [
      user, 
      recentAnalyses, 
      totalAnalyses, 
      totalChats, 
      diseaseStats,
      healthyPlants,
      diseasedPlants,
      weeklyActivityData
    ] = await Promise.all([
      User.findById(userId),
      DiseaseAnalysis.find({ user: userId, status: 'completed' })
        .sort({ createdAt: -1 })
        .limit(5)
        .select('analysisResult imageUrl imageBase64 cropType createdAt'),
      DiseaseAnalysis.countDocuments({ user: userId, status: 'completed' }),
      ChatHistory.countDocuments({ user: userId }),
      DiseaseAnalysis.aggregate([
        { $match: { user: userId, status: 'completed' } },
        {
          $group: {
            _id: '$analysisResult.disease',
            count: { $sum: 1 }
          }
        },
        { $sort: { count: -1 } },
        { $limit: 5 }
      ]),
      DiseaseAnalysis.countDocuments({ user: userId, 'analysisResult.isHealthy': true }),
      DiseaseAnalysis.countDocuments({ user: userId, 'analysisResult.isHealthy': false, status: 'completed' }),
      DiseaseAnalysis.aggregate([
        { $match: { user: userId, status: 'completed', createdAt: { $gte: sevenDaysAgo } } },
        {
          $group: {
            _id: { $dayOfWeek: "$createdAt" },
            analyses: { $sum: 1 }
          }
        }
      ])
    ]);

    // Format weekly activity
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeklyData = days.map((day, index) => {
      // MongoDB $dayOfWeek returns 1 for Sunday, 7 for Saturday
      const found = weeklyActivityData.find(d => d._id === index + 1);
      return { day, analyses: found ? found.analyses : 0 };
    });

    res.json({
      user,
      stats: {
        totalAnalyses,
        totalChats,
        healthyPlants,
        diseasedPlants
      },
      recentAnalyses,
      diseaseStats,
      weeklyData
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getDashboard };

const axios = require('axios');

const LANGUAGE_NAMES = {
  en: 'English',
  hi: 'Hindi (हिंदी)',
  mr: 'Marathi (मराठी)'
};

// Models tried in order if one fails
const GEMINI_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite'
];

// Sleep helper for retry backoff
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Call Gemini with automatic retry + model fallback
const callGemini = async (payload) => {
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyBkCvnCxplc8LshoNB_swqFbn3Qe4Lr6mM';
  let lastError;

  for (const model of GEMINI_MODELS) {
    // Retry up to 2 times per model
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
        const response = await axios.post(url, payload, { timeout: 60000 });
        console.log(`✅ Gemini responded via ${model} (attempt ${attempt})`);
        return response.data.candidates[0].content.parts[0].text;
      } catch (err) {
        const status = err.response?.status;
        const errCode = err.response?.data?.error?.code;
        console.warn(`⚠️  ${model} attempt ${attempt} failed – HTTP ${status}, code: ${errCode}`);
        lastError = err;

        // Don't retry on hard client errors (400, 401, 403, 404)
        if ([400, 401, 403, 404].includes(status)) break;

        // Wait before retrying (exponential backoff: 2s, 4s)
        if (attempt < 2) await sleep(attempt * 2000);
      }
    }
    // Brief pause before trying next model
    await sleep(1000);
  }

  throw new Error(
    `All Gemini models failed. Last error: ${lastError?.response?.data?.error?.message || lastError?.message}`
  );
};

const analyzeCropForAdvisor = async (inputs, language = 'en') => {
  const langName = LANGUAGE_NAMES[language] || 'English';

  const prompt = `You are an expert Agriculture Consultant specializing in Indian farming, specifically Maharashtra conditions and soil types.

A farmer has provided the following details about their land and conditions:

**LOCATION:**
- State: ${inputs.state || 'Maharashtra'}
- District: ${inputs.district || 'Not specified'}
- Taluka: ${inputs.taluka || 'Not specified'}
- Village: ${inputs.village || 'Not specified'}
- Current Season: ${inputs.season || 'Not specified'}

**LAND INFORMATION:**
- Total Land Area: ${inputs.landArea || 'Not specified'} ${inputs.landAreaUnit || 'acres'}
- Land Type: ${inputs.landType || 'Not specified'}
- Topography: ${inputs.landTopography || 'Flat'}
- Irrigation Available: ${inputs.irrigationAvailable ? 'Yes' : 'No'}
- Water Source: ${inputs.waterSource || 'Not specified'}
- Water Quantity: ${inputs.waterQuantity || 'Not specified'}

**SOIL INFORMATION:**
- Soil Type: ${inputs.soilType || 'Not specified'}
- Soil Color: ${inputs.soilColor || 'Not specified'}
- pH Value: ${inputs.soilPH || 'Not specified'}
- Nitrogen Level: ${inputs.nitrogenLevel || 'Not specified'}
- Phosphorus Level: ${inputs.phosphorusLevel || 'Not specified'}
- Potassium Level: ${inputs.potassiumLevel || 'Not specified'}
- Organic Matter: ${inputs.organicMatter || 'Not specified'}

**CLIMATE:**
- Average Temperature: ${inputs.avgTemperature || 'Not specified'}°C
- Annual Rainfall: ${inputs.annualRainfall || 'Not specified'} mm
- Humidity: ${inputs.humidity || 'Not specified'}
- Wind Conditions: ${inputs.windCondition || 'Not specified'}
- General Weather: ${inputs.weatherCondition || 'Not specified'}

**FARMING PREFERENCES:**
- Budget: ${inputs.budget || 'Not specified'}
- Expected Profit Level: ${inputs.expectedProfitLevel || 'Not specified'}
- Preferred Crop Duration: ${inputs.cropDurationPreference || 'Not specified'}
- Organic Farming: ${inputs.organicFarming ? 'Yes' : 'No'}
- Risk Tolerance: ${inputs.riskTolerance || 'Medium'}
- Previously Cultivated Crop: ${inputs.previousCrop || 'Not specified'}

IMPORTANT: Respond ONLY in ${langName} language for all text fields.
IMPORTANT: Respond ONLY with a valid JSON object. No markdown, no explanation outside the JSON.

Analyze all parameters and return a detailed crop recommendation in this EXACT JSON format:
{
  "bestCrop": "Crop name in ${langName}",
  "cropEmoji": "A single relevant emoji for this crop",
  "confidence": 88,
  "whySuitable": "2-3 sentence explanation of why this crop suits the given conditions",
  "expectedYield": "e.g. 15-20 quintals per acre",
  "cultivationDuration": "e.g. 90-120 days",
  "waterRequirement": "e.g. Moderate - 500-600mm",
  "fertilizerRecommendations": ["NPK 10-26-26 at sowing", "Urea top-dressing at 30 days", "Potash at flowering stage"],
  "estimatedInvestment": "e.g. ₹25,000 - ₹35,000 per acre",
  "potentialProfit": "e.g. ₹50,000 - ₹70,000 per acre",
  "netProfit": "e.g. ₹25,000 - ₹35,000 per acre",
  "risks": ["Risk 1", "Risk 2", "Risk 3"],
  "marketDemand": "High / Medium / Low with brief reason",
  "seasonSuitability": "Best suited for Kharif / Rabi / Zaid season",
  "specialPrecautions": ["Precaution 1", "Precaution 2"],
  "aiReasoning": "Detailed 3-4 sentence paragraph explaining complete AI reasoning for this recommendation.",
  "difficultyLevel": "Easy",
  "sustainabilityScore": 78,
  "farmerTips": ["Practical tip 1", "Practical tip 2", "Practical tip 3", "Practical tip 4"],
  "alternativeCrops": [
    {
      "name": "Second best crop name",
      "emoji": "🌾",
      "confidence": 75,
      "reason": "Brief reason why this is a good alternative",
      "duration": "e.g. 100-120 days",
      "profit": "e.g. ₹20,000-30,000/acre"
    },
    {
      "name": "Third best crop name",
      "emoji": "🫘",
      "confidence": 65,
      "reason": "Brief reason why this is a good alternative",
      "duration": "e.g. 80-90 days",
      "profit": "e.g. ₹15,000-25,000/acre"
    }
  ]
}`;

  const content = await callGemini({
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.4
    }
  });

  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('Invalid AI response format');
  return JSON.parse(jsonMatch[0]);
};

module.exports = { analyzeCropForAdvisor };

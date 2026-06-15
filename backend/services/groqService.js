const axios = require('axios');
const fs = require('fs');

const groqClient = axios.create({
  baseURL: process.env.GROK_API_URL || 'https://api.groq.com/openai/v1',
  headers: {
    'Authorization': `Bearer ${process.env.GROK_API_KEY}`,
    'Content-Type': 'application/json'
  },
  timeout: 30000
});

// Map language code to full language name for the AI prompt
const LANGUAGE_NAMES = {
  en: 'English',
  hi: 'Hindi (हिंदी)',
  mr: 'Marathi (मराठी)'
};

const getFarmingSystemPrompt = (language = 'en') => {
  const langName = LANGUAGE_NAMES[language] || 'English';
  return `You are SAHYOG AI, an expert agricultural assistant specialized in Maharashtra farming. You help farmers with:
- Crop disease diagnosis and treatment
- Farming techniques and best practices  
- Fertilizer and pesticide recommendations
- Weather-based farming advice
- Mandi price analysis and selling strategies
- Seasonal crop planning

IMPORTANT: You MUST respond ONLY in ${langName}. Do not use any other language in your response.
Always respond in a helpful, practical way. When discussing diseases, provide specific actionable steps. 
Consider local Maharashtra conditions, Kharif/Rabi seasons, and common crops like sugarcane, cotton, soybean, wheat, rice, onion, grapes.
Keep responses concise but comprehensive. Use simple language farmers can understand.`;
};

const analyzeCropDisease = async (imageBase64, cropType = '', language = 'en') => {
  const langName = LANGUAGE_NAMES[language] || 'English';
  const cropContext = cropType ? `The crop is identified as: ${cropType}. ` : '';

  const prompt = `${cropContext}Analyze this crop/plant image and provide a detailed disease analysis.

IMPORTANT: All text values in the JSON (disease name, symptoms, causes, prevention, treatment, fertilizers, medicines, additionalInfo) MUST be written in ${langName} language only.

Respond ONLY with valid JSON in this exact format:
{
  "disease": "Disease name in ${langName}",
  "confidence": 85,
  "severity": "Low|Medium|High|Critical",
  "isHealthy": false,
  "symptoms": ["symptom 1 in ${langName}", "symptom 2 in ${langName}"],
  "causes": ["cause 1 in ${langName}", "cause 2 in ${langName}"],
  "prevention": ["prevention step 1 in ${langName}", "prevention step 2 in ${langName}"],
  "treatment": ["treatment step 1 in ${langName}", "treatment step 2 in ${langName}"],
  "fertilizers": ["fertilizer recommendation in ${langName}"],
  "medicines": ["medicine/pesticide name"],
  "additionalInfo": "Additional context in ${langName}"
}`;

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyBkCvnCxplc8LshoNB_swqFbn3Qe4Lr6mM';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

  const response = await axios.post(url, {
    contents: [
      {
        parts: [
          { text: prompt },
          { inline_data: { mime_type: "image/jpeg", data: imageBase64 } }
        ]
      }
    ],
    generationConfig: {
      responseMimeType: "application/json"
    }
  });

  const content = response.data.candidates[0].content.parts[0].text;
  
  // Extract JSON from response
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('Invalid AI response format');
  
  return JSON.parse(jsonMatch[0]);
};

const chatWithAssistant = async (messages, userMessage, language = 'en') => {
  const chatMessages = [
    { role: 'system', content: getFarmingSystemPrompt(language) },
    ...messages.map(m => ({ role: m.role, content: m.content })),
    { role: 'user', content: userMessage }
  ];

  const response = await groqClient.post('/chat/completions', {
    model: 'llama-3.3-70b-versatile',
    max_tokens: 1000,
    temperature: 0.7,
    messages: chatMessages
  });

  return response.data.choices[0].message.content;
};

const analyzeMandiPrices = async (cropName, prices) => {
  const prompt = `As an agricultural market expert for Maharashtra, analyze these mandi prices for ${cropName}:

${JSON.stringify(prices, null, 2)}

Provide insights in JSON format:
{
  "bestMarket": "market name with highest price",
  "recommendation": "specific selling recommendation",
  "trend": "Rising|Falling|Stable",
  "priceInsight": "Brief market analysis",
  "bestTimeToSell": "timing advice"
}`;

  const response = await groqClient.post('/chat/completions', {
    model: 'llama-3.3-70b-versatile',
    max_tokens: 500,
    messages: [
      { role: 'system', content: 'You are an agricultural market expert for Maharashtra, India. Respond only with valid JSON.' },
      { role: 'user', content: prompt }
    ]
  });

  const content = response.data.choices[0].message.content;
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return null;
  return JSON.parse(jsonMatch[0]);
};

module.exports = { analyzeCropDisease, chatWithAssistant, analyzeMandiPrices };

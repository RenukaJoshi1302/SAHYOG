const axios = require('axios');
const { analyzeMandiPrices } = require('../services/groqService');

// Maharashtra districts and markets data
const MAHARASHTRA_MARKETS = {
  'Pune': ['Pune (Pimpri)', 'Baramati', 'Junnar', 'Indapur', 'Shirur', 'Daund'],
  'Nashik': ['Nashik', 'Lasalgaon', 'Nandgaon', 'Malegaon', 'Sinnar', 'Manmad'],
  'Ahmednagar': ['Ahmednagar', 'Shrirampur', 'Kopargaon', 'Rahuri', 'Sangamner'],
  'Solapur': ['Solapur', 'Pandharpur', 'Barshi', 'Mohol', 'Akkalkot'],
  'Kolhapur': ['Kolhapur', 'Ichalkaranji', 'Kagal', 'Karvir', 'Hatkanangle'],
  'Satara': ['Satara', 'Karad', 'Phaltan', 'Wai', 'Mahabaleshwar'],
  'Sangli': ['Sangli', 'Miraj', 'Tasgaon', 'Islampur', 'Vita'],
  'Aurangabad': ['Aurangabad', 'Paithan', 'Gangapur', 'Vaijapur', 'Sillod'],
  'Latur': ['Latur', 'Udgir', 'Nilanga', 'Ausa', 'Chakur'],
  'Osmanabad': ['Osmanabad', 'Tuljapur', 'Omerga', 'Paranda', 'Kalamb'],
  'Nanded': ['Nanded', 'Bhokar', 'Biloli', 'Deglur', 'Hadgaon'],
  'Akola': ['Akola', 'Akot', 'Balapur', 'Murtizapur', 'Patur'],
  'Amravati': ['Amravati', 'Achalpur', 'Daryapur', 'Anjangaon', 'Chandur'],
  'Nagpur': ['Nagpur', 'Kamptee', 'Butibori', 'Katol', 'Savner'],
  'Wardha': ['Wardha', 'Hinganghat', 'Arvi', 'Deoli', 'Seloo'],
  'Yavatmal': ['Yavatmal', 'Pusad', 'Wani', 'Umarkhed', 'Darwha'],
  'Jalgaon': ['Jalgaon', 'Bhusawal', 'Pachora', 'Amalner', 'Erandol'],
  'Dhule': ['Dhule', 'Shirpur', 'Sakri', 'Sindkheda', 'Shindkheda'],
  'Nandurbar': ['Nandurbar', 'Shahada', 'Navapur', 'Taloda', 'Akkalkuwa'],
  'Raigad': ['Alibag', 'Panvel', 'Roha', 'Mahad', 'Pen'],
  'Ratnagiri': ['Ratnagiri', 'Chiplun', 'Khed', 'Rajapur', 'Guhagar'],
  'Sindhudurg': ['Sawantwadi', 'Kudal', 'Malvan', 'Vengurla', 'Vaibhavwadi'],
  'Thane': ['Thane', 'Kalyan', 'Bhiwandi', 'Shahapur', 'Murbad'],
  'Palghar': ['Palghar', 'Wada', 'Vasai', 'Jawhar', 'Mokhada'],
  'Beed': ['Beed', 'Ambajogai', 'Georai', 'Parli', 'Ashti'],
  'Hingoli': ['Hingoli', 'Sengaon', 'Basmath', 'Aundha', 'Kalamnuri'],
  'Parbhani': ['Parbhani', 'Gangakhed', 'Pathri', 'Manwat', 'Jintur'],
  'Jalna': ['Jalna', 'Ambad', 'Ghansawangi', 'Partur', 'Bhokardan'],
  'Buldhana': ['Buldhana', 'Khamgaon', 'Malkapur', 'Nandura', 'Chikhli'],
  'Washim': ['Washim', 'Malegaon', 'Manora', 'Risod', 'Karanja'],
  'Chandrapur': ['Chandrapur', 'Ballarpur', 'Rajura', 'Warora', 'Mul'],
  'Gadchiroli': ['Gadchiroli', 'Aheri', 'Etapalli', 'Kurkheda', 'Dhanora'],
  'Gondia': ['Gondia', 'Tirora', 'Amgaon', 'Goregaon', 'Deori'],
  'Bhandara': ['Bhandara', 'Tumsar', 'Mohadi', 'Lakhani', 'Sakoli']
};

// Common Maharashtra crops
const MAHARASHTRA_CROPS = [
  'Onion', 'Tomato', 'Potato', 'Cotton', 'Soybean', 'Sugarcane',
  'Wheat', 'Rice', 'Jowar', 'Bajra', 'Maize', 'Tur Dal',
  'Chickpea', 'Groundnut', 'Sunflower', 'Grape', 'Pomegranate',
  'Banana', 'Orange', 'Mango', 'Turmeric', 'Ginger', 'Garlic'
];

// Generate realistic mandi prices (simulated - replace with real API when available)
const generateMandiPrices = (crop, district) => {
  const basePrices = {
    'Onion': 1500, 'Tomato': 2000, 'Potato': 1200, 'Cotton': 6500,
    'Soybean': 4200, 'Sugarcane': 315, 'Wheat': 2200, 'Rice': 2800,
    'Jowar': 2400, 'Bajra': 2150, 'Maize': 1850, 'Tur Dal': 6800,
    'Chickpea': 5500, 'Groundnut': 5200, 'Sunflower': 5800,
    'Grape': 4500, 'Pomegranate': 8000, 'Banana': 1800,
    'Orange': 3500, 'Mango': 5000, 'Turmeric': 8500, 'Ginger': 6000, 'Garlic': 12000
  };
  
  const base = basePrices[crop] || 2000;
  const markets = MAHARASHTRA_MARKETS[district] || MAHARASHTRA_MARKETS['Pune'];
  
  return markets.map(market => {
    const variance = (Math.random() - 0.5) * 0.3;
    const modal = Math.round(base * (1 + variance));
    return {
      market,
      district,
      crop,
      minPrice: Math.round(modal * 0.85),
      maxPrice: Math.round(modal * 1.15),
      modalPrice: modal,
      unit: 'Quintal',
      date: new Date().toLocaleDateString('en-IN'),
      arrivalQuantity: Math.round(Math.random() * 500 + 50)
    };
  });
};

const getDistricts = (req, res) => {
  res.json({ districts: Object.keys(MAHARASHTRA_MARKETS).sort() });
};

const getMarkets = (req, res) => {
  const { district } = req.params;
  const markets = MAHARASHTRA_MARKETS[district];
  if (!markets) return res.status(404).json({ error: 'District not found' });
  res.json({ district, markets });
};

const getCrops = (req, res) => {
  res.json({ crops: MAHARASHTRA_CROPS });
};

const priceCache = new Map();

const getMandiPrices = async (req, res) => {
  try {
    const { district, crop } = req.query;
    
    if (!district || !crop) {
      return res.status(400).json({ error: 'District and crop are required' });
    }

    const cacheKey = `${district}-${crop}`;
    if (priceCache.has(cacheKey)) {
      const cached = priceCache.get(cacheKey);
      if (Date.now() - cached.timestamp < 30 * 60 * 1000) {
        return res.json({ ...cached.data, cached: true });
      }
    }

    let prices = generateMandiPrices(crop, district);

    // Sort by modal price descending
    prices.sort((a, b) => (b.modalPrice || b.modal_price) - (a.modalPrice || a.modal_price));

    // Get AI analysis
    let aiInsights = null;
    try {
      aiInsights = await analyzeMandiPrices(crop, prices.slice(0, 5));
    } catch (e) {
      // AI analysis optional
    }

    const responseData = { prices, aiInsights, crop, district, timestamp: new Date(), simulated: true };
    priceCache.set(cacheKey, { timestamp: Date.now(), data: responseData });

    res.json(responseData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getTopMarkets = async (req, res) => {
  try {
    const { crop } = req.query;
    if (!crop) return res.status(400).json({ error: 'Crop is required' });

    const topDistricts = ['Nashik', 'Pune', 'Ahmednagar', 'Solapur', 'Kolhapur'];
    const allPrices = [];
    
    topDistricts.forEach(district => {
      const prices = generateMandiPrices(crop, district);
      allPrices.push(...prices.slice(0, 2));
    });

    allPrices.sort((a, b) => b.modalPrice - a.modalPrice);
    
    res.json({ topMarkets: allPrices.slice(0, 10), crop });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getDistricts, getMarkets, getCrops, getMandiPrices, getTopMarkets };

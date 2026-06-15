const express = require('express');
const router = express.Router();
const { getDistricts, getMarkets, getCrops, getMandiPrices, getTopMarkets } = require('../controllers/mandiController');

router.get('/districts', getDistricts);
router.get('/markets/:district', getMarkets);
router.get('/crops', getCrops);
router.get('/prices', getMandiPrices);
router.get('/top-markets', getTopMarkets);

module.exports = router;

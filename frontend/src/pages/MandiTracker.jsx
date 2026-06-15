import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Search, MapPin, Loader2, ArrowUp, ArrowDown, Minus, Star, Info, RefreshCw, Wheat } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import api from '../services/api';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-xl px-4 py-3 border border-sage-900/40 shadow-xl">
        <p className="text-sm font-semibold text-white mb-1">{label}</p>
        {payload.map(p => (
          <p key={p.name} className="text-xs text-gray-300">
            {p.name}: <span className="text-sage-400 font-bold">₹{p.value}</span>/qtl
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function MandiTracker() {
  const [districts, setDistricts] = useState([]);
  const [crops, setCrops] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState('Nashik');
  const [selectedCrop, setSelectedCrop] = useState('Onion');
  const [prices, setPrices] = useState([]);
  const [aiInsights, setAiInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [topMarkets, setTopMarkets] = useState([]);
  const [search, setSearch] = useState('');
  const { t } = useTranslation();

  useEffect(() => {
    const init = async () => {
      try {
        const [dRes, cRes] = await Promise.all([api.get('/mandi/districts'), api.get('/mandi/crops')]);
        setDistricts(dRes.data.districts);
        setCrops(cRes.data.crops);
      } catch { toast.error('Failed to load data'); }
    };
    init();
  }, []);

  const fetchPrices = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/mandi/prices', {
        params: { district: selectedDistrict, crop: selectedCrop }
      });
      setPrices(data.prices);
      setAiInsights(data.aiInsights);
    } catch { toast.error('Failed to fetch prices'); }
    finally { setLoading(false); }
  };

  const fetchTopMarkets = async () => {
    try {
      const { data } = await api.get('/mandi/top-markets', { params: { crop: selectedCrop } });
      setTopMarkets(data.topMarkets.slice(0, 5));
    } catch {}
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPrices();
      fetchTopMarkets();
    }, 300);
    return () => clearTimeout(timer);
  }, [selectedDistrict, selectedCrop]);

  const filteredPrices = prices.filter(p =>
    p.market?.toLowerCase().includes(search.toLowerCase()) ||
    p.district?.toLowerCase().includes(search.toLowerCase())
  );

  const chartData = filteredPrices.slice(0, 8).map(p => ({
    name: p.market?.split(' ')[0] || p.market,
    Min: p.minPrice,
    Modal: p.modalPrice,
    Max: p.maxPrice,
  }));

  const trendIcon = aiInsights?.trend === 'Rising' ? <ArrowUp className="w-4 h-4 text-green-400" /> :
    aiInsights?.trend === 'Falling' ? <ArrowDown className="w-4 h-4 text-red-400" /> :
    <Minus className="w-4 h-4 text-yellow-400" />;

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-earth-500/20 to-amber-600/10 border border-earth-500/20 rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-earth-400" />
              </div>
              <div>
                <h1 className="text-3xl font-display font-bold text-white">{t('mandiTracker.title')}</h1>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-gray-400 text-sm">{t('mandiTracker.subtitle')}</span>
                  <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-sage-500/10 text-sage-400 border border-sage-500/20">{t('mandiTracker.simulatedData')}</span>
                </div>
              </div>
            </div>
            <button onClick={fetchPrices} className="btn-ghost flex items-center gap-2 text-sm">
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> {t('mandiTracker.refresh')}
            </button>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-5 mb-6 border border-sage-900/30"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">{t('mandiTracker.district')}</label>
              <select value={selectedDistrict} onChange={e => setSelectedDistrict(e.target.value)} className="input-field">
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">{t('mandiTracker.crop')}</label>
              <select value={selectedCrop} onChange={e => setSelectedCrop(e.target.value)} className="input-field">
                {crops.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">{t('mandiTracker.searchMarket')}</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input value={search} onChange={e => setSearch(e.target.value)} className="input-field !pl-10" placeholder={t('mandiTracker.filterPlaceholder')} />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Insights */}
            <AnimatePresence>
              {aiInsights && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="glass rounded-2xl p-5 border border-earth-500/20"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-earth-500/15 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Info className="w-5 h-5 text-earth-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="text-sm font-semibold text-earth-300">{t('mandiTracker.aiInsight')}</span>
                        <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-sage-500/10 text-sage-400 border border-sage-500/20">
                          {trendIcon} {aiInsights.trend}
                        </span>
                      </div>
                      <p className="text-gray-300 text-sm">{aiInsights.recommendation}</p>
                      {aiInsights.bestMarket && (
                        <div className="flex items-center gap-2 mt-2">
                          <Star className="w-4 h-4 text-earth-400" />
                          <span className="text-sm text-earth-300 font-medium">{t('mandiTracker.bestMarket')}: {aiInsights.bestMarket}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Chart */}
            {chartData.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-5 border border-sage-900/30">
                <h3 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-sage-400" />
                  {t('mandiTracker.priceComparison')} — {selectedCrop} in {selectedDistrict}
                </h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={chartData} margin={{ top: 0, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(78,160,80,0.1)" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="Min" fill="rgba(212,129,44,0.4)" radius={[4,4,0,0]} />
                    <Bar dataKey="Modal" fill="rgba(77,133,80,0.8)" radius={[4,4,0,0]} />
                    <Bar dataKey="Max" fill="rgba(110,160,109,0.4)" radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="flex gap-4 mt-2 justify-center">
                  {[['Min', '#d4812c'], ['Modal', '#4d8550'], ['Max', '#6ea06d']].map(([label, color]) => (
                    <div key={label} className="flex items-center gap-1.5 text-xs text-gray-400">
                      <div className="w-3 h-3 rounded-sm" style={{ background: color }} />
                      {label}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Price table */}
            <div className="glass rounded-2xl border border-sage-900/30 overflow-hidden">
              <div className="p-4 border-b border-sage-900/30">
                <h3 className="font-display font-semibold text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-sage-400" /> {t('mandiTracker.marketPrices')}
                  <span className="text-xs font-mono text-gray-500 ml-auto">{filteredPrices.length} {t('mandiTracker.markets')}</span>
                </h3>
              </div>
              {loading ? (
                <div className="p-10 text-center">
                  <Loader2 className="w-8 h-8 animate-spin text-sage-400 mx-auto" />
                  <p className="text-gray-500 mt-2 text-sm">{t('mandiTracker.fetching')}</p>
                </div>
              ) : filteredPrices.length === 0 ? (
                <div className="p-10 text-center text-gray-500 text-sm">{t('mandiTracker.noMarkets')}</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-xs text-gray-500 uppercase tracking-wider border-b border-sage-900/20">
                        <th className="text-left px-4 py-3">{t('mandiTracker.table.market')}</th>
                        <th className="text-right px-4 py-3">{t('mandiTracker.table.min')}</th>
                        <th className="text-right px-4 py-3">{t('mandiTracker.table.modal')}</th>
                        <th className="text-right px-4 py-3">{t('mandiTracker.table.max')}</th>
                        <th className="text-right px-4 py-3">{t('mandiTracker.table.qty')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPrices.map((p, i) => (
                        <motion.tr
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.03 }}
                          className={`border-b border-sage-900/10 hover:bg-sage-500/5 transition-colors ${i === 0 ? 'bg-sage-500/5' : ''}`}
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              {i === 0 && <Star className="w-3 h-3 text-earth-400 flex-shrink-0" />}
                              <div>
                                <div className="text-sm font-medium text-white">{p.market}</div>
                                <div className="text-xs text-gray-500">{p.district}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right text-sm text-gray-400">₹{p.minPrice}</td>
                          <td className="px-4 py-3 text-right">
                            <span className="text-sm font-bold text-sage-400">₹{p.modalPrice}</span>
                          </td>
                          <td className="px-4 py-3 text-right text-sm text-gray-400">₹{p.maxPrice}</td>
                          <td className="px-4 py-3 text-right text-xs text-gray-500">{p.arrivalQuantity}q</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Top markets across Maharashtra */}
            <div className="glass rounded-2xl border border-sage-900/30 overflow-hidden">
              <div className="p-4 border-b border-sage-900/30">
                <h3 className="font-display font-semibold text-white flex items-center gap-2">
                  <Star className="w-4 h-4 text-earth-400" /> {t('mandiTracker.topMarkets')} — {selectedCrop}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">{t('mandiTracker.bestPrices')}</p>
              </div>
              <div className="p-4 space-y-3">
                {topMarkets.length === 0 ? (
                  <div className="text-center py-4 text-gray-600 text-sm">{t('mandiTracker.loading')}</div>
                ) : topMarkets.map((m, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-sage-900/10 last:border-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-gray-600 w-4">{i + 1}</span>
                      <div>
                        <p className="text-sm font-medium text-white">{m.market}</p>
                        <p className="text-xs text-gray-500">{m.district}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-sage-400">₹{m.modalPrice}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Units info */}
            <div className="glass-light rounded-xl p-4 border border-sage-900/30">
              <p className="text-xs font-medium text-gray-400 mb-3 uppercase tracking-wider">{t('mandiTracker.priceGuide')}</p>
              <div className="space-y-2 text-xs text-gray-500">
                <div className="flex justify-between">
                  <span>{t('mandiTracker.unit')}:</span><span className="text-gray-300">{t('mandiTracker.unitValue')}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('mandiTracker.currency')}:</span><span className="text-gray-300">{t('mandiTracker.currencyValue')}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('mandiTracker.source')}:</span><span className="text-gray-300">{t('mandiTracker.sourceValue')}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('mandiTracker.updated')}:</span><span className="text-green-400">{t('mandiTracker.live')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

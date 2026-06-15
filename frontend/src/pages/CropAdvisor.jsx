import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sprout, MapPin, Layers, CloudRain, Settings2, ChevronRight,
  ChevronLeft, Loader2, TrendingUp, Droplets, AlertTriangle,
  CheckCircle, Leaf, BarChart2, Trash2, History,
  ShieldCheck, Lightbulb, ThumbsUp
} from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';

// ─── Helpers ──────────────────────────────────────────────────────────────────
const DIFFICULTY_COLOR = { Easy: 'text-green-400', Medium: 'text-yellow-400', Hard: 'text-red-400' };

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-400 mb-1">{label}</label>
      {children}
    </div>
  );
}
function Inp({ ...props }) {
  return <input {...props} className="input-field text-sm" />;
}
function Sel({ children, ...props }) {
  return <select {...props} className="input-field text-sm bg-[#0e1f10]">{children}</select>;
}
function MeterBar({ value, color = 'bg-sage-500' }) {
  return (
    <div className="h-2 bg-sage-900/50 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(value, 100)}%` }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className={`h-full rounded-full ${color}`}
      />
    </div>
  );
}

// ─── Step forms ───────────────────────────────────────────────────────────────
function StepLocation({ data, onChange, f }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Field label={f('state')}><Inp value={data.state} onChange={e => onChange('state', e.target.value)} placeholder="e.g. Maharashtra" /></Field>
      <Field label={f('district')}><Inp value={data.district} onChange={e => onChange('district', e.target.value)} placeholder="e.g. Nashik" /></Field>
      <Field label={f('taluka')}><Inp value={data.taluka} onChange={e => onChange('taluka', e.target.value)} placeholder="e.g. Niphad" /></Field>
      <Field label={f('village')}><Inp value={data.village} onChange={e => onChange('village', e.target.value)} placeholder="e.g. Ozar" /></Field>
      <Field label={f('season')}>
        <Sel value={data.season} onChange={e => onChange('season', e.target.value)}>
          <option value="">Select season</option>
          <option value="Kharif (June–Oct)">Kharif (June–Oct)</option>
          <option value="Rabi (Nov–Mar)">Rabi (Nov–Mar)</option>
          <option value="Zaid (Mar–Jun)">Zaid (Mar–Jun)</option>
        </Sel>
      </Field>
    </div>
  );
}

function StepLand({ data, onChange, f }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Field label={f('landArea')}>
        <div className="flex gap-2">
          <Inp type="number" value={data.landArea} onChange={e => onChange('landArea', e.target.value)} placeholder="e.g. 2.5" />
          <Sel value={data.landAreaUnit} onChange={e => onChange('landAreaUnit', e.target.value)} style={{ width: 110 }}>
            <option value="acres">Acres</option>
            <option value="hectares">Hectares</option>
            <option value="bigha">Bigha</option>
          </Sel>
        </div>
      </Field>
      <Field label={f('landType')}>
        <Sel value={data.landType} onChange={e => onChange('landType', e.target.value)}>
          <option value="">Select type</option>
          <option value="Agricultural">Agricultural</option>
          <option value="Orchard">Orchard</option>
          <option value="Fallow">Fallow</option>
          <option value="Mixed">Mixed</option>
        </Sel>
      </Field>
      <Field label={f('topography')}>
        <Sel value={data.landTopography} onChange={e => onChange('landTopography', e.target.value)}>
          <option value="Flat">Flat</option>
          <option value="Slightly Hilly">Slightly Hilly</option>
          <option value="Hilly / Terraced">Hilly / Terraced</option>
        </Sel>
      </Field>
      <Field label={f('irrigation')}>
        <Sel value={data.irrigationAvailable} onChange={e => onChange('irrigationAvailable', e.target.value === 'true')}>
          <option value="true">Yes</option>
          <option value="false">No (Rain-fed)</option>
        </Sel>
      </Field>
      {data.irrigationAvailable && (<>
        <Field label={f('waterSource')}>
          <Sel value={data.waterSource} onChange={e => onChange('waterSource', e.target.value)}>
            <option value="">Select source</option>
            <option value="Borewell">Borewell</option>
            <option value="Canal">Canal</option>
            <option value="River">River</option>
            <option value="Pond / Tank">Pond / Tank</option>
            <option value="Rain water harvesting">Rain water harvesting</option>
          </Sel>
        </Field>
        <Field label={f('waterQty')}>
          <Sel value={data.waterQuantity} onChange={e => onChange('waterQuantity', e.target.value)}>
            <option value="Abundant">Abundant</option>
            <option value="Moderate">Moderate</option>
            <option value="Scarce">Scarce</option>
          </Sel>
        </Field>
      </>)}
    </div>
  );
}

function StepSoil({ data, onChange, f }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Field label={f('soilType')}>
        <Sel value={data.soilType} onChange={e => onChange('soilType', e.target.value)}>
          <option value="">Select soil type</option>
          <option value="Black Cotton Soil (Regur)">Black Cotton Soil (Regur)</option>
          <option value="Red Laterite Soil">Red Laterite Soil</option>
          <option value="Alluvial Soil">Alluvial Soil</option>
          <option value="Sandy Loam">Sandy Loam</option>
          <option value="Clay Loam">Clay Loam</option>
          <option value="Loamy Soil">Loamy Soil</option>
          <option value="Saline Soil">Saline Soil</option>
        </Sel>
      </Field>
      <Field label={f('soilColor')}>
        <Sel value={data.soilColor} onChange={e => onChange('soilColor', e.target.value)}>
          <option value="">Select color</option>
          <option value="Black">Black</option>
          <option value="Red">Red</option>
          <option value="Brown">Brown</option>
          <option value="Yellow">Yellow</option>
          <option value="Grey">Grey</option>
        </Sel>
      </Field>
      <Field label={f('soilPH')}><Inp type="number" step="0.1" min="3" max="10" value={data.soilPH} onChange={e => onChange('soilPH', e.target.value)} placeholder="e.g. 6.5" /></Field>
      {[['nitrogenLevel', 'nitrogen'], ['phosphorusLevel', 'phosphorus'], ['potassiumLevel', 'potassium']].map(([key, fk]) => (
        <Field key={key} label={f(fk)}>
          <Sel value={data[key]} onChange={e => onChange(key, e.target.value)}>
            <option value="">Select level</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </Sel>
        </Field>
      ))}
      <Field label={f('organicMatter')}>
        <Sel value={data.organicMatter} onChange={e => onChange('organicMatter', e.target.value)}>
          <option value="">Select</option>
          <option value="Low (< 0.5%)">Low (&lt; 0.5%)</option>
          <option value="Medium (0.5-1%)">Medium (0.5–1%)</option>
          <option value="High (> 1%)">High (&gt; 1%)</option>
        </Sel>
      </Field>
    </div>
  );
}

function StepClimate({ data, onChange, f }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Field label={f('avgTemp')}><Inp type="number" value={data.avgTemperature} onChange={e => onChange('avgTemperature', e.target.value)} placeholder="e.g. 28" /></Field>
      <Field label={f('rainfall')}><Inp type="number" value={data.annualRainfall} onChange={e => onChange('annualRainfall', e.target.value)} placeholder="e.g. 700" /></Field>
      <Field label={f('humidity')}>
        <Sel value={data.humidity} onChange={e => onChange('humidity', e.target.value)}>
          <option value="">Select</option>
          <option value="Low (< 40%)">Low (&lt; 40%)</option>
          <option value="Moderate (40-70%)">Moderate (40–70%)</option>
          <option value="High (> 70%)">High (&gt; 70%)</option>
        </Sel>
      </Field>
      <Field label={f('wind')}>
        <Sel value={data.windCondition} onChange={e => onChange('windCondition', e.target.value)}>
          <option value="">Select</option>
          <option value="Calm">Calm</option>
          <option value="Moderate breeze">Moderate breeze</option>
          <option value="Strong / Cyclone-prone">Strong / Cyclone-prone</option>
        </Sel>
      </Field>
      <Field label={f('weather')}>
        <Sel value={data.weatherCondition} onChange={e => onChange('weatherCondition', e.target.value)}>
          <option value="">Select</option>
          <option value="Semi-arid">Semi-arid</option>
          <option value="Tropical Humid">Tropical Humid</option>
          <option value="Dry Sub-humid">Dry Sub-humid</option>
          <option value="Arid">Arid</option>
          <option value="Temperate">Temperate</option>
        </Sel>
      </Field>
    </div>
  );
}

function StepPreferences({ data, onChange, f }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Field label={f('budget')}>
        <Sel value={data.budget} onChange={e => onChange('budget', e.target.value)}>
          <option value="">Select budget</option>
          <option value="Low (< ₹20,000/acre)">Low (&lt; ₹20,000/acre)</option>
          <option value="Medium (₹20,000–50,000/acre)">Medium (₹20k–50k/acre)</option>
          <option value="High (> ₹50,000/acre)">High (&gt; ₹50,000/acre)</option>
        </Sel>
      </Field>
      <Field label={f('profit')}>
        <Sel value={data.expectedProfitLevel} onChange={e => onChange('expectedProfitLevel', e.target.value)}>
          <option value="">Select</option>
          <option value="Subsistence (break-even)">Subsistence</option>
          <option value="Moderate profit">Moderate profit</option>
          <option value="High profit">High profit</option>
        </Sel>
      </Field>
      <Field label={f('duration')}>
        <Sel value={data.cropDurationPreference} onChange={e => onChange('cropDurationPreference', e.target.value)}>
          <option value="">Select</option>
          <option value="Short (60-90 days)">Short (60–90 days)</option>
          <option value="Medium (90-150 days)">Medium (90–150 days)</option>
          <option value="Long (> 150 days)">Long (&gt; 150 days)</option>
        </Sel>
      </Field>
      <Field label={f('risk')}>
        <Sel value={data.riskTolerance} onChange={e => onChange('riskTolerance', e.target.value)}>
          <option value="Low">Low (safe choices only)</option>
          <option value="Medium">Medium (balanced)</option>
          <option value="High">High (high-reward crops)</option>
        </Sel>
      </Field>
      <Field label={f('organic')}>
        <Sel value={data.organicFarming} onChange={e => onChange('organicFarming', e.target.value === 'true')}>
          <option value="false">No (Conventional)</option>
          <option value="true">Yes (Organic)</option>
        </Sel>
      </Field>
      <Field label={f('prevCrop')}><Inp value={data.previousCrop} onChange={e => onChange('previousCrop', e.target.value)} placeholder="e.g. Wheat, Soybean..." /></Field>
    </div>
  );
}

// ─── Results ──────────────────────────────────────────────────────────────────
function ResultsView({ rec, onReset, r, ca }) {
  const [expanded, setExpanded] = useState(null);
  const toggle = k => setExpanded(p => p === k ? null : k);

  const ExpandSection = ({ id, icon: Icon, title, children, color = 'text-sage-400' }) => (
    <div className="glass-light rounded-xl border border-sage-900/30 overflow-hidden">
      <button onClick={() => toggle(id)} className="w-full flex items-center justify-between p-4 hover:bg-sage-500/5 transition-colors">
        <div className="flex items-center gap-3">
          <Icon className={`w-5 h-5 ${color}`} />
          <span className="font-semibold text-white text-sm">{title}</span>
        </div>
        <motion.div animate={{ rotate: expanded === id ? 90 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronRight className="w-4 h-4 text-gray-500" />
        </motion.div>
      </button>
      <AnimatePresence>
        {expanded === id && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
            <div className="px-4 pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const susColor = rec.sustainabilityScore >= 70 ? 'bg-green-500' : rec.sustainabilityScore >= 40 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Hero */}
      <div className="glass rounded-2xl p-6 border border-sage-500/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sage-500/10 to-earth-500/5 pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-gradient-to-br from-sage-500/20 to-earth-500/20 border border-sage-500/30 rounded-2xl flex items-center justify-center text-5xl">
                {rec.cropEmoji || '🌾'}
              </div>
              <div>
                <p className="text-sage-400 text-xs font-mono uppercase tracking-wider mb-1">{ca('bestCropLabel')}</p>
                <h2 className="text-3xl font-display font-bold text-white">{rec.bestCrop}</h2>
                <p className="text-gray-400 text-sm mt-1">{rec.seasonSuitability}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-display font-bold text-white">{rec.confidence}%</div>
              <div className="text-xs text-gray-500">{ca('aiConfidence')}</div>
            </div>
          </div>
          <div className="mt-4"><MeterBar value={rec.confidence} color="bg-sage-500" /></div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            {[
              { label: r('duration'),   value: rec.cultivationDuration, icon: '⏱️' },
              { label: r('yield'),      value: rec.expectedYield,       icon: '📦' },
              { label: r('investment'), value: rec.estimatedInvestment, icon: '💰' },
              { label: r('netProfit'),  value: rec.netProfit,           icon: '📈' },
            ].map(({ label, value, icon }) => (
              <div key={label} className="glass-light rounded-xl p-3 text-center border border-sage-900/30">
                <div className="text-xl mb-1">{icon}</div>
                <div className="text-white font-semibold text-xs leading-tight">{value || '—'}</div>
                <div className="text-gray-500 text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="glass-light rounded-xl p-3 border border-sage-900/30">
              <p className="text-xs text-gray-500 mb-1">{r('difficulty')}</p>
              <p className={`font-bold text-lg ${DIFFICULTY_COLOR[rec.difficultyLevel] || 'text-gray-300'}`}>
                {rec.difficultyLevel === 'Easy' ? '🟢' : rec.difficultyLevel === 'Medium' ? '🟡' : '🔴'} {rec.difficultyLevel}
              </p>
            </div>
            <div className="glass-light rounded-xl p-3 border border-sage-900/30">
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>{r('sustainability')}</span><span>{rec.sustainabilityScore || 0}%</span>
              </div>
              <MeterBar value={rec.sustainabilityScore || 0} color={susColor} />
            </div>
          </div>
          <motion.button
            onClick={onReset}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="mt-5 flex items-center gap-2 px-5 py-2.5 rounded-xl border border-sage-500/40 bg-sage-500/10 hover:bg-sage-500/20 text-sage-300 hover:text-white text-sm font-medium transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            {ca('newAnalysis')}
          </motion.button>
        </div>
      </div>

      {/* Expandable sections */}
      <div className="space-y-3">
        <ExpandSection id="reasoning" icon={Lightbulb} title={r('aiReasoning')} color="text-yellow-400">
          <p className="text-gray-300 text-sm leading-relaxed">{rec.aiReasoning}</p>
        </ExpandSection>

        <ExpandSection id="profit" icon={TrendingUp} title={r('profitAnalysis')} color="text-green-400">
          <div className="space-y-3">
            {[
              { label: r('estInvestment'), value: rec.estimatedInvestment, color: 'bg-red-500/20 text-red-400 border-red-500/20' },
              { label: r('potRevenue'),   value: rec.potentialProfit,    color: 'bg-blue-500/20 text-blue-400 border-blue-500/20' },
              { label: r('netProfit'),    value: rec.netProfit,          color: 'bg-green-500/20 text-green-400 border-green-500/20' },
            ].map(({ label, value, color }) => (
              <div key={label} className={`flex justify-between items-center p-3 rounded-xl border ${color}`}>
                <span className="text-sm font-medium">{label}</span>
                <span className="font-bold text-sm">{value || '—'}</span>
              </div>
            ))}
          </div>
        </ExpandSection>

        <ExpandSection id="fertilizer" icon={Leaf} title={r('fertilizerRec')} color="text-earth-400">
          <ul className="space-y-2">
            {rec.fertilizerRecommendations?.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                <div className="w-1.5 h-1.5 rounded-full bg-earth-400 mt-2 flex-shrink-0" />{f}
              </li>
            ))}
          </ul>
        </ExpandSection>

        <ExpandSection id="water" icon={Droplets} title={r('waterReq')} color="text-cyan-400">
          <p className="text-gray-300 text-sm">{rec.waterRequirement}</p>
        </ExpandSection>

        <ExpandSection id="risks" icon={AlertTriangle} title={r('risks')} color="text-orange-400">
          <ul className="space-y-2">
            {rec.risks?.map((rk, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                <AlertTriangle className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />{rk}
              </li>
            ))}
          </ul>
        </ExpandSection>

        <ExpandSection id="precautions" icon={ShieldCheck} title={r('precautions')} color="text-purple-400">
          <ul className="space-y-2">
            {rec.specialPrecautions?.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />{p}
              </li>
            ))}
          </ul>
        </ExpandSection>

        <ExpandSection id="tips" icon={ThumbsUp} title={r('farmerTips')} color="text-sage-400">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {rec.farmerTips?.map((tip, i) => (
              <div key={i} className="glass rounded-xl p-3 border border-sage-900/30 flex items-start gap-2">
                <span className="text-sage-400 font-bold text-sm flex-shrink-0">#{i + 1}</span>
                <p className="text-gray-300 text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </ExpandSection>
      </div>

      {/* Market demand */}
      <div className="glass rounded-2xl p-5 border border-sage-900/30">
        <div className="flex items-center gap-2 mb-2">
          <BarChart2 className="w-5 h-5 text-sage-400" />
          <h3 className="font-semibold text-white">{r('marketDemand')}</h3>
        </div>
        <p className="text-gray-300 text-sm">{rec.marketDemand}</p>
      </div>

      {/* Alternative crops */}
      {rec.alternativeCrops?.length > 0 && (
        <div>
          <h3 className="text-white font-display font-semibold mb-3 flex items-center gap-2">
            <Sprout className="w-5 h-5 text-sage-400" /> {r('altCrops')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rec.alternativeCrops.map((crop, i) => (
              <motion.div key={crop.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-4 border border-sage-900/30 hover:border-sage-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{crop.emoji}</span>
                  <div>
                    <p className="font-semibold text-white">{crop.name}</p>
                    <p className="text-xs text-sage-400">{crop.confidence}% {r('confidence')}</p>
                  </div>
                </div>
                <MeterBar value={crop.confidence} color="bg-earth-500" />
                <p className="text-gray-400 text-xs mt-3 leading-relaxed">{crop.reason}</p>
                <div className="flex gap-3 mt-3 text-xs text-gray-500">
                  <span>⏱ {crop.duration}</span><span>📈 {crop.profit}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

// ─── Default form ─────────────────────────────────────────────────────────────
const DEFAULT_FORM = {
  state: 'Maharashtra', district: '', taluka: '', village: '', season: '',
  landArea: '', landAreaUnit: 'acres', landType: '', landTopography: 'Flat',
  irrigationAvailable: true, waterSource: '', waterQuantity: 'Moderate',
  soilType: '', soilColor: '', soilPH: '', nitrogenLevel: '', phosphorusLevel: '',
  potassiumLevel: '', organicMatter: '',
  avgTemperature: '', annualRainfall: '', humidity: '', windCondition: '', weatherCondition: '',
  budget: '', expectedProfitLevel: '', cropDurationPreference: '',
  organicFarming: false, riskTolerance: 'Medium', previousCrop: ''
};

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function CropAdvisor() {
  const { t } = useTranslation();
  // Shortcuts
  const ca = key => t(`cropAdvisor.${key}`);
  const f  = key => t(`cropAdvisor.fields.${key}`);
  const r  = key => t(`cropAdvisor.results.${key}`);
  const sn = key => t(`cropAdvisor.steps.${key}`);

  const STEPS = [
    { id: 1, key: 'location',    icon: MapPin,      color: 'text-blue-400'   },
    { id: 2, key: 'land',        icon: Layers,      color: 'text-earth-400'  },
    { id: 3, key: 'soil',        icon: Sprout,      color: 'text-amber-400'  },
    { id: 4, key: 'climate',     icon: CloudRain,   color: 'text-cyan-400'   },
    { id: 5, key: 'preferences', icon: Settings2,   color: 'text-purple-400' },
  ];

  const [step, setStep]               = useState(1);
  const [form, setForm]               = useState(DEFAULT_FORM);
  const [loading, setLoading]         = useState(false);
  const [result, setResult]           = useState(null);
  const [history, setHistory]         = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [loadingHist, setLoadingHist] = useState(false);

  const onChange = useCallback((key, value) => setForm(p => ({ ...p, [key]: value })), []);

  const loadHistory = async () => {
    setLoadingHist(true);
    try {
      const { data } = await api.get('/crop-advisor/history?limit=8');
      setHistory(data.analyses || []);
    } catch { toast.error('Could not load history'); }
    finally { setLoadingHist(false); }
  };

  const handleAnalyze = async () => {
    if (!form.district) return toast.error('Please enter your district');
    if (!form.season)   return toast.error('Please select a season');
    if (!form.soilType) return toast.error('Please select a soil type');
    setLoading(true);
    try {
      const { data } = await api.post('/crop-advisor/analyze', form);
      setResult(data.recommendation);
      toast.success('Analysis complete!');
    } catch (err) {
      const status = err.response?.status;
      const msg = err.response?.data?.error || err.message || '';
      if (status === 503 || msg.includes('503') || msg.toLowerCase().includes('overload')) {
        toast.error('AI is busy. Retrying in 5 seconds…', { duration: 5000 });
        setTimeout(() => handleAnalyze(), 5000);
      } else if (status === 429) {
        toast.error('Rate limit hit. Please wait 30 seconds.', { duration: 6000 });
      } else {
        toast.error(msg || 'Analysis failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteRecord = async (id) => {
    try {
      await api.delete(`/crop-advisor/${id}`);
      setHistory(h => h.filter(x => x._id !== id));
      toast.success('Deleted');
    } catch { toast.error('Could not delete'); }
  };

  const loadRecord = async (id) => {
    try {
      const { data } = await api.get(`/crop-advisor/${id}`);
      setResult(data.analysis.recommendation);
      setForm(data.analysis.inputs || DEFAULT_FORM);
      setShowHistory(false);
    } catch { toast.error('Could not load record'); }
  };

  const stepForms = [
    <StepLocation    key={1} data={form} onChange={onChange} f={f} />,
    <StepLand        key={2} data={form} onChange={onChange} f={f} />,
    <StepSoil        key={3} data={form} onChange={onChange} f={f} />,
    <StepClimate     key={4} data={form} onChange={onChange} f={f} />,
    <StepPreferences key={5} data={form} onChange={onChange} f={f} />,
  ];

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-sage-500/20 to-earth-500/20 border border-sage-500/30 rounded-2xl flex items-center justify-center">
                <Sprout className="w-6 h-6 text-sage-400" />
              </div>
              <div>
                <h1 className="text-3xl font-display font-bold text-white">{ca('title')}</h1>
                <p className="text-gray-400 text-sm">{ca('subtitle')}</p>
              </div>
            </div>
            <button
              onClick={() => { setShowHistory(!showHistory); if (!showHistory) loadHistory(); }}
              className="btn-secondary text-sm px-4 py-2 flex items-center gap-2"
            >
              <History className="w-4 h-4" /> {ca('history')}
            </button>
          </div>
        </motion.div>

        {/* History Panel */}
        <AnimatePresence>
          {showHistory && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              className="mb-6 glass rounded-2xl border border-sage-900/30 overflow-hidden">
              <div className="p-4 border-b border-sage-900/30">
                <h3 className="font-semibold text-white">{ca('pastAnalyses')}</h3>
              </div>
              {loadingHist ? (
                <div className="p-6 flex items-center justify-center"><Loader2 className="w-6 h-6 text-sage-400 animate-spin" /></div>
              ) : history.length === 0 ? (
                <div className="p-6 text-center text-gray-500 text-sm">{ca('noHistory')}</div>
              ) : (
                <div className="divide-y divide-sage-900/20">
                  {history.map(item => (
                    <div key={item._id} className="flex items-center justify-between p-4 hover:bg-sage-500/5 transition-colors">
                      <button onClick={() => loadRecord(item._id)} className="flex items-center gap-3 text-left flex-1 min-w-0">
                        <span className="text-2xl">{item.recommendation?.cropEmoji || '🌾'}</span>
                        <div className="min-w-0">
                          <p className="font-semibold text-white text-sm truncate">{item.recommendation?.bestCrop || '—'}</p>
                          <p className="text-xs text-gray-500">{item.inputs?.district} · {item.inputs?.season} · {new Date(item.createdAt).toLocaleDateString('en-IN')}</p>
                        </div>
                        <span className="text-xs text-sage-400 ml-2 flex-shrink-0">{item.recommendation?.confidence}%</span>
                      </button>
                      <button onClick={() => deleteRecord(item._id)} className="ml-3 p-1.5 hover:bg-red-500/20 rounded-lg transition-colors flex-shrink-0">
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading */}
        <AnimatePresence>
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="glass rounded-2xl border border-sage-500/30 p-12 text-center mb-6">
              <div className="relative w-20 h-20 mx-auto mb-6">
                <div className="absolute inset-0 border-4 border-sage-500/20 rounded-full" />
                <div className="absolute inset-0 border-4 border-sage-500 rounded-full border-t-transparent animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center text-3xl">🌱</div>
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-2">{ca('analyzing')}</h3>
              <p className="text-gray-400 text-sm">{ca('analyzingDesc')}</p>
              <div className="flex justify-center gap-1.5 mt-4">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-2 bg-sage-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        {result && !loading && (
          <ResultsView
            rec={result}
            r={r}
            ca={ca}
            onReset={() => { setResult(null); setStep(1); setForm(DEFAULT_FORM); }}
          />
        )}

        {/* Stepper form */}
        {!result && !loading && (
          <div className="glass rounded-2xl border border-sage-900/30 overflow-hidden">
            {/* Step bar */}
            <div className="px-6 pt-6">
              <div className="flex items-center justify-between mb-2">
                {STEPS.map((s, i) => {
                  const Icon = s.icon;
                  const isActive = step === s.id;
                  const isDone   = step > s.id;
                  return (
                    <div key={s.id} className="flex items-center flex-1">
                      <button onClick={() => isDone && setStep(s.id)} disabled={!isDone}
                        className={`flex flex-col items-center gap-1 transition-all ${isActive ? 'opacity-100' : isDone ? 'opacity-80 cursor-pointer' : 'opacity-30'}`}>
                        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
                          isActive ? 'bg-sage-500/20 border-sage-500 shadow-lg shadow-sage-500/20' :
                          isDone   ? 'bg-sage-900/60 border-sage-700' : 'bg-sage-900/30 border-sage-900/50'
                        }`}>
                          {isDone ? <CheckCircle className="w-4 h-4 text-sage-400" /> : <Icon className={`w-4 h-4 ${isActive ? s.color : 'text-gray-600'}`} />}
                        </div>
                        <span className={`text-xs hidden sm:block ${isActive ? 'text-white' : 'text-gray-600'}`}>{sn(s.key)}</span>
                      </button>
                      {i < STEPS.length - 1 && (
                        <div className={`flex-1 h-px mx-2 transition-colors ${step > s.id ? 'bg-sage-500/50' : 'bg-sage-900/40'}`} />
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="h-1 bg-sage-900/40 rounded-full overflow-hidden mb-6 mt-2">
                <motion.div
                  className="h-full bg-gradient-to-r from-sage-500 to-earth-500 rounded-full"
                  animate={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                />
              </div>
            </div>

            {/* Step content */}
            <div className="px-6 pb-6">
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
                  <h2 className="text-lg font-display font-semibold text-white mb-1">
                    {t('cropAdvisor.steps.' + STEPS[step - 1].key)} {t('cropAdvisor.stepDesc.' + step, { defaultValue: '' })}
                  </h2>
                  <p className="text-gray-500 text-sm mb-6">{ca(`stepDesc.${step}`)}</p>
                  {stepForms[step - 1]}
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-between mt-8">
                <button onClick={() => setStep(s => Math.max(1, s - 1))} disabled={step === 1}
                  className="btn-secondary px-5 py-2.5 text-sm flex items-center gap-2 disabled:opacity-30">
                  <ChevronLeft className="w-4 h-4" /> {ca('back')}
                </button>
                {step < STEPS.length ? (
                  <button onClick={() => setStep(s => Math.min(STEPS.length, s + 1))}
                    className="btn-primary px-5 py-2.5 text-sm flex items-center gap-2">
                    {ca('next')} <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button onClick={handleAnalyze} className="btn-primary px-6 py-2.5 text-sm flex items-center gap-2">
                    <Sprout className="w-4 h-4" /> {ca('getRecommendation')}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

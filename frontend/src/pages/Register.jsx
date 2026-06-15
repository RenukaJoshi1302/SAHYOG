import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Leaf, Eye, EyeOff, ArrowRight, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

const MAHARASHTRA_DISTRICTS = ['Ahmednagar','Akola','Amravati','Aurangabad','Beed','Bhandara','Buldhana','Chandrapur','Dhule','Gadchiroli','Gondia','Hingoli','Jalgaon','Jalna','Kolhapur','Latur','Mumbai City','Mumbai Suburban','Nagpur','Nanded','Nandurbar','Nashik','Osmanabad','Palghar','Parbhani','Pune','Raigad','Ratnagiri','Sangli','Satara','Sindhudurg','Solapur','Thane','Wardha','Washim','Yavatmal'];

const COMMON_CROPS = ['Wheat','Rice','Sugarcane','Cotton','Soybean','Onion','Tomato','Potato','Jowar','Bajra','Maize','Groundnut','Grape','Pomegranate','Banana','Orange','Mango','Turmeric'];

export default function Register() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '',
    village: '', district: '', farmSize: '', primaryCrops: []
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const toggleCrop = (crop) => {
    setForm(f => ({
      ...f,
      primaryCrops: f.primaryCrops.includes(crop)
        ? f.primaryCrops.filter(c => c !== crop)
        : f.primaryCrops.length < 5 ? [...f.primaryCrops, crop] : f.primaryCrops
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error('Please fill required fields');
    setLoading(true);
    try {
      await register({ ...form, farmSize: form.farmSize ? parseFloat(form.farmSize) : undefined });
      toast.success('Welcome to SAHYOG! 🌱');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-sage-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-earth-500/6 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg relative"
      >
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-sage-500 to-earth-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Leaf className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white">Join SAHYOG</h1>
          <p className="text-gray-400 mt-2">Create your free farmer account</p>
        </div>

        {/* Progress */}
        <div className="flex gap-2 mb-6">
          {[1, 2].map(s => (
            <div key={s} className={`h-1 flex-1 rounded-full transition-all duration-300 ${s <= step ? 'bg-sage-500' : 'bg-sage-900/50'}`} />
          ))}
        </div>

        <div className="glass rounded-2xl p-8 border border-sage-900/40">
          <form onSubmit={step === 2 ? handleSubmit : (e) => { e.preventDefault(); setStep(2); }}>
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                <h2 className="text-lg font-display font-semibold text-white mb-4">Basic Information</h2>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" placeholder="Ramesh Patil" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email Address *</label>
                  <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-field" placeholder="ramesh@gmail.com" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Password *</label>
                  <div className="relative">
                    <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="input-field pr-12" placeholder="Minimum 6 characters" required minLength={6} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                  <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="input-field" placeholder="+91 98765 43210" />
                </div>
                <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 mt-2">
                  Continue <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                <h2 className="text-lg font-display font-semibold text-white mb-4">Farm Details <span className="text-gray-500 text-sm font-normal">(Optional)</span></h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Village</label>
                    <input value={form.village} onChange={e => setForm({...form, village: e.target.value})} className="input-field" placeholder="Ahmednagar" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Farm Size (Acres)</label>
                    <input type="number" value={form.farmSize} onChange={e => setForm({...form, farmSize: e.target.value})} className="input-field" placeholder="5" min="0" step="0.5" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">District</label>
                  <select value={form.district} onChange={e => setForm({...form, district: e.target.value})} className="input-field">
                    <option value="">Select district</option>
                    {MAHARASHTRA_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Primary Crops <span className="text-gray-600">(select up to 5)</span></label>
                  <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                    {COMMON_CROPS.map(crop => (
                      <button
                        key={crop}
                        type="button"
                        onClick={() => toggleCrop(crop)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${form.primaryCrops.includes(crop) ? 'bg-sage-500 text-white' : 'bg-sage-900/30 text-gray-400 hover:bg-sage-900/50'}`}
                      >
                        {crop}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 mt-2">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 btn-secondary flex items-center justify-center gap-2 py-3.5">
                    <ChevronLeft className="w-5 h-5" /> Back
                  </button>
                  <button type="submit" disabled={loading} className="flex-1 btn-primary flex items-center justify-center gap-2 py-3.5 disabled:opacity-60">
                    {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Creating...</> : <>Create Account <ArrowRight className="w-5 h-5" /></>}
                  </button>
                </div>
              </motion.div>
            )}
          </form>
        </div>

        <p className="text-center mt-6 text-gray-500 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-sage-400 hover:text-sage-300 font-medium">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}

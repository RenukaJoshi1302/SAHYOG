import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Save, Loader2, Leaf, MapPin, Crop } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const MAHARASHTRA_DISTRICTS = ['Ahmednagar','Akola','Amravati','Aurangabad','Beed','Bhandara','Buldhana','Chandrapur','Dhule','Gadchiroli','Gondia','Hingoli','Jalgaon','Jalna','Kolhapur','Latur','Nagpur','Nanded','Nandurbar','Nashik','Osmanabad','Palghar','Parbhani','Pune','Raigad','Ratnagiri','Sangli','Satara','Sindhudurg','Solapur','Thane','Wardha','Washim','Yavatmal'];
const COMMON_CROPS = ['Wheat','Rice','Sugarcane','Cotton','Soybean','Onion','Tomato','Potato','Jowar','Bajra','Maize','Groundnut','Grape','Pomegranate','Banana','Orange','Mango','Turmeric'];

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    village: user?.village || '',
    district: user?.district || '',
    farmSize: user?.farmSize || '',
    primaryCrops: user?.primaryCrops || []
  });
  const [loading, setLoading] = useState(false);

  const toggleCrop = (crop) => {
    setForm(f => ({
      ...f,
      primaryCrops: f.primaryCrops.includes(crop)
        ? f.primaryCrops.filter(c => c !== crop)
        : f.primaryCrops.length < 5 ? [...f.primaryCrops, crop] : f.primaryCrops
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.put('/auth/profile', { ...form, farmSize: form.farmSize ? parseFloat(form.farmSize) : undefined });
      updateUser(data.user);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Avatar */}
          <div className="flex items-center gap-5 mb-10">
            <div className="w-20 h-20 bg-gradient-to-br from-sage-500 to-earth-500 rounded-2xl flex items-center justify-center text-white text-3xl font-display font-bold shadow-xl shadow-sage-900/40">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold text-white">{user?.name}</h1>
              <p className="text-gray-400 text-sm">{user?.email}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs bg-sage-500/10 text-sage-400 border border-sage-500/20 px-2 py-0.5 rounded-full">
                  {user?.role === 'admin' ? '⭐ Admin' : '🌱 Farmer'}
                </span>
                <span className="text-xs text-gray-600">Member since {new Date(user?.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            {/* Personal Info */}
            <div className="glass rounded-2xl p-6 border border-sage-900/30">
              <h2 className="font-display font-semibold text-white mb-5 flex items-center gap-2">
                <User className="w-5 h-5 text-sage-400" /> Personal Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" required />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                  <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="input-field" placeholder="+91 98765 43210" />
                </div>
              </div>
            </div>

            {/* Farm Details */}
            <div className="glass rounded-2xl p-6 border border-sage-900/30">
              <h2 className="font-display font-semibold text-white mb-5 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-earth-400" /> Farm Location
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Village / Town</label>
                  <input value={form.village} onChange={e => setForm({...form, village: e.target.value})} className="input-field" placeholder="Enter your village" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">District</label>
                  <select value={form.district} onChange={e => setForm({...form, district: e.target.value})} className="input-field">
                    <option value="">Select district</option>
                    {MAHARASHTRA_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Farm Size (Acres)</label>
                  <input type="number" value={form.farmSize} onChange={e => setForm({...form, farmSize: e.target.value})} className="input-field" placeholder="e.g., 5" min="0" step="0.5" />
                </div>
              </div>
            </div>

            {/* Crops */}
            <div className="glass rounded-2xl p-6 border border-sage-900/30">
              <h2 className="font-display font-semibold text-white mb-2 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-sage-400" /> Primary Crops
              </h2>
              <p className="text-gray-500 text-xs mb-4">Select up to 5 crops you primarily grow</p>
              <div className="flex flex-wrap gap-2">
                {COMMON_CROPS.map(crop => (
                  <button
                    key={crop}
                    type="button"
                    onClick={() => toggleCrop(crop)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                      form.primaryCrops.includes(crop)
                        ? 'bg-sage-500 text-white shadow-md shadow-sage-500/20'
                        : 'bg-sage-900/30 text-gray-400 hover:bg-sage-900/50 border border-sage-900/40'
                    }`}
                  >
                    {crop}
                  </button>
                ))}
              </div>
              {form.primaryCrops.length > 0 && (
                <p className="text-xs text-sage-400 mt-3">Selected: {form.primaryCrops.join(', ')}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center gap-2 py-4 text-base disabled:opacity-60"
            >
              {loading
                ? <><Loader2 className="w-5 h-5 animate-spin" /> Saving...</>
                : <><Save className="w-5 h-5" /> Save Profile</>
              }
            </button>
          </form>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            {[
              { label: 'Total Analyses', value: user?.totalAnalyses || 0 },
              { label: 'AI Conversations', value: user?.totalChats || 0 }
            ].map(({ label, value }) => (
              <div key={label} className="glass-light rounded-xl p-4 text-center border border-sage-900/20">
                <p className="text-2xl font-display font-bold text-white">{value}</p>
                <p className="text-xs text-gray-500 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

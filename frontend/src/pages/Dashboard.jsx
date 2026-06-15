import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Microscope, Bot, TrendingUp, Leaf,
  CheckCircle, AlertTriangle, ArrowRight, Calendar, Activity, Loader2, Sprout
} from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';
import { CardSkeleton } from '../components/ui/Skeleton';

const COLORS = ['#4d8550', '#d4812c', '#6ea06d', '#be6720', '#9bbf9a'];

const SEVERITY_BADGE = {
  Low: 'bg-green-500/10 text-green-400 border-green-500/20',
  Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  High: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  Critical: 'bg-red-500/10 text-red-400 border-red-500/20'
};

function StatCard({ label, value, icon: Icon, color, sub, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass rounded-2xl p-5 border border-sage-900/30 flex items-center gap-4"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-2xl font-display font-bold text-white">{value ?? '—'}</p>
        <p className="text-sm text-gray-400">{label}</p>
        {sub && <p className="text-xs text-gray-600 mt-0.5">{sub}</p>}
      </div>
    </motion.div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data: d } = await api.get('/dashboard');
        setData(d);
      } catch { toast.error('Failed to load dashboard'); }
      finally { setLoading(false); }
    };
    fetchDashboard();
  }, []);

  // Use weekly data from API or fallback to empty state
  const weeklyData = data?.weeklyData || [
    { day: 'Sun', analyses: 0 }, { day: 'Mon', analyses: 0 }, { day: 'Tue', analyses: 0 },
    { day: 'Wed', analyses: 0 }, { day: 'Thu', analyses: 0 }, { day: 'Fri', analyses: 0 },
    { day: 'Sat', analyses: 0 }
  ];

  const greet = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-sage-400 text-sm font-medium">{greet()},</p>
              <h1 className="text-3xl font-display font-bold text-white mt-1">
                {user?.name?.split(' ')[0]} 👋
              </h1>
              {user?.village && (
                <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                  <Leaf className="w-3 h-3" /> {user.village}{user.district ? `, ${user.district}` : ''}
                </p>
              )}
            </div>
            <div className="flex gap-3">
              <Link to="/disease" className="btn-primary flex items-center gap-2 text-sm py-2.5">
                <Microscope className="w-4 h-4" /> New Analysis
              </Link>
              <Link to="/assistant" className="btn-secondary flex items-center gap-2 text-sm py-2.5">
                <Bot className="w-4 h-4" /> AI Chat
              </Link>
            </div>
          </div>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[...Array(4)].map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard
                label="Total Analyses"
                value={data?.stats?.totalAnalyses || 0}
                icon={Microscope}
                color="bg-blue-500/10 text-blue-400"
                delay={0}
              />
              <StatCard
                label="Healthy Plants"
                value={data?.stats?.healthyPlants || 0}
                icon={CheckCircle}
                color="bg-green-500/10 text-green-400"
                delay={0.05}
              />
              <StatCard
                label="Diseases Found"
                value={data?.stats?.diseasedPlants || 0}
                icon={AlertTriangle}
                color="bg-red-500/10 text-red-400"
                delay={0.1}
              />
              <StatCard
                label="AI Chats"
                value={data?.stats?.totalChats || 0}
                icon={Bot}
                color="bg-sage-500/10 text-sage-400"
                delay={0.15}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Analyses */}
              <div className="lg:col-span-2">
                <div className="glass rounded-2xl border border-sage-900/30 overflow-hidden">
                  <div className="flex items-center justify-between p-5 border-b border-sage-900/30">
                    <h2 className="font-display font-semibold text-white flex items-center gap-2">
                      <Activity className="w-5 h-5 text-sage-400" /> Recent Analyses
                    </h2>
                    <Link to="/disease" className="text-xs text-sage-400 hover:text-sage-300 flex items-center gap-1">
                      View all <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  <div className="p-4 space-y-3">
                    {!data?.recentAnalyses?.length ? (
                      <div className="py-10 text-center">
                        <Microscope className="w-10 h-10 text-gray-700 mx-auto mb-3" />
                        <p className="text-gray-500 text-sm">No analyses yet</p>
                        <Link to="/disease" className="text-sage-400 text-sm hover:text-sage-300 mt-2 inline-block">
                          Start your first analysis →
                        </Link>
                      </div>
                    ) : data.recentAnalyses.map((item, i) => (
                      <motion.div
                        key={item._id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex items-start gap-3 p-3 glass-light rounded-xl border border-sage-900/20 hover:border-sage-500/20 transition-all"
                      >
                        <div className="w-14 h-14 rounded-lg flex-shrink-0 overflow-hidden border border-sage-900/30">
                          {item.imageBase64 || item.imageUrl ? (
                            <img src={item.imageBase64 || item.imageUrl} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-sage-900/60 to-forest-800/60 flex items-center justify-center">
                              <Microscope className="w-6 h-6 text-sage-600" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 flex-wrap">
                            <div>
                              <p className="text-sm font-semibold text-white truncate">
                                {item.analysisResult?.disease || 'Unknown'}
                              </p>
                              <p className="text-xs text-gray-500 mt-0.5">
                                {item.cropType || 'Unknown crop'}
                              </p>
                            </div>
                            <span className={`text-xs px-2 py-0.5 rounded-full border flex-shrink-0 ${
                              item.analysisResult?.isHealthy
                                ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                : SEVERITY_BADGE[item.analysisResult?.severity] || 'bg-gray-500/10 text-gray-400 border-gray-500/20'
                            }`}>
                              {item.analysisResult?.isHealthy ? 'Healthy' : item.analysisResult?.severity || 'Disease'}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1.5">
                            {item.analysisResult?.confidence && (
                              <span className="text-xs text-gray-600">{item.analysisResult.confidence}% confidence</span>
                            )}
                            <span className="text-gray-700">·</span>
                            <span className="text-xs text-gray-600 flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(item.createdAt).toLocaleDateString('en-IN')}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Activity Chart */}
                <div className="glass rounded-2xl border border-sage-900/30 p-5 mt-6">
                  <h2 className="font-display font-semibold text-white mb-5 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-sage-400" /> Weekly Activity
                  </h2>
                  <ResponsiveContainer width="100%" height={150}>
                    <AreaChart data={weeklyData}>
                      <defs>
                        <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4d8550" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#4d8550" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(78,160,80,0.08)" vertical={false} />
                      <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{ background: '#122214', border: '1px solid rgba(78,160,80,0.2)', borderRadius: '12px', color: '#e8f0e8', fontSize: '12px' }}
                      />
                      <Area type="monotone" dataKey="analyses" stroke="#4d8550" strokeWidth={2} fill="url(#aGrad)" dot={{ fill: '#4d8550', r: 3 }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-5">
                {/* Disease Breakdown */}
                {data?.diseaseStats?.length > 0 && (
                  <div className="glass rounded-2xl border border-sage-900/30 p-5">
                    <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-earth-400" /> Disease Breakdown
                    </h2>
                    <ResponsiveContainer width="100%" height={160}>
                      <PieChart>
                        <Pie
                          data={data.diseaseStats}
                          dataKey="count"
                          nameKey="_id"
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={70}
                          paddingAngle={3}
                        >
                          {data.diseaseStats.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{ background: '#122214', border: '1px solid rgba(78,160,80,0.2)', borderRadius: '12px', color: '#e8f0e8', fontSize: '12px' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2 mt-2">
                      {data.diseaseStats.map((d, i) => (
                        <div key={i} className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                            <span className="text-gray-400 truncate max-w-[140px]">{d._id || 'Unknown'}</span>
                          </div>
                          <span className="text-gray-300 font-medium">{d.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="glass rounded-2xl border border-sage-900/30 p-5">
                  <h2 className="font-display font-semibold text-white mb-4">Quick Actions</h2>
                  <div className="space-y-2">
                    {[
                      { to: '/disease', icon: Microscope, label: 'Analyze Crop Disease', color: 'text-red-400' },
                      { to: '/mandi', icon: TrendingUp, label: 'Check Mandi Prices', color: 'text-earth-400' },
                      { to: '/assistant', icon: Bot, label: 'Ask AI Assistant', color: 'text-sage-400' },
                      { to: '/advisor', icon: Sprout, label: 'Smart Crop Advisor', color: 'text-green-400' },
                    ].map(({ to, icon: Icon, label, color }) => (
                      <Link
                        key={to}
                        to={to}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-sage-500/8 transition-colors group"
                      >
                        <Icon className={`w-5 h-5 ${color} group-hover:scale-110 transition-transform`} />
                        <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{label}</span>
                        <ArrowRight className="w-4 h-4 text-gray-600 ml-auto group-hover:text-sage-400 group-hover:translate-x-1 transition-all" />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Profile completion */}
                {user && (
                  <div className="glass rounded-2xl border border-earth-500/15 p-5">
                    <h2 className="font-display font-semibold text-white mb-3 flex items-center gap-2">
                      <Leaf className="w-4 h-4 text-earth-400" /> Farm Profile
                    </h2>
                    <div className="space-y-2 text-sm">
                      {[
                        ['District', user.district],
                        ['Village', user.village],
                        ['Farm Size', user.farmSize ? `${user.farmSize} acres` : null],
                        ['Primary Crops', user.primaryCrops?.length ? user.primaryCrops.slice(0,3).join(', ') : null]
                      ].map(([label, val]) => (
                        <div key={label} className="flex justify-between">
                          <span className="text-gray-500">{label}</span>
                          <span className="text-gray-300 text-xs text-right max-w-[120px] truncate">
                            {val || <Link to="/profile" className="text-sage-500 hover:text-sage-400">Add →</Link>}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

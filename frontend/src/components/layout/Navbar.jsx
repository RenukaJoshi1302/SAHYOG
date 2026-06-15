import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Leaf, Menu, X, ChevronDown, LogOut, User, LayoutDashboard, Microscope, TrendingUp, Bot, Globe, Sprout } from 'lucide-react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';

const navLinks = [
  { href: '/disease', label: 'Disease AI', icon: Microscope, protected: true, i18nKey: 'diseaseAI' },
  { href: '/mandi', label: 'Mandi Prices', icon: TrendingUp, protected: false, i18nKey: 'mandiPrices' },
  { href: '/assistant', label: 'AI Assistant', icon: Bot, protected: true, i18nKey: 'aiAssistant' },
  { href: '/advisor', label: 'Crop Advisor', icon: Sprout, protected: true, i18nKey: 'cropAdvisor' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('sahyog_lang', lng);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setUserMenuOpen(false); }, [location]);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-xl shadow-black/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-9 h-9 bg-gradient-to-br from-sage-500 to-sage-700 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-sage-500/40 transition-all duration-300">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-earth-500 rounded-full border-2 border-forest-900 animate-pulse-slow" />
            </div>
            <div>
              <span className="text-xl font-display font-bold text-white tracking-tight">SAHYOG</span>
              <div className="text-xs text-sage-400 font-body -mt-1 leading-none">Smart Farming AI</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon, i18nKey }) => (
              <Link
                key={href}
                to={href}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === href
                    ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t(`nav.${i18nKey}`) || label}
              </Link>
            ))}
          </div>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl glass-light hover:border-sage-500/30 transition-all"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-sage-500 to-earth-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-gray-300">{user.name?.split(' ')[0]}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-48 glass rounded-xl shadow-xl shadow-black/30 border border-sage-900/50 overflow-hidden"
                    >
                      <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-sage-500/10 hover:text-white transition-colors">
                        <LayoutDashboard className="w-4 h-4" /> {t('nav.dashboard')}
                      </Link>
                      <Link to="/profile" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-sage-500/10 hover:text-white transition-colors">
                        <User className="w-4 h-4" /> {t('nav.profile')}
                      </Link>
                      <div className="border-t border-sage-900/50" />
                      <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors w-full text-left">
                        <LogOut className="w-4 h-4" /> {t('nav.logout')}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-ghost text-sm">{t('nav.login')}</Link>
                <Link to="/register" className="btn-primary text-sm py-2">{t('nav.getStarted')}</Link>
              </>
            )}
            
            {/* Language Toggle */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-300 hover:text-white px-2 py-2">
                <Globe className="w-4 h-4" />
                <span className="text-sm uppercase">{i18n.language}</span>
              </button>
              <div className="absolute right-0 top-full mt-2 w-32 bg-forest-900 border border-sage-900/50 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <button onClick={() => changeLanguage('en')} className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-sage-500/20 hover:text-white">English</button>
                <button onClick={() => changeLanguage('mr')} className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-sage-500/20 hover:text-white">मराठी</button>
                <button onClick={() => changeLanguage('hi')} className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-sage-500/20 hover:text-white">हिंदी</button>
              </div>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg glass-light">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-sage-900/30"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map(({ href, label, icon: Icon, i18nKey }) => (
                <Link key={href} to={href} className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-sage-500/10 hover:text-white transition-colors">
                  <Icon className="w-5 h-5 text-sage-400" />{t(`nav.${i18nKey}`) || label}
                </Link>
              ))}
              <div className="pt-2 border-t border-sage-900/30 flex flex-col gap-2">
                {user ? (
                  <>
                    <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-sage-500/10">
                      <LayoutDashboard className="w-5 h-5 text-sage-400" /> {t('nav.dashboard')}
                    </Link>
                    <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 w-full text-left">
                      <LogOut className="w-5 h-5" /> {t('nav.logout')}
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="btn-secondary text-center">{t('nav.login')}</Link>
                    <Link to="/register" className="btn-primary text-center">{t('nav.getStarted')}</Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Leaf, Microscope, TrendingUp, Bot, ArrowRight, Shield, Zap, Globe, CheckCircle, Star, ChevronDown, Sprout, Sun, Droplets, Wind } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const FEATURES = [
  {
    icon: Microscope,
    title: 'AI Disease Detection',
    description: 'Upload a photo of your crop and get instant AI-powered disease diagnosis with treatment recommendations.',
    color: 'from-red-500/20 to-rose-600/10',
    border: 'border-red-500/20',
    iconColor: 'text-red-400',
    badge: 'New'
  },
  {
    icon: TrendingUp,
    title: 'Live Mandi Tracker',
    description: 'Real-time market prices from all Maharashtra mandis. Find the best market to sell your produce.',
    color: 'from-earth-500/20 to-amber-600/10',
    border: 'border-earth-500/20',
    iconColor: 'text-earth-400',
    badge: 'Live'
  },
  {
    icon: Bot,
    title: 'AI Farming Assistant',
    description: 'Get personalized farming advice, crop planning, and expert guidance powered by cutting-edge AI.',
    color: 'from-sage-500/20 to-green-600/10',
    border: 'border-sage-500/20',
    iconColor: 'text-sage-400',
    badge: 'AI'
  }
];

const STATS = [
  { value: '34+', label: 'Districts Covered', translationKey: 'districts', icon: Globe },
  { value: '50+', label: 'Crop Types', translationKey: 'crops', icon: Leaf },
  { value: '99%', label: 'AI Accuracy', translationKey: 'accuracy', icon: Shield },
  { value: '24/7', label: 'Always Available', translationKey: 'availability', icon: Zap },
];

const TESTIMONIALS = [
  { name: 'Ramesh Patil', village: 'Ahmednagar', crop: 'Onion Farmer', text: 'SAHYOG helped me detect leaf curl disease early. Saved my entire crop worth ₹2 lakhs!' },
  { name: 'Sunita Jadhav', village: 'Nashik', crop: 'Grape Grower', text: 'The mandi tracker is amazing. I found a market offering 30% better price than my local mandi.' },
  { name: 'Vijay Shinde', village: 'Solapur', crop: 'Sugarcane Farmer', text: 'The AI assistant gave me perfect sowing advice for this season. My yield increased by 40%.' }
];

function CounterNumber({ target }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  // Only animate if value is purely digits (e.g. "34", "99") — NOT "24/7"
  const pureDigits = /^\d+$/.test(target);
  const num = pureDigits ? parseInt(target, 10) : 0;
  const [count, setCount] = useState(pureDigits ? 0 : null);

  useEffect(() => {
    if (!inView || !pureDigits) return;
    let start = 0;
    const step = Math.max(num / 60, 1);
    const timer = setInterval(() => {
      start += step;
      if (start >= num) { setCount(num); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  // Non-numeric values (like "24/7") — render as plain text
  if (!pureDigits) return <span ref={ref}>{target}</span>;

  return <span ref={ref}>{count}</span>;
}

function FeatureCard({ feature, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative glass rounded-2xl p-6 border ${feature.border} hover:shadow-xl transition-all duration-300 group cursor-pointer`}
    >
      {feature.badge && (
        <span className="absolute top-4 right-4 text-xs font-mono font-medium text-sage-400 bg-sage-500/10 border border-sage-500/20 px-2 py-0.5 rounded-full">
          {feature.badge}
        </span>
      )}
      <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} border ${feature.border} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
      </div>
      <h3 className="text-lg font-display font-semibold text-white mb-2">{feature.title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
      <div className="mt-4 flex items-center gap-2 text-sage-400 text-sm font-medium group-hover:gap-3 transition-all">
        <span>Explore</span><ArrowRight className="w-4 h-4" />
      </div>
    </motion.div>
  );
}


export default function Home() {
  const { t } = useTranslation();
  const heroRef = useRef(null);

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length), 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-16 pb-32">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sage-500/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-earth-500/8 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sage-900/20 rounded-full blur-3xl" />
          
          {/* Grid overlay */}
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(78,160,80,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(78,160,80,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />
        </div>


        <motion.div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass border border-sage-500/20 px-4 py-2 rounded-full mb-8"
          >
            <div className="w-2 h-2 bg-sage-400 rounded-full animate-pulse" />
            <span className="text-sm text-sage-300 font-medium">Maharashtra's First AI Farming Platform</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.05] mb-6"
            dangerouslySetInnerHTML={{ __html: t('home.title') }}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {t('home.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/register" className="btn-primary flex items-center gap-2 text-base px-8 py-4 rounded-2xl">
              {t('home.startForFree')} <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/mandi" className="btn-secondary flex items-center gap-2 text-base px-8 py-4 rounded-2xl">
              {t('home.viewPrices')}
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex items-center justify-center gap-6 flex-wrap"
          >
            {['Secure & Private', 'No App Download', 'Works on Any Phone'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-gray-500">
                <CheckCircle className="w-4 h-4 text-sage-500" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        >
          <span className="text-xs text-gray-600">{t('home.scroll')}</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ChevronDown className="w-5 h-5 text-gray-600" />
          </motion.div>
        </motion.div>
        
        {/* Bottom Fade Gradient for smooth transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a1a0b] to-transparent z-10 pointer-events-none" />
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-sage-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map(({ value, label, translationKey, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center mb-3">
                  <div className="w-10 h-10 bg-sage-500/10 border border-sage-500/20 rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5 text-sage-400" />
                  </div>
                </div>
                <div className="text-3xl font-display font-bold text-white mb-1">
                  {/* Strip trailing +/% for animation, append it after */}
                  <CounterNumber target={value.replace(/[+%]$/, '')} />
                  {/[+%]$/.test(value) && <span>{value.slice(-1)}</span>}
                </div>
                <div className="text-sm text-gray-500">{t(`home.stats.${translationKey}`, { defaultValue: label })}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sage-400 text-sm font-medium font-mono uppercase tracking-wider">{t('home.featuresHeader')}</span>
            <h2 className="text-4xl font-display font-bold text-white mt-3 mb-4">
              {t('home.featuresTitle')}
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              {t('home.featuresSubtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((feature, index) => {
              const featureKey = feature.title === 'AI Disease Detection' ? 'disease' : feature.title === 'Live Mandi Tracker' ? 'mandi' : 'assistant';
              return (
                <Link key={feature.title} to={feature.title === 'AI Disease Detection' ? '/disease' : feature.title === 'Live Mandi Tracker' ? '/mandi' : '/assistant'}>
                  <FeatureCard feature={{...feature, title: t(`home.features.${featureKey}.title`), description: t(`home.features.${featureKey}.desc`), badge: t(`home.features.${featureKey}.badge`)}} index={index} exploreText={t('home.explore')} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-sage-900/20">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-earth-400 text-sm font-medium font-mono uppercase tracking-wider">{t('home.howHeader')}</span>
            <h2 className="text-4xl font-display font-bold text-white mt-3 mb-4">{t('home.howTitle')}</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', key: 'step1', icon: '📸' },
              { step: '02', key: 'step2', icon: '🧠' },
              { step: '03', key: 'step3', icon: '✅' }
            ].map(({ step, key, icon }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 left-3/4 w-1/2 h-px bg-gradient-to-r from-sage-500/30 to-transparent" />
                )}
                <div className="text-5xl mb-4">{icon}</div>
                <div className="text-xs font-mono text-sage-500 mb-2">{step}</div>
                <h3 className="text-xl font-display font-semibold text-white mb-2">{t(`home.how.${key}.title`)}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{t(`home.how.${key}.desc`)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-sage-900/20">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-sage-400 text-sm font-medium font-mono uppercase tracking-wider">{t('home.testHeader')}</span>
            <h2 className="text-4xl font-display font-bold text-white mt-3">{t('home.testTitle')}</h2>
          </motion.div>
          
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-2xl p-8 text-center border border-sage-900/30"
              >
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-earth-400 fill-earth-400" />)}
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                  "{t(`home.test.${activeTestimonial}.text`, { defaultValue: TESTIMONIALS[activeTestimonial].text })}"
                </p>
                <div>
                  <div className="w-12 h-12 bg-gradient-to-br from-sage-500 to-earth-500 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                    {t(`home.test.${activeTestimonial}.name`, { defaultValue: TESTIMONIALS[activeTestimonial].name }).charAt(0)}
                  </div>
                  <div className="font-semibold text-white">{t(`home.test.${activeTestimonial}.name`, { defaultValue: TESTIMONIALS[activeTestimonial].name })}</div>
                  <div className="text-sm text-gray-500">{t(`home.test.${activeTestimonial}.crop`, { defaultValue: TESTIMONIALS[activeTestimonial].crop })} · {t(`home.test.${activeTestimonial}.village`, { defaultValue: TESTIMONIALS[activeTestimonial].village })}</div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            <div className="flex justify-center gap-2 mt-6">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === activeTestimonial ? 'w-6 bg-sage-500' : 'bg-sage-800'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative glass rounded-3xl p-12 text-center border border-sage-500/20 overflow-hidden glow-green"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-sage-500/10 to-earth-500/5 pointer-events-none" />
            <div className="relative z-10">
              <Leaf className="w-12 h-12 text-sage-400 mx-auto mb-6" />
              <h2 className="text-4xl font-display font-bold text-white mb-4">
                {t('home.ctaTitle')}
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                {t('home.ctaDesc')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register" className="btn-primary flex items-center gap-2 text-base px-8 py-4 rounded-2xl justify-center">
                  {t('home.ctaBtn1')} <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/disease" className="btn-secondary text-base px-8 py-4 rounded-2xl">
                  {t('home.ctaBtn2')}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

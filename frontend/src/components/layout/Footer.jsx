import { Link } from 'react-router-dom';
import { Leaf, Github, Twitter, Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-sage-900/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-sage-500 to-sage-700 rounded-lg flex items-center justify-center">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-display font-bold text-white">SAHYOG</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              AI-powered smart farming platform for Maharashtra farmers. Empowering agriculture through technology.
            </p>
            <p className="text-gray-600 text-xs mt-4 flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-red-400" /> for farmers of Maharashtra
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-4 font-display">Features</h4>
            <ul className="space-y-2">
              {[['Disease AI', '/disease'], ['Mandi Tracker', '/mandi'], ['AI Assistant', '/assistant'], ['Dashboard', '/dashboard']].map(([label, href]) => (
                <li key={href}><Link to={href} className="text-sm text-gray-500 hover:text-sage-400 transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-4 font-display">Account</h4>
            <ul className="space-y-2">
              {[['Register', '/register'], ['Login', '/login'], ['Profile', '/profile']].map(([label, href]) => (
                <li key={href}><Link to={href} className="text-sm text-gray-500 hover:text-sage-400 transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-sage-900/20 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <p className="text-xs text-gray-600">© 2026 SAHYOG. Built for Maharashtra farmers.</p>
        </div>
      </div>
    </footer>
  );
}

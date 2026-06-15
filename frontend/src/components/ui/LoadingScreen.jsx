import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-forest-900 flex items-center justify-center z-50">
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-2 border-sage-500/30 border-t-sage-500 rounded-full mx-auto mb-4"
        />
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 justify-center"
        >
          <Leaf className="w-5 h-5 text-sage-500" />
          <span className="text-sage-400 font-display font-semibold">SAHYOG</span>
        </motion.div>
        <p className="text-gray-600 text-sm mt-2">Loading...</p>
      </div>
    </div>
  );
}

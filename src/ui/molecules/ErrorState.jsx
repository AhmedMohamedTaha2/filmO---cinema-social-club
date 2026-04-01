import React from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';
import { motion } from 'framer-motion';

const ErrorState = ({ message, onRetry, title = 'حدث خطأ ما' }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-20 bg-surface/30 rounded-3xl border-2 border-dashed border-red-500/20 text-center max-w-lg mx-auto px-6"
    >
      <div className="size-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mb-6">
        <AlertCircle className="size-8" />
      </div>
      
      <h3 className="text-xl font-extrabold text-white mb-2">{title}</h3>
      <p className="text-muted text-sm mb-8 leading-relaxed">
        {message || 'للأسف واجهتنا مشكلة في تحميل البيانات. ممكن تجرب تاني كمان شوية.'}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-8 py-3 bg-red-500 text-white font-black rounded-2xl hover:bg-red-600 transition-all shadow-lg shadow-red-500/20 active:scale-95 group"
        >
          <RefreshCcw className="size-4 group-hover:rotate-180 transition-transform duration-500" />
          حاول مرة تانية
        </button>
      )}
    </motion.div>
  );
};

export default ErrorState;

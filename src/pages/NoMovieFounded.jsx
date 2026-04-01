import React from 'react';
import { motion } from 'framer-motion';
import { SearchX, Film, ArrowRight } from 'lucide-react';

export default function NoMoviesFound({ searchTerm, onReset }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      {/* أيقونة متحركة */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          type: "spring", 
          stiffness: 100, 
          damping: 10,
          repeat: Infinity,
          repeatType: "reverse",
          duration: 2
        }}
        className="relative mb-6"
      >
        {/* توهج أخضر خلف الأيقونة */}
        <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full"></div>
        <SearchX size={80} className="relative text-emerald-500" strokeWidth={1.5} />
      </motion.div>

      {/* نصوص الرسالة */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col items-center"
      >
        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
          مفيش أفلام <span className="text-emerald-500 italic">بالعنوان ده!</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-md mx-auto mb-10 leading-relaxed">
          دورنا في كل الأرشيف على <span className="text-emerald-400 font-bold italic">"{searchTerm}"</span> بس للأسف ملوش أثر.. جرب تدور بكلام تانى.
        </p>

        {onReset && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReset}
            className="flex items-center gap-2 px-8 py-3 bg-white/5 backdrop-blur-md border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all uppercase tracking-widest text-xs"
          >
            <ArrowRight size={16} className="rotate-180" />
            مسح البحث
          </motion.button>
        )}
      </motion.div>

      {/* Aesthetic fallback detail */}
      <div className="mt-16 w-32 h-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent rounded-full" />
    </div>
  );
}

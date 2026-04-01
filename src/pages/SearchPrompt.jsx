import React from 'react';
import { motion } from 'framer-motion';

const SearchPrompt = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      {/* أيقونة البحث مع Glow Emerald */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
        <motion.div
          animate={{ 
            scale: [1, 1.05, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-full shadow-2xl"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-primary">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
        </motion.div>
      </div>

      {/* نصوص تشجيعية */}
      <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
        Ready for a <span className="text-primary italic">Movie Marathon?</span>
      </h2>
      <p className="text-gray-400 text-lg max-w-md mx-auto leading-relaxed">
        ابحث عن أفلامك المفضلة، الممثلين، أو اكتشف أحدث التريندات دلوقتى.
      </p>

      {/* خط نيون ديكوري */}
      <div className="mt-10 w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full opacity-50" />
    </motion.div>
  );
};

export default SearchPrompt;
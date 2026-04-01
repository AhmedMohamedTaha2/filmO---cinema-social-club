import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchMovieDetails } from './moviesSlice';
import tmdbApi from '../../services/tmdbApi';
import { Play, Info, ChevronRight, ChevronLeft } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';

const HeroBanner = ({ movies = [], status = 'idle' }) => {
  const dispatch = useDispatch();
  const [currentIndex, setCurrentIndex] = useState(0);

  if (status === 'loading' || movies.length === 0) {
    return (
      <div className="w-full h-[70vh] bg-surface animate-pulse rounded-3xl" />
    );
  }

  const visibleMovies = movies.slice(0, 5);
  const currentMovie = visibleMovies[currentIndex] || visibleMovies[0];

  return (
    <section className="relative w-full h-[70vh] rounded-3xl overflow-hidden mb-10 group rtl" dir="rtl">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMovie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Backdrop Image */}
          <img 
            src={tmdbApi.getImgUrl(currentMovie.backdrop_path, 'original')} 
            alt={currentMovie.title}
            className="w-full h-full object-cover"
          />
          
          {/* Overlays */}
          <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/40 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-r from-bg/80 via-transparent to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-primary text-bg text-[10px] font-black rounded-full uppercase tracking-widest">
                  الأكثر شهرة
                </span>
                <span className="text-white/60 text-xs font-bold">
                  {currentMovie.release_date?.split('-')[0]}
                </span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight tracking-tighter">
                {currentMovie.title}
              </h1>
              
              <p className="text-white/70 text-sm md:text-lg mb-8 line-clamp-3 leading-relaxed">
                {currentMovie.overview}
              </p>

              <div className="flex items-center gap-4">
                <button 
                  onClick={() => dispatch(fetchMovieDetails(currentMovie.id))}
                  className="flex items-center gap-2 px-8 py-3 bg-primary text-bg font-black rounded-xl hover:scale-105 transition-transform shadow-green-glow"
                >
                  <Play className="size-5 fill-current" />
                  شاهد الآن
                </button>
                <button 
                  onClick={() => dispatch(fetchMovieDetails(currentMovie.id))}
                  className="flex items-center gap-2 px-8 py-3 bg-white/10 text-white font-black rounded-xl backdrop-blur-md hover:bg-white/20 transition-all"
                >
                  <Info className="size-5" />
                  المزيد
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Indicators */}
      <div className="absolute bottom-10 right-10 flex items-center gap-2 z-20">
        {visibleMovies.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1 rounded-full transition-all duration-500 ${idx === currentIndex ? 'w-8 bg-primary shadow-green-glow' : 'w-2 bg-white/20 hover:bg-white/40'}`}
          />
        ))}
      </div>

      {/* Arrow Controls */}
      <button 
        onClick={() => setCurrentIndex((prev) => (prev - 1 + 5) % 5)}
        className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-bg shadow-xl backdrop-blur-md"
      >
        <ChevronRight className="size-6" />
      </button>
      <button 
        onClick={() => setCurrentIndex((prev) => (prev + 1) % 5)}
        className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-bg shadow-xl backdrop-blur-md"
      >
        <ChevronLeft className="size-6" />
      </button>
    </section>
  );
};

export default HeroBanner;

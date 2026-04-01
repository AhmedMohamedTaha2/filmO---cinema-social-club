import { motion } from 'framer-motion';
import { memo } from 'react';

const MovieCard = ({ movie, index = 0, onClick = () => console.log('MovieCard clicked') }) => {
  const posterUrl = movie?.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
    : 'https://via.placeholder.com/500x750/020617/primary?text=No+Poster';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay: (index % 5) * 0.1, 
        ease: [0.16, 1, 0.3, 1] 
      }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={onClick}
      className="relative w-full aspect-2/3 group cursor-pointer rounded-2xl overflow-hidden bg-surface border border-white/5 shadow-xl hover:border-primary/40 transition-all duration-500"
    >
      {/* ─── 1. Poster Image ─── */}
      <div className="absolute inset-0 z-0">
        <img
          src={posterUrl}
          alt={movie?.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* ─── 2. Rating Badge ─── */}
      <div className="absolute top-3 right-3 z-20">
        <div className="px-3 py-1.5 bg-black/40 backdrop-blur-md border border-white/10 rounded-xl flex items-center gap-1.5 shadow-lg">
          <span className="text-primary text-[10px] drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]">⭐</span>
          <span className="text-white text-[11px] font-black tracking-tight">
            {movie?.vote_average?.toFixed(1) || 'N/A'}
          </span>
        </div>
      </div>

      {/* ─── 3. Movie Info ─── */}
      <div className="absolute bottom-0 inset-x-0 p-3 md:p-5 z-20 group-hover:translate-y-0 md:translate-y-3 transition-all duration-500 ease-out">
        <p className="text-primary text-[9px] font-black tracking-widest uppercase mb-1.5 md:opacity-0 group-hover:opacity-100 transition-all delay-100">
          {movie?.release_date?.split('-')[0] || 'TBA'}
        </p>
        
        <h3 className="text-white font-extrabold leading-tight text-base md:text-xl line-clamp-1 transition-colors group-hover:text-primary drop-shadow-md">
          {movie?.title}
        </h3>

        {/* Action Button */}
        <div className="md:h-0 md:opacity-0 group-hover:h-12 group-hover:opacity-100 overflow-hidden transition-all duration-500 ease-in-out">
          <button className="w-full py-2 md:py-2.5 mt-2 md:mt-3 bg-white text-bg rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all transform hover:scale-[1.02] active:scale-[0.98]">
            Quick View
          </button>
        </div>
      </div>

      {/* Subtle Grain Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </motion.div>
  );
};

export default memo(MovieCard);

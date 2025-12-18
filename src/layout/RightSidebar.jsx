import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { FaFire, FaStar, FaTrophy } from 'react-icons/fa';
import { getPopularMovies, getTopRatedMovies, getTrendingMovies, getImageUrl } from '../services/tmdb';
import { openModalWithId, fetchMovieDetailThunk } from '../app/appSlice';
import Spinner from '../ui/Spinner';

// Reusable Mini-Card Component
const SidebarMovieCard = ({ movie, rank, onClick }) => (
  <motion.div
    whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.05)" }}
    className="flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors duration-200 group"
    onClick={() => onClick(movie.id)}
  >
    {rank && (
      <span className="text-xs font-bold text-slate-500 w-4 flex-shrink-0 tabular-nums">
        {rank}
      </span>
    )}
    <div className="relative flex-shrink-0 w-12 h-16 rounded overflow-hidden">
      <img
        src={getImageUrl(movie.poster_path, "w92")}
        alt={movie.title}
        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
        loading="lazy"
      />
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="text-xs font-semibold text-slate-200 truncate group-hover:text-cyan-400 transition-colors">
        {movie.title}
      </h4>
      <div className="flex items-center gap-1 mt-1">
        <FaStar className="text-yellow-500/80 text-[10px]" />
        <span className="text-[10px] text-slate-400">
          {movie.vote_average?.toFixed(1)}
        </span>
      </div>
    </div>
  </motion.div>
);

const SectionBlock = ({ title, icon: Icon, movies, isLoading, onMovieClick }) => (
  <div className="bg-zinc-900/40 backdrop-blur-md border border-white/5 rounded-2xl p-4 mb-6">
    <div className="flex items-center gap-2 mb-4">
      {Icon && <Icon className="text-cyan-500 text-xs" />}
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
        {title}
      </h3>
    </div>
    
    {isLoading ? (
      <div className="flex justify-center py-4">
        <Spinner size="sm" />
      </div>
    ) : (
      <div className="space-y-1">
        {movies.slice(0, 4).map((movie, idx) => (
          <SidebarMovieCard
            key={movie.id}
            movie={movie}
            rank={idx + 1}
            onClick={onMovieClick}
          />
        ))}
      </div>
    )}
  </div>
);

export default function RightSidebar() {
  const dispatch = useDispatch();
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trendRes, popRes, topRes] = await Promise.all([
          getTrendingMovies(1),
          getPopularMovies(1),
          getTopRatedMovies(1)
        ]);
        
        setTrending(trendRes.results || []);
        setPopular(popRes.results || []);
        setTopRated(topRes.results || []);
      } catch (error) {
        console.error("Sidebar fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleMovieClick = (id) => {
    if (id) {
        dispatch(openModalWithId(String(id)));
        dispatch(fetchMovieDetailThunk(String(id)));
    }
  };

  return (
    <aside className="hidden lg:block lg:col-span-4 pl-4">
      <div className="sticky top-24 h-[calc(100vh-120px)] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
        
        <SectionBlock 
          title="Trending Now" 
          icon={FaFire} 
          movies={trending} 
          isLoading={loading} 
          onMovieClick={handleMovieClick}
        />

        <SectionBlock 
          title="Popular" 
          icon={FaStar} 
          movies={popular} 
          isLoading={loading} 
          onMovieClick={handleMovieClick}
        />

        <SectionBlock 
          title="Top Rated Classics" 
          icon={FaTrophy} 
          movies={topRated} 
          isLoading={loading} 
          onMovieClick={handleMovieClick}
        />
        
        <div className="text-center py-4 border-t border-white/5 mt-4">
            <p className="text-[10px] text-zinc-600">
                Data provided by TMDB <br/>
                filmO Social Hub v2.0
            </p>
        </div>

      </div>
    </aside>
  );
}

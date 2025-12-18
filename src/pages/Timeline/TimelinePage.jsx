import React, { useEffect, useState, useRef, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { openModalWithId, fetchMovieDetailThunk } from "../../app/appSlice";
import { fetchTimelineThunk } from "../../Features/Profile/ProfileSlice";
import { getPopularMovies, getTopRatedMovies, getImageUrl } from "../../services/tmdb";
import Spinner from "../../ui/Spinner";
import { FaStar } from "react-icons/fa";

// Helper function for relative time
const getRelativeTime = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);
  
  if (diffInSeconds < 60) return "just now";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}h`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d`;
  
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

// --- Discovery Hub Sidebar (Restored) ---
function DiscoveryHub({ onMovieClick }) {
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [isLoadingPopular, setIsLoadingPopular] = useState(true);
  const [isLoadingTopRated, setIsLoadingTopRated] = useState(true);

  useEffect(() => {
    const fetchPopular = async () => {
      try {
        const data = await getPopularMovies(1);
        setPopularMovies(data?.results?.slice(0, 10) || []);
      } catch (err) {
        console.error("Popular movies fetch error:", err);
        setPopularMovies([]);
      } finally {
        setIsLoadingPopular(false);
      }
    };

    const fetchTopRated = async () => {
      try {
        const data = await getTopRatedMovies(1);
        setTopRatedMovies(data?.results?.slice(0, 10) || []);
      } catch (err) {
        console.error("Top rated movies fetch error:", err);
        setTopRatedMovies([]);
      } finally {
        setIsLoadingTopRated(false);
      }
    };

    fetchPopular();
    fetchTopRated();
  }, []);

  return (
    <div className="space-y-6">
      {/* Trending (Popular) Section */}
      <div className="bg-zinc-900/30 backdrop-blur-md border border-white/5 rounded-xl p-4 w-full">
        <h2 className="uppercase tracking-widest text-zinc-500 font-bold text-xs mb-4">
          TRENDING (POPULAR)
        </h2>
        {isLoadingPopular ? (
          <div className="flex items-center justify-center py-8">
            <Spinner size="sm" />
          </div>
        ) : popularMovies?.length > 0 ? (
          <div className="space-y-2">
            {popularMovies.map((movie, index) => (
              <motion.div
                key={movie?.id}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/5 transition-all duration-300 cursor-pointer group"
                onClick={() => movie?.id && onMovieClick(movie.id)}
              >
                <span className="text-xs font-bold text-slate-400 w-4 flex-shrink-0">
                  {index + 1}
                </span>
                {movie?.poster_path && (
                  <img
                    src={getImageUrl(movie.poster_path, "w92")}
                    alt={movie?.title || "Movie"}
                    className="w-12 h-16 object-cover rounded transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">
                    {movie?.title || "Unknown"}
                  </p>
                  {movie?.vote_average && (
                    <div className="flex items-center gap-1 mt-0.5">
                      <FaStar className="text-yellow-400 text-[10px]" />
                      <span className="text-[10px] text-slate-300">
                        {movie.vote_average.toFixed(1)}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400 text-center py-4">
            No popular movies available
          </p>
        )}
      </div>

      {/* Elite (Top Rated) Section */}
      <div className="bg-zinc-900/30 backdrop-blur-md border border-white/5 rounded-xl p-4">
        <h2 className="uppercase tracking-widest text-zinc-500 font-bold text-xs mb-4">
          ELITE (TOP RATED)
        </h2>
        {isLoadingTopRated ? (
          <div className="flex items-center justify-center py-8">
            <Spinner size="sm" />
          </div>
        ) : topRatedMovies?.length > 0 ? (
          <div className="space-y-2">
            {topRatedMovies.map((movie, index) => (
              <motion.div
                key={movie?.id}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/5 transition-all duration-300 cursor-pointer group"
                onClick={() => movie?.id && onMovieClick(movie.id)}
              >
                <span className="text-xs font-bold text-slate-400 w-4 flex-shrink-0">
                  {index + 1}
                </span>
                {movie?.poster_path && (
                  <img
                    src={getImageUrl(movie.poster_path, "w92")}
                    alt={movie?.title || "Movie"}
                    className="w-12 h-16 object-cover rounded transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">
                    {movie?.title || "Unknown"}
                  </p>
                  {movie?.vote_average && (
                    <div className="flex items-center gap-1 mt-0.5">
                      <FaStar className="text-yellow-400 text-[10px]" />
                      <span className="text-[10px] text-slate-300">
                        {movie.vote_average.toFixed(1)}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400 text-center py-4">
            No top rated movies available
          </p>
        )}
      </div>
    </div>
  );
}

import CinematicPost from "./components/CinematicPost";

export default function TimelinePage() {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { 
    timelineActivities, 
    isLoading, 
    timelineHasMore,
    timelineIsLoadingMore 
  } = useSelector((state) => state.profile);

  const [currentPage, setCurrentPage] = useState(1);
  const sentinelRef = useRef(null);

  // Redirect if not authenticated
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  // Initial fetch
  useEffect(() => {
    if (user?.id) {
      dispatch(fetchTimelineThunk({ page: 1, limit: 10, append: false }));
      setCurrentPage(1);
    }
  }, [user?.id, dispatch]);

  // Infinite scroll
  useEffect(() => {
    if (!timelineHasMore || timelineIsLoadingMore || !sentinelRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          const nextPage = currentPage + 1;
          setCurrentPage(nextPage);
          dispatch(fetchTimelineThunk({ page: nextPage, limit: 10, append: true }));
        }
      },
      { threshold: 0.1, rootMargin: '200px' }
    );

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [timelineHasMore, timelineIsLoadingMore, currentPage, dispatch]);

  const handleMovieClick = useCallback((tmdbId) => {
    if (tmdbId) {
      dispatch(openModalWithId(String(tmdbId)));
      dispatch(fetchMovieDetailThunk(String(tmdbId)));
    }
  }, [dispatch]);

  if (isLoading && currentPage === 1) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  // Safe activities list
  const activities = Array.isArray(timelineActivities) ? timelineActivities : [];

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased text-rendering-optimizeLegibility overflow-hidden flex items-center justify-center w-full">
      <div className="w-10/12 h-screen flex flex-col md:flex-row">
        
        {/* LEFT: Cinematic Feed (Taking dominant space) */}
        <div className="flex-1 h-full relative group/feed">
            
            {/* Feed Container - Full Height, Scrollable */}
            <div className="w-full h-full overflow-y-scroll scrollbar-hide bg-black/95 ">
              
              {/* Header inside feed for mobile/integrated look */}
              <div className="sticky border-bottom border-width-4 border-white top-0 z-30 bg-black/95 backdrop-blur-xl border-b border-cyan-900/30 px-6 py-6 flex items-center justify-between mb-8 shadow-2xl shadow-cyan-900/10">
              <h1 className="flex flex-row items-center align-center gap-2 text-3xl font-black tracking-tighter">Your
                <h1 className="text-3xl font-black tracking-tighter bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent filter drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                  filmO 
                </h1>
                Feed
              </h1>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-800 to-black flex items-center justify-center ring-1 ring-white/10">
                   <span className="text-xs font-bold text-white">
                     {user?.email?.[0].toUpperCase()}
                   </span>
                </div>
              </div>

              {/* Feed Items */}
              <div className="pb-32 pt-4 sm:w-full md:w-5/6 lg:w-full  px-4 lg:px-12 flex flex-col items-center justify-center"> 
                {/* Full width with comfortable side padding */}                {/* Zero padding on mobile for edge-to-edge media */}
                <div className="w-2/3">
           
                {activities.map((activity, index) => (
                  <CinematicPost 
                    key={`${activity.id}-${index}`} 
                    activity={activity} 
                    onMovieClick={handleMovieClick} 
                  />
                ))}
                       </div>
                {/* Loader / Sentinel */}
                {timelineIsLoadingMore && (
                   <div className="p-4 flex justify-center">
                     <Spinner size="md" />
                   </div>
                )}
                <div ref={sentinelRef} className="h-20 w-full" />
                
                {!timelineHasMore && activities.length > 0 && (
                  <div className="py-12 text-center opacity-50">
                    <p className="text-xs tracking-widest uppercase">End of Reel</p>
                  </div>
                )}
              </div>
            </div>
          </div>



        {/* RIGHT: Discovery Hub (Width locked ~400px, Hidden on mobile) */}
        <div className="hidden lg:block w-[400px] h-full border-l border-white/5 bg-black/95 relative z-20">
             <div className="h-full overflow-y-auto p-6 scrollbar-hide">
                <DiscoveryHub onMovieClick={handleMovieClick} />
                
                {/* Footer Info */}
                <div className="mt-8 text-[10px] text-zinc-600 font-medium tracking-wide space-y-2 uppercase">
                  <div className="flex flex-wrap gap-3">
                    <span className="hover:text-zinc-400 cursor-pointer transition-colors">About</span>
                    <span className="hover:text-zinc-400 cursor-pointer transition-colors">Privacy</span>
                    <span className="hover:text-zinc-400 cursor-pointer transition-colors">Terms</span>
                  </div>
                  <div>© 2025 FILMO INC.</div>
                </div>
             </div>
        </div>

      </div>
    </div>
  );
}

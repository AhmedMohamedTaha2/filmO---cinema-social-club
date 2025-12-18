import React, { useEffect, useState, useRef, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { openModalWithId, fetchMovieDetailThunk } from "../../app/appSlice";
import { fetchTimelineThunk } from "../../Features/Profile/ProfileSlice";
import { getPopularMovies, getTopRatedMovies, getImageUrl } from "../../services/tmdb";
import Spinner from "../../ui/Spinner";
import SkeletonLoader from "../../ui/SkeletonLoader";
import { FaStar, FaRegHeart, FaRegComment, FaRegBookmark } from "react-icons/fa";
import { HiDotsHorizontal } from "react-icons/hi";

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
      <div className="bg-zinc-900/30 backdrop-blur-md border border-white/5 rounded-xl p-4">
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
    <div className="min-h-screen bg-red-500 text-white py-8">
      <div className="max-w-full mx-auto px-4 md:px-6">
        
        {/* 12-Column Grid Layout */}
        <div className="min-w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT: Instagram Feed (Span 8) */}
          <div className="lg:col-span-8 flex justify-center lg:justify-end">
            
            {/* Feed Container - Full Width of Column, Fixed Height (85vh) */}
            <div className="w-full h-[85vh] overflow-y-auto scrollbar-hide border border-zinc-800 rounded-xl bg-black relative">
              
              {/* Sticky Header */}
              <div className="sticky top-0 z-20 bg-red-700 backdrop-blur-md border-b border-zinc-800 px-4 py-3 flex items-center justify-between">
                <h1 className="text-xl font-bold font-logo tracking-tight">filmO123</h1>
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
                   <span className="text-xs font-bold text-zinc-400">
                     {user?.email?.[0].toUpperCase()}
                   </span>
                </div>
              </div>

              {/* Feed Items */}
              <div className="pb-10">
                {activities.map((activity, index) => {
                  if (!activity?.tmdb_id) return null;

                  const friend = activity.friend || {};
                  const username = friend.username || "user";
                  const avatarUrl = friend.avatar_url;
                  const initial = (friend.full_name?.[0] || username?.[0] || "?").toUpperCase();

                  return (
                    <motion.article 
                      key={`${activity.id}-${index}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="border-b border-zinc-800 mb-4 pb-4 last:border-0"
                    >
                      {/* Header */}
                      <div className="flex items-center justify-between px-3 py-3">
                        <div className="flex items-center gap-3">
                          <div className="p-[2px] rounded-full bg-gradient-to-tr from-yellow-500 to-fuchsia-600">
                            <div className="bg-black p-[2px] rounded-full">
                              {avatarUrl ? (
                                <img 
                                  src={avatarUrl} 
                                  alt={username} 
                                  className="w-8 h-8 rounded-full object-cover" 
                                />
                              ) : (
                                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold">
                                  {initial}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold hover:underline cursor-pointer">
                              {username}
                            </span>
                            <span className="text-[10px] text-zinc-500">
                               Watched {activity.movie_title}
                            </span>
                          </div>
                        </div>
                        <button className="text-white hover:text-zinc-400">
                          <HiDotsHorizontal className="text-lg" />
                        </button>
                      </div>

                      {/* Media */}
                      <div 
                        className="w-full bg-zinc-900 aspect-[4/5] relative overflow-hidden cursor-pointer group"
                        onClick={() => handleMovieClick(activity.tmdb_id)}
                      >
                         {activity.poster_path ? (
                           <img
                             src={`https://image.tmdb.org/t/p/w780${activity.poster_path}`}
                             alt={activity.movie_title}
                             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                             loading="lazy"
                           />
                         ) : (
                           <div className="w-full h-full flex items-center justify-center text-zinc-600">
                             No Poster
                           </div>
                         )}
                         <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                           <span className="text-xs font-bold text-white tracking-wide">WATCHED</span>
                         </div>
                      </div>

                      {/* Caption (Interactions removed) */}
                      <div className="px-3 pt-4">
                        <div className="text-sm">
                          <span className="font-semibold mr-2">{username}</span>
                          <span className="text-zinc-300">
                            rated <span className="font-bold text-white">{activity.movie_title}</span>
                          </span>
                          {activity.rating && (
                            <span className="ml-2 text-yellow-500 inline-flex items-center gap-1">
                              <FaStar className="text-xs" /> {activity.rating}/10
                            </span>
                          )}
                        </div>

                        {activity.review && (
                          <div className="mt-2 text-sm text-zinc-300 italic pl-3 border-l-2 border-zinc-700">
                            "{activity.review}"
                          </div>
                        )}

                        <div className="mt-3 text-[10px] text-zinc-500 uppercase tracking-wide">
                          {getRelativeTime(activity.created_at)} AGO
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
                
                {/* Loader / Sentinel */}
                {timelineIsLoadingMore && (
                   <div className="p-4">
                     <SkeletonLoader count={1} />
                   </div>
                )}
                <div ref={sentinelRef} className="h-4 w-full" />
                
                {!timelineHasMore && activities.length > 0 && (
                  <div className="py-8 text-center">
                    <div className="w-12 h-12 rounded-full border-2 border-zinc-800 flex items-center justify-center mx-auto mb-2 text-2xl">
                       ✓
                    </div>
                    <p className="text-sm text-zinc-500">You're all caught up</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Discovery Hub (Span 4) */}
          <div className="hidden lg:block lg:col-span-4 pl-4">
             <div className="sticky top-24">
                <DiscoveryHub onMovieClick={handleMovieClick} />
                
                {/* Footer Info */}
                <div className="mt-8 text-[11px] text-zinc-600 space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <span>About</span> · <span>Help</span> · <span>API</span> · <span>Jobs</span> · <span>Privacy</span> · <span>Terms</span>
                  </div>
                  <div>© 2025 FILMO FROM YOUR PROJECT</div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}

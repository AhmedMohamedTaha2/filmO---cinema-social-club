import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { supabase } from "../../services/supabaseClient";
import { getImageUrl } from "../../services/tmdb";
import { fetchMovieDetailThunk, openModalWithId } from "../../app/appSlice";
import SharedInteractions from "../../components/Profile/SharedInteractions";
import { FaStar, FaFilm } from "react-icons/fa";
import { motion } from "framer-motion";

function PublicProfile() {
  const { userId } = useParams();
  const dispatch = useDispatch();
  const [profile, setProfile] = useState(null);
  const [watchedMovies, setWatchedMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const handleOpenMovie = (tmdbId) => {
    dispatch(openModalWithId(tmdbId));
    dispatch(fetchMovieDetailThunk(tmdbId));
  };

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        setIsLoading(true);
        // FETCH FROM watched_movies INSTEAD OF ratings
        const [{ data: pData, error: pErr }, { data: mData, error: mErr }] =
          await Promise.all([
            supabase.from("profiles").select("*").eq("id", userId).single(),
            supabase
              .from("watched_movies") // FIX: Changed source of truth
              .select("*")
              .eq("user_id", userId)
              .order("created_at", { ascending: false }),
          ]);

        if (pErr) throw new Error("Failed to load profile.");
        if (mErr) throw new Error("Failed to load movies.");
        
        if (isMounted) {
          setProfile(pData);
          setWatchedMovies(mData || []);
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, [userId]);

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="animate-pulse text-cyan-500 font-bold tracking-widest">LOADING PROFILE...</div>
      </div>
    );
    
  if (!profile)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-red-500 font-bold tracking-widest">USER NOT FOUND</div>
      </div>
    );

  return (
    <div className="min-h-screen bg-black w-full text-white pb-20">
      {/* Cinematic Header Background with Blur */}
      <div className="relative">
        <div className="absolute inset-0 h-80 bg-gradient-to-b from-cyan-900/20 to-black pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-12 relative z-10">
          <header className="flex flex-col md:flex-row items-center md:items-end gap-8 bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
            {/* Avatar */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full opacity-75 blur group-hover:opacity-100 transition duration-500" />
              <div className="relative w-32 h-32 rounded-full bg-zinc-800 flex items-center justify-center overflow-hidden border-2 border-black">
                {profile.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt={profile.username}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-4xl font-black text-white/20">
                    {profile.username[0]?.toUpperCase()}
                  </span>
                )}
              </div>
            </div>

            {/* User Info */}
            <div className="text-center md:text-left flex-1">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2 drop-shadow-lg">
                {profile.username}
              </h1>
              <p className="text-zinc-400 text-lg italic font-light">
                "{profile.full_name || "Movie enthusiast"}"
              </p>
              <div className="flex items-center justify-center md:justify-start gap-6 mt-6">
                <div className="text-center">
                  <span className="block text-2xl font-bold text-cyan-400">{watchedMovies.length}</span>
                  <span className="text-xs uppercase tracking-widest text-zinc-500">Watched</span>
                </div>
                {/* Placeholder for Followers/Following if needed later */}
              </div>
            </div>
          </header>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Watched Movies Grid */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <FaFilm className="text-cyan-500 text-xl" />
            <h2 className="text-xl font-bold tracking-widest text-white uppercase">
              Watched History
            </h2>
          </div>

          {watchedMovies.length === 0 ? (
             <div className="py-20 text-center border border-dashed border-zinc-800 rounded-3xl bg-zinc-900/20">
               <p className="text-zinc-500">No movies watched yet.</p>
             </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8"
            >
              {watchedMovies.map((movie) => (
                <motion.div
                  key={movie.id}
                  whileHover={{ y: -5, scale: 1.02 }}
                  onClick={() => handleOpenMovie(movie.tmdb_id)}
                  className="group cursor-pointer relative bg-zinc-900 rounded-xl overflow-hidden shadow-lg border border-white/5 hover:border-cyan-400/50 transition-all duration-300"
                >
                  {/* Poster Aspect Ratio 2:3 */}
                  <div className="aspect-[2/3] w-full relative overflow-hidden">
                     <img
                       src={getImageUrl(movie.poster_path)}
                       alt={movie.movie_title}
                       className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                       loading="lazy"
                     />
                     {/* Overlay Gradient */}
                     <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                     
                     {/* Rating Badge */}
                     {movie.rating > 0 && (
                       <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-md border border-yellow-500/30 text-yellow-400 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                         <span>{movie.rating}</span>
                         <FaStar className="text-[10px]" />
                       </div>
                     )}
                  </div>

                  {/* Minimal Footer */}
                  <div className="p-3 absolute bottom-0 w-full">
                    <h3 className="text-sm font-bold text-white truncate drop-shadow-md">
                      {movie.movie_title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>

        {/* Shared History Section */}
        <section>
          <div className="border-t border-zinc-900 pt-16">
             <SharedInteractions friendId={userId} />
          </div>
        </section>
      </div>
    </div>
  );
}

export default PublicProfile;

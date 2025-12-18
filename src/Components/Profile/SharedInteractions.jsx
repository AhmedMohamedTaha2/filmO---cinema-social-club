import React, { useEffect, useState } from "react";
import { supabase } from "../../services/supabaseClient";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { getImageUrl } from "../../services/tmdb";
import { openModalWithId, fetchMovieDetailThunk } from "../../app/appSlice";

export default function SharedInteractions({ friendId }) {
  const authUser = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [friendProfile, setFriendProfile] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!authUser?.id || !friendId) return;
      try {
        setLoading(true);

        // Fetch friend profile for display
        const { data: profileData } = await supabase
          .from("profiles")
          .select("username")
          .eq("id", friendId)
          .single();

        if (profileData) setFriendProfile(profileData);

        // Fetch notifications where user_id is receiver (me) OR sender is me and user_id is friend
        const { data, error } = await supabase
          .from("notifications")
          .select("*")
          .eq("type", "movie_recommendation")
          .or(
            `and(sender_id.eq.${authUser.id},user_id.eq.${friendId}),and(sender_id.eq.${friendId},user_id.eq.${authUser.id})`
          )
          .order("created_at", { ascending: false });

        if (error) throw error;
        
        // Fetch poster_path from watched_movies for each notification
        const movieIds = (data || [])
          .map((n) => n.movie_id)
          .filter(Boolean)
          .map(String);
        
        let posterMap = {};
        if (movieIds.length > 0) {
          const { data: watchedMovies } = await supabase
            .from("watched_movies")
            .select("tmdb_id, poster_path")
            .in("tmdb_id", movieIds);
          
          watchedMovies?.forEach((m) => {
            const key = String(m.tmdb_id);
            if (!posterMap[key] && m.poster_path) {
              posterMap[key] = m.poster_path;
            }
          });
        }
        
        // Attach poster_path to each notification
        const itemsWithPosters = (data || []).map((item) => ({
          ...item,
          poster_path: item.poster_path || posterMap[String(item.movie_id)] || null,
        }));
        
        setItems(itemsWithPosters);
      } catch (err) {
        toast.error(err?.message || "Failed to load shared recommendations.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [authUser?.id, friendId]);

  const handleMovieClick = (movieId) => {
    if (movieId) {
      dispatch(openModalWithId(String(movieId)));
      dispatch(fetchMovieDetailThunk(String(movieId)));
    }
  };

  if (!authUser?.id) return null;

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
      <h3 className="text-xl font-bold text-white mb-4">Shared History</h3>
      {loading ? (
        <p className="text-slate-400 text-sm">Loading...</p>
      ) : items.length === 0 ? (
        <p className="text-slate-500 text-sm">No shared recommendations yet.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 bg-slate-800/40 border border-slate-700/40 rounded-xl p-3 hover:bg-slate-800/60 transition-colors cursor-pointer group relative"
              onClick={() => handleMovieClick(item.movie_id)}
            >
              {item.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w200${item.poster_path}`}
                  alt={item.movie_title || "Movie"}
                  className="w-14 h-20 object-cover rounded-lg"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <div className={`w-14 h-20 bg-slate-700 rounded-lg flex items-center justify-center text-xs text-slate-400 ${item.poster_path ? 'hidden' : ''}`}>
                Movie
              </div>
              <div className="flex-1 min-w-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMovieClick(item.movie_id);
                  }}
                  className="text-sm text-white font-semibold hover:text-sky-400 transition-colors text-left block w-full truncate"
                >
                  {item.movie_title || "Movie"}
                </button>
                <p className="text-xs text-slate-400 mt-1">
                  {item.sender_id === authUser.id
                    ? `You recommended ${item.movie_title || "this movie"}`
                    : `${friendProfile?.username || "Friend"} recommended ${
                        item.movie_title || "this movie"
                      }`}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {item.created_at ? new Date(item.created_at).toLocaleString() : ""}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  // Delete functionality can be added here
                }}
                className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold"
                title="Delete recommendation"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import { useSelector, useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { closeModal, fetchMovieDetailThunk } from "../../app/appSlice";
import { FaStar } from "react-icons/fa";
import { HiXMark } from "react-icons/hi2";
import { getImageUrl } from "../../services/tmdb";
import {
  sendMovieRecommendationThunk,
  addToWatchlistThunk,
  removeFromWatchlistThunk,
  markAsWatchedThunk,
} from "../Profile/ProfileSlice";
import toast from "react-hot-toast";
import Spinner from "../../ui/Spinner";

const Section = ({ title, children }) => (
  <section className="space-y-3">
    <h3 className="text-lg font-bold text-white flex items-center gap-2">
      <span className="w-1 h-6 bg-sky-500 rounded-full"></span> {title}
    </h3>
    {children}
  </section>
);

export default function MovieDetailModal({ onClose }) {
  const dispatch = useDispatch();
  const scrollRef = useRef(null);

  const movie = useSelector((state) => state.app.selectedMovieDetails);
  const isModalOpen = useSelector((state) => state.app.isModalOpen);
  const selectedMovieId = useSelector((state) => state.app.selectedMovieId);
  const authUser = useSelector((state) => state.auth.user);
  const { watchedMovies, watchlist, friends } = useSelector(
    (state) => state.profile
  );

  const [isWatchlist, setIsWatchlist] = useState(false);
  const [isWatched, setIsWatched] = useState(false);
  const [rating, setRating] = useState(7);
  const [review, setReview] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [localError, setLocalError] = useState("");
  const [selectedFriendId, setSelectedFriendId] = useState("");
  const [isSendingRec, setIsSendingRec] = useState(false);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  // 1. جلب البيانات (مرة واحدة عند فتح المودال)
  useEffect(() => {
    if (isModalOpen && selectedMovieId) {
      dispatch(fetchMovieDetailThunk(selectedMovieId));
    }
  }, [isModalOpen, selectedMovieId, dispatch]);

  // Check if movie exists in watched_movies or watchlist separately
  const watchedMovieData = useMemo(() => {
    if (
      !movie ||
      !selectedMovieId ||
      String(movie.id) !== String(selectedMovieId)
    )
      return null;
    return watchedMovies.find((m) => String(m.tmdb_id) === String(movie.id));
  }, [movie, selectedMovieId, watchedMovies]);

  const watchlistMovieData = useMemo(() => {
    if (
      !movie ||
      !selectedMovieId ||
      String(movie.id) !== String(selectedMovieId)
    )
      return null;
    return watchlist.find((m) => String(m.tmdb_id) === String(movie.id));
  }, [movie, selectedMovieId, watchlist]);

  // Sync local state with store data - cross-reference with Redux arrays
  // Reset rating and review when a new movie is opened
  useEffect(() => {
    if (
      !movie ||
      !selectedMovieId ||
      String(movie.id) !== String(selectedMovieId)
    ) {
      setIsWatched(false);
      setIsWatchlist(false);
      setRating(7);
      setReview("");
      return;
    }

    // Check watched_movies table first (mutual exclusion)
    const isInWatched = Boolean(watchedMovieData);
    const isInWatchlist = Boolean(watchlistMovieData);

    // Set states based on database reality
    setIsWatched(isInWatched);
    setIsWatchlist(isInWatchlist);

    // Load rating/review if movie is already watched
    if (isInWatched && watchedMovieData) {
      setRating(watchedMovieData.rating || 7);
      setReview(watchedMovieData.review || "");
    } else {
      // Reset to defaults for new/unwatched movies
      setRating(7);
      setReview("");
    }
  }, [watchedMovieData, watchlistMovieData, movie, selectedMovieId]);

  const handleClose = () => {
    // Reset local state when closing modal
    setIsWatched(false);
    setIsWatchlist(false);
    setRating(7);
    setReview("");
    setSelectedFriendId("");
    setLocalError("");

    if (typeof onClose === "function") onClose();
    else dispatch(closeModal());
  };

  const handleAddToWatchlist = async () => {
    if (!authUser || isWatchlist || isWatched || !movie) {
      if (isWatched) {
        toast.error("filmO: This movie is already marked as watched.");
      }
      return;
    }
    setIsSaving(true);
    setLocalError("");
    try {
      const result = await dispatch(
        addToWatchlistThunk({
          tmdb_id: String(movie.id),
          movie_title: movie.title || movie.name || "Unknown",
          poster_path: movie.poster_path || "",
        })
      ).unwrap();

      // Sync local state immediately
      if (result) setIsWatchlist(true);
      toast.success("Added to Watchlist!");
    } catch (err) {
      const errorMsg =
        err?.message || "Failed to add to watchlist. Please try again.";
      setLocalError(errorMsg);
        toast.error(`filmO: ${errorMsg}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveFromWatchlist = async () => {
    if (!authUser || !isWatchlist || !movie) return;
    setIsSaving(true);
    setLocalError("");
    try {
      await dispatch(removeFromWatchlistThunk(String(movie.id))).unwrap();
      setIsWatchlist(false);
      toast.success("Removed from Watchlist on filmO.");
    } catch (err) {
      const errorMsg =
        err?.message || "Failed to remove from watchlist. Please try again.";
      setLocalError(errorMsg);
        toast.error(`filmO: ${errorMsg}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveInteraction = async () => {
    if (!authUser || !movie) return;
    setIsSaving(true);
    setLocalError("");
    try {
      const result = await dispatch(
        markAsWatchedThunk({
          tmdb_id: String(movie.id),
          movie_title: movie.title || movie.name || "Unknown",
          poster_path: movie.poster_path || "",
          rating: rating || null,
          review: review.trim() || null,
        })
      ).unwrap();

      // Sync local state immediately - mark as watched
      setIsWatched(true);
      // Remove from watchlist if it was there (mutual exclusion)
      setIsWatchlist(false);

      // Reset rating and review after successful save to prevent data bleeding
      setRating(7);
      setReview("");

      toast.success("Moved to Watched List on filmO!");
    } catch (err) {
      const errorMsg = err?.message || "Error saving. Check your connection.";
      setLocalError(errorMsg);
        toast.error(`filmO: ${errorMsg}`);
    } finally {
      setIsSaving(false);
    }
  };

  const friendOptions = useMemo(
    () => friends?.filter((f) => f.id !== authUser?.id) || [],
    [friends, authUser?.id]
  );

  const handleSendRecommendation = async () => {
    if (!authUser || !movie || !isWatched || !selectedFriendId) return;
    if (selectedFriendId === authUser.id) {
      toast.error("You cannot recommend a movie to yourself.");
      return;
    }
    setIsSendingRec(true);
    try {
      await dispatch(
        sendMovieRecommendationThunk({
          tmdb_id: movie.id,
          movie_title: movie.title || movie.name || "Unknown",
          receiver_id: selectedFriendId,
          poster_path: movie.poster_path || null,
        })
      ).unwrap();
      toast.success("Recommendation sent on filmO!");
      setSelectedFriendId("");
    } catch (err) {
        toast.error(`filmO: ${err?.message || "Failed to send recommendation."}`);
    } finally {
      setIsSendingRec(false);
    }
  };

  const topCast =
    movie?.credits?.cast?.slice(0, 10)?.map((c) => ({
      id: c.id,
      name: c.name,
      character: c.character,
      profile: c.profile_path,
    })) || [];

  const director =
    movie?.credits?.crew?.find((c) => c.job === "Director") || null;

  if (!isModalOpen) return null;

  return (
    <AnimatePresence>
      <Motion.div
        className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-2 md:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
      >
        <Motion.div
          className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 max-w-4xl w-[95%] md:w-full max-h-[90vh] overflow-hidden relative"
          onClick={(e) => e.stopPropagation()}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 1rem)' }}
        >
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-50 text-white bg-black/40 p-2 rounded-full hover:bg-black transition"
          >
            <HiXMark size={24} />
          </button>

          <div
            ref={scrollRef}
            className="overflow-y-auto max-h-[90vh] custom-scrollbar pb-20 md:pb-10"
          >
            {!movie && (
              <div className="flex items-center justify-center min-h-[400px]">
                <Spinner size="lg" />
              </div>
            )}
            {movie && (
              <>
                {/* Backdrop Area */}
                <div className="relative h-[220px] md:h-[380px]">
                  <img
                    src={getImageUrl(movie?.backdrop_path, "w1280")}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-50"
                    alt=""
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 flex items-end gap-5">
                    <img
                      src={getImageUrl(movie?.poster_path)}
                      loading="lazy"
                      className="w-28 md:w-40 rounded-xl border border-slate-700 shadow-2xl"
                      alt=""
                    />
                    <div className="flex-1">
                      <h2 className="text-2xl md:text-4xl font-black text-white">
                        {movie?.title || movie?.name}
                      </h2>
                      <div className="flex items-center gap-3 text-slate-300 mt-2 text-sm font-medium">
                        <span className="bg-yellow-500/10 text-yellow-500 px-2 py-0.5 rounded flex items-center gap-1">
                          <FaStar size={12} /> {movie?.vote_average?.toFixed(1)}
                        </span>
                        <span>
                          {movie?.release_date?.split("-")[0] ||
                            movie?.first_air_date?.split("-")[0]}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 md:p-8 space-y-8">
                  <Section title="Interact">
                    <div className="bg-slate-800/40 border border-slate-700/50 p-5 rounded-2xl space-y-6">
                      {localError && (
                        <div className="text-red-400 text-xs bg-red-400/10 p-3 rounded-lg border border-red-400/20">
                          {localError}
                        </div>
                      )}

                      {!authUser ? (
                        <div className="text-center py-8 space-y-5 bg-gradient-to-br from-sky-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl border border-sky-500/20">
                          <div className="space-y-2">
                            <div className="text-4xl mb-2">🎬</div>
                            <h3 className="text-lg font-bold text-white">
                              Join filmO to track movies
                            </h3>
                            <p className="text-slate-300 text-sm max-w-sm mx-auto">
                              Track this movie, share your rating, and see what your friends think!
                            </p>
                          </div>
                          <NavLink
                            to="/login"
                            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-black uppercase tracking-wider bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white shadow-lg shadow-sky-600/40 transition-all duration-300 hover:brightness-125 transform hover:scale-105"
                          >
                            <span>Join filmO</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          </NavLink>
                        </div>
                      ) : (
                        <>
                          <div className="flex flex-wrap items-center gap-5">
                            <button
                              onClick={
                                isWatchlist
                                  ? handleRemoveFromWatchlist
                                  : handleAddToWatchlist
                              }
                              disabled={isSaving || !authUser || isWatched}
                              className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2
                            ${
                              isWatchlist
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20"
                                : isWatched
                                ? "bg-slate-600 text-slate-400 border border-slate-700 cursor-not-allowed"
                                : "bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-600/30 disabled:opacity-50 disabled:cursor-not-allowed"
                            }`}
                            >
                              {isSaving ? (
                                <>
                                  <Spinner size="sm" />
                                  <span>Saving...</span>
                                </>
                              ) : isWatchlist ? (
                                "Remove Watchlist"
                              ) : isWatched ? (
                                "Already Watched"
                              ) : (
                                "Add to Watchlist"
                              )}
                            </button>

                            <label className="flex items-center gap-3 text-slate-200 text-sm cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={isWatched}
                                onChange={(e) => {
                                  const newWatched = e.target.checked;
                                  setIsWatched(newWatched);
                                  // If marking as watched and no existing data, reset fields
                                  if (newWatched && !watchedMovieData) {
                                    setRating(7);
                                    setReview("");
                                  }
                                }}
                                className="w-5 h-5 rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-0"
                              />
                              Mark as Watched
                            </label>
                          </div>
                        </>
                      )}

                      {isWatched && authUser && (
                        <div className="space-y-6 pt-6 border-t border-slate-700/50">
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-slate-400 text-xs font-bold uppercase">
                                Your Rating
                              </span>
                              <span className="text-sky-400 font-black">
                                {rating}/10
                              </span>
                            </div>
                            <input
                              type="range"
                              min="1"
                              max="10"
                              step="0.5"
                              value={rating}
                              onChange={(e) =>
                                setRating(Number(e.target.value))
                              }
                              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
                            />
                          </div>
                          <div className="space-y-3">
                            <span className="text-slate-400 text-xs font-bold uppercase">
                              Quick Review
                            </span>
                            <textarea
                              value={review}
                              onChange={(e) => setReview(e.target.value)}
                              placeholder="Share your thoughts..."
                              className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-sm text-white focus:border-sky-500 outline-none transition"
                              rows={3}
                            />
                          </div>
                          <button
                            onClick={handleSaveInteraction}
                            disabled={isSaving}
                            className="w-full bg-white text-slate-900 py-3 rounded-xl text-sm font-black uppercase hover:bg-slate-200 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                          >
                            {isSaving ? (
                              <>
                                <Spinner size="sm" />
                                <span>Saving...</span>
                              </>
                            ) : (
                              "Save Review"
                            )}
                          </button>
                        </div>
                      )}

                      {isWatched && authUser && (
                        <div className="space-y-3 pt-4 border-t border-slate-700/40">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-semibold text-white">
                              Recommend to a friend
                            </h4>
                            <span className="text-xs text-slate-400">
                              Only available for watched movies
                            </span>
                          </div>
                          <div className="flex flex-col md:flex-row gap-3">
                            <select
                              value={selectedFriendId}
                              onChange={(e) =>
                                setSelectedFriendId(e.target.value)
                              }
                              className="flex-1 bg-slate-900/60 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-sky-500 outline-none"
                            >
                              <option value="">Select a friend</option>
                              {friendOptions.map((f) => (
                                <option key={f.id} value={f.id}>
                                  {f.username || "Friend"}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              disabled={!selectedFriendId || isSendingRec}
                              onClick={handleSendRecommendation}
                              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                              {isSendingRec ? <Spinner size="sm" /> : null}
                              <span>
                                {isSendingRec ? "Sending..." : "Recommend"}
                              </span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </Section>

                  <Section title="The Story">
                    <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                      {movie?.overview || "No description available."}
                    </p>
                  </Section>

                  <Section title="Details">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300">
                      <div className="bg-slate-800/30 border border-slate-700/40 rounded-xl p-4 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Budget</span>
                          <span className="font-semibold">
                            {movie?.budget
                              ? `$${movie.budget.toLocaleString()}`
                              : "N/A"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Revenue</span>
                          <span className="font-semibold">
                            {movie?.revenue
                              ? `$${movie.revenue.toLocaleString()}`
                              : "N/A"}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400">Director</span>
                          <div className="mt-1">
                            {director ? (
                              <span className="font-semibold text-white">
                                {director.name}
                              </span>
                            ) : (
                              <span className="text-slate-500">N/A</span>
                            )}
                          </div>
                        </div>
                        <div>
                          <span className="text-slate-400">Genres</span>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {movie?.genres?.length
                              ? movie.genres.map((g) => (
                                  <span
                                    key={g.id}
                                    className="text-xs px-2 py-1 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20"
                                  >
                                    {g.name}
                                  </span>
                                ))
                              : "N/A"}
                          </div>
                        </div>
                      </div>
                      <div className="bg-slate-800/30 border border-slate-700/40 rounded-xl p-4 space-y-2">
                        <span className="text-slate-400 block mb-2">
                          Production Companies
                        </span>
                        <div className="space-y-1">
                          {movie?.production_companies?.length
                            ? movie.production_companies
                                .slice(0, 6)
                                .map((c) => (
                                  <div
                                    key={c.id}
                                    className="text-sm text-white flex items-center gap-2"
                                  >
                                    {c.logo_path && (
                                      <img
                                        src={getImageUrl(c.logo_path, "w92")}
                                        loading="lazy"
                                        alt={c.name}
                                        className="h-6 object-contain"
                                      />
                                    )}
                                    <span>{c.name}</span>
                                  </div>
                                ))
                            : "N/A"}
                        </div>
                      </div>
                    </div>
                  </Section>

                  <Section title="Top Cast">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {topCast.length ? (
                        topCast.map((c) => (
                          <div
                            key={c.id}
                            className="flex items-center gap-3 bg-slate-800/30 border border-slate-700/40 rounded-xl p-3"
                          >
                            <div className="w-12 h-12 rounded-full bg-slate-700 overflow-hidden">
                              {c.profile ? (
                                <img
                                  src={getImageUrl(c.profile, "w185")}
                                  loading="lazy"
                                  alt={c.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-xs text-slate-200">
                                  N/A
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-white truncate">
                                {c.name}
                              </p>
                              <p className="text-xs text-slate-400 truncate">
                                {c.character}
                              </p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-slate-400 text-sm">No cast data.</p>
                      )}
                    </div>
                  </Section>
                </div>
              </>
            )}
          </div>
        </Motion.div>
      </Motion.div>
    </AnimatePresence>
  );
}

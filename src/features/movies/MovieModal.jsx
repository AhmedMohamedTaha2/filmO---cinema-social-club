import React, { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import Modal from "../../ui/molecules/Modal";
import tmdbApi from "../../services/tmdbApi";
import {
  Star,
  Clock,
  Calendar,
  Youtube,
  Check,
  Plus,
  Loader2,
  Sparkles,
} from "lucide-react";
import { getMovieSummary } from "../../services/geminiService";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCurrentMovie,
  selectCurrentMovie,
  selectMovieStatus,
} from "./moviesSlice";
import {
  addWatchedMovie,
  removeWatchedMovie,
  addToWatchlist,
  removeFromWatchlist,
} from "../profile/profileSlice";

import { useNavigate } from "react-router-dom";
import RatingModal from "../../ui/molecules/RatingModal";
import { postActivity } from "../social/socialSlice";
// Mock movie data to keep modal visually rich when used standalone
const MOCK_MOVIE = {
  id: 1,
  title: "Mock Movie Title",
  overview:
    "وصف تجريبي للفيلم للحفاظ على تجربة العرض السينمائية بدون أي اتصال حقيقي بالـ API.",
  backdrop_path: "/sample-backdrop.jpg",
  poster_path: "/sample-poster.jpg",
  genres: [
    { id: 1, name: "Action" },
    { id: 2, name: "Drama" },
  ],
  vote_average: 8.7,
  runtime: 120,
  release_date: "2024-01-01",
  videos: { results: [{ key: "dQw4w9WgXcQ", type: "Trailer" }] },
  credits: {
    cast: [
      { id: 1, name: "Actor One", profile_path: "/sample-actor.jpg" },
      { id: 2, name: "Actor Two", profile_path: "/sample-actor.jpg" },
    ],
  },
};

const MovieModal = () => {
  const dispatch = useDispatch();
  const currentMovie = useSelector(selectCurrentMovie);
  const status = useSelector(selectMovieStatus);
  const user = useSelector((state) => state.auth.user);
  const watchedMovies = useSelector((state) => state.profile.watched);
  const watchlistMovies = useSelector((state) => state.profile.watchlist);
  const navigate = useNavigate();

  const movie = currentMovie || MOCK_MOVIE;

  const isOpen = !!currentMovie;

  const [aiSummary, setAiSummary] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);

  const watchedEntry = watchedMovies?.find(
    (m) => m.movie_id === currentMovie?.id,
  );
  const isWatched = !!watchedEntry;
  const userRating = watchedEntry?.rating || 0;
  const userReview = watchedEntry?.review || "";

  const [isInWatchlist, setIsInWatchlist] = useState(
    !!watchlistMovies?.find((m) => m.movie_id === currentMovie?.id),
  );

  const [showRatingModal, setShowRatingModal] = useState(false);

  useEffect(() => {
    if (currentMovie) {
      setIsInWatchlist(
        !!watchlistMovies?.find((m) => m.movie_id === currentMovie.id),
      );
    }
  }, [currentMovie, watchlistMovies]);

  const handleClose = useCallback(() => {
    setAiSummary("");
    setShowRatingModal(false);
    dispatch(clearCurrentMovie());
  }, [dispatch]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleAiSummary = useCallback(async () => {
    if (!movie) return;
    setIsAiLoading(true);
    try {
      const summary = await getMovieSummary(
        movie.title,
        movie.overview,
        movie.genres,
      );
      setAiSummary(summary);
    } catch {
      console.log("AI summary failed");
    } finally {
      setIsAiLoading(false);
    }
  }, [movie]);

  const handleWatchlist = async () => {
    if (!user) return navigate("/auth");
    try {
      await dispatch(
        addToWatchlist({
          userId: user.id,
          movieData: {
            id: currentMovie.id,
            title: currentMovie.title,
            poster_path: currentMovie.poster_path,
          },
        }),
      ).unwrap();
      await dispatch(
        postActivity({
          user_id: user.id,
          type: "added_watchlist",
          payload: {
            movie_id: currentMovie.id,
            title: currentMovie.title,
            poster_path: currentMovie.poster_path,
          },
        }),
      );
      setIsInWatchlist(true);
    } catch (e) {
      console.error("Failed to update watchlist", e);
    }
  };

  const handleRemoveWatchlist = async () => {
    if (!user) return navigate("/auth");
    try {
      await dispatch(
        removeFromWatchlist({
          userId: user.id,
          movieId: currentMovie.id,
        }),
      ).unwrap();
      setIsInWatchlist(false);
    } catch (e) {
      console.error("Failed to remove from watchlist", e);
    }
  };

  const handleMarkWatched = () => {
    if (!user) return navigate("/auth");
    setShowRatingModal(true);
  };

  const handleRemoveWatched = async () => {
    if (!user) return navigate("/auth");
    try {
      await dispatch(
        removeWatchedMovie({
          userId: user.id,
          movieId: currentMovie.id,
        }),
      ).unwrap();
    } catch (e) {
      console.error("Failed to remove from watched:", e);
    }
  };

  const handleRatingConfirm = async (rating, review) => {
    try {
      await dispatch(
        addWatchedMovie({
          userId: user.id,
          movieData: {
            movie_id: currentMovie.id,
            title: currentMovie.title,
            poster_path: currentMovie.poster_path,
            genres: currentMovie.genres?.map((g) => g.name) || [],
            runtime: currentMovie.runtime,
            review: review,
          },
          rating,
        }),
      ).unwrap();

      console.log("About to post activity for user:", user.id);

      const result = await dispatch(
        postActivity({
          user_id: user.id,
          type: "watched",
          payload: {
            movie_id: currentMovie.id,
            title: currentMovie.title,
            poster_path: currentMovie.poster_path,
          },
        }),
      );

      console.log("postActivity result:", result);

      setShowRatingModal(false);
    } catch (e) {
      console.error("Failed to mark as watched:", e);
    }
  };

  if (!isOpen && status !== "loading") return null;

  const backdrop = movie
    ? tmdbApi.getImgUrl(movie.backdrop_path, "original")
    : "";
  const poster = movie ? tmdbApi.getImgUrl(movie.poster_path, "w500") : "";
  const trailer = movie?.videos?.results?.find((v) => v.type === "Trailer");

  return (
    <Modal isOpen={isOpen} onClose={handleClose} maxWidth="max-w-5xl">
      {status === "loading" ? (
        <div className="h-[60vh] flex items-center justify-center">
          <Loader2 className="size-12 animate-spin text-primary" />
        </div>
      ) : (
        movie && (
          <div className="relative rtl" dir="rtl">
            <RatingModal
              isOpen={showRatingModal}
              onClose={() => setShowRatingModal(false)}
              onConfirm={handleRatingConfirm}
              movieTitle={currentMovie?.title}
              moviePoster={tmdbApi.getImgUrl(currentMovie?.poster_path, "w185")}
              initialRating={userRating}
              initialReview={userReview}
            />
            {/* Hero Section */}
            <div className="relative h-50 md:h-100 w-full">
              <img
                src={backdrop}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-surface via-surface/60 to-transparent" />

              <div className="absolute bottom-0 right-0 p-4 md:p-8 flex gap-8 items-end w-full">
                <motion.div
                   initial={{ y: 20, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   className="hidden md:block w-40 shrink-0 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                >
                  <img src={poster} alt={movie.title} className="w-full" />
                </motion.div>

                <div className="flex-1 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {movie.genres?.map((g) => (
                      <span
                        key={g.id}
                        className="px-2 py-0.5 bg-primary/20 text-primary border border-primary/30 rounded-full text-[10px] font-bold"
                      >
                        {g.name}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-2xl md:text-4xl font-black text-white tracking-tighter shadow-sm">
                    {movie.title}
                  </h2>
                  <div className="flex flex-wrap gap-4 items-center text-xs font-bold text-white/80">
                    <div className="flex items-center gap-1.5 text-primary">
                      <Star className="size-4 fill-current" />
                      <span className="text-sm">
                        {movie.vote_average.toFixed(1)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="size-4 text-muted" />
                      <span>{movie.runtime} دقيقة</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="size-4 text-muted" />
                      <span>{new Date(movie.release_date).getFullYear()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-4 md:p-8 space-y-8 bg-surface">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <span className="w-1 h-6 bg-primary rounded-full" />
                      قصة الفيلم
                    </h3>
                    <p className="text-muted leading-relaxed text-lg italic">
                      {movie.overview}
                    </p>
                  </div>

                  {isWatched && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="p-6 rounded-2xl bg-primary/5 border border-primary/20 relative"
                    >
                      <Star className="absolute -top-3 -right-3 size-8 text-primary fill-primary shadow-green-glow" />

                      <div className="flex items-center gap-2 mb-4">
                        <span className="w-1 h-5 bg-primary rounded-full" />
                        <h4 className="font-bold text-white">رأيك في الفيلم</h4>
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                            <Star
                              key={star}
                              className={`size-5 ${userRating >= star ? "text-yellow-400 fill-current" : "text-white/10"}`}
                            />
                          ))}
                        </div>
                        <span className="text-primary font-black text-lg mr-2">
                          {userRating} / 10
                        </span>
                      </div>

                      {userReview && (
                        <p className="text-white/70 italic leading-relaxed mt-3">
                          "{userReview}"
                        </p>
                      )}

                      <button
                        onClick={() => setShowRatingModal(true)}
                        className="mt-4 text-xs text-muted hover:text-primary transition-colors flex items-center gap-1"
                      >
                        تعديل التقييم
                      </button>
                    </motion.div>
                  )}

                  {aiSummary && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-6 rounded-2xl bg-primary/5 border border-primary/20 relative group"
                    >
                      <Sparkles className="absolute -top-3 -right-3 size-8 text-primary shadow-green-glow" />
                      <p className="text-white font-medium leading-relaxed italic">
                        "{aiSummary}"
                      </p>
                      <div className="mt-2 text-[10px] text-primary font-bold uppercase tracking-widest">
                        ملخص الذكاء الاصطناعي
                      </div>
                    </motion.div>
                  )}

                  <div className="flex flex-wrap gap-4">
                    {trailer && (
                      <button
                        onClick={() =>
                          window.open(
                            `https://www.youtube.com/watch?v=${trailer.key}`,
                            "_blank",
                          )
                        }
                        className="bg-primary text-bg font-black px-6 py-3 rounded-xl flex items-center gap-2 hover:scale-105 transition-transform shadow-green-glow"
                      >
                        <Youtube className="size-5" />
                        مشاهدة التريلر
                      </button>
                    )}
                    <button
                      onClick={handleAiSummary}
                      disabled={isAiLoading}
                      className="bg-surface border border-border text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-white/5 transition-all disabled:opacity-50"
                    >
                      {isAiLoading ? (
                        <Loader2 className="size-5 animate-spin" />
                      ) : (
                        <Sparkles className="size-5 text-primary" />
                      )}
                      ملخص AI
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold">إجراءات</h3>
                    <div className="flex flex-col gap-3">
                      <button
                        onClick={
                          isWatched ? handleRemoveWatched : handleMarkWatched
                        }
                        className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                          isWatched
                            ? "bg-primary border-primary text-bg"
                            : "bg-surface border-border text-white hover:border-primary"
                        }`}
                      >
                        {isWatched ? (
                          <Check className="size-5" />
                        ) : (
                          <Plus className="size-5" />
                        )}
                        {isWatched ? "إزالة من المشاهدة" : "إضافة للي شوفته"}
                      </button>
                      <button
                        onClick={
                          isInWatchlist
                            ? handleRemoveWatchlist
                            : handleWatchlist
                        }
                        disabled={isWatched && !isInWatchlist}
                        className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                          isInWatchlist
                            ? "bg-primary border-primary text-bg"
                            : isWatched
                              ? "bg-surface border-border text-muted cursor-not-allowed opacity-50"
                              : "bg-surface border-border text-white hover:border-primary"
                        }`}
                      >
                        <Plus
                          className={`size-5 transition-transform ${isInWatchlist ? "rotate-45" : ""}`}
                        />
                        {isInWatchlist
                          ? "إزالة من القائمة"
                          : isWatched
                            ? "في قائمة المشاهدة"
                            : "قائمة المشاهدة"}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-bold">طاقم العمل</h3>
                    <div className="flex gap-2 md:gap-3 overflow-x-auto pb-2 no-scrollbar">
                      {movie.credits?.cast?.slice(0, 10).map((person) => (
                        <div
                          key={person.id}
                          className="shrink-0 w-16 md:w-20 text-center space-y-1"
                        >
                          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border border-border">
                            <img
                              src={tmdbApi.getImgUrl(
                                person.profile_path,
                                "w185",
                              )}
                              alt={person.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          </div>
                          <p className="text-[10px] font-bold truncate text-white">
                            {person.name}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </Modal>
  );
};

export default MovieModal;

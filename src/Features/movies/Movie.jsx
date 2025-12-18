import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { openModalWithId } from "../../app/appSlice";
import { getImageUrl } from "../../services/tmdb";
import {
  FaStar,
  FaCalendarAlt,
  FaRegClock,
  FaInfoCircle,
} from "react-icons/fa";

// خريطة الألوان المعتمدة بناءً على Genre
const GENRE_COLORS = {
  Action: "bg-[#0ea5e9] text-white border-[#0ea5e9]/50",
  Adventure: "bg-[#9333ea] text-white border-[#9333ea]/50",
  Animation: "bg-[#ea580c] text-white border-[#ea580c]/50",
  Comedy: "bg-[#16a34a] text-white border-[#16a34a]/50",
  Crime: "bg-[#2563eb] text-white border-[#2563eb]/50",
  Documentary: "bg-[#ca8a04] text-white border-[#ca8a04]/50",
  Drama: "bg-[#db2777] text-white border-[#db2777]/50",
  Family: "bg-[#6366f1] text-white border-[#6366f1]/50",
  Fantasy: "bg-[#0d9488] text-white border-[#0d9488]/50",
  History: "bg-[#4f46e5] text-white border-[#4f46e5]/50",
  Horror: "bg-[#0891b2] text-white border-[#0891b2]/50",
  Music: "bg-[#a21caf] text-white border-[#a21caf]/50",
  Mystery: "bg-[#c2410c] text-white border-[#c2410c]/50",
  Romance: "bg-[#059669] text-white border-[#059669]/50",
  "Science Fiction": "bg-[#3b82f6] text-white border-[#3b82f6]/50",
  "TV Movie": "bg-[#b45309] text-white border-[#b45309]/50",
  Thriller: "bg-[#be123c] text-white border-[#be123c]/50",
  War: "bg-[#7c3aed] text-white border-[#7c3aed]/50",
  Western: "bg-[#0f766e] text-white border-[#0f766e]/50",
  Default: "bg-slate-700 text-slate-200 border-slate-600",
};

function Movie({ movie }) {
  const dispatch = useDispatch();
  const genresList = useSelector((state) => state.app.genres) || [];

  if (!movie) return null;

  // إضافة overview (الوصف) لفك البيانات
  const {
    id,
    title,
    poster_path,
    release_date,
    vote_average,
    genre_ids,
    name,
    runtime,
    overview,
  } = movie;

  const displayTitle = title || name || "Untitled";
  const displayYear = release_date ? release_date.substring(0, 4) : "N/A";
  const displayPoster = poster_path ? getImageUrl(poster_path) : null;
  const displayRating =
    vote_average !== undefined ? vote_average.toFixed(1) : "N/A";
  const displayOverview =
    overview || "No description available for this title.";

  const formatRuntime = (minutes) => {
    if (!minutes) return "N/A";
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  const getGenreData = (gid) => {
    const g = genresList.find((gg) => gg.id === gid);
    if (!g) return null;
    return {
      name: g.name,
      colorClass: GENRE_COLORS[g.name] || GENRE_COLORS["Default"],
    };
  };

  const displayGenres = Array.isArray(genre_ids)
    ? genre_ids.map(getGenreData).filter(Boolean).slice(0, 2)
    : [];

  const handleOpenDetails = () => {
    if (id) dispatch(openModalWithId(id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full p-3"
    >
      <motion.div
        /* Use CSS aspect-ratio so card height becomes double the width (height = 2 * width).
           This keeps the card proportional and responsive instead of a fixed tall height. */
        style={{ aspectRatio: "1 / 2" }}
        className="group relative bg-[#0f172a] rounded-[2rem] overflow-hidden flex flex-col border border-slate-800 transition-all duration-500 hover:border-cyan-500/40 shadow-2xl"
        whileHover={{ y: -12 }}
      >
        {/* Poster Area (takes ~55% of card height) */}
        <div className="relative w-full overflow-hidden flex-[0.55] min-h-0">
          <img
            src={
              displayPoster ||
              "https://placehold.co/300x450/334155/cbd5e1?text=No+Image"
            }
            alt={displayTitle}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            loading="lazy"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent opacity-100" />

          {/* Rating Badge */}
          <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-xl px-3 py-1 rounded-2xl border border-white/10 flex items-center gap-2 shadow-2xl">
            <FaStar className="text-yellow-500 text-xs" />
            <span className="text-white text-xs font-black tracking-tighter">
              {displayRating}
            </span>
          </div>

          {/* Genres Chips */}
          <div className="absolute bottom-4 left-4 flex gap-2">
            {displayGenres.map((g, i) => (
              <span
                key={i}
                className={`text-[9px] uppercase tracking-widest font-black px-2.5 py-1 rounded-lg shadow-lg border backdrop-blur-md ${g.colorClass}`}
              >
                {g.name}
              </span>
            ))}
          </div>
        </div>

        {/* Content Area (remaining ~45%) */}
        <div className="p-6 flex-[0.45] flex flex-col justify-between relative z-10">
          <div className="space-y-2">
            {/* Title */}
            <h3 className="text-lg font-black text-white line-clamp-1 group-hover:text-cyan-400 transition-colors duration-300 leading-tight">
              {displayTitle}
            </h3>

            {/* Metadata (Year & Time) */}
            <div className="flex items-center gap-3 text-slate-400">
              <div className="flex items-center gap-1.5">
                <FaCalendarAlt className="text-cyan-500 text-[10px]" />
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  {displayYear}
                </span>
              </div>
              <div className="w-1 h-1 rounded-full bg-slate-700" />
              <div className="flex items-center gap-1.5">
                <FaRegClock className="text-cyan-500 text-[10px]" />
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  {formatRuntime(runtime)}
                </span>
              </div>
            </div>

            {/* Description / Overview */}
            <p className="text-slate-400 text-sm leading-relaxed line-clamp-2 font-medium pt-2 italic border-t border-slate-800/50">
              {displayOverview}
            </p>
          </div>

          {/* Action Button */}
          <div className="mt-4">
            <motion.button
              onClick={handleOpenDetails}
              className="w-full group/btn relative flex items-center justify-center gap-3 bg-slate-800/40 hover:bg-transparent text-white py-3 rounded-[1rem] border border-slate-700/50 transition-all duration-300 font-black text-[10px] uppercase tracking-[0.2em] overflow-hidden shadow-xl"
              whileTap={{ scale: 0.96 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                View Details{" "}
                <FaInfoCircle className="group-hover/btn:rotate-12 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/80 to-blue-600/80 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
            </motion.button>
          </div>
        </div>

        {/* Background Neon Glow Effect (tuned for smaller card) */}
        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-cyan-500/5 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </motion.div>
    </motion.div>
  );
}

export default Movie;

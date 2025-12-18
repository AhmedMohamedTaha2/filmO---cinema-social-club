import React from "react";
import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import {
  setSelectedGenreId,
  fetchMoviesByGenreThunk,
} from "../movies/moviesSlice";
import { useNavigate } from "react-router-dom";

const GenreList = ({ genres = [] }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleGenreClick = (genreId) => {
    dispatch(setSelectedGenreId(genreId));
    dispatch(fetchMoviesByGenreThunk({ genreId, page: 1 }));
    navigate("/search");
  };

  if (!genres || genres.length === 0) {
    return null;
  }

  const genreColors = [
    "from-sky-500 to-cyan-500",
    "from-purple-500 to-pink-500",
    "from-orange-500 to-red-500",
    "from-green-500 to-emerald-500",
    "from-blue-500 to-indigo-500",
    "from-yellow-500 to-amber-500",
    "from-rose-500 to-pink-500",
    "from-violet-500 to-purple-500",
    "from-teal-500 to-cyan-500",
    "from-indigo-500 to-blue-500",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-12"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="h-1 w-16 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full"></div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
          Browse by Genre
        </h2>
        <div className="flex-1 h-1 bg-gradient-to-r from-sky-500/50 to-transparent rounded-full"></div>
      </div>
      <p className="text-slate-400 text-lg md:text-xl ml-20 mb-8">
        Explore movies by your favorite genres
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {genres.map((genre, index) => {
          const colorClass =
            genreColors[index % genreColors.length] ||
            "from-slate-500 to-slate-600";
          return (
            <motion.button
              key={genre.id}
              onClick={() => handleGenreClick(genre.id, genre.name)}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${colorClass} p-6 text-white font-semibold text-center shadow-lg hover:shadow-2xl transition-all duration-300 group`}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
              <div className="relative z-10">
                <span className="text-base md:text-lg">{genre.name}</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default GenreList;

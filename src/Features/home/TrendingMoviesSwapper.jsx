import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";

import TrendingSwiper from "../../ui/TrendingSwiper";
import Spinner from "../../ui/Spinner";
import { fetchTrendingThunk } from "../movies/moviesSlice";

export default function TrendingSection() {
  const dispatch = useDispatch();
  const trendingState = useSelector((state) => state.movies.trending);
  const trendingMovies = trendingState.movies;
  const trendingLoading = trendingState.isLoading;

  useEffect(() => {
    if (trendingMovies.length === 0 && !trendingLoading) {
      dispatch(fetchTrendingThunk(1));
    }
  }, [dispatch, trendingMovies.length, trendingLoading]);

  if (trendingLoading && trendingMovies.length === 0) {
    return (
      <section className="relative py-16 md:py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-64 flex justify-center items-center">
          <Spinner />
        </div>
      </section>
    );
  }

  if (trendingMovies.length === 0 && !trendingLoading) {
    return null;
  }

  return (
    <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-1 w-16 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full"></div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
              Trending Now
            </h2>
            <div className="flex-1 h-1 bg-gradient-to-r from-sky-500/50 to-transparent rounded-full"></div>
          </div>
          <p className="text-slate-400 text-lg md:text-xl ml-20">
            Discover what's hot right now
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <TrendingSwiper movies={trendingMovies} isLoading={trendingLoading} />
        </motion.div>
      </div>
    </section>
  );
}

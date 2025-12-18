import React, { useEffect, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTrendingThunk } from "../movies/moviesSlice";
import { fetchGenresThunk } from "../../app/appSlice";

// UI Components
import GradientText from "../../ui/GradientText";
import GenreList from "../genres/GenreList";
import TrendingSection from "./TrendingMoviesSwapper";
import SocialTimeline from "./SocialTimeline";
import { motion } from "framer-motion";

const POSTER_URLS = [
  "https://i.pinimg.com/736x/20/55/16/2055162c5626a6804ae3f382cb0e2878.jpg",
  "https://i.pinimg.com/736x/5a/43/6d/5a436d12783e12db118e6380100ea2bb.jpg",
  "https://i.pinimg.com/1200x/23/15/96/231596792263441b1d4ccbfce43165d8.jpg",
  "https://i.pinimg.com/736x/8d/e6/1d/8de61d84f7aa4b8acc457da7eac4d170.jpg",
  "https://i.pinimg.com/1200x/84/84/99/848499a0a7e05d36030e3446f93693f6.jpg",
  "https://i.pinimg.com/1200x/e4/bb/97/e4bb97ed99a32328cbf3a9517845abb8.jpg",
  "https://i.pinimg.com/736x/b7/31/5e/b7315e96e4a44b648eee29b8dd98d534.jpg",
  "https://i.pinimg.com/1200x/3d/a2/4c/3da24ca1dc499188199d338051993877.jpg",
  "https://i.pinimg.com/736x/70/5b/f9/705bf974c1072606fc73e4ea15b3c283.jpg",
  "https://i.pinimg.com/736x/e6/aa/f6/e6aaf682f5d398a8d103dab70422ca8e.jpg",
  "https://i.pinimg.com/736x/d4/00/a9/d400a954ced668b1a3fa26c4622480ed.jpg",
  "https://i.pinimg.com/1200x/26/9b/cb/269bcbb0e502bfd0509668c80ffb4bab.jpg",
];

const movieTitles = [];
const TOTAL_GRID_ITEMS = 28;

export default function HomepageComponent() {
  const dispatch = useDispatch();
  const trendingState = useSelector((state) => state.movies.trending);
  const trendingMovies = trendingState.movies;
  const trendingLoading = trendingState.isLoading;
  const genres = useSelector((state) => state.app.genres);
  const appLoading = useSelector((state) => state.app.isLoading);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const rowRefs = useRef([]);
  const mouseXRef = useRef(window.innerWidth / 2);
  const animationFrameId = useRef(null);

  useEffect(() => {
    if (genres.length === 0 && !appLoading) {
      dispatch(fetchGenresThunk());
    }
    if (trendingMovies.length === 0 && !trendingLoading) {
      dispatch(fetchTrendingThunk(1));
    }
  }, [
    dispatch,
    genres.length,
    trendingMovies.length,
    appLoading,
    trendingLoading,
  ]);

  const heroGridItems = Array.from({ length: TOTAL_GRID_ITEMS }, (_, index) => {
    const title = movieTitles[index % (movieTitles.length || 1)] || "";
    const posterUrl = POSTER_URLS[index % POSTER_URLS.length];

    return {
      title: title,
      posterUrl: posterUrl,
    };
  });

  const handleMouseMove = useCallback((e) => {
    mouseXRef.current = e.clientX;
  }, []);

  const updateMotion = useCallback(() => {
    const maxMoveAmount = 300;
    const baseDuration = 0.8;
    const inertiaFactors = [0.6, 0.4, 0.3, 0.2];

    rowRefs.current.forEach((row, index) => {
      if (row) {
        const direction = index % 2 === 0 ? 1 : -1;
        const moveAmount =
          ((mouseXRef.current / window.innerWidth) * maxMoveAmount -
            maxMoveAmount / 2) *
          direction;

        row.style.transition = `transform ${
          baseDuration + inertiaFactors[index % inertiaFactors.length]
        }s ease-out`;
        row.style.transform = `translateX(${moveAmount}px)`;
      }
    });

    animationFrameId.current = requestAnimationFrame(updateMotion);
  }, []);

  useEffect(() => {
    animationFrameId.current = requestAnimationFrame(updateMotion);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [handleMouseMove, updateMotion]);

  return (
    <div className="h-full w-full overflow-hidden bg-transparent">
      {/* -------------------- Hero Section (Poster Grid) -------------------- */}
      <section
        className="w-full h-screen overflow-hidden relative flex items-center justify-center"
        style={{
          background: `radial-gradient(circle, rgba(0,166,244,0.01) 0%, transparent 10%), radial-gradient(circle at 50% 50%, rgba(0,0,0,0.1) 0%, transparent 10%)`,
        }}
      >
        {/* Overlay and Text */}
        <div className="absolute inset-0 z-30">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/20 via-slate-900/30 to-slate-900/40"></div>
          {/* Lighter overlay so posters are more visible */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/50 to-slate-950/40 pointer-events-none"></div>

          <div className="relative z-10 h-full flex flex-col items-center justify-center text-white p-4">
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="welcome-title"
            >
              <GradientText
                className="text-center mb-6"
                textClassName="text-4xl md:text-6xl lg:text-7xl xl:text-8xl"
                colors={["#fff", "#00a6f4", "#00a6f4"]}
                animationSpeed={8}
              >
                Welcome to filmO!
              </GradientText>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-center max-w-2xl text-slate-300"
            >
              🎥 Every movie has a story. Start your cinematic journey today!
            </motion.p>
          </div>
        </div>

        <div className="gridMotion-container gap-4 flex-none relative w-[150vw] h-[150vh] grid grid-rows-4 grid-cols-1 transform -rotate-[15deg] origin-center z-20">
          {[...Array(4)].map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="row grid gap-4 grid-cols-7 will-change-[transform,filter]"
              ref={(el) => (rowRefs.current[rowIndex] = el)}
            >
              {[...Array(7)].map((_, itemIndex) => {
                const movieIndex = rowIndex * 7 + itemIndex;
                const item = heroGridItems[movieIndex];

                return (
                  <motion.div
                    key={itemIndex}
                    className="row__item relative"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: (rowIndex * 7 + itemIndex) * 0.02,
                      duration: 0.5,
                    }}
                  >
                    <div className="row__item-inner relative w-full h-full overflow-hidden rounded-lg bg-gray-900/50 backdrop-blur-sm border border-sky-500/20 hover:border-sky-500/50 transition-all duration-300 group">
                      {item.posterUrl ? (
                        <img
                          src={item.posterUrl}
                          alt={item.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-300"
                          loading="lazy"
                        />
                      ) : (
                        <div className="absolute inset-0 w-full h-full bg-gray-800 flex items-center justify-center">
                          <span className="text-sm text-gray-400">
                            No Image
                          </span>
                        </div>
                      )}
                      <div className="relative z-10 p-3 h-full flex items-center justify-center">
                        <h3 className="text-xs md:text-sm font-medium text-center text-white/90 group-hover:text-sky-300 transition-colors">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      <TrendingSection />

      {/* Social Timeline - Only for logged-in users */}
      {/* {isAuthenticated && <SocialTimeline />} */}

      {genres && genres.length > 0 && (
        <section className="relative bg-slate-900/50 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GenreList genres={genres} />
          </div>
        </section>
      )}
    </div>
  );
}

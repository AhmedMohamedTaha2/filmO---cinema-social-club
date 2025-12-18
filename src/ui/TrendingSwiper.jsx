import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import Movie from "../Features/movies/Movie";

const TrendingSwiper = ({ movies = [], isLoading = false }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef(null);

  const itemsPerView = {
    mobile: 2,
    tablet: 4,
    desktop: 4,
  };

  const [itemsPerSlide, setItemsPerSlide] = useState(itemsPerView.desktop);

  useEffect(() => {
    const updateItemsPerSlide = () => {
      if (window.innerWidth < 768) {
        setItemsPerSlide(itemsPerView.mobile);
      } else if (window.innerWidth < 1024) {
        setItemsPerSlide(itemsPerView.tablet);
      } else {
        setItemsPerSlide(itemsPerView.desktop);
      }
    };

    updateItemsPerSlide();
    window.addEventListener("resize", updateItemsPerSlide);
    return () => window.removeEventListener("resize", updateItemsPerSlide);
  }, []);

  const maxIndex = Math.max(0, movies.length - itemsPerSlide);

  useEffect(() => {
    if (isAutoPlaying && movies.length > itemsPerSlide && !isLoading) {
      intervalRef.current = setInterval(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
      }, 5000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAutoPlaying, movies.length, itemsPerSlide, maxIndex, isLoading]);

  const handlePrevious = () => {
    setIsAutoPlaying(false);
    setDirection(-1);
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setDirection(1);
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleMouseEnter = () => {
    setIsAutoPlaying(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const handleMouseLeave = () => {
    setIsAutoPlaying(true);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-sky-500"></div>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return null;
  }

  const visibleMovies = movies.slice(
    currentIndex,
    currentIndex + itemsPerSlide
  );

  return (
    <div
      className="relative w-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Navigation Buttons */}
      {movies.length > itemsPerSlide && (
        <>
          <button
            onClick={handlePrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-slate-900/80 hover:bg-slate-800/90 backdrop-blur-md rounded-full p-3 shadow-lg border border-sky-500/30 hover:border-sky-500/60 transition-all duration-300 group"
            aria-label="Previous movies"
          >
            <HiChevronLeft className="w-6 h-6 text-sky-400 group-hover:text-sky-300 transition-colors" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-slate-900/80 hover:bg-slate-800/90 backdrop-blur-md rounded-full p-3 shadow-lg border border-sky-500/30 hover:border-sky-500/60 transition-all duration-300 group"
            aria-label="Next movies"
          >
            <HiChevronRight className="w-6 h-6 text-sky-400 group-hover:text-sky-300 transition-colors" />
          </button>
        </>
      )}

      {/* Carousel Container */}
      <div className="overflow-hidden relative">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 px-2"
          >
            {visibleMovies.map((movie, index) => (
              <div key={movie.imdbID || index} className="w-full">
                <Movie movie={movie} />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots Indicator */}
      {movies.length > itemsPerSlide && (
        <div className="flex justify-center items-center gap-2 mt-8">
          {Array.from({ length: Math.ceil(movies.length / itemsPerSlide) }).map(
            (_, index) => {
              const pageIndex = index * itemsPerSlide;
              const isActive =
                currentIndex >= pageIndex &&
                currentIndex < pageIndex + itemsPerSlide;
              return (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setDirection(currentIndex < pageIndex ? 1 : -1);
                    setCurrentIndex(pageIndex);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-8 bg-sky-500"
                      : "w-2 bg-slate-600 hover:bg-slate-500"
                  }`}
                  aria-label={`Go to page ${index + 1}`}
                />
              );
            }
          )}
        </div>
      )}
    </div>
  );
};

export default TrendingSwiper;

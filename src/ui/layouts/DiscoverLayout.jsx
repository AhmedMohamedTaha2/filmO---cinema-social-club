// ✅ fixed DiscoverLayout.jsx — full file
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchSearch, fetchMovieDetails } from '../../features/movies/moviesSlice';
import MovieCard from '../../features/movies/MovieCard';
import NoMoviesFound from '../../pages/NoMovieFounded';
import SkeletonCard from '../atoms/SkeletonCard';
import ErrorState from '../molecules/ErrorState';
import BasicPagination from '../atoms/Pagination';

export default function DiscoverLayout({ searchTerm, onReset }) {
  const { search, status, error, currentPage, totalPages } = useSelector(
    (state) => state.movies
  );
  const dispatch = useDispatch();

  const handleRetry = () => {
    if (searchTerm) {
      dispatch(fetchSearch({ query: searchTerm, page: currentPage }));
    }
  };

  const handlePageChange = (page) => {
    dispatch(fetchSearch({ query: searchTerm, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Initial load — no data yet
  if (status === "loading" && search.length === 0) {
    return (
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  if (status === "failed" && search.length === 0) {
    return <ErrorState message={error} onRetry={handleRetry} />;
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-6">
      {search.length > 0 ? (
        <>
          {/* ✅ Opacity overlay during page-change loading — data exists but refreshing */}
          <div className={`transition-opacity duration-200 ${
            status === "loading" ? "opacity-50 pointer-events-none" : "opacity-100"
          }`}>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-8">
              {search.map((movie, index) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  index={index}
                  onClick={() => dispatch(fetchMovieDetails(movie.id))}
                />
              ))}
            </div>
          </div>

          <BasicPagination
            currentPage={currentPage}
            totalPages={Math.min(totalPages, 500)}
            onPageChange={handlePageChange}
          />
        </>
      ) : (
        <NoMoviesFound searchTerm={searchTerm} onReset={onReset} />
      )}
    </div>
  );
}
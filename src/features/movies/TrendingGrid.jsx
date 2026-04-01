import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovieDetails, selectMovieError, selectMovieStatus, selectPagination, selectTrending } from './moviesSlice';
import MovieCard from './MovieCard';
import SkeletonCard from '../../ui/atoms/SkeletonCard';

import ErrorState from '../../ui/molecules/ErrorState';



const TrendingGrid = ({
  onLoadMore = () => console.log('Load more clicked'),
  onRetry = () => console.log('Retry clicked'),
}) => {
  const dispatch = useDispatch();
  const trending = useSelector(selectTrending); 
  const status = useSelector(selectMovieStatus);
  const error = useSelector(selectMovieError);
  const totalPages = useSelector(selectPagination).totalPages;
  const page = useSelector(selectPagination).currentPage;

  const renderedCards = useMemo(() => 
    trending.map((movie, index) => (
      <MovieCard
        key={`${movie.id}-${index}`}
        movie={movie}
        index={index}
        onClick={() => dispatch(fetchMovieDetails(movie.id))}
      />
    )),
  [trending, dispatch]);

  if (status === 'loading' && trending.length === 0) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6">
        {[...Array(10)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (status === 'failed' && trending.length === 0) {
    return <ErrorState message={error || 'حدث خطأ أثناء تحميل الأفلام'} onRetry={onRetry} />;
  }

  return (
    <div className="space-y-8 md:space-y-12">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6">
        {renderedCards}
      </div>

      {page < totalPages && (
        <div className="flex justify-center pb-10">
          <button
            onClick={onLoadMore}
            disabled={status === 'loading'}
            className="group relative w-full md:w-auto px-12 py-4 bg-surface border border-border rounded-2xl text-white font-black uppercase tracking-widest hover:border-primary/50 transition-all overflow-hidden"
          >
            <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform" />
            <span className="relative flex items-center justify-center gap-2">
              {status === 'loading' ? (
                <div className="size-5 border-2 border-white/20 border-t-primary rounded-full animate-spin" />
              ) : (
                'عرض المزيد'
              )}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};

export default TrendingGrid;

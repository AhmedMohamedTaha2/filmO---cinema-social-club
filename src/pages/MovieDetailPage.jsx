import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Clock, Calendar, Play, Plus, Check, Loader2, Sparkles, Youtube } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import tmdbApi from '../services/tmdbApi';
import { getMovieSummary } from '../services/geminiService';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToWatchlist, removeFromWatchlist, addWatchedMovie } from '../features/profile/profileSlice';
// Mock movie to keep page fully designed without data layer
const MOCK_MOVIE = {
  id: 1,
  title: 'Mock Detail Movie',
  overview:
    'وصف تجريبي للفيلم في صفحة التفاصيل للحفاظ على تجربة السينما بدون أي منطق أو استدعاءات حقيقية.',
  backdrop_path: '/sample-backdrop.jpg',
  poster_path: '/sample-poster.jpg',
  genres: [
    { id: 1, name: 'Action' },
    { id: 2, name: 'Sci‑Fi' },
  ],
  vote_average: 8.9,
  runtime: 145,
  release_date: '2023-01-01',
  videos: { results: [{ key: 'dQw4w9WgXcQ', type: 'Trailer' }] },
  credits: {
    cast: [
      { id: 1, name: 'Actor One', character: 'Hero', profile_path: '/sample-actor.jpg' },
      { id: 2, name: 'Actor Two', character: 'Villain', profile_path: '/sample-actor.jpg' },
    ],
  },
};

const MovieDetailPage = ({ movie: propMovie }) => {
  useParams();
  const currentMovie = propMovie || MOCK_MOVIE;
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(state => state.auth.user);
  const watchedMovies = useSelector(state => state.profile.watched);
  const watchlistMovies = useSelector(state => state.profile.watchlist);
  
  const [aiSummary, setAiSummary] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isWatched, setIsWatched] = useState(!!watchedMovies?.find(m => m.movie_id === currentMovie.id));
  const [isInWatchlist, setIsInWatchlist] = useState(!!watchlistMovies?.find(m => m.movie_id === currentMovie.id));

  React.useEffect(() => {
    if (currentMovie) {
        setIsWatched(!!watchedMovies?.find(m => m.movie_id === currentMovie.id));
        setIsInWatchlist(!!watchlistMovies?.find(m => m.movie_id === currentMovie.id));
    }
  }, [currentMovie, watchedMovies, watchlistMovies]);
  const handleAiSummary = async () => {
    if (!currentMovie) return;
    setIsAiLoading(true);
    try {
      const summary = await getMovieSummary(
        currentMovie.title,
        currentMovie.overview,
        currentMovie.genres
      );
      setAiSummary(summary);
    } catch {
      console.log('AI summary failed');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleWatchlist = async () => {
      if (!user) return navigate('/auth');
      try {
          if (isInWatchlist) {
              await dispatch(removeFromWatchlist({ userId: user.id, movieId: currentMovie.id })).unwrap();
              setIsInWatchlist(false);
          } else {
              await dispatch(addToWatchlist({
                  userId: user.id,
                  movieData: {
                      id: currentMovie.id,
                      title: currentMovie.title,
                      poster_path: currentMovie.poster_path,
                  }
              })).unwrap();
              setIsInWatchlist(true);
          }
      } catch (e) {
          console.error('Failed to update watchlist', e);
      }
  };

  const handleMarkWatched = async () => {
    if (!user) return navigate('/auth');
    try {
        await dispatch(addWatchedMovie({
            userId: user.id,
            movieData: {
                id: currentMovie.id,
                title: currentMovie.title,
                poster_path: currentMovie.poster_path,
                runtime: currentMovie.runtime,
                genres: currentMovie.genres?.map(g => g.name) || []
            },
            rating: 0
        })).unwrap();
        setIsWatched(true);
    } catch (e) {
        console.error('Failed to update watched', e);
    }
  };

  const backdrop = tmdbApi.getImgUrl(currentMovie.backdrop_path, 'original');
  const poster = tmdbApi.getImgUrl(currentMovie.poster_path, 'w500');
  const trailer = currentMovie.videos?.results?.find(v => v.type === 'Trailer');

  return (
    <div className="min-h-screen bg-bg text-white pb-20 rtl" dir="rtl">
      {/* Hero Section */}
      <div className="relative h-[85vh] w-full overflow-hidden">
        <img 
          src={backdrop} 
          alt={currentMovie.title}
          className="w-full h-full object-cover opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/40 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
          <div className="flex flex-col md:flex-row gap-10 items-end">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="shrink-0 w-52 md:w-72 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10"
            >
              <img src={poster} alt={currentMovie.title} className="w-full" />
            </motion.div>

            <div className="flex-1 space-y-6">
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2 mb-4">
                  {currentMovie.genres?.map(g => (
                    <span key={g.id} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold">
                      {g.name}
                    </span>
                  ))}
                </div>
                <motion.h1 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tighter"
                >
                  {currentMovie.title}
                </motion.h1>
              </div>
              
              <div className="flex flex-wrap gap-6 items-center text-sm font-bold text-white/80">
                <div className="flex items-center gap-2 text-primary">
                  <Star className="size-5 fill-current" />
                  <span className="text-lg">{currentMovie.vote_average.toFixed(1)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="size-5 text-muted" />
                  <span>{currentMovie.runtime} دقيقة</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="size-5 text-muted" />
                  <span>{new Date(currentMovie.release_date).getFullYear()}</span>
                </div>
              </div>

              <p className="text-lg text-white/60 max-w-3xl leading-relaxed line-clamp-4">
                {currentMovie.overview}
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                {trailer && (
                  <button 
                    onClick={() => window.open(`https://www.youtube.com/watch?v=${trailer.key}`, '_blank')}
                    className="bg-primary text-bg font-black px-10 py-4 rounded-2xl flex items-center gap-2 hover:scale-105 transition-transform shadow-green-glow"
                  >
                    <Youtube className="size-6 shadow-sm" />
                    مشاهدة التريلر
                  </button>
                )}
                
                <button 
                  onClick={handleAiSummary}
                  disabled={isAiLoading}
                  className="bg-white/10 backdrop-blur-xl border border-white/20 text-white font-black px-8 py-4 rounded-2xl flex items-center gap-2 hover:bg-white/20 transition-all disabled:opacity-50"
                >
                  {isAiLoading ? <Loader2 className="size-5 animate-spin" /> : <Sparkles className="size-5 text-primary" />}
                  ملخص الذكاء الاصطناعي
                </button>

                <div className="flex items-center gap-3">
                  <button 
                    onClick={handleMarkWatched}
                    className={`p-4 rounded-2xl border transition-all ${isWatched ? 'bg-primary border-primary text-bg' : 'bg-surface border-border text-white hover:border-primary'}`}
                  >
                    {isWatched ? <Check className="size-6" /> : <Play className="size-6" />}
                  </button>
                  <button 
                    onClick={handleWatchlist}
                    className={`p-4 rounded-2xl border transition-all ${isInWatchlist ? 'bg-primary border-primary text-bg' : 'bg-surface border-border text-white hover:border-primary'}`}
                  >
                    <Plus className={`size-6 transition-transform ${isInWatchlist ? 'rotate-45' : ''}`} />
                  </button>
                </div>
              </div>

              {/* AI Summary Bubble */}
              <AnimatePresence>
                {aiSummary && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 rounded-3xl bg-primary/10 border border-primary/20 backdrop-blur-md max-w-3xl mt-6 font-medium text-white/90 leading-relaxed italic relative"
                  >
                    <Sparkles className="absolute -top-3 -right-3 size-8 text-primary/50" />
                    "{aiSummary}"
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Cast Section */}
      <div className="max-w-7xl mx-auto px-8 py-20">
        <h2 className="text-3xl font-black mb-10 tracking-tighter">طاقم العمل</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-6">
          {currentMovie.credits?.cast?.slice(0, 7).map((person) => (
            <div key={person.id} className="group cursor-pointer">
              <div className="aspect-2/3 rounded-2xl overflow-hidden bg-surface border border-border mb-3 group-hover:border-primary transition-colors">
                <img 
                  src={tmdbApi.getImgUrl(person.profile_path, 'w185')} 
                  alt={person.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <p className="font-bold text-sm text-white line-clamp-1">{person.name}</p>
              <p className="text-xs text-muted truncate">{person.character}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;


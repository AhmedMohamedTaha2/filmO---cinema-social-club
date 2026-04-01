import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGenres } from '../../features/movies/moviesSlice';
import tmdbApi from '../../services/tmdbApi';
import { Play, Flame, UserCheck, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const RightPanel = () => {
  const dispatch = useDispatch();
  const { genres, trending } = useSelector((state) => state.movies);
  const { friends } = useSelector((state) => state.social);

  useEffect(() => {
    if (genres.length === 0) dispatch(fetchGenres());
  }, [dispatch, genres.length]);

  return (
    <aside className="hidden xl:flex flex-col w-[320px] fixed right-0 top-0 h-screen bg-bg border-r border-border pt-24 px-6 overflow-y-auto scrollbar-hide rtl" dir="rtl">
      
      {/* ── 1. Search Result / Genre Filter ── */}
      <section className="mb-10">
        <h3 className="text-sm font-black text-muted uppercase tracking-widest mb-4 flex items-center gap-2">
          <Flame className="size-4 text-primary" />
          تصنيفات الأفلام
        </h3>
        <div className="flex flex-wrap gap-2">
          {genres.slice(0, 10).map((genre) => (
            <button 
              key={genre.id}
              className="px-3 py-1.5 rounded-lg bg-surface border border-border text-xs text-white/70 hover:border-primary hover:text-primary transition-all"
            >
              {genre.name}
            </button>
          ))}
        </div>
      </section>

      {/* ── 2. New Trailers ── */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-black text-muted uppercase tracking-widest flex items-center gap-2">
            <Play className="size-4 text-primary" />
            أحدث التريلرز
          </h3>
          <button className="text-[10px] text-primary font-bold">الكل</button>
        </div>
        <div className="space-y-4">
          {trending.slice(0, 3).map((movie) => (
            <div key={movie.id} className="group cursor-pointer">
              <div className="relative aspect-video rounded-xl overflow-hidden mb-2">
                <img 
                  src={tmdbApi.getImgUrl(movie.backdrop_path, 'w500')} 
                  alt={movie.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="size-8 text-white fill-current" />
                </div>
              </div>
              <p className="text-xs font-bold text-white line-clamp-1">{movie.title}</p>
              <p className="text-[10px] text-muted">Trailer • 2:15</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. Friends Activity Summary ── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-black text-muted uppercase tracking-widest flex items-center gap-2">
            <UserCheck className="size-4 text-primary" />
            نشاط الأصدقاء
          </h3>
          <Link to="/friends" className="text-[10px] text-primary font-bold">عرض</Link>
        </div>
        <div className="space-y-4">
          {friends.length === 0 ? (
            <div className="p-4 rounded-2xl bg-surface/50 border border-dashed border-border text-center">
              <p className="text-[10px] text-muted">مافيش نشاط جديد من صحابك</p>
            </div>
          ) : (
            friends.slice(0, 4).map((friend) => (
              <div key={friend.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface/50 transition-colors">
                <img src={friend.avatar_url} alt={friend.username} className="size-8 rounded-full bg-bg" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold truncate">{friend.username}</p>
                  <p className="text-[10px] text-primary truncate">بيشوف: Inception</p>
                </div>
                <div className="size-1.5 rounded-full bg-primary" />
              </div>
            ))
          )}
        </div>
      </section>

    </aside>
  );
};

export default RightPanel;

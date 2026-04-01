import HeroSection from '../ui/molecules/HeroSection';
import ScrollWrapper from '../ui/layouts/ScrollWrapper';
import GenreFilter from '../ui/molecules/GenreFilter';
import TrendingGrid from '../features/movies/TrendingGrid';
import AboutSection from '../ui/molecules/AboutSection';
import Navbar from '../ui/molecules/Navbar'; // تأكد من المسار
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { fetchTrending } from '../features/movies/moviesSlice';

export default function HomePage() {

  const dispatch = useDispatch();

  
useEffect(() => {
  dispatch(fetchTrending());
}, []);

  return (
    // overflow-x-hidden prevents horizontal scrollbars during the Hero scale transform
    <div className="w-full bg-bg relative overflow-x-hidden">
      
      {/* Navbar MUST sit transparently on top (fixed) starting from topmost edge */}
      <div className="fixed top-0 left-0 w-full z-[100] pointer-events-none">
        <div className="pointer-events-auto">
          <Navbar />
        </div>
      </div>

      {/* ── 1. Cinematic Hero Section ── */}
      {/* Set z-0 so it stays underneath the rest of the content while sticky */}
      <div className="relative z-0 w-full">
        <HeroSection />
      </div>

      {/* ── Rest of the Content ── */}
      {/* Elevated z-index, deep shadow, and negative margin to pull up over the 150vh sticky hero */}
      <div 
        className="relative z-10 w-full bg-bg shadow-[0_-40px_100px_rgba(0,0,0,0.9)] flex flex-col items-center rounded-t-[1.5rem] md:rounded-t-[3rem] -mt-[20vh] md:-mt-[50vh]"
        style={{ perspective: "1000px" }}
      >
        <ScrollWrapper>
          <GenreFilter />
        </ScrollWrapper>

        <ScrollWrapper className="w-full px-4 md:px-6 lg:px-10 py-16 md:py-24 max-w-[1440px]">
          <div className="flex flex-col md:flex-row items-baseline gap-4 mb-8 md:mb-12" dir="rtl">
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter italic uppercase">
              الأفلام <span className="text-primary">الرائجة</span>
            </h2>
            <p className="text-muted text-lg md:text-xl opacity-50 font-medium">أكثر الأفلام مشاهدة حالياً حول العالم</p>
          </div>
          <TrendingGrid />
        </ScrollWrapper>

        <ScrollWrapper className="w-full">
          <AboutSection />
        </ScrollWrapper>
      </div>
    </div>
  );
}
import Navbar from '../molecules/Navbar';
import Sidebar from '../molecules/Sidebar';
import RightPanel from '../molecules/RightPanel';
import { Outlet, useLocation } from 'react-router-dom';
import MovieModal from '../../features/movies/MovieModal';

export default function MainLayout() {
  const location = useLocation();


  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen w-full bg-bg text-white relative flex flex-col overflow-x-hidden rtl" dir="rtl">
      {/* Cinematic Modal Layer */}
      <MovieModal 
      />

      {/* Navbar - Full Width sticky (Hidden on Home since it has its own floating Navbar) */}
      {!isHome && <Navbar />}

      {/* Main Center Content - Flexible & Centered */}
      <main className={`flex-1 w-full pt-16 md:pt-0 ${isHome ? '' : 'max-w-7xl mx-auto px-4 md:px-10 py-6 md:py-10'}`}>
        <Outlet />
      </main>
    </div>
  );
}

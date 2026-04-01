import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Compass, 
  Calendar, 
  Clock, 
  History, 
  Heart, 
  Star, 
  Settings, 
  HelpCircle, 
  LogOut,
  Clapperboard
} from 'lucide-react';
import { useDispatch } from 'react-redux';
import { logoutUser } from '../../features/auth/authSlice';

const Sidebar = () => {
  const dispatch = useDispatch();

  const menuItems = [
    { icon: Home, label: 'الرئيسية', path: '/' },
    { icon: Compass, label: 'اكتشف', path: '/discover' },
    { icon: Calendar, label: 'قريباً', path: '/coming-soon' },
  ];

  const libraryItems = [
    { icon: Clock, label: 'شاهد لاحقاً', path: '/watchlist' },
    { icon: History, label: 'السجل', path: '/history' },
    { icon: Heart, label: 'المفضلة', path: '/favorites' },
    { icon: Star, label: 'الأعلى تقييماً', path: '/top-rated' },
  ];

  const generalItems = [
    { icon: Settings, label: 'الإعدادات', path: '/settings' },
    { icon: HelpCircle, label: 'المساعدة', path: '/help' },
  ];

  const NavItem = ({ item }) => (
    <NavLink
      to={item.path}
      className={({ isActive }) => `
        flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group
        ${isActive 
          ? 'bg-primary/10 text-primary border-r-4 border-primary' 
          : 'text-muted hover:bg-surface hover:text-white'}
      `}
    >
      <item.icon className="size-5 transition-transform group-hover:scale-110" />
      <span className="text-sm font-bold">{item.label}</span>
    </NavLink>
  );

  return (
    <aside className="hidden lg:flex flex-col w-[240px] sticky top-0 h-screen bg-bg border-l border-border py-8 px-4 overflow-y-auto scrollbar-hide z-30">
      
      {/* ── Logo ── */}
      <div className="flex items-center gap-3 px-4 mb-10">
        <div className="size-10 rounded-xl bg-primary flex items-center justify-center shadow-green-glow">
          <Clapperboard className="text-bg size-6" />
        </div>
        <span className="text-xl font-black text-white tracking-tighter">filmO</span>
      </div>

      {/* ── Menu Section ── */}
      <div className="mb-8">
        <p className="px-4 text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-4">القائمة</p>
        <nav className="space-y-1">
          {menuItems.map((item) => <NavItem key={item.path} item={item} />)}
        </nav>
      </div>

      {/* ── Library Section ── */}
      <div className="mb-8">
        <p className="px-4 text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-4">المكتبة</p>
        <nav className="space-y-1">
          {libraryItems.map((item) => <NavItem key={item.path} item={item} />)}
        </nav>
      </div>

      {/* ── General Section ── */}
      <div className="mb-auto">
        <p className="px-4 text-[10px] font-black text-muted uppercase tracking-[0.2em] mb-4">عام</p>
        <nav className="space-y-1">
          {generalItems.map((item) => <NavItem key={item.path} item={item} />)}
        </nav>
      </div>

      {/* ── Logout ── */}
      <button 
        onClick={() => dispatch(logoutUser())}
        className="flex items-center gap-4 px-4 py-3 rounded-xl text-muted hover:bg-red-500/10 hover:text-red-500 transition-all duration-300 mt-8 group"
      >
        <LogOut className="size-5 transition-transform group-hover:-translate-x-1" />
        <span className="text-sm font-bold">تسجيل الخروج</span>
      </button>

    </aside>
  );
};

export default Sidebar;

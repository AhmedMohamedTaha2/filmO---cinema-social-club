import React, { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux"; // أضفنا useSelector
import {
  Menu,
  X,
  LogIn,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Activity,
} from "lucide-react"; // أيقونات زيادة لشكل أنظف
import {
  setSearchTerm,
  fetchSearchThunk,
} from "../Features/movies/moviesSlice";
import { logout } from "../Features/Auth/AuthSlice"; // تأكد من مسار الـ logout action
import { fetchCurrentUserProfileThunk } from "../Features/Profile/ProfileSlice";
import NotificationCenter from "../ui/NotificationCenter";

const linkBaseClasses =
  "text-sm md:text-base font-medium transition-all duration-300 hover:text-sky-400";

const NavbarComponent = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false); // للموبايل منيو
  const [isProfileOpen, setIsProfileOpen] = useState(false); // للبروفايل دروب داون

  const dispatch = useDispatch();
  const navRef = useRef(null);

  // 1. سحب حالة الـ Auth من الـ Redux
  const { isAuthenticated, username } = useSelector((state) => state.auth);
  const currentUserProfile = useSelector((state) => state.profile.currentUserProfile);

  const handleNavClick = () => {
    dispatch(setSearchTerm(""));
    dispatch(fetchSearchThunk({ term: "", page: 1 }));
    setIsOpen(false);
    setIsProfileOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    setIsProfileOpen(false);
  };

  // 2. Fetch user profile when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchCurrentUserProfileThunk());
    }
  }, [isAuthenticated, dispatch]);

  // 3. مراقبة الضغط خارج الـ Navbar لإغلاق كل القوائم
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Search", path: "/search" },
    { name: "About", path: "/about" },
  ];

  // Timeline link only for authenticated users
  const timelineLink = isAuthenticated
    ? { name: "Timeline", path: "/timeline", icon: <Activity size={16} /> }
    : null;

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 w-full text-white px-4 py-3 bg-[rgba(24,24,27,0.65)] backdrop-blur-md border-b border-cyan-500/40 shadow-neon transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <NavLink
            to="/"
            onClick={handleNavClick}
            className="text-2xl font-black tracking-tighter text-sky-400 hover:text-sky-300 transition-colors"
          >
            film<span className="text-white">O</span>
          </NavLink>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `${linkBaseClasses} ${
                    isActive
                      ? "text-sky-400 border-b-2 border-sky-400"
                      : "text-gray-300"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            {timelineLink && (
              <NavLink
                to={timelineLink.path}
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `${linkBaseClasses} flex items-center gap-1.5 ${
                    isActive
                      ? "text-sky-400 border-b-2 border-sky-400"
                      : "text-gray-300"
                  }`
                }
              >
                {timelineLink.icon}
                {timelineLink.name}
              </NavLink>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 justify-center max-w-md">
          {children}
        </div>

        {/* Right Side - Auth Logic */}
        <div className="flex items-center gap-3">
          {isAuthenticated && <NotificationCenter />}
          {!isAuthenticated ? (
            // لو مش مسجل دخول
            <NavLink
              to="/login"
              className="flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold transition-all transform hover:scale-105"
            >
              <LogIn size={18} />
              <span className="hidden sm:inline">Login</span>
            </NavLink>
          ) : (
            // لو مسجل دخول - شكل البروفايل
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 group p-1 pr-2 rounded-full hover:bg-slate-800 transition-all border border-transparent hover:border-slate-700"
              >
                {currentUserProfile?.avatar_url ? (
                  <img
                    src={currentUserProfile.avatar_url}
                    alt={username || "User"}
                    className="w-8 h-8 rounded-full object-cover border border-gray-200"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const fallback = e.target.nextElementSibling;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div 
                  className={`w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center font-bold text-white shadow-md shadow-sky-900/20 ${currentUserProfile?.avatar_url ? 'hidden' : ''}`}
                >
                  {username?.[0]?.toUpperCase() || <User size={16} />}
                </div>
                <span className="hidden sm:inline text-sm font-medium text-slate-200 group-hover:text-sky-400 transition-colors">
                  {username}
                </span>
                <ChevronDown
                  size={14}
                  className={`text-slate-500 transition-transform duration-300 ${
                    isProfileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-3 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-[60] overflow-hidden animate-in fade-in zoom-in duration-200">
                  <div className="px-4 py-2 border-b border-slate-800 mb-1">
                    <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                      Account
                    </p>
                    <p className="text-sm truncate text-sky-400 font-medium">
                      {username}
                    </p>
                  </div>

                  <NavLink
                    to="/profile"
                    onClick={handleNavClick}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                  >
                    <User size={14} /> Profile
                  </NavLink>

                  <NavLink
                    to="/profile/settings"
                    onClick={handleNavClick}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                  >
                    <Settings size={14} /> Settings
                  </NavLink>

                  <div className="border-t border-slate-800 mt-1 pt-1">
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
                    >
                      <LogOut size={14} /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-2 pb-4 px-2 border-t border-slate-800 pt-4">
          <div className="md:hidden mb-4 px-2">{children}</div>

          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? "bg-sky-500/10 text-sky-400"
                    : "hover:bg-slate-800 text-gray-300"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          {timelineLink && (
            <NavLink
              to={timelineLink.path}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-base font-medium transition-colors flex items-center gap-2 ${
                  isActive
                    ? "bg-sky-500/10 text-sky-400"
                    : "hover:bg-slate-800 text-gray-300"
                }`
              }
            >
              {timelineLink.icon}
              {timelineLink.name}
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavbarComponent;

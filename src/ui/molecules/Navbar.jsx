import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { MenuButton } from "../atoms/MenuButton";
import { Link, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../../features/auth/authSlice";
import NotificationBell from "./NotificationBell";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const CurrentLocation = location.pathname;

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const navLinks = [
    { name: "الرئيسية", to: "/" },
    { name: "اكتشف", to: "/discover" },
    ...(user ? [{ name: "الفيد", to: "/feed" }] : []),
    ...(user ? [{ name: "ملفي", to: `/profile/${user?.id}` }] : []),
  ];

  const sidebarVariants = {
    hidden: { x: "100%" },
    visible: {
      x: 0,
      transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] },
    },
    exit: {
      x: "100%",
      transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] },
    },
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.3 } },
  };

  const linkItemVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.07 + 0.15,
        duration: 0.4,
        ease: [0.23, 1, 0.32, 1],
      },
    }),
  };

  return (
    <>
      <header className="sticky top-0 w-full flex justify-center z-100 transition-all duration-500 pointer-events-none">
        <nav
          className={`w-full mx-auto flex items-center justify-between transition-all duration-500 ease-in-out pointer-events-auto
            ${
              isScrolled
                ? "max-w-[95%] lg:max-w-[780px] bg-black/40 backdrop-blur-md rounded-3xl mt-6 py-3 px-6 md:px-8 border border-white/10 shadow-3xl shadow-primary/10 mx-4 md:mx-auto"
                : "max-w-full bg-transparent py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-12 border border-transparent shadow-none"
            }`}
        >
          {/* Logo */}
          <Link
            to="/"
            className="flex-none text-xl md:text-2xl font-black text-white tracking-tighter hover:scale-105 transition-transform"
          >
            film<span className="text-primary italic">O</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex flex-row items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  className={`text-base md:text-lg font-black transition-all hover:text-primary tracking-tight
                    ${link.to === CurrentLocation ? "text-primary" : "text-white/70"}`}
                >
                  {link.name}
                </Link>
              ))}

              {user ? (
                <div className="flex items-center gap-4 border-r border-white/10 pr-6">
                  <NotificationBell />
                  <Link
                    to={`/profile/${user.id}`}
                    className="size-10 rounded-2xl overflow-hidden border-2 border-primary/20 hover:border-primary transition-all shadow-lg"
                  >
                    <img
                      src={
                        user.user_metadata?.avatar_url ||
                        `https://ui-avatars.com/api/?name=${user.user_metadata?.username}&background=10B981&color=fff`
                      }
                      className="size-full object-cover"
                      alt="User"
                    />
                  </Link>
                  <button
                    onClick={() => dispatch(logoutUser())}
                    className="text-sm font-black text-red-500/80 hover:text-red-500 uppercase tracking-widest transition-colors"
                  >
                    خروج
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  className="px-8 py-3 rounded-[1.2rem] bg-primary text-bg font-black text-base shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all"
                >
                  سجّل دخولك
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <MenuButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
          </div>
        </nav>
      </header>

      {/* ─── Mobile Offcanvas Sidebar + Backdrop ─── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <Motion.div
              key="backdrop"
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-110 bg-black/60 backdrop-blur-sm sm:hidden"
              aria-hidden="true"
            />

            {/* Sidebar Panel */}
            <Motion.aside
              key="sidebar"
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 bottom-0 z-120 w-full sm:w-72 flex flex-col
                         bg-black/85 backdrop-blur-2xl
                         border-l border-white/10
                         shadow-[-20px_0px_60px_rgba(0,0,0,0.6)]"
              role="dialog"
              aria-modal="true"
              aria-label="قائمة التنقل"
            >
              {/* Sidebar Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                <a
                  className="text-xl font-black text-white tracking-tighter"
                  href="#"
                >
                  film<span className="text-primary italic">O</span>
                </a>
                <Motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="إغلاق القائمة"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </Motion.button>
              </div>

              {/* Sidebar Nav Links */}
              <nav className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <Motion.div
                    key={link.name}
                    custom={i}
                    variants={linkItemVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      to={link.to}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-lg font-semibold transition-all duration-200
                        ${
                          link.to === CurrentLocation
                            ? "bg-primary/15 text-primary border border-primary/30"
                            : "text-white/70 hover:text-white hover:bg-white/8"
                        }`}
                    >
                      {link.to === CurrentLocation && (
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      )}
                      {link.name}
                    </Link>
                  </Motion.div>
                ))}
              </nav>

              {/* Sidebar Footer CTA */}
              <Motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { delay: 0.4, duration: 0.4 },
                }}
                className="px-4 py-6 border-t border-white/10"
              >
                {user && (
                  <div className="px-4 pb-2">
                    <NotificationBell />
                  </div>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full py-3.5 rounded-xl bg-primary text-black font-bold text-lg
                             shadow-lg shadow-primary/30 hover:shadow-primary/50
                             active:scale-95 transition-all duration-200"
                >
                  سجّل دخولك
                </button>
              </Motion.div>
            </Motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

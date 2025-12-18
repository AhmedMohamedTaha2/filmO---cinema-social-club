import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { fetchSearchThunk } from "../Features/movies/moviesSlice";

export default function LayoutContainer({ children }) {
  const dispatch = useDispatch();

  const { currentPage = 1, totalPages = 1 } = useSelector(
    (state) => state.movies.search
  );
  const searchTerm = useSelector((state) => state.movies.searchTerm);

  const [cursorSize, setCursorSize] = useState(5);

  useEffect(() => {
    const updateCursorSize = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setCursorSize(3);
      } else if (width < 1024) {
        setCursorSize(5);
      } else {
        setCursorSize(7);
      }
    };

    updateCursorSize();
    window.addEventListener("resize", updateCursorSize);

    return () => window.removeEventListener("resize", updateCursorSize);
  }, []);

  const pages = useMemo(() => {
    if (totalPages <= 1) return [];

    const size = Math.max(1, Math.min(cursorSize, totalPages));
    let start = Math.max(1, currentPage - Math.floor(size / 2));
    let end = start + size - 1;

    if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, end - size + 1);
    }

    const range = [];
    for (let page = start; page <= end; page += 1) {
      range.push(page);
    }
    return range;
  }, [currentPage, totalPages, cursorSize]);

  const handlePageChange = (target) => {
    if (!totalPages || !searchTerm) return;

    let nextPage = currentPage;

    if (target === "first") nextPage = 1;
    else if (target === "last") nextPage = totalPages;
    else if (target === "prev") nextPage = Math.max(1, currentPage - 1);
    else if (target === "next")
      nextPage = Math.min(totalPages, currentPage + 1);
    else if (typeof target === "number") nextPage = target;

    if (nextPage === currentPage) return;

    dispatch(fetchSearchThunk({ term: searchTerm, page: nextPage }));
  };

  return (
    <div className="w-full flex justify-center px-3 sm:px-4 lg:px-6 py-6 sm:py-8 overflow-x-hidden">
      <div className="w-full max-w-6xl flex flex-col items-stretch gap-6 sm:gap-8">
        <div className="min-h-[400px] sm:min-h-[500px] lg:min-h-[600px]">
          {children}
        </div>

        {totalPages > 1 && (
          <div className="w-full flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <motion.button
                onClick={() => handlePageChange("first")}
                disabled={currentPage === 1}
                className="px-3 sm:px-4 py-2 rounded-xl bg-slate-900/70 backdrop-blur-md border border-cyan-400/25 text-xs sm:text-sm text-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                whileHover={currentPage !== 1 ? { scale: 1.05 } : {}}
                whileTap={currentPage !== 1 ? { scale: 0.95 } : {}}
              >
                First
              </motion.button>

              <motion.button
                onClick={() => handlePageChange("prev")}
                disabled={currentPage === 1}
                className="px-3 sm:px-4 py-2 rounded-xl bg-slate-900/70 backdrop-blur-md border border-cyan-400/25 text-xs sm:text-sm text-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                whileHover={currentPage !== 1 ? { scale: 1.05 } : {}}
                whileTap={currentPage !== 1 ? { scale: 0.95 } : {}}
              >
                Previous
              </motion.button>

              <div className="flex items-center gap-1 sm:gap-2 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-slate-700/60 px-2 sm:px-3 py-1.5 sm:py-2">
                {pages.map((page) => (
                  <motion.button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                      page === currentPage
                        ? "bg-cyan-500 text-slate-900 shadow-lg shadow-cyan-500/40"
                        : "bg-slate-800/70 text-slate-200 hover:bg-slate-700/80"
                    }`}
                    whileHover={
                      page !== currentPage ? { scale: 1.05 } : { scale: 1.02 }
                    }
                    whileTap={{ scale: 0.95 }}
                  >
                    {page}
                  </motion.button>
                ))}
              </div>

              <motion.button
                onClick={() => handlePageChange("next")}
                disabled={currentPage >= totalPages}
                className="px-3 sm:px-4 py-2 rounded-xl bg-slate-900/70 backdrop-blur-md border border-cyan-400/25 text-xs sm:text-sm text-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                whileHover={currentPage < totalPages ? { scale: 1.05 } : {}}
                whileTap={currentPage < totalPages ? { scale: 0.95 } : {}}
              >
                Next
              </motion.button>

              <motion.button
                onClick={() => handlePageChange("last")}
                disabled={currentPage >= totalPages}
                className="px-3 sm:px-4 py-2 rounded-xl bg-slate-900/70 backdrop-blur-md border border-cyan-400/25 text-xs sm:text-sm text-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                whileHover={currentPage < totalPages ? { scale: 1.05 } : {}}
                whileTap={currentPage < totalPages ? { scale: 0.95 } : {}}
              >
                Last
              </motion.button>
            </div>

            <div className="px-4 py-1.5 rounded-xl bg-slate-900/60 backdrop-blur-md border border-slate-700/60 text-xs sm:text-sm text-slate-300">
              Page{" "}
              <span className="text-cyan-400 font-semibold">{currentPage}</span>{" "}
              of{" "}
              <span className="text-cyan-400 font-semibold">{totalPages}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

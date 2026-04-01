import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BasicPagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className = ""
}) {
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    if (onPageChange) onPageChange(page);
  };

  // Logic to show a window of pages
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const pages = getPageNumbers();

  if (totalPages <= 1) return null;

  return (
    <nav className={`flex items-center justify-center gap-x-2 py-10 ${className}`} aria-label="Pagination" dir="rtl">
      
      {/* Previous Button */}
      <button
        type="button"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="h-10 w-24 px-3 inline-flex justify-center items-center gap-x-1.5 text-sm font-bold rounded-xl bg-white/5 border border-white/10 text-white hover:bg-primary hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
      >
        <ChevronRight size={16} />
        <span>السابق</span>
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-x-1.5">
        {pages[0] > 1 && (
          <>
            <button
              onClick={() => handlePageChange(1)}
              className="h-10 w-10 flex justify-center items-center text-sm font-bold rounded-xl bg-white/5 border border-white/10 text-white hover:bg-emerald-500 transition-all"
            >
              1
            </button>
            {pages[0] > 2 && <span className="text-white/30 px-1">...</span>}
          </>
        )}

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => handlePageChange(page)}
            aria-current={currentPage === page ? "page" : undefined}
            className={`h-10 w-10 flex justify-center items-center text-sm font-bold rounded-xl transition-all border ${
              currentPage === page
                ? "bg-emerald-500 text-white border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                : "bg-white/5 text-white border-white/10 hover:bg-white/10"
            }`}
          >
            {page}
          </button>
        ))}

        {pages[pages.length - 1] < totalPages && (
          <>
            {pages[pages.length - 1] < totalPages - 1 && <span className="text-white/30 px-1">...</span>}
            <button
              onClick={() => handlePageChange(totalPages)}
              className="h-10 w-10 flex justify-center items-center text-sm font-bold rounded-xl bg-white/5 border border-white/10 text-white hover:bg-emerald-500 transition-all"
            >
              {totalPages}
            </button>
          </>
        )}
      </div>

      {/* Next Button */}
      <button
        type="button"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="h-10 w-24 px-3 inline-flex justify-center items-center gap-x-1.5 text-sm font-bold rounded-xl bg-white/5 border border-white/10 text-white hover:bg-primary hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
      >
        <span>التالي</span>
        <ChevronLeft size={16} />
      </button>
    </nav>
  );
}

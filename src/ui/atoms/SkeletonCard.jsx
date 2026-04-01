import React, { memo } from 'react';

const SkeletonCard = memo(() => {
  return (
    <div className="relative w-full aspect-[2/3] rounded-2xl overflow-hidden bg-surface border border-white/5 shadow-2xl animate-pulse">
      {/* 1. Poster Image Placeholder */}
      <div className="absolute inset-0 bg-slate-800" />
      
      {/* 2. Rating Badge Placeholder */}
      <div className="absolute top-3 right-3 z-20">
        <div className="w-12 h-7 bg-slate-700 rounded-xl" />
      </div>

      {/* 3. Movie Info Placeholder */}
      <div className="absolute bottom-0 inset-x-0 p-5 z-20">
        <div className="w-12 h-3 bg-slate-700 rounded-full mb-3" />
        <div className="w-3/4 h-6 bg-slate-700 rounded-lg mb-2" />
        <div className="w-1/2 h-4 bg-slate-800 rounded-md" />
      </div>

      {/* Shimmer Effect */}
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 animate-[shimmer_2s_infinite]" />

      <style>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
});

export default SkeletonCard;

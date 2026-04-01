import React from 'react';

const Skeleton = ({ className, variant = 'box' }) => {
  const baseClass = "bg-surface animate-pulse overflow-hidden relative";
  
  const variants = {
    box: "rounded-xl",
    circle: "rounded-full",
    text: "rounded-md h-4 w-full",
    h1: "rounded-lg h-10 w-3/4",
    card: "rounded-2xl aspect-[2/3] w-full"
  };

  return (
    <div className={`${baseClass} ${variants[variant]} ${className}`}>
      {/* Glare effect */}
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
    </div>
  );
};

export default Skeleton;

  import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { HOVER_SCALE } from './animations';

export default function PostMedia({ posterPath, title, onImageClick }) {
  const imageUrl = posterPath 
    ? `https://image.tmdb.org/t/p/w780${posterPath}` // Vertical poster
    : null;

  return (
    <div 
      className="relative w-full overflow-hidden bg-zinc-900 group cursor-pointer border-y border-zinc-900/50"
      // Square aspect ratio as requested ("more like a square")
      style={{ aspectRatio: '1 / 1' }}
      onClick={onImageClick}
    >
      {imageUrl ? (
        <motion.img
          src={imageUrl}
          alt={title}
          variants={HOVER_SCALE}
          initial="initial"
          whileHover="hover"
          className="w-full h-full object-cover object-top" // object-top focuses on faces/titles usually
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-zinc-600 font-mono text-sm">
          NO POSTER
        </div>
      )}
      
      {/* Subtle inner shadow for depth */}
      <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] pointer-events-none" />
    </div>
  );
}

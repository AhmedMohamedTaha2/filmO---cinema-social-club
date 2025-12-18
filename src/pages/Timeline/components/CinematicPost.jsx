import React from 'react';
import { motion } from 'framer-motion';
import { FADE_SLIDE_UP } from './animations';
import PostHeader from './PostHeader';
import PostMedia from './PostMedia';
import PostCaption from './PostCaption';

export default function CinematicPost({ activity, onMovieClick }) {
  if (!activity?.tmdb_id) return null;

  const { 
    tmdb_id, movie_title, poster_path, rating, review, created_at, friend, user_id 
  } = activity;

  // Add id to friend object for navigation
  const userWithId = { ...friend, id: user_id };

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={FADE_SLIDE_UP}
      className="mb-6 w-full mx-auto max-w-[480px] bg-black rounded-3xl overflow-hidden relative group border border-cyan-900/30 hover:border-cyan-400/80 transition-all duration-500 shadow-[0_0_0_1px_rgba(0,0,0,1)] hover:shadow-[0_0_50px_rgba(34,211,238,0.3)] border-2 border-white/60 flex flex-col" 
      // max-w-[480px] ensures compact vertical fit (~650px total height)
    >

      {/* Header */}
      <PostHeader user={userWithId} timestamp={created_at} />
      
      {/* Main Media */}
      <PostMedia 
        posterPath={poster_path} 
        title={movie_title}
        onImageClick={() => onMovieClick(tmdb_id)}
      />

      {/* Caption Area */}
      <PostCaption 
        title={movie_title} 
        review={review} 
        username={friend?.username || "Unknown"}
        rating={rating}
        userId={user_id}
      />
    </motion.article>
  );
}

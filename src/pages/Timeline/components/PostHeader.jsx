import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const getRelativeTime = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);
  
  if (diffInSeconds < 60) return "just now";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}h`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d`;
  
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export default function PostHeader({ user, timestamp }) {
  const navigate = useNavigate();
  const username = user?.username || "Unknown";
  const avatarUrl = user?.avatar_url;
  const initial = (user?.full_name?.[0] || username?.[0] || "?").toUpperCase();

  const handleUserClick = (e) => {
    e.stopPropagation();
    if (user?.id) {
      navigate(`/profile/${user.id}`);
    }
  };

  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-black border-b border-zinc-900/50">
      {/* Avatar */}
      <div 
        onClick={handleUserClick}
        className="w-8 h-8 rounded-full overflow-hidden bg-zinc-800 border border-zinc-700 cursor-pointer hover:border-white transition-colors"
      >
        {avatarUrl ? (
          <img 
            src={avatarUrl} 
            alt={username} 
            className="w-full h-full object-cover" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs font-bold text-white bg-gradient-to-br from-zinc-700 to-zinc-900">
            {initial}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col leading-none">
        <span 
          onClick={handleUserClick}
          className="text-xl font-bold text-white tracking-wide cursor-pointer hover:underline"
        >
          {username}
        </span>
        <span className="text-sm text-zinc-400 font-medium mt-1">
          {getRelativeTime(timestamp)} ago
        </span>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

export default function PostCaption({ title, review, username, rating, userId }) {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const hasLongReview = review && review.length > 150;

  const handleUserClick = (e) => {
    e.stopPropagation();
    if (userId) {
      navigate(`/profile/${userId}`);
    }
  };

  return (
    <div className="bg-black px-4 py-4"> 
      <div className="flex flex-col gap-2">
        {/* Rating Line */}
        <div className="text-lg text-zinc-300">
           <span 
             onClick={handleUserClick}
             className="font-bold text-white hover:underline cursor-pointer"
           >
             {username}
           </span>
           <span className="mx-1.5">rated</span>
           <span className="font-bold text-white italic">{title}</span>
           {rating > 0 && (
             <span className="inline-flex items-center gap-1.5 ml-2 text-yellow-500 font-bold text-2xl">
               {rating}/10 <FaStar className="text-lg mb-[2px]" />
             </span>
           )}
        </div>

        {/* Review */}
        {review && (
           <div className="relative mt-2">
             <p className={`text-zinc-200 font-light text-xl leading-relaxed ${!isExpanded ? 'line-clamp-3' : ''}`}>
               {review}
             </p>
             {hasLongReview && (
               <button 
                  onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
                  className="text-xs text-zinc-500 hover:text-white mt-1 font-medium transition-colors"
               >
                 {isExpanded ? 'Show less' : 'Read more'}
               </button>
             )}
           </div>
        )}
      </div>
    </div>
  );
}

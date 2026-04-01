import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Check, Loader2 } from 'lucide-react';

const RatingModal = ({ isOpen, onClose, onConfirm, movieTitle, moviePoster, initialRating = 0, initialReview = '' }) => {
    const [ratingValue, setRatingValue] = useState(initialRating);
    const [hoveredRating, setHoveredRating] = useState(0);
    const [reviewText, setReviewText] = useState(initialReview);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Reset state when modal opens
    useEffect(() => {
        if (isOpen) {
            setRatingValue(initialRating);
            setHoveredRating(0);
            setReviewText(initialReview);
            setIsSubmitting(false);
        }
    }, [isOpen, initialRating, initialReview]);

    if (!isOpen) return null;

    const handleConfirm = async () => {
        setIsSubmitting(true);
        try {
            await onConfirm(ratingValue, reviewText);
        } catch (error) {
            console.error('Error confirming rating:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div 
                    className="fixed inset-0 z-[300] flex items-center justify-center bg-[#020617]/80 backdrop-blur-md p-4 rtl" 
                    dir="rtl"
                >
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 25
                        }}
                        className="bg-[#0F172A] border border-[#1E293B] p-8 rounded-3xl w-full max-w-sm space-y-6 shadow-2xl"
                    >
                        {/* 1. Movie poster & title rendered from top to bottom */}
                        <div className="flex flex-col items-center gap-4">
                            {moviePoster && (
                                <img 
                                    src={moviePoster} 
                                    alt={movieTitle} 
                                    className="w-20 rounded-xl shadow-lg border border-[#1E293B]" 
                                />
                            )}
                            <h2 className="text-xl font-black text-white text-center">
                                {movieTitle || 'الفيلم'}
                            </h2>
                        </div>

                        {/* 2. Text Content */}
                        <h3 className="text-2xl font-black text-center text-white">كيف كان الفيلم؟</h3>
                        
                        {/* 3. 10 clickable stars - Hover fills left to hovered star */}
                        <div className="flex flex-col items-center pt-2">
                            <div 
                                className="flex justify-center gap-1" 
                                onMouseLeave={() => setHoveredRating(0)}
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(star => {
                                    const isFilled = (hoveredRating || ratingValue) >= star;
                                    return (
                                        <button 
                                            key={star} 
                                            onClick={() => setRatingValue(star)}
                                            onMouseEnter={() => setHoveredRating(star)}
                                            className={`transition-all hover:scale-110 ${isFilled ? 'text-[#FACC15]' : 'text-[#334155]'}`}
                                        >
                                            <Star className={`size-5 sm:size-6 ${isFilled ? 'fill-current' : ''}`} />
                                        </button>
                                    );
                                })}
                            </div>
                            <div className="text-center text-[#10B981] font-bold text-lg mt-4 h-6">
                                {ratingValue > 0 ? `${ratingValue} / 10` : ''}
                            </div>
                        </div>

                        {/* 4. Optional textarea */}
                        <textarea 
                            value={reviewText}
                            onChange={(e) => setReviewText(e.target.value)}
                            placeholder="شاركنا رأيك... (اختياري)"
                            className="w-full bg-[#020617]/50 border border-[#1E293B] rounded-xl p-4 text-sm min-h-[100px] outline-none focus:border-[#10B981] resize-none placeholder-[#64748B] text-white"
                            rows={3}
                        />

                        {/* 5. Two buttons */}
                        <div className="flex gap-3">
                            <button 
                                onClick={onClose}
                                disabled={isSubmitting}
                                className="flex-1 py-3 rounded-xl font-bold bg-[#0F172A] border border-[#1E293B] text-[#64748B] hover:text-white transition-colors disabled:opacity-50"
                            >
                                إلغاء
                            </button>
                            <button 
                                onClick={handleConfirm}
                                disabled={ratingValue === 0 || isSubmitting}
                                className="flex-1 py-3 rounded-xl font-bold bg-[#10B981] text-[#020617] hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? <Loader2 className="size-5 animate-spin" /> : <Check className="size-5" />}
                                {initialRating > 0 ? 'تحديث التقييم' : 'حفظ التقييم'}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default RatingModal;

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
    fetchGenres, 
    setActiveGenre, 
    fetchByGenre, 
    setCurrentPage,
    clearSearchResults 
} from '../../features/movies/moviesSlice';
import { selectGenres, selectActiveGenre } from '../../features/movies/moviesSlice';

// تعريف الـ Animation للأزرار (Stagger Effect)
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.05 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
};

const GenreFilter = () => {
    const dispatch = useDispatch();
    const genres = useSelector(selectGenres);
    const activeGenre = useSelector(selectActiveGenre);

    useEffect(() => {
        if (genres.length === 0) {
            dispatch(fetchGenres());
        }
    }, [dispatch, genres.length]);

    const handleGenreClick = (genreId) => {
        if (activeGenre === genreId) {
            dispatch(setActiveGenre(null));
            dispatch(clearSearchResults());
        } else {
            dispatch(setActiveGenre(genreId));
            dispatch(setCurrentPage(1));
            dispatch(fetchByGenre({ genreId, page: 1 }));
        }
    };

    return (
        // bg-bg لضمان استمرارية الخلفية + حذفنا الـ p-4 الخارجية
        <div className="w-full py-16 bg-bg overflow-hidden" dir="rtl">
            <div className="flex flex-col gap-6 md:gap-10 px-4 md:px-10">
                
                {/* العنوان مع أنيميشن بسيط */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className='text-white font-black text-2xl md:text-3xl lg:text-4xl tracking-tighter'
                >
                    تقدر تشوف
                    <span className='text-primary mx-3 inline-block transform -rotate-2'>الأفلام</span>
                    من كل نوع
                </motion.div>

                {/* حاوية الأزرار مع Stagger Animation */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className='w-full flex flex-nowrap md:flex-wrap items-center justify-start gap-2 md:gap-3 overflow-x-auto no-scrollbar pb-2 md:pb-0'
                >
                    {genres.map((genre) => (
                        <motion.button
                            key={genre.id}
                            variants={itemVariants}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleGenreClick(genre.id)}
                            className={`px-4 md:px-6 py-2 md:py-2.5 rounded-2xl text-xs md:text-sm font-bold whitespace-nowrap transition-all duration-300 border-2 ${
                                activeGenre === genre.id 
                                ? 'bg-primary border-primary text-bg shadow-[0_0_20px_rgba(16,185,129,0.4)]' 
                                : 'bg-surface/50 backdrop-blur-sm border-white/5 text-white/60 hover:border-primary/50 hover:text-white'
                            }`}
                        >
                            {genre.name}
                        </motion.button>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default GenreFilter;
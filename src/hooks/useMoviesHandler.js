// src/hooks/useMoviesHandler.js
import { useState, useEffect, useCallback } from 'react';
import { 
    searchMovies, 
    getTrendingMovies, 
    getGenresList, 
    getMoviesByGenre

} from '../services/tmdb'; // كل الدوال اللي لسه عاملها

export function useMoviesHandler() {
    // 📌 Global States
    const [searchTerm, setSearchTerm] = useState('');
    const [genres, setGenres] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // 📌 Data States (هنجمع كل البيانات اللي محتاجينها في مكان واحد)
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [searchResults, setSearchResults] = useState({ 
        movies: [], 
        totalPages: 0, 
        currentPage: 1 
    });
    const [genreMovies, setGenreMovies] = useState([]); // لسهولة الـ POC

    // 📌 Modal State
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    


    // 💡 جلب التصنيفات (بيتم مرة واحدة)
    useEffect(() => {
        const fetchGenres = async () => {
            try {
                const data = await getGenresList();
                setGenres(data);
            } catch (err) {
                console.error("Failed to load genres:", err);
                setError("فشل في تحميل التصنيفات.");
            }
        };
        fetchGenres();
    }, []); // 📌 Dependency Array فاضي عشان يتنفذ مرة واحدة


    // src/hooks/useMoviesHandler.js (تابع)

    // 💡 جلب الـ Trending Movies
    const fetchTrending = useCallback(async (page = 1) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await getTrendingMovies(page);
            setTrendingMovies(data.results || []);
        } catch (err) {
            setError(err.message);
            setTrendingMovies([]);
        } finally {
            setIsLoading(false);
        }
    }, []);
    
    // 📌 تنفذ الـ Trending في أول Load
    useEffect(() => {
        fetchTrending();
    }, [fetchTrending]); // هتشتغل مرة واحدة عشان fetchTrending هي useCallback

// src/hooks/useMoviesHandler.js (تابع)

    const fetchSearchResults = useCallback(async (term, page) => {
        if (!term) {
            setSearchResults({ movies: [], totalPages: 0, currentPage: 1 });
            return;
        }
        setIsLoading(true);
        setError(null);
        try {
            const data = await searchMovies(term, page);
            setSearchResults(prev => ({ 
                ...prev, 
                movies: data.results || [], 
                totalPages: data.total_pages || 0,
                currentPage: page
            }));
        } catch (err) {
            setError(err.message);
            setSearchResults({ movies: [], totalPages: 0, currentPage: 1 });
        } finally {
            setIsLoading(false);
        }
    }, []);


    // 📌 الـ Debouncing Logic
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (searchTerm) {
                // لما الـ Term يتغير، بنعمل بحث جديد من الصفحة 1
                fetchSearchResults(searchTerm, 1);
            }
        }, 500); // 500ms delay

        // Cleanup: بنوقف الـ Timer لو الـ Term اتغير بسرعة
        return () => clearTimeout(delayDebounceFn); 
    }, [searchTerm, fetchSearchResults]); 

    // 📌 Pagination Logic (جلب صفحة جديدة للبحث)
    const handlePageChange = useCallback((newPage) => {
        // [استنتاج] ممكن يكون في Check لو الصفحة الجديدة صالحة
        setSearchResults(prev => ({...prev, currentPage: newPage}));
        fetchSearchResults(searchTerm, newPage);
    }, [searchTerm, fetchSearchResults]);
    
    // ...

    return {
        // ... بنرجع كل الـ States والـ Setters هنا عشان الـ Components تستخدمها
        searchTerm, setSearchTerm,
        genres, isLoading, error,
        trendingMovies,
        searchResults, handlePageChange,
        selectedMovie, setSelectedMovie,
        isModalOpen, setIsModalOpen,
        fetchTrending, // لو هنحتاج نعمل Refresh للـ Trending
        // ...
    };
}
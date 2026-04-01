import axios from "axios";

const api_key = import.meta.env.VITE_TMDB_API_KEY;
const base_url = import.meta.env.VITE_TMDB_BASE_URL;

const MoviesCLient = axios.create({
    baseURL: base_url,
    params: {
        api_key: api_key,
        language: 'en-US'
    }
});

// 🛠️ Axios Interceptor for Error Handling (SOP Phase 1-2)
MoviesCLient.interceptors.response.use(
    (res) => res,
    (err) => {
        console.error("TMDB API Error:", err.response?.status, err.response?.data);
        return Promise.reject(err);
    }
);

// 🖼️ فانكشن الصور (تشتغل فوري مش محتاجة async)
const getImgUrl = (path, size = "w500") => {
    if (!path) return "https://via.placeholder.com/500x750?text=No+Poster"; 
    return `https://image.tmdb.org/t/p/${size}${path}`;
};

async function getTrending(page = 1) {
    try {
        const response = await MoviesCLient.get('/trending/movie/week', { params: { page } });
        if (response.status === 200) {
            return {
                results: response.data.results,
                total_pages: response.data.total_pages
            };
        } else {
            throw new Error('Failed to fetch trending movies');
        }
    } catch (error) {
        console.error("Error in getTrending:", error);
        return { results: [], total_pages: 0 };
    }
}

async function searchMovies(query, page = 1) {
    if (!query) return { results: [], total_pages: 0 };
    try {
        const response = await MoviesCLient.get('/search/movie', { params: { query, page } });
        if (response.status === 200) {
            console.log(response)
            return {
                results: response.data.results,
                total_pages: response.data.total_pages
            };
        } else {
            throw new Error('Failed to fetch movies');
        }
    } catch (error) {
        console.error("Error in searchMovies:", error);
        return { results: [], total_pages: 0 };
    }
}

async function getMovieDetails(id) {
    try {
        const response = await MoviesCLient.get(`/movie/${id}`, {
            params: { append_to_response: 'videos,credits' } // 💡 هتجيب التريلر والممثلين بالمرة
        });
        if (response.status === 200) {
            return response.data;
        } else {
            throw new Error('Failed to fetch movie details');
        }
    } catch (error) {
        console.error("Error in getMovieDetails:", error);
        return null;
    }
}

async function getByGenre(genreId, page = 1) {
    try {
        const response = await MoviesCLient.get('/discover/movie', { 
            params: { with_genres: genreId, page } 
        });
        if (response.status === 200) {
            return {
                results: response.data.results,
                total_pages: response.data.total_pages
            };
        } else {
            throw new Error('Failed to fetch movies by genre');
        }
    } catch (error) {
        console.error("Error in getByGenre:", error);
        return { results: [], total_pages: 0 };
    }
}

async function getGenres() {
    try {
        const response = await MoviesCLient.get('/genre/movie/list');
        if (response.status === 200) {
            return response.data.genres;
        } else {
            throw new Error('Failed to fetch genres');
        }
    } catch (error) {
        console.error("Error in getGenres:", error);
        return [];
    }
}

export default {
    getTrending,
    searchMovies,
    getMovieDetails,
    getGenres,
    getByGenre,
    getImgUrl
}
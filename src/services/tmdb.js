import axios from "axios";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
// const API_KEY = "76f76f38f2ea7d19f0c67052ffe6e415";
const BASE_URL = "https://api.themoviedb.org/3";

// **    ================================= Create an Axios instance with default settings  =================================
const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

// !  ================================= Function to search movies by term  =================================
export async function searchMovies(term, page = 1) {
  if (!term) return { results: [], total_pages: 0, total_results: 0 };
  try {
    const response = await tmdbApi.get("/search/movie", {
      params: {
        query: term,
        page: page,
      },
    });
    return response.data;
  } catch (error) {
    console.error("TMDB Search Error:", error);
    throw new Error(
      error.response?.data?.status_message || "فشل الاتصال بخدمة TMDB."
    );
  }
}

// !  ================================= Function to get movie details by TMDB ID  =================================
export async function getMovieDetails(tmdbId) {
  try {
    const response = await tmdbApi.get(`/movie/${tmdbId}`, {
      params: {
        append_to_response: "credits,videos",
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.status_message || "Failed to fetch movie details."
    );
  }
}

// !  ================================= Function to get trending movies =================================
export async function getTrendingMovies(page = 1) {
  try {
    const response = await tmdbApi.get("/trending/movie/day", {
      params: {
        language: "en-US",
        page: page,
      },
    });
    return response.data;
  } catch (error) {
    console.error("TMDB Trending Error:", error);
    throw new Error("فشل في جلب الأفلام الرائجة.");
  }
}

// !  ================================= Function to get genres =================================
export async function getGenresList() {
  try {
    const response = await tmdbApi.get("/genre/movie/list", {
      params: {
        language: "en-US",
      },
    });
    return response.data.genres;
  } catch (error) {
    console.error("TMDB Genres List Error:", error);
    throw new Error("فشل في جلب قائمة التصنيفات.");
  }
}

// !  ================================= Function to get movies by genre =================================
export async function getMoviesByGenre(genreId, page = 1) {
  if (!genreId) {
    throw new Error("يجب تحديد رقم تصنيف (Genre ID).");
  }

  try {
    const response = await tmdbApi.get("/discover/movie", {
      params: {
        with_genres: genreId,
        page: page,
        sort_by: "popularity.desc",
        language: "en-US",
        include_adult: false,
      },
    });
    return response.data;
  } catch (error) {
    console.error("TMDB Discover Error:", error);
    throw new Error("فشل في جلب الأفلام حسب التصنيف.");
  }
}

// ====================
export async function getRequestToken() {
  const response = await tmdbApi.get("/authentication/token/new");
  return response.data.request_token;
}

// !  ================================= Function to create Session ID =================================
export async function createSessionId(requestToken) {
  const response = await tmdbApi.post("/authentication/session/new", {
    request_token: requestToken,
  });
  return response.data.session_id;
}

// !  ================================= Function to get Account Details =================================
export async function getTmdbAccountDetails(sessionId) {
  const response = await tmdbApi.get("/account", {
    params: { session_id: sessionId },
  });
  return response.data;
}

// !  ================================= Function to get popular movies =================================
export async function getPopularMovies(page = 1) {
  try {
    const response = await tmdbApi.get("/movie/popular", {
      params: {
        language: "en-US",
        page: page,
      },
    });
    return response.data;
  } catch (error) {
    console.error("TMDB Popular Error:", error);
    throw new Error("Failed to fetch popular movies.");
  }
}

// !  ================================= Function to get top rated movies =================================
export async function getTopRatedMovies(page = 1) {
  try {
    const response = await tmdbApi.get("/movie/top_rated", {
      params: {
        language: "en-US",
        page: page,
      },
    });
    return response.data;
  } catch (error) {
    console.error("TMDB Top Rated Error:", error);
    throw new Error("Failed to fetch top rated movies.");
  }
}

// !  ================================= Function to get image URL =================================
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";
export function getImageUrl(path, size = "w500") {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

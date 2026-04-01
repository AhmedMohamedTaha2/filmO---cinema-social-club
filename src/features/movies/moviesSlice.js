import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";

import tmdbApi from "../../services/tmdbApi";

const initialState = {
  trending: [],
  trendingTotalPages: 0, 
  search: [],
  genres: [],
  activeGenre: null,
  currentMovie: null,
  searchQuery: "",
  currentPage: 1,
  totalPages: 0,
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

// --- Thunks ---
export const fetchTrending = createAsyncThunk('movies/fetchTrending', async (page = 1) => {
  return await tmdbApi.getTrending(page);
});

export const fetchSearch = createAsyncThunk('movies/fetchSearch', async ({ query, page = 1 }) => {
  return await tmdbApi.searchMovies(query, page); 
});

export const fetchByGenre = createAsyncThunk('movies/fetchByGenre', async ({ genreId, page = 1 }) => {
    return await tmdbApi.getByGenre(genreId, page);
});

export const fetchGenres = createAsyncThunk('movies/fetchGenres', async () => {
  return await tmdbApi.getGenres();
});

export const fetchMovieDetails = createAsyncThunk('movies/fetchMovieDetails', async (id) => {
  return await tmdbApi.getMovieDetails(id);
});

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setActiveGenre: (state, action) => {
      state.activeGenre = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    clearCurrentMovie: (state) => {
      state.currentMovie = null;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    clearSearchResults: (state) => {
      state.search = [];
      state.status = "idle";
      state.error = null;
      state.currentPage = 1;
      state.totalPages = 0;
    }
  },
  extraReducers: (builder) => {
    builder
      // --- Trending ---
      .addCase(fetchTrending.pending, (state) => { state.status = "loading"; })
      .addCase(fetchTrending.fulfilled, (state, action) => {
        state.status = "succeeded";
        if (action.meta.arg > 1) {
          state.trending = [...state.trending, ...action.payload.results];
        } else {
          state.trending = action.payload.results;
        }
        state.totalPages = action.payload.total_pages;
        state.currentPage = action.meta.arg;
      })
      .addCase(fetchTrending.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      
      // --- Search ---
      .addCase(fetchSearch.fulfilled, (state, action) => {
        state.search = action.payload.results;
        state.totalPages = action.payload.total_pages;
        state.currentPage = action.meta.arg.page;
        state.status = "succeeded";
      })
      .addCase(fetchSearch.pending, (state) => { 
        state.status = "loading"; 
        state.error = null;
      })
      .addCase(fetchSearch.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      
      // --- Genres ---
      .addCase(fetchGenres.fulfilled, (state, action) => {
        state.genres = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchGenres.pending, (state) => { state.status = "loading"; })
      .addCase(fetchGenres.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      
      // --- By Genre ---
      .addCase(fetchByGenre.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.search = action.payload.results;
        state.totalPages = action.payload.total_pages;
        state.currentPage = action.meta.arg.page;
      })
      .addCase(fetchByGenre.pending, (state) => { state.status = "loading"; })
      .addCase(fetchByGenre.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      
      // --- Movie Details ---
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.currentMovie = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchMovieDetails.pending, (state) => { state.status = "loading"; })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
  },
});

export const { setActiveGenre, clearCurrentMovie, setSearchQuery, clearSearchResults, setCurrentPage } = moviesSlice.actions;

// --- Selectors ---
export const selectAllMovies = (state) => state.movies;
export const selectTrending = (state) => state.movies.trending;
export const selectSearchResults = (state) => state.movies.search;
export const selectGenres = (state) => state.movies.genres;
export const selectActiveGenre = (state) => state.movies.activeGenre;
export const selectCurrentMovie = (state) => state.movies.currentMovie;
export const selectMovieStatus = (state) => state.movies.status;
export const selectMovieError = (state) => state.movies.error;
export const selectPagination = createSelector(
  [(state) => state.movies.currentPage, (state) => state.movies.totalPages],
  (currentPage, totalPages) => ({
    currentPage,
    totalPages
  })
);


export default moviesSlice.reducer;
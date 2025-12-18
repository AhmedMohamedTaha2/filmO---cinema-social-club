import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  searchMovies,
  getTrendingMovies,
  getMoviesByGenre,
} from "../../services/tmdb";

export const fetchTrendingThunk = createAsyncThunk(
  "movies/fetchTrending",
  async (page = 1, { rejectWithValue }) => {
    try {
      const data = await getTrendingMovies(page);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchSearchThunk = createAsyncThunk(
  "movies/fetchSearch",
  async ({ term, page } = {}, { rejectWithValue }) => {
    if (!term)
      return {
        results: [],
        total_pages: 0,
        total_results: 0,
        requestedPage: page || 1, // ⬅️ التأكد من تمرير الصفحة المطلوبة
      };
    try {
      const data = await searchMovies(term, page);
      return { ...data, requestedPage: page };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchMoviesByGenreThunk = createAsyncThunk(
  "movies/fetchMoviesByGenre",
  async ({ genreId, page = 1 }, { rejectWithValue }) => {
    try {
      const data = await getMoviesByGenre(genreId, page);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    searchTerm: "",
    trending: { movies: [], totalPages: 0, isLoading: false, error: null },
    search: {
      movies: [],
      totalPages: 0,
      currentPage: 1,
      isLoading: false,
      error: null,
    },
    discover: {
      movies: [],
      totalPages: 0,
      selectedGenreId: null,
      isLoading: false,
      error: null,
    },
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.search.currentPage = 1;
    },
    setSearchPage: (state, action) => {
      state.search.currentPage = action.payload;
    },
    setSelectedGenreId: (state, action) => {
      state.discover.selectedGenreId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTrendingThunk.pending, (state) => {
        state.trending.isLoading = true;
      })
      .addCase(fetchTrendingThunk.fulfilled, (state, action) => {
        state.trending.isLoading = false;
        state.trending.movies = action.payload.results;
        state.trending.totalPages = action.payload.total_pages;
      })
      .addCase(fetchTrendingThunk.rejected, (state, action) => {
        state.trending.isLoading = false;
        state.trending.error = action.payload;
      })
      .addCase(fetchSearchThunk.pending, (state) => {
        state.search.isLoading = true;
      })
      .addCase(fetchSearchThunk.fulfilled, (state, action) => {
        state.search.isLoading = false;
        state.search.movies = action.payload.results;
        state.search.totalPages = action.payload.total_pages;
        if (action.payload.requestedPage) {
          state.search.currentPage = action.payload.requestedPage;
        }
      })
      .addCase(fetchSearchThunk.rejected, (state, action) => {
        state.search.isLoading = false;
        state.search.error = action.payload;
      })
      .addCase(fetchMoviesByGenreThunk.pending, (state) => {
        state.discover.isLoading = true;
      })
      .addCase(fetchMoviesByGenreThunk.fulfilled, (state, action) => {
        state.discover.isLoading = false;
        state.discover.movies = action.payload.results;
        state.discover.totalPages = action.payload.total_pages;
      })
      .addCase(fetchMoviesByGenreThunk.rejected, (state, action) => {
        state.discover.isLoading = false;
        state.discover.error = action.payload;
      });
  },
});

export const { setSearchTerm, setSearchPage, setSelectedGenreId } =
  moviesSlice.actions;
export default moviesSlice.reducer;

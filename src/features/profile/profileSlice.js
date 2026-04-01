  import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
  import * as moviesService from '../../services/moviesService';
  import { supabase } from '../../services/supabaseClient';

  const initialState = {
    watched: [],
    watchlist: [],
    liked: [],
    activities: [],
    stats: {
      totalWatched: 0,
      totalWatchTime: 0,
      favoriteGenre: null,
      avgRating: 0,
    },
    status: 'idle',
    error: null,
  };

  export const fetchUserProfileData = createAsyncThunk('profile/fetchAll', async (userId) => {
    const [watched, watchlist, liked, activities] = await Promise.all([
      moviesService.getWatched(userId),
      moviesService.getWatchlist(userId),
      moviesService.getLiked(userId),
      // For personal activity, we might need a specific service call or filter getActivities
      supabase.from('activities').select('*').eq('user_id', userId).order('created_at', { ascending: false })
    ]);

    return { 
      watched, 
      watchlist, 
      liked, 
      activities: activities.data || [] 
    };
  });

  export const addWatchedMovie = createAsyncThunk('profile/addWatched', async ({ userId, movieData, rating = 0 }) => {
    const data = await moviesService.addWatchedMovie(userId, movieData, rating);
    return data;
  });

  export const addToWatchlist = createAsyncThunk('profile/addToWatchlist', async ({ userId, movieData }) => {
    const data = await moviesService.addToWatchlist(userId, movieData);
    return data;
  });

  export const removeFromWatchlist = createAsyncThunk('profile/removeFromWatchlist', async ({ userId, movieId }) => {
    await moviesService.removeFromWatchlist(userId, movieId);
    return movieId;
  });

  export const removeWatchedMovie = createAsyncThunk(
    'profile/removeWatched',
    async ({ userId, movieId }) => {
      await moviesService.removeWatchedMovie(userId, movieId)
      return movieId
    }
  )

  export const removeLikedMovie = createAsyncThunk(
    'profile/removeLiked', 
    async ({ userId, movieId }) => {
      await moviesService.removeLiked(userId, movieId)
      return movieId
    }
  )


  const calculateStats = (watched) => {
    if (!watched || watched.length === 0) return initialState.stats;
    
    const totalWatched = watched.length;
    // Assume runtime is stored in the entry. If not, this defaults to 0.
    const totalWatchTime = watched.reduce((acc, movie) => acc + (movie.runtime || 0), 0);
    
    const ratings = watched.filter(m => m.rating).map(m => m.rating);
    const avgRating = ratings.length > 0 
      ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)
      : 0;

    // Calculate favorite genre
    const genreCounts = {};
    watched.forEach(movie => {
      // Handling both array and comma-separated string if applicable
      const genres = Array.isArray(movie.genres) ? movie.genres : [];
      genres.forEach(g => {
        genreCounts[g.name] = (genreCounts[g.name] || 0) + 1;
      });
    });

    const sortedGenres = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]);
    const favoriteGenre = sortedGenres.length > 0 ? sortedGenres[0][0] : 'غير معروف';

    return {
      totalWatched,
      totalWatchTime,
      avgRating,
      favoriteGenre,
    };
  };

  const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
      updateStats: (state) => {
        state.stats = calculateStats(state.watched);
      }
    },
    extraReducers: (builder) => {
      builder
        .addCase(fetchUserProfileData.pending, (state) => { state.status = 'loading'; })
        .addCase(fetchUserProfileData.fulfilled, (state, action) => {
          state.watched = action.payload.watched;
          state.watchlist = action.payload.watchlist;
          state.liked = action.payload.liked;
          state.activities = action.payload.activities;
          state.stats = calculateStats(action.payload.watched);
          state.status = 'succeeded';
        })
        .addCase(fetchUserProfileData.rejected, (state, action) => {
          state.status = 'failed';
          state.error = action.error.message;
        })
        .addCase(addWatchedMovie.fulfilled, (state, action) => {
          if (action.payload) {
            const newEntry = action.payload[0] || action.payload;
            const existingIndex = state.watched.findIndex(
              m => m.movie_id === newEntry.movie_id
            );
            if (existingIndex >= 0) {
              // Update existing entry
              state.watched[existingIndex] = newEntry;
            } else {
              // Add new entry
              state.watched.unshift(newEntry);
            }
            // Remove from watchlist if present
            state.watchlist = state.watchlist.filter(m => m.movie_id !== newEntry.movie_id);
            state.stats = calculateStats(state.watched);
          }
        })
        .addCase(addToWatchlist.fulfilled, (state, action) => {
          if (action.payload) {
            const newEntry = action.payload[0] || action.payload;
            const exists = state.watchlist.some(m => m.movie_id === newEntry.movie_id);
            if (!exists) {
              state.watchlist.unshift(newEntry);
            }
          }
        })
        .addCase(removeFromWatchlist.fulfilled, (state, action) => {
          state.watchlist = state.watchlist.filter(m => m.movie_id !== action.payload);
        })
        .addCase(removeWatchedMovie.fulfilled, (state, action) => {
          state.watched = state.watched.filter(m => m.movie_id !== action.payload)
          state.stats = calculateStats(state.watched)
        })
        .addCase(removeLikedMovie.fulfilled, (state, action) => {
          state.liked = state.liked.filter(m => m.movie_id !== action.payload)
        });
    },

  });

  export const { updateStats } = profileSlice.actions;
  export default profileSlice.reducer;

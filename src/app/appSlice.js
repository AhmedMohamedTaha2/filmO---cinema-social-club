// src/features/app/appSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// [استنتاج]: تم تعديل مسار getGenresList, getMovieDetails ليتوافق مع التركيب المعتاد
import { getGenresList, getMovieDetails } from "../services/tmdb";

// 📌 1. Thunk to fetch the list of movie genres
export const fetchGenresThunk = createAsyncThunk(
  "app/fetchGenres",
  async (_, { rejectWithValue }) => {
    try {
      const genres = await getGenresList();
      return genres;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 📌 2. Thunk to fetch detailed information for a specific movie (for the modal)
export const fetchMovieDetailThunk = createAsyncThunk(
  // ✅ تم تسمية الـ Thunk
  "app/fetchMovieDetail",
  async (tmdbId, { rejectWithValue }) => {
    try {
      const details = await getMovieDetails(tmdbId);
      return details;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const appSlice = createSlice({
  name: "app",
  initialState: {
    genres: [],
    // Modal States
    isModalOpen: false,
    selectedMovieId: null, // ✅ جديد: لتسجيل ID الفيلم المطلوب
    selectedMovieDetails: null,
    // Global States
    isLoading: false, // 💡 يفضل تسميتها detailsLoading عشان تكون أوضح
    error: null,
  },
  reducers: {
    // ✅ Reducer لفتح الـ Modal وتسجيل الـ ID
    openModalWithId: (state, action) => {
      state.selectedMovieId = action.payload; // يسجل الـ ID اللي جاي من الـ Click
      state.isModalOpen = true;
      // بنصفر الـ details القديمة وبنبدأ Loading
      state.selectedMovieDetails = null;
    },
    // ✅ Reducer لإغلاق الـ Modal
    closeModal: (state) => {
      state.isModalOpen = false;
      state.selectedMovieId = null; // ✅ تصفير الـ ID عند الإغلاق
      state.selectedMovieDetails = null; // Clear data upon closing
    },
    setGlobalError: (state, action) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // 📌 Handling Genre fetching
      .addCase(fetchGenresThunk.fulfilled, (state, action) => {
        state.genres = action.payload;
      })
      .addCase(fetchGenresThunk.rejected, (state, action) => {
        state.error = action.payload;
      })
      // 📌 Handling Movie Details fetching
      .addCase(fetchMovieDetailThunk.pending, (state) => {
        state.isLoading = true;
        state.selectedMovieDetails = null;
      })
      .addCase(fetchMovieDetailThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedMovieDetails = action.payload;
        // ❌ تم حذف فتح الـ Modal من هنا: الـ Modal بيفتح بالـ Reducer openModalWithId
      })
      .addCase(fetchMovieDetailThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

// ✅ التصدير متحدث
export const { openModalWithId, closeModal, setGlobalError } = appSlice.actions;
export default appSlice.reducer;

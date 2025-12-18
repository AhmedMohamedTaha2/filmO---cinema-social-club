import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { supabase } from "../../services/supabaseClient";

// 📌 ثنك التسجيل (Sign Up)
export const signUpThunk = createAsyncThunk(
  "auth/signUp",
  async ({ email, password, username }, { rejectWithValue }) => {
    try {
      // 1. إنشاء الحساب في Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      });
      if (authError) throw authError;

      // 2. إنشاء البروفايل في جدول profiles
      const { error: profileError } = await supabase
        .from("profiles")
        .insert([{ id: authData.user.id, username, full_name: username }]);
      if (profileError) throw profileError;

      return { user: authData.user, username };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 📌 ثنك تسجيل الدخول (Sign In)
export const signInThunk = createAsyncThunk(
  "auth/signIn",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;

      // جلب الـ username من جدول profiles
      const { data: profile } = await supabase
        .from("profiles")
        .select("username")
        .eq("id", data.user.id)
        .single();

      return { user: data.user, username: profile?.username };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// 📌 التحقق من جلسة المستخدم الحالية
export const checkAuthSession = createAsyncThunk(
  "auth/checkSession",
  async (_, { rejectWithValue }) => {
    try {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();
      if (error) throw error;

      // لا توجد جلسة حالية
      if (!session?.user) return null;

      // جلب اسم المستخدم من profiles
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("username")
        .eq("id", session.user.id)
        .single();
      if (profileError) throw profileError;

      return { user: session.user, username: profile?.username };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: JSON.parse(localStorage.getItem("user")) || null,
    username: localStorage.getItem("username") || null,
    isAuthenticated: !!localStorage.getItem("user"),
    isCheckingAuth: true,
    isLoading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      supabase.auth.signOut();
      localStorage.clear();
      state.user = null;
      state.username = null;
      state.isAuthenticated = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signUpThunk.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(signUpThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.username = action.payload.username;
        localStorage.setItem("user", JSON.stringify(action.payload.user));
        localStorage.setItem("username", action.payload.username);
      })
      .addCase(signUpThunk.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      .addCase(signInThunk.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(signInThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.username = action.payload.username;
        localStorage.setItem("user", JSON.stringify(action.payload.user));
        localStorage.setItem("username", action.payload.username);
      })
      .addCase(signInThunk.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      .addCase(checkAuthSession.pending, (state) => {
        state.isCheckingAuth = true;
        state.error = null;
      })
      .addCase(checkAuthSession.fulfilled, (state, action) => {
        state.isCheckingAuth = false;
        if (action.payload) {
          state.isAuthenticated = true;
          state.user = action.payload.user;
          state.username = action.payload.username;
          localStorage.setItem("user", JSON.stringify(action.payload.user));
          localStorage.setItem("username", action.payload.username || "");
        } else {
          state.isAuthenticated = false;
          state.user = null;
          state.username = null;
          localStorage.removeItem("user");
          localStorage.removeItem("username");
        }
      })
      .addCase(checkAuthSession.rejected, (state, action) => {
        state.isCheckingAuth = false;
        state.isAuthenticated = false;
        state.user = null;
        state.username = null;
        state.error = action.payload;
        localStorage.removeItem("user");
        localStorage.removeItem("username");
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
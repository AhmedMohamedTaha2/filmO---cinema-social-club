import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as authService from '../../services/authService';

const initialState = {
  user: null,
  session: null,
  status: 'idle',
  error: null,
  initializing: true,
  
};

export const loginUser = createAsyncThunk('auth/login', async ({ email, password }) => {
  return await authService.signIn(email, password);
});


export const registerUser = createAsyncThunk('auth/register', async ({ email, password, username }) => {
  return await authService.signUp(email, password, username);
});

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await authService.signOut();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload?.user ?? null;  
      state.session = action.payload?.session ?? null;
      state.status = action.payload?.user ? 'succeeded' : 'idle';
      state.initializing = false;
    },
    clearAuth: (state) => {
      state.user = null;
      state.session = null;
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => { state.status = 'loading'; })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.session = action.payload.session;
        state.status = 'succeeded';
         state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(registerUser.pending, (state) => { state.status = 'loading'; })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.session = action.payload.session;
        state.status = 'succeeded';
         state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
        state.user = null;
        state.session = null;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.session = null;
        state.status = 'idle';
      });
  },
});

export const { setUser, clearAuth } = authSlice.actions;
export default authSlice.reducer;

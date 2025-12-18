import { configureStore } from "@reduxjs/toolkit";
import appReducer from "../appSlice";
import moviesReducer from "../../Features/movies/moviesSlice";
import authReducer from "../../Features/Auth/AuthSlice";
import profileReducer from "../../Features/Profile/ProfileSlice";
import notificationReducer from "../../Features/notifications/NotificationSlice";

export const store = configureStore({
  reducer: {
    app: appReducer, // Handles global state (genres, modal, error)
    movies: moviesReducer, // Handles all movie lists (trending, search, discover)
    auth: authReducer, // Handles user authentication state
    profile: profileReducer, // Handles user profile, friends, and settings
    notifications: notificationReducer, // Handles notifications
  },
});

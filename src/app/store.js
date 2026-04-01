import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "../features/movies/moviesSlice";
import authReducer from "../features/auth/authSlice";
import socialReducer from "../features/social/socialSlice";
import profileReducer from "../features/profile/profileSlice";

const store = configureStore({
    reducer: {
        movies: moviesReducer,
        auth: authReducer,
        social: socialReducer,
        profile: profileReducer,
    },
});

export default store;

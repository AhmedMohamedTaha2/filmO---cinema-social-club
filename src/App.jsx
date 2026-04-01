import React, { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { router } from "./router/AppRouter";
import { onAuthStateChange } from "./services/authService";
import { setUser } from "./features/auth/authSlice";
import { Toaster } from "react-hot-toast";
import {
  fetchFriends,
  fetchNotifications,
  fetchPendingRequests,
} from "./features/social/socialSlice";
import { useRealtimeFeed, useRealtimeNotifications } from "./hooks/useRealtime";

const App = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    const {
      data: { subscription },
    } = onAuthStateChange((_event, session) => {
      dispatch(setUser({ user: session?.user, session }));
    });

    return () => subscription.unsubscribe();
  }, [dispatch]);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchFriends(user.id));
      dispatch(fetchNotifications(user.id));
      dispatch(fetchPendingRequests(user.id));
    }
  }, [user?.id, dispatch]);

  useRealtimeFeed();
  useRealtimeNotifications();

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <RouterProvider router={router} />
    </>
  );
};

export default App;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { supabase } from "../../services/supabaseClient";

export const fetchNotificationsThunk = createAsyncThunk(
  "notifications/fetchNotifications",
  async (_, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return [];

      // Fetch notifications where user_id (receiver) equals current user
      const { data: notifications, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      if (!notifications || notifications.length === 0) return [];

      // Fetch sender usernames for all unique sender_ids
      const senderIds = [
        ...new Set(notifications.map((n) => n.sender_id).filter(Boolean)),
      ];

      if (senderIds.length > 0) {
        const { data: profiles } = await supabase
          .from("profiles")
          .select("id, username")
          .in("id", senderIds);

        // Create a map of sender_id -> username
        const senderMap = {};
        profiles?.forEach((p) => {
          senderMap[p.id] = p.username;
        });

        // Fetch poster_path from watched_movies for each notification's movie_id
        const movieIds = notifications
          .map((n) => n.movie_id)
          .filter(Boolean)
          .map(String); // Normalize to strings for comparison
        
        let posterMap = {};
        if (movieIds.length > 0) {
          const { data: watchedMovies } = await supabase
            .from("watched_movies")
            .select("tmdb_id, poster_path")
            .in("tmdb_id", movieIds);
          
          watchedMovies?.forEach((m) => {
            const key = String(m.tmdb_id);
            if (!posterMap[key] && m.poster_path) {
              posterMap[key] = m.poster_path;
            }
          });
        }

        // Attach username and poster_path to each notification
        return notifications.map((n) => ({
          ...n,
          sender_username: senderMap[n.sender_id] || null,
          poster_path: n.poster_path || posterMap[String(n.movie_id)] || null,
        }));
      }

      return notifications;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Mark a single notification as read
export const markNotificationReadThunk = createAsyncThunk(
  "notifications/markRead",
  async (notificationId, { rejectWithValue }) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Login required");

      const { error } = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("id", notificationId)
        .eq("user_id", user.id);

      if (error) throw error;
      return notificationId;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Mark ALL notifications as read
export const markAllNotificationsReadThunk = createAsyncThunk(
  "notifications/markAllRead",
  async (_, { rejectWithValue }) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Login required");

      const { error } = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("user_id", user.id)
        .eq("is_read", false);

      if (error) throw error;
      return true;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const notificationSlice = createSlice({
  name: "notifications",
  initialState: {
    notifications: [],
    unreadCount: 0,
    isLoading: false,
  },
  reducers: {
    addNotification: (state, action) => {
      // Use notificationId from payload if available (from DB), otherwise generate one
      const notificationId = action.payload.notificationId || Date.now();

      // Check if notification already exists (prevent duplicates)
      const exists = state.notifications.some(
        (n) =>
          n.id === notificationId ||
          (n.movieId === action.payload.movieId &&
            n.friendId === action.payload.friendId &&
            n.type === action.payload.type)
      );

      if (exists) return;

      const notification = {
        id: notificationId,
        ...action.payload,
        read: false,
        timestamp: action.payload.timestamp || new Date().toISOString(),
      };
      state.notifications.unshift(notification);
      // Sort by timestamp descending (newest first)
      state.notifications.sort(
        (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
      );
      state.unreadCount += 1;
    },
    // Optimistic updates (can be called before thunk)
    markAsRead: (state, action) => {
      const notification = state.notifications.find(
        (n) => n.id === action.payload
      );
      if (notification && !notification.read) {
        notification.read = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllAsRead: (state) => {
      state.notifications.forEach((n) => {
        if (!n.read) {
          n.read = true;
        }
      });
      state.unreadCount = 0;
    },
    removeNotification: (state, action) => {
      const notification = state.notifications.find(
        (n) => n.id === action.payload
      );
      if (notification && !notification.read) {
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
      state.notifications = state.notifications.filter(
        (n) => n.id !== action.payload
      );
    },
    clearAllNotifications: (state) => {
      state.notifications = [];
      state.unreadCount = 0;
    },
    setNotifications: (state, action) => {
      state.notifications = action.payload;
      state.unreadCount = action.payload.filter((n) => !n.read).length;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotificationsThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchNotificationsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        // Convert DB notifications to app format
        const formatted = action.payload.map((n) => {
          const senderUsername = n.sender_username || "A friend";
          return {
            id: n.id,
            type: n.type,
            title:
              n.type === "movie_recommendation"
                ? "Movie Recommendation"
                : "Notification",
            message: n.movie_title
              ? `${senderUsername} recommended "${n.movie_title}"`
              : "New notification",
            movieId: n.movie_id,
            friendId: n.sender_id,
            notificationId: n.id,
            poster_path: n.poster_path || null,
            timestamp: n.created_at || new Date().toISOString(),
            read: n.is_read || false, // Use is_read from DB
          };
        });
        state.notifications = formatted;
        state.unreadCount = formatted.filter(n => !n.read).length;
      })
      .addCase(fetchNotificationsThunk.rejected, (state) => {
        state.isLoading = false;
      })
      // Handle markNotificationReadThunk
      .addCase(markNotificationReadThunk.fulfilled, (state, action) => {
        const notification = state.notifications.find(n => n.id === action.payload);
        if (notification && !notification.read) {
          notification.read = true;
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }
      })
      // Handle markAllNotificationsReadThunk
      .addCase(markAllNotificationsReadThunk.fulfilled, (state) => {
        state.notifications.forEach(n => n.read = true);
        state.unreadCount = 0;
      });
  },
});

export const {
  addNotification,
  markAsRead,
  markAllAsRead,
  removeNotification,
  clearAllNotifications,
} = notificationSlice.actions;

export default notificationSlice.reducer;

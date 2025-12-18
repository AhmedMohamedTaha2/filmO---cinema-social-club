import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { supabase } from "../../services/supabaseClient";

// --- 1. أفلام المستخدم ---

export const fetchWatchedMoviesThunk = createAsyncThunk(
  "profile/fetchWatchedMovies",
  async (_, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return [];
      const { data, error } = await supabase
        .from("watched_movies")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchWatchlistThunk = createAsyncThunk(
  "profile/fetchWatchlist",
  async (_, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return [];
      const { data, error } = await supabase
        .from("watchlist")
        .select("*")
        .eq("user_id", user.id);
      if (error) throw error;
      return data || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// --- New structure: separate tables for watchlist and watched_movies ---
export const addToWatchlistThunk = createAsyncThunk(
  "profile/addToWatchlist",
  async ({ tmdb_id, movie_title, poster_path }, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Login required");

      const normalizedTmdbId = String(tmdb_id);
      const safeTitle =
        movie_title && movie_title.trim().length > 0
          ? movie_title
          : "Unknown Title";
      const safePoster = poster_path || "";

      // Prevent adding if already watched
      const { data: alreadyWatched } = await supabase
        .from("watched_movies")
        .select("id")
        .eq("user_id", user.id)
        .eq("tmdb_id", normalizedTmdbId)
        .maybeSingle();

      if (alreadyWatched) {
        throw new Error("This movie is already marked as watched.");
      }

      const { data, error } = await supabase
        .from("watchlist")
        .upsert(
          {
            user_id: user.id,
            tmdb_id: normalizedTmdbId,
            movie_title: safeTitle,
            poster_path: safePoster,
          },
          { onConflict: "user_id,tmdb_id" }
        )
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const markAsWatchedThunk = createAsyncThunk(
  "profile/markAsWatched",
  async (
    { tmdb_id, movie_title, poster_path, rating = null, review = null },
    { rejectWithValue }
  ) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Login required");

      const normalizedTmdbId = String(tmdb_id);
      const safeTitle =
        movie_title && movie_title.trim().length > 0
          ? movie_title
          : "Unknown Title";
      const safePoster = poster_path || "";

      // Upsert into watched_movies
      const { data: watchedData, error: watchedError } = await supabase
        .from("watched_movies")
        .upsert(
          {
            user_id: user.id,
            tmdb_id: normalizedTmdbId,
            movie_title: safeTitle,
            poster_path: safePoster,
            rating,
            review,
          },
          { onConflict: "user_id,tmdb_id" }
        )
        .select()
        .single();

      if (watchedError) throw watchedError;

      // Remove from watchlist if exists
      await supabase
        .from("watchlist")
        .delete()
        .eq("user_id", user.id)
        .eq("tmdb_id", normalizedTmdbId);

      return { watched: watchedData, removedTmdbId: normalizedTmdbId };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const removeFromWatchlistThunk = createAsyncThunk(
  "profile/removeFromWatchlist",
  async (tmdb_id, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Login required");

      const normalizedTmdbId = String(tmdb_id);

      const { error } = await supabase
        .from("watchlist")
        .delete()
        .eq("user_id", user.id)
        .eq("tmdb_id", normalizedTmdbId);

      if (error) throw error;
      return normalizedTmdbId;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const removeFromWatchedThunk = createAsyncThunk(
  "profile/removeFromWatched",
  async (tmdb_id, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Login required");

      const normalizedTmdbId = String(tmdb_id);

      const { error } = await supabase
        .from("watched_movies")
        .delete()
        .eq("user_id", user.id)
        .eq("tmdb_id", normalizedTmdbId);

      if (error) throw error;
      return normalizedTmdbId;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const upsertMovieInteractionThunk = createAsyncThunk(
  "profile/upsertMovieInteraction",
  async (payload, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Login required");

      // Normalize tmdb_id to string to avoid 400 errors
      const normalizedTmdbId = String(payload.tmdb_id);

      // Check for existing record
      const { data: existing } = await supabase
        .from("ratings")
        .select("*")
        .eq("user_id", user.id)
        .eq("tmdb_id", normalizedTmdbId)
        .maybeSingle();

      // Always ensure movie_title and poster_path are present
      // Priority: payload > existing > defaults
      const safeTitle =
        (payload.movie_title && payload.movie_title.trim().length > 0) ||
        (existing?.movie_title && existing.movie_title.trim().length > 0)
          ? payload.movie_title || existing.movie_title
          : "Unknown Title";

      const safePoster = payload.poster_path || existing?.poster_path || "";

      // Build final payload - always include all required fields
      const finalPayload = {
        user_id: user.id, // Always from auth.user.id
        tmdb_id: normalizedTmdbId, // Always String
        movie_title: safeTitle, // Always included
        poster_path: safePoster, // Always included
        rating:
          payload.rating !== undefined
            ? payload.rating
            : existing?.rating ?? null,
        review:
          payload.review !== undefined
            ? payload.review
            : existing?.review ?? null,
        is_watched:
          payload.is_watched !== undefined
            ? Boolean(payload.is_watched)
            : existing?.is_watched
            ? Boolean(existing.is_watched)
            : false,
        is_watchlist:
          payload.is_watchlist !== undefined
            ? Boolean(payload.is_watchlist)
            : existing?.is_watchlist
            ? Boolean(existing.is_watchlist)
            : false,
      };

      // Use upsert with conflict resolution on user_id,tmdb_id
      const { data, error } = await supabase
        .from("ratings")
        .upsert(finalPayload, { onConflict: "user_id,tmdb_id" })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteInteractionThunk = createAsyncThunk(
  "profile/deleteInteraction",
  async (tmdb_id, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const { error } = await supabase
        .from("ratings")
        .delete()
        .eq("user_id", user.id)
        .eq("tmdb_id", tmdb_id);
      if (error) throw error;
      return tmdb_id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const removeFriendThunk = createAsyncThunk(
  "profile/removeFriend",
  async (friendId, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Login required");

      const { error } = await supabase
        .from("friends")
        .delete()
        .or(
          `and(sender_id.eq.${user.id},receiver_id.eq.${friendId}),and(sender_id.eq.${friendId},receiver_id.eq.${user.id})`
        );

      if (error) throw error;
      return friendId;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const sendMovieRecommendationThunk = createAsyncThunk(
  "profile/sendMovieRecommendation",
  async ({ tmdb_id, movie_title, receiver_id, poster_path }, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Login required");

      // Get poster_path from watched_movies if not provided
      let finalPosterPath = poster_path;
      if (!finalPosterPath) {
        const { data: watchedMovie } = await supabase
          .from("watched_movies")
          .select("poster_path")
          .eq("user_id", user.id)
          .eq("tmdb_id", String(tmdb_id))
          .maybeSingle();
        
        finalPosterPath = watchedMovie?.poster_path || null;
      }

      const payload = {
        type: "movie_recommendation",
        movie_id: String(tmdb_id),
        sender_id: user.id,
        user_id: receiver_id, // receiver stored as user_id per schema
        movie_title: movie_title || "Unknown Title",
        poster_path: finalPosterPath,
      };

      const { data, error } = await supabase
        .from("notifications")
        .insert([payload])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// --- 2. الأصدقاء والبحث ---

export const searchUsersByUsernameThunk = createAsyncThunk(
  "profile/searchUsers",
  async (query, { rejectWithValue }) => {
    try {
      if (!query || query.trim().length < 2) return [];
      
      const {
        data: { user },
      } = await supabase.auth.getUser();
      
      if (!user?.id) {
        return rejectWithValue("User not authenticated");
      }

      const searchTerm = query.trim();
      
      // Search by both username and full_name, exclude current user
      const { data, error } = await supabase
        .from("profiles")
        .select("id, username, full_name, avatar_url")
        .or(`username.ilike.%${searchTerm}%,full_name.ilike.%${searchTerm}%`)
        .neq("id", user.id)
        .limit(20);
        
      if (error) throw error;
      return data || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addFriendThunk = createAsyncThunk(
  "profile/addFriend",
  async (friendId, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      
      if (!user?.id) {
        return rejectWithValue("User not authenticated");
      }
      
      if (!friendId) {
        return rejectWithValue("Invalid friend ID");
      }

      // Check if friendship already exists
      const { data: existing } = await supabase
        .from("friends")
        .select("id, status")
        .or(`and(sender_id.eq.${user.id},receiver_id.eq.${friendId}),and(sender_id.eq.${friendId},receiver_id.eq.${user.id})`)
        .maybeSingle();

      if (existing) {
        if (existing.status === "accepted") {
          return rejectWithValue("You are already friends");
        } else if (existing.status === "pending") {
          return rejectWithValue("Friend request already sent");
        }
      }

      const { error } = await supabase
        .from("friends")
        .insert([
          { sender_id: user.id, receiver_id: friendId, status: "pending" },
        ]);
        
      if (error) throw error;
      return { friendId };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const acceptFriendRequest = createAsyncThunk(
  "profile/acceptFriend",
  async (requestId, { rejectWithValue }) => {
    try {
      const { data, error } = await supabase
        .from("friends")
        .update({ status: "accepted" })
        .eq("id", requestId)
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const rejectFriendRequest = createAsyncThunk(
  "profile/rejectFriend",
  async (requestId, { rejectWithValue }) => {
    try {
      const { error } = await supabase
        .from("friends")
        .delete()
        .eq("id", requestId);
      if (error) throw error;
      return requestId;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchFriendsList = createAsyncThunk(
  "profile/fetchFriends",
  async (userId, { rejectWithValue }) => {
    if (!userId) return [];
    try {
      const { data, error } = await supabase
        .from("friends")
        .select(
          `id, status, sender:profiles!friends_sender_id_fkey(*), receiver:profiles!friends_receiver_id_fkey(*)`
        )
        .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
        .eq("status", "accepted");
      if (error) throw error;
      return data.map((rel) =>
        rel.sender.id === userId ? rel.receiver : rel.sender
      );
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Fetch timeline activities from friends - Two-step fetch with pagination
export const fetchTimelineThunk = createAsyncThunk(
  "profile/fetchTimeline",
  async ({ page = 1, limit = 10 } = {}, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      
      if (!user?.id) return [];

      // STEP 1: Fetch all accepted friends (Bidirectional)
      const { data: friendsData, error: friendsError } = await supabase
        .from("friends")
        .select("sender_id, receiver_id")
        .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
        .eq("status", "accepted");

      if (friendsError) throw friendsError;

      // STEP 2: Extract Friend IDs (The Other Party)
      const friendIds = (friendsData || []).map(f => 
        f.sender_id === user.id ? f.receiver_id : f.sender_id
      );

      // STEP 3: Create target IDs list (Friends only – timeline is for social discovery)
      const targetIds = [...new Set(friendIds)];

      if (targetIds.length === 0) return [];

      // STEP 4: Query watched_movies with Simple JOIN
      const from = (page - 1) * limit;
      const to = from + limit - 1;

      const { data: activities, error: activitiesError } = await supabase
        .from("watched_movies")
        .select(`
          *,
          profiles(full_name, avatar_url, username)
        `)
        .in("user_id", targetIds)
        .order("created_at", { ascending: false })
        .range(from, to);

      if (activitiesError) throw activitiesError;

      // Transform data securely
      return activities.map(activity => ({
        id: activity.id,
        tmdb_id: activity.tmdb_id,
        movie_title: activity.movie_title || "Unknown",
        poster_path: activity.poster_path,
        rating: activity.rating,
        review: activity.review,
        created_at: activity.created_at,
        user_id: activity.user_id,
        // Flatten profile data for easier UI consumption
        friend: Array.isArray(activity.profiles) ? activity.profiles[0] : activity.profiles || {
          username: "Unknown",
          full_name: "Unknown",
          avatar_url: null
        }
      }));

    } catch (err) {
      console.error("Timeline fetch error:", err);
      return rejectWithValue(err.message);
    }
  }
);

export const fetchPendingRequests = createAsyncThunk(
  "profile/fetchPending",
  async (userId, { rejectWithValue }) => {
    if (!userId) return [];
    try {
      const { data, error } = await supabase
        .from("friends")
        .select(`
          id, 
          sender_id,
          sender:profiles!friends_sender_id_fkey(id, username, full_name, avatar_url)
        `)
        .eq("receiver_id", userId)
        .eq("status", "pending");
      if (error) throw error;
      // Transform data to include sender profile info
      return (data || []).map((req) => ({
        id: req.id,
        sender_id: req.sender_id,
        username: req.sender?.username || "Unknown",
        full_name: req.sender?.full_name || null,
        avatar_url: req.sender?.avatar_url || null,
        sender: req.sender,
      }));
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// --- 3. الإعدادات ---

export const fetchCurrentUserProfileThunk = createAsyncThunk(
  "profile/fetchCurrentUserProfile",
  async (_, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return null;
      
      const { data, error } = await supabase
        .from("profiles")
        .select("id, username, avatar_url, full_name")
        .eq("id", user.id)
        .single();
      
      if (error) throw error;
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateProfileInfoThunk = createAsyncThunk(
  "profile/updateInfo",
  async (payload, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const { data, error } = await supabase
        .from("profiles")
        .update(payload)
        .eq("id", user.id)
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateAvatarThunk = createAsyncThunk(
  "profile/updateAvatar",
  async ({ file, imageUrl }, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("User not authenticated");

      let avatarUrl = imageUrl;

      // If file is provided, upload it to Supabase Storage (if bucket exists)
      // Otherwise, just use the imageUrl directly
      if (file) {
        // For now, we'll use a data URL or the imageUrl
        // In production, you'd upload to Supabase Storage
        // This is a simplified version that uses imageUrl if provided
        if (!imageUrl) {
          // Create a local object URL for preview
          avatarUrl = URL.createObjectURL(file);
        }
      }

      if (!avatarUrl) {
        throw new Error("No avatar URL or file provided");
      }

      const { data, error } = await supabase
        .from("profiles")
        .update({ avatar_url: avatarUrl })
        .eq("id", user.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const changePasswordThunk = createAsyncThunk(
  "profile/changePassword",
  async ({ oldPassword, newPassword }, { rejectWithValue }) => {
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });
      if (error) throw error;
      return true;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchFriendRecommendationsThunk = createAsyncThunk(
  "profile/fetchFriendRecommendations",
  async (_, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return [];

      // Get user's friends
      const { data: friendsData, error: friendsError } = await supabase
        .from("friends")
        .select(`sender_id, receiver_id`)
        .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
        .eq("status", "accepted");

      if (friendsError) throw friendsError;
      if (!friendsData || friendsData.length === 0) return [];

      // Extract friend IDs
      const friendIds = friendsData.map((f) =>
        f.sender_id === user.id ? f.receiver_id : f.sender_id
      );

      // Get movies rated > 8/10 by friends
      const { data: recommendations, error: recError } = await supabase
        .from("ratings")
        .select("*, profiles!ratings_user_id_fkey(username)")
        .in("user_id", friendIds)
        .gt("rating", 8)
        .eq("is_watched", true)
        .order("rating", { ascending: false });

      if (recError) throw recError;

      // Group by tmdb_id and get unique recommendations
      const uniqueRecs = {};
      recommendations?.forEach((rec) => {
        if (
          !uniqueRecs[rec.tmdb_id] ||
          rec.rating > uniqueRecs[rec.tmdb_id].rating
        ) {
          uniqueRecs[rec.tmdb_id] = {
            ...rec,
            recommended_by: rec.profiles?.username || "Friend",
          };
        }
      });

      return Object.values(uniqueRecs);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const deleteNotificationThunk = createAsyncThunk(
  "profile/deleteNotification",
  async (notificationId, { rejectWithValue }) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Login required");

      const { error } = await supabase
        .from("notifications")
        .delete()
        .eq("id", notificationId)
        .eq("user_id", user.id); // Ensure user can only delete their own notifications

      if (error) throw error;
      return notificationId;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    watchedMovies: [],
    friends: [],
    pendingRequests: [],
    watchlist: [],
    searchResults: [],
    friendRecommendations: [],
    timelineActivities: [],
    timelinePage: 1,
    timelineHasMore: true,
    timelineIsLoadingMore: false,
    currentUserProfile: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    clearSearch: (state) => {
      state.searchResults = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWatchedMoviesThunk.fulfilled, (state, action) => {
        state.watchedMovies = (action.payload || []).map((m) => ({
          ...m,
          is_watched: true,
        }));
      })
      .addCase(fetchWatchlistThunk.fulfilled, (state, action) => {
        state.watchlist = (action.payload || []).map((m) => ({
          ...m,
          is_watchlist: true,
        }));
      })
      .addCase(addToWatchlistThunk.fulfilled, (state, action) => {
        const movie = { ...action.payload, is_watchlist: true };
        const exists = state.watchlist.some(
          (m) => String(m.tmdb_id) === String(movie.tmdb_id)
        );
        if (!exists) {
          state.watchlist.unshift(movie);
        }
      })
      .addCase(markAsWatchedThunk.fulfilled, (state, action) => {
        const { watched, removedTmdbId } = action.payload;
        const watchedMovie = { ...watched, is_watched: true };

        // Update watched movies
        const idx = state.watchedMovies.findIndex(
          (m) => String(m.tmdb_id) === String(watchedMovie.tmdb_id)
        );
        if (idx >= 0) state.watchedMovies[idx] = watchedMovie;
        else state.watchedMovies.unshift(watchedMovie);

        // Remove from watchlist if present
        if (removedTmdbId) {
          state.watchlist = state.watchlist.filter(
            (m) => String(m.tmdb_id) !== String(removedTmdbId)
          );
        }
      })
      .addCase(removeFromWatchlistThunk.fulfilled, (state, action) => {
        const tmdbId = action.payload;
        state.watchlist = state.watchlist.filter(
          (m) => String(m.tmdb_id) !== String(tmdbId)
        );
      })
      .addCase(removeFromWatchedThunk.fulfilled, (state, action) => {
        const tmdbId = action.payload;
        state.watchedMovies = state.watchedMovies.filter(
          (m) => String(m.tmdb_id) !== String(tmdbId)
        );
      })
      .addCase(searchUsersByUsernameThunk.fulfilled, (state, action) => {
        state.searchResults = action.payload;
      })
      .addCase(fetchFriendsList.fulfilled, (state, action) => {
        state.friends = action.payload;
      })
      .addCase(fetchTimelineThunk.pending, (state, action) => {
        const { append } = action.meta.arg || {};
        if (append) {
          state.timelineIsLoadingMore = true;
        } else {
          state.isLoading = true;
        }
      })
      .addCase(fetchTimelineThunk.fulfilled, (state, action) => {
        const { page = 1, append = false } = action.meta.arg || {};
        const newActivities = Array.isArray(action.payload) ? action.payload : [];
        
        if (append && page > 1) {
          // Append to existing activities for infinite scroll
          state.timelineActivities = [...(state.timelineActivities || []), ...newActivities];
        } else {
          // Replace activities (first page)
          state.timelineActivities = newActivities;
        }
        
        state.timelinePage = page;
        state.timelineHasMore = newActivities.length >= (action.meta.arg?.limit || 10);
        state.timelineIsLoadingMore = false;
        state.isLoading = false;
      })
      .addCase(fetchTimelineThunk.rejected, (state) => {
        state.timelineIsLoadingMore = false;
        state.isLoading = false;
        // Don't clear activities on error to prevent UI crashes
      })
      .addCase(fetchPendingRequests.fulfilled, (state, action) => {
        state.pendingRequests = action.payload;
      })
      .addCase(acceptFriendRequest.fulfilled, (state, action) => {
        state.pendingRequests = state.pendingRequests.filter(
          (req) => req.id !== action.meta.arg
        );
      })
      .addCase(rejectFriendRequest.fulfilled, (state, action) => {
        state.pendingRequests = state.pendingRequests.filter(
          (req) => req.id !== action.payload
        );
      })
      .addCase(removeFriendThunk.fulfilled, (state, action) => {
        state.friends = state.friends.filter((f) => f.id !== action.payload);
      })
      .addCase(sendMovieRecommendationThunk.fulfilled, () => {
        // no-op: notifications slice will handle UI, but keeping for success hook
      })
      .addCase(upsertMovieInteractionThunk.fulfilled, (state, action) => {
        const updated = action.payload;
        // Ensure boolean values
        const isWatched = Boolean(updated.is_watched);
        const isWatchlist = Boolean(updated.is_watchlist);

        // Update watched movies
        if (isWatched) {
          const existingIndex = state.watchedMovies.findIndex(
            (m) => String(m.tmdb_id) === String(updated.tmdb_id)
          );
          if (existingIndex >= 0) {
            state.watchedMovies[existingIndex] = updated;
          } else {
            state.watchedMovies.unshift(updated);
          }
        } else {
          state.watchedMovies = state.watchedMovies.filter(
            (m) => String(m.tmdb_id) !== String(updated.tmdb_id)
          );
        }

        // Update watchlist
        if (isWatchlist) {
          const existingIndex = state.watchlist.findIndex(
            (m) => String(m.tmdb_id) === String(updated.tmdb_id)
          );
          if (existingIndex >= 0) {
            state.watchlist[existingIndex] = updated;
          } else {
            state.watchlist.unshift(updated);
          }
        } else {
          state.watchlist = state.watchlist.filter(
            (m) => String(m.tmdb_id) !== String(updated.tmdb_id)
          );
        }
      })
      .addCase(fetchFriendRecommendationsThunk.fulfilled, (state, action) => {
        state.friendRecommendations = action.payload;
      })
      .addCase(deleteNotificationThunk.fulfilled, (state, action) => {
        state.friendRecommendations = state.friendRecommendations.filter(
          (rec) => rec?.id !== action.payload
        );
      })
      .addCase(deleteInteractionThunk.fulfilled, (state, action) => {
        state.watchedMovies = state.watchedMovies.filter(
          (m) => m.tmdb_id !== action.payload
        );
        state.watchlist = state.watchlist.filter(
          (m) => m.tmdb_id !== action.payload
        );
      })
      .addCase(fetchCurrentUserProfileThunk.fulfilled, (state, action) => {
        state.currentUserProfile = action.payload;
      })
      .addCase(updateProfileInfoThunk.fulfilled, (state, action) => {
        if (state.currentUserProfile) {
          state.currentUserProfile = { ...state.currentUserProfile, ...action.payload };
        }
      })
      .addCase(updateAvatarThunk.fulfilled, (state, action) => {
        if (state.currentUserProfile) {
          state.currentUserProfile.avatar_url = action.payload.avatar_url;
        }
      });
  },
});

export const { clearSearch } = profileSlice.actions;
export default profileSlice.reducer;

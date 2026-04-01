import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { supabase } from "../../services/supabaseClient";
import * as socialService from "../../services/socialService";

const initialState = {
  friends: [],
  profileFriends: [],
  activities: [],
  notifications: [],
  unreadNotificationsCount: 0,
  pendingRequests: [],
  searchResults: [],
  sentRequests: [],
  status: "idle",
  error: null,
};

export const fetchFriends = createAsyncThunk(
  "social/fetchFriends",
  async (userId) => {
    return await socialService.getFriends(userId);
  },
);

export const fetchUserFriends = createAsyncThunk(
  "social/fetchUserFriends",
  async (userId, { rejectWithValue }) => {
    try {
      return await socialService.getUserFriends(userId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const fetchActivities = createAsyncThunk(
  "social/fetchActivities",
  async (friendIds) => {
    return await socialService.getActivities(friendIds);
  },
);

export const fetchNotifications = createAsyncThunk(
  "social/fetchNotifications",
  async (userId) => {
    return await socialService.getNotifications(userId);
  },
);

export const markNotificationAsRead = createAsyncThunk(
  "social/markNotificationAsRead",
  async (notificationId, { rejectWithValue }) => {
    try {
      await socialService.markNotificationRead(notificationId);
      return notificationId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const markAllNotificationsAsRead = createAsyncThunk(
  "social/markAllNotificationsAsRead",
  async (userId, { rejectWithValue }) => {
    try {
      await socialService.markAllNotificationsRead(userId);
      return userId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const postActivity = createAsyncThunk(
  "social/postActivity",
  async (activity, { rejectWithValue }) => {
    try {
      return await socialService.postActivity(activity);
    } catch (error) {
      console.error("postActivity error:", error);
      return rejectWithValue(error.message);
    }
  },
);

export const sendFriendRequest = createAsyncThunk(
  "social/sendFriendRequest",
  async ({ fromId, toId, fromUsername }, { rejectWithValue }) => {
    try {
      const result = await socialService.sendFriendRequest(fromId, toId);

      await supabase.from("notifications").insert({
        user_id: toId,
        from_user_id: fromId,
        type: "friend_request",
        payload: { username: fromUsername },
        is_read: false,
      });

      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const respondToFriendRequest = createAsyncThunk(
  "social/respondToFriendRequest",
  async (
    { requestId, status, userId, toUserId, username },
    { dispatch, rejectWithValue },
  ) => {
    try {
      await socialService.respondToFriendRequest(requestId, status);
      if (status === "accepted") {
        await supabase.from("notifications").insert({
          user_id: toUserId,
          from_user_id: userId,
          type: "friend_accepted",
          payload: { username },
          is_read: false,
        });
        dispatch(fetchFriends(userId));
      }
      return { requestId, status };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const searchUsersThunk = createAsyncThunk(
  "social/searchUsers",
  async ({ query, currentUserId }, { rejectWithValue }) => {
    try {
      return await socialService.searchUsers(query, currentUserId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const fetchPendingRequests = createAsyncThunk(
  "social/fetchPendingRequests",
  async (userId, { rejectWithValue }) => {
    try {
      return await socialService.getPendingRequests(userId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const removeFriend = createAsyncThunk(
  "social/removeFriend",
  async ({ requestId, userId }, { dispatch, rejectWithValue }) => {
    try {
      await socialService.removeFriend(requestId);
      dispatch(fetchFriends(userId));
      return requestId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const socialSlice = createSlice({
  name: "social",
  initialState,
  reducers: {
    addActivity: (state, action) => {
      state.activities.unshift(action.payload);
    },
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
      if (!action.payload.is_read) state.unreadNotificationsCount++;
    },
    setUnreadCount: (state, action) => {
      state.unreadNotificationsCount = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFriends.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchFriends.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.friends = action.payload;
        const acceptedProfileIds = new Set();
        action.payload.forEach((friendship) => {
          const fromProfile = friendship.from_profile;
          const toProfile = friendship.to_profile;
          if (fromProfile?.id) acceptedProfileIds.add(fromProfile.id);
          if (toProfile?.id) acceptedProfileIds.add(toProfile.id);
        });
        if (acceptedProfileIds.size > 0) {
          state.sentRequests = state.sentRequests.filter(
            (requestedId) => !acceptedProfileIds.has(requestedId),
          );
        }
      })
      .addCase(fetchFriends.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message || "Failed to load friends";
      })
      .addCase(fetchActivities.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchActivities.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.activities = action.payload;
      })
      .addCase(fetchActivities.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message || "Failed to load activities";
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.notifications = action.payload;
        state.unreadNotificationsCount = action.payload.filter(
          (n) => !n.is_read,
        ).length;
      })
      .addCase(markNotificationAsRead.fulfilled, (state, action) => {
        const notification = state.notifications.find(
          (n) => n.id === action.payload,
        );
        if (notification) {
          notification.is_read = true;
          state.unreadNotificationsCount = Math.max(
            0,
            state.unreadNotificationsCount - 1,
          );
        }
      })
      .addCase(markAllNotificationsAsRead.fulfilled, (state) => {
        state.notifications.forEach((notification) => {
          notification.is_read = true;
        });
        state.unreadNotificationsCount = 0;
      })
      .addCase(sendFriendRequest.fulfilled, (state, action) => {
        const toId = action.meta.arg?.toId;
        if (toId && !state.sentRequests.includes(toId)) {
          state.sentRequests.push(toId);
        }
      })
      .addCase(respondToFriendRequest.fulfilled, (state, action) => {
        state.pendingRequests = state.pendingRequests.filter(
          (request) => request.id !== action.payload.requestId,
        );
      })
      .addCase(searchUsersThunk.fulfilled, (state, action) => {
        state.searchResults = action.payload;
      })
      .addCase(fetchPendingRequests.fulfilled, (state, action) => {
        state.pendingRequests = action.payload;
      })
      .addCase(fetchUserFriends.fulfilled, (state, action) => {
        state.profileFriends = action.payload;
      })
      .addCase(removeFriend.fulfilled, (state, action) => {
        state.friends = state.friends.filter(
          (friendship) => friendship.id !== action.payload,
        );
        state.profileFriends = state.profileFriends.filter(
          (friendship) => friendship.id !== action.payload,
        );
      });

    // When an activity is posted to the backend, add it to local state so UI updates immediately
    builder.addCase(postActivity.fulfilled, (state, action) => {
      if (action.payload) {
        // Supabase `.insert` returns an array of rows; handle both array or single object
        state.activities.unshift(action.payload[0] || action.payload);
      }
    });
  },
});

export const { addActivity, addNotification, setUnreadCount } =
  socialSlice.actions;
export default socialSlice.reducer;

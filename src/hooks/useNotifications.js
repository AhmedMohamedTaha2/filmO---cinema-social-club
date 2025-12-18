import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { supabase } from "../services/supabaseClient";
import {
  addNotification,
  fetchNotificationsThunk,
} from "../Features/notifications/NotificationSlice";
import { fetchPendingRequests } from "../Features/Profile/ProfileSlice";
import toast from "react-hot-toast";

export function useNotifications() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!user?.id) return;

    // Fetch initial notifications on mount
    dispatch(fetchNotificationsThunk());

    // Subscribe to friend requests
    const friendRequestChannel = supabase
      .channel("friend-requests")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "friends",
          filter: `receiver_id=eq.${user.id}`,
        },
        (payload) => {
          dispatch(
            addNotification({
              type: "friend_request",
              title: "New Friend Request",
              message: `You have a new friend request`,
              friendId: payload.new.sender_id,
            })
          );
          // Refresh pending requests
          dispatch(fetchPendingRequests(user.id));
        }
      )
      .subscribe();

    // Subscribe to movie recommendations (when friends rate movies > 8)
    const recommendationsChannel = supabase
      .channel("recommendations")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "ratings",
          filter: `rating=gt.8`,
        },
        async (payload) => {
          // Check if the user who rated is a friend
          const { data: friendsData } = await supabase
            .from("friends")
            .select("sender_id, receiver_id")
            .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
            .eq("status", "accepted");

          const friendIds =
            friendsData?.map((f) =>
              f.sender_id === user.id ? f.receiver_id : f.sender_id
            ) || [];

          if (
            friendIds.includes(payload.new.user_id) &&
            payload.new.rating > 8
          ) {
            const { data: profile } = await supabase
              .from("profiles")
              .select("username")
              .eq("id", payload.new.user_id)
              .single();

            dispatch(
              addNotification({
                type: "recommendation",
                title: "Movie Recommendation",
                message: `${profile?.username || "A friend"} highly rated "${
                  payload.new.movie_title
                }"`,
                movieId: payload.new.tmdb_id,
                friendId: payload.new.user_id,
              })
            );
          }
        }
      )
      .subscribe();

    // Subscribe to notifications table for movie recommendations (REALTIME)
    const movieRecommendationsChannel = supabase
      .channel("movie-recommendations-realtime")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${user.id}`,
        },
        async (payload) => {
          if (payload.new.type === "movie_recommendation") {
            const { data: senderProfile } = await supabase
              .from("profiles")
              .select("username")
              .eq("id", payload.new.sender_id)
              .single();

            const senderName = senderProfile?.username || "A friend";

            // Dispatch to Redux state
            dispatch(
              addNotification({
                type: "movie_recommendation",
                title: "Movie Recommendation",
                message: `${senderName} recommended "${payload.new.movie_title}"`,
                movieId: payload.new.movie_id,
                friendId: payload.new.sender_id,
                notificationId: payload.new.id,
                timestamp: payload.new.created_at || new Date().toISOString(),
              })
            );

            // Show toast notification
            toast.success(`You received a new recommendation!`, {
              duration: 5000,
              icon: "🎬",
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(friendRequestChannel);
      supabase.removeChannel(recommendationsChannel);
      supabase.removeChannel(movieRecommendationsChannel);
    };
  }, [user?.id, dispatch]);
}

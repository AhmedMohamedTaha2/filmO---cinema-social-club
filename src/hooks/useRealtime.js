import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { supabase } from "../services/supabaseClient";
import { addActivity, addNotification } from "../features/social/socialSlice";

export function useRealtimeFeed() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const friends = useSelector((state) => state.social.friends);

  useEffect(() => {
    if (!user) return;

    const friendIds = friends
      .map((friendship) =>
        friendship.from_id === user.id ? friendship.to_id : friendship.from_id,
      )
      .filter(Boolean);

    if (friendIds.length === 0) return;

    const friendProfileMap = friends.reduce((acc, friendship) => {
      const isFromUser = friendship.from_id === user.id;
      const friendId = isFromUser ? friendship.to_id : friendship.from_id;
      const profile = isFromUser
        ? friendship.to_profile
        : friendship.from_profile;
      if (friendId && profile) {
        acc[friendId] = profile;
      }
      return acc;
    }, {});

    const activitiesChannel = supabase
      .channel("friends-activities")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "activities",
          filter: `user_id=in.(${friendIds.join(",")})`,
        },
        (payload) => {
          const enrichedActivity = {
            ...payload.new,
            profiles:
              payload.new.profiles || friendProfileMap[payload.new.user_id],
          };
          dispatch(addActivity(enrichedActivity));
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(activitiesChannel);
    };
  }, [friends, user, dispatch]);
}

export function useRealtimeNotifications() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    if (!user) return;

    const notificationsChannel = supabase
      .channel("user-notifications")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          dispatch(addNotification(payload.new));
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(notificationsChannel);
    };
  }, [user, dispatch]);
}

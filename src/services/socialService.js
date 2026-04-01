import { supabase } from "./supabaseClient";

export const sendFriendRequest = async (fromId, toId) => {
  const { data, error } = await supabase
    .from("friend_requests")
    .insert({ from_id: fromId, to_id: toId, status: "pending" });
  if (error) throw error;
  return data;
};

export const respondToFriendRequest = async (requestId, status) => {
  const { data, error } = await supabase
    .from("friend_requests")
    .update({ status })
    .match({ id: requestId });
  if (error) throw error;
  return data;
};

export const getFriends = async (userId) => {
  const { data, error } = await supabase
    .from("friend_requests")
    .select(
      `
      id,
      from_id,
      to_id,
      status,
      created_at,
      from_profile:profiles!friend_requests_from_id_fkey(
        id, username, avatar_url
      ),
      to_profile:profiles!friend_requests_to_id_fkey(
        id, username, avatar_url
      )
    `,
    )
    .or(`from_id.eq.${userId},to_id.eq.${userId}`)
    .eq("status", "accepted");

  if (error) throw error;
  return data;
};

export const removeFriend = async (requestId) => {
  const { error } = await supabase
    .from("friend_requests")
    .delete()
    .match({ id: requestId });
  if (error) throw error;
};

export const getUserFriends = async (userId) => {
  const { data, error } = await supabase
    .from("friend_requests")
    .select(
      `
      id,
      from_id,
      to_id,
      status,
      created_at,
      from_profile:profiles!friend_requests_from_id_fkey(
        id, username, avatar_url
      ),
      to_profile:profiles!friend_requests_to_id_fkey(
        id, username, avatar_url
      )
    `,
    )
    .or(`from_id.eq.${userId},to_id.eq.${userId}`)
    .eq("status", "accepted");

  if (error) throw error;
  return data;
};

export const postActivity = async (activity) => {
  const { data, error } = await supabase.from("activities").insert(activity);
  if (error) throw error;
  return data;
};

export const getActivities = async (friendIds) => {
  const { data, error } = await supabase
    .from("activities")
    .select("*, profiles(username, avatar_url)")
    .in("user_id", friendIds)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) throw error;
  return data;
};

export const getNotifications = async (userId) => {
  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
};

export const markNotificationRead = async (notificationId) => {
  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true })
    .match({ id: notificationId });
  if (error) throw error;
};

export const markAllNotificationsRead = async (userId) => {
  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("user_id", userId)
    .eq("is_read", false);
  if (error) throw error;
};

export const searchUsers = async (query, currentUserId) => {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, username, avatar_url")
    .ilike("username", `%${query}%`)
    .neq("id", currentUserId)
    .limit(10);
  if (error) throw error;
  return data;
};

export const getPendingRequests = async (userId) => {
  const { data, error } = await supabase
    .from("friend_requests")
    .select(
      "*, profiles!friend_requests_from_id_fkey(id, username, avatar_url)",
    )
    .eq("to_id", userId)
    .eq("status", "pending");
  if (error) throw error;
  return data;
};

import { supabase } from "./supabaseClient";

export const addWatchedMovie  = async (userId, movieData, rating) => {
  const { data, error } = await supabase
    .from("watched_movies")
    .upsert({ 
      user_id: userId, 
      movie_id: movieData.movie_id || movieData.id,
      title: movieData.title,
      poster_path: movieData.poster_path,
      genres: movieData.genres,
      runtime: movieData.runtime,
      review: movieData.review || null,
      rating,
      watched_at: new Date().toISOString()
    }, { onConflict: 'user_id, movie_id' })
    .select();
  if (error) throw error;
  return data;
};

export const removeWatchedMovie = async (userId, movieId) => {
  const { error } = await supabase
    .from('watched_movies')
    .delete()
    .match({ user_id: userId, movie_id: movieId })
  if (error) throw error
}

export const getWatched = async (userId) => {
  const { data, error } = await supabase
    .from("watched_movies")
    .select("*")
    .eq("user_id", userId)
    .order("watched_at", { ascending: false });
  if (error) throw error;
  return data;
};

export const addToWatchlist = async (userId, movieData) => {
  const { data, error } = await supabase
    .from("watchlist")
    .upsert({ 
      user_id: userId, 
      movie_id: movieData.movie_id || movieData.id,
      title: movieData.title,
      poster_path: movieData.poster_path,
      added_at: new Date().toISOString()
    });
  if (error) throw error;
  return data;
};

export const getWatchlist = async (userId) => {
  const { data, error } = await supabase
    .from("watchlist")
    .select("*")
    .eq("user_id", userId)
    .order("added_at", { ascending: false });
  if (error) throw error;
  return data;
};

export const removeFromWatchlist = async (userId, movieId) => {
  const { error } = await supabase
    .from("watchlist")
    .delete()
    .match({ user_id: userId, movie_id: movieId });
  if (error) throw error;
};

export const addLiked = async (userId, movieData) => {
  const { data, error } = await supabase
    .from("liked_movies")
    .upsert({ 
      user_id: userId, 
      movie_id: movieData.movie_id || movieData.id,
      title: movieData.title,
      poster_path: movieData.poster_path,
      liked_at: new Date().toISOString()
    });
  if (error) throw error;
  return data;
};

export const getLiked = async (userId) => {
  const { data, error } = await supabase
    .from("liked_movies")
    .select("*")
    .eq("user_id", userId)
    .order("liked_at", { ascending: false });
  if (error) throw error;
  return data;
};

export const removeLiked = async (userId, movieId) => {
  const { error } = await supabase
    .from("liked_movies")
    .delete()
    .match({ user_id: userId, movie_id: movieId });
  if (error) throw error;
};

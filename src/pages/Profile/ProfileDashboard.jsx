import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  fetchWatchedMoviesThunk,
  fetchFriendsList,
  fetchPendingRequests,
  acceptFriendRequest,
  rejectFriendRequest,
  fetchWatchlistThunk,
  deleteInteractionThunk,
  fetchFriendRecommendationsThunk,
  removeFriendThunk,
  removeFromWatchlistThunk,
  removeFromWatchedThunk,
  deleteNotificationThunk,
} from "../../Features/Profile/ProfileSlice";
import { fetchNotificationsThunk } from "../../Features/notifications/NotificationSlice";
import { openModalWithId } from "../../app/appSlice";
import FriendSearch from "../../Components/Profile/FriendSearch";
import toast from "react-hot-toast";

function ProfileDashboard() {
  const dispatch = useDispatch();
  const {
    watchedMovies,
    friends,
    pendingRequests,
    watchlist,
    friendRecommendations,
    isLoadingMovies,
    error,
  } = useSelector((state) => state.profile);
  const { user, username } = useSelector((state) => state.auth);
  const { notifications } = useSelector((state) => state.notifications);
  
  // Filter notifications to only show movie recommendations
  const movieRecommendations = notifications?.filter(
    (n) => n.type === "movie_recommendation"
  ) || [];

  useEffect(() => {
    dispatch(fetchWatchedMoviesThunk());
    if (user?.id) {
      dispatch(fetchFriendsList(user.id));
      dispatch(fetchPendingRequests(user.id));
      dispatch(fetchWatchlistThunk());
      dispatch(fetchFriendRecommendationsThunk());
      dispatch(fetchNotificationsThunk());
    }
  }, [dispatch, user?.id]);

  const handleAccept = async (requestId) => {
    if (!requestId) {
      toast.error("Invalid friend request.");
      return;
    }
    try {
      const result = await dispatch(acceptFriendRequest(requestId));
      if (acceptFriendRequest.fulfilled.match(result)) {
      toast.success("Friend request accepted!");
      if (user?.id) {
        dispatch(fetchFriendsList(user.id));
      }
        dispatch(fetchPendingRequests(user?.id));
      } else {
        const errorMsg = result?.payload || result?.error?.message || "Failed to accept friend request.";
        toast.error(errorMsg);
      }
    } catch (err) {
      const errorMsg = err?.message || "Failed to accept friend request.";
      toast.error(errorMsg);
    }
  };

  const handleReject = async (requestId) => {
    if (!requestId) {
      toast.error("Invalid friend request.");
      return;
    }
    try {
      const result = await dispatch(rejectFriendRequest(requestId));
      if (rejectFriendRequest.fulfilled.match(result)) {
      toast.success("Friend request rejected.");
        dispatch(fetchPendingRequests(user?.id));
      } else {
        const errorMsg = result?.payload || result?.error?.message || "Failed to reject friend request.";
        toast.error(errorMsg);
      }
    } catch (err) {
      const errorMsg = err?.message || "Failed to reject friend request.";
      toast.error(errorMsg);
    }
  };

  const handleViewOrEdit = (tmdbId) => {
    dispatch(openModalWithId(tmdbId));
  };

  const handleRemoveFromWatchlist = async (tmdbId) => {
    try {
      await toast.promise(dispatch(removeFromWatchlistThunk(tmdbId)).unwrap(), {
        loading: "Removing from watchlist...",
        success: "Removed from watchlist.",
        error: "Failed to remove from watchlist.",
      });
    } catch (err) {
      // handled by toast.promise
    }
  };

  const handleDeleteInteraction = async (tmdbId) => {
    try {
      await toast.promise(dispatch(removeFromWatchedThunk(tmdbId)).unwrap(), {
        loading: "Removing from watched...",
        success: "Removed from watched.",
        error: "Failed to remove.",
      });
    } catch (err) {
      // handled by toast.promise
    }
  };

  const handleUnfriend = async (friendId, friendUsername = "Friend") => {
    try {
      await toast.promise(dispatch(removeFriendThunk(friendId)).unwrap(), {
        loading: `Unfriending ${friendUsername}...`,
        success: `${friendUsername} unfriended!`,
        error: `Failed to unfriend ${friendUsername}.`,
      });
      if (user?.id) dispatch(fetchFriendsList(user.id));
    } catch (_) {
      // handled by toast.promise
    }
  };

  return (
    <div className="w-full flex justify-center px-4 py-8 bg-black min-h-screen text-white">
      <div className="w-full max-w-6xl flex flex-col gap-8">
        <header>
          <h1 className="text-3xl font-bold">
            Welcome, {username || "Explorer"}
          </h1>
          <p className="text-slate-400 mt-1">
            Your watched movies and movie friends.
          </p>
        </header>

        {error && (
          <div className="bg-red-500/20 text-red-500 p-4 rounded-xl border border-red-500/50">
            {error}
          </div>
        )}

        <section className="grid grid-cols-1 lg:grid-cols-[2fr,1.2fr] gap-8">
          {/* Watched Movies Section */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Watched Movies</h2>
            <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-2xl">
              {isLoadingMovies ? (
                <p className="animate-pulse">Loading movies...</p>
              ) : watchedMovies?.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {watchedMovies.map((movie) => (
                    <div
                      key={movie.id}
                      className="relative group rounded-2xl overflow-hidden bg-slate-900/70 border border-slate-700/80 shadow-xl shadow-black/50 backdrop-blur-xl cursor-pointer"
                      onClick={() => handleViewOrEdit(movie.tmdb_id)}
                    >
                      <div className="relative">
                        {movie?.poster_path && (
                        <img
                          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            alt={movie?.movie_title || "Movie"}
                          className="w-full h-44 object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
                            }}
                        />
                        )}
                        {typeof movie.rating === "number" && (
                          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/80 text-sky-300 border border-sky-500/70 shadow-md">
                            {movie.rating}/10
                          </div>
                        )}
                      </div>
                      <div className="p-3 space-y-2">
                        <p className="text-sm font-semibold truncate text-slate-50">
                          {movie.movie_title}
                        </p>
                        {movie.review && (
                          <p className="text-[11px] text-slate-400 line-clamp-3">
                            {movie.review}
                          </p>
                        )}
                      </div>
                      <div className="absolute inset-x-0 bottom-0 flex justify-end gap-1 p-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewOrEdit(movie.tmdb_id);
                          }}
                          className="px-2 py-1 rounded-full text-[10px] bg-sky-600 hover:bg-sky-500 text-white"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteInteraction(movie.tmdb_id);
                          }}
                          className="px-2 py-1 rounded-full text-[10px] bg-red-600 hover:bg-red-500 text-white"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="text-lg font-bold">
                    🎥 Every movie has a story. Start your cinematic journey today!
                  </p>
                </div>
              )}
            </div>

            {/* Watchlist Section */}
            <div className="space-y-3 mt-4">
              <h2 className="text-xl font-semibold">My Watchlist</h2>
              <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-2xl">
                {watchlist && watchlist.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {watchlist.map((movie) => (
                      <div
                        key={movie.id || movie.tmdb_id}
                        onClick={() => handleViewOrEdit(String(movie.tmdb_id))}
                        className="relative bg-slate-950 border border-slate-800 rounded-xl p-2 cursor-pointer hover:border-sky-500 transition-colors"
                      >
                        {movie?.poster_path && (
                        <img
                          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            alt={movie?.movie_title || "Movie"}
                          className="rounded-lg mb-2"
                            loading="lazy"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
                            }}
                        />
                        )}
                        <p className="text-xs font-bold truncate">
                          {movie.movie_title}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveFromWatchlist(String(movie.tmdb_id));
                          }}
                          className="absolute top-1 right-1 px-1.5 py-0.5 rounded-full text-[10px] bg-red-600 hover:bg-red-500 text-white z-10"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">
                    🎥 Every movie has a story. Start your cinematic journey today!
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Social Section */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Social</h2>

            {/* Friend Requests */}
            <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-2xl">
              <h3 className="mb-4 font-bold">Friend Requests</h3>
              {pendingRequests?.length > 0 ? (
                <ul className="space-y-3">
                  {pendingRequests.map((req) => (
                    <li
                      key={req.id}
                      className="flex items-center justify-between gap-3 p-2 bg-slate-950 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        {req?.avatar_url ? (
                          <img
                            src={req.avatar_url}
                            alt={req?.full_name || req?.username || "User"}
                            className="w-8 h-8 rounded-full object-cover border border-gray-200"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                        ) : null}
                        <div className={`w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center font-bold ${req?.avatar_url ? 'hidden' : ''}`}>
                          {(req?.full_name?.[0] || req?.username?.[0] || "?")?.toUpperCase()}
                        </div>
                        <span className="text-sm">{req?.full_name || req?.username || "Unknown"}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAccept(req.id)}
                          className="px-3 py-1 rounded-md text-xs bg-emerald-600 hover:bg-emerald-500 text-white"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleReject(req.id)}
                          className="px-3 py-1 rounded-md text-xs bg-red-600 hover:bg-red-500 text-white"
                        >
                          Reject
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500">
                  No pending friend requests.
                </p>
              )}
            </div>

            <FriendSearch />

            {/* Friend Recommendations */}
            <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-2xl">
              <h3 className="mb-4 font-bold">Friend Recommendations</h3>
              {movieRecommendations?.length > 0 ? (
                <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  {movieRecommendations.map((rec) => (
                    <div
                      key={rec?.id || rec?.notificationId}
                      className="flex-shrink-0 w-48 flex items-center gap-3 p-3 bg-slate-950/80 rounded-xl border border-slate-700/80 hover:border-emerald-500/70 transition-colors cursor-pointer relative group"
                      onClick={() => {
                        const movieId = rec?.movieId || rec?.movie_id;
                        if (movieId) {
                          dispatch(openModalWithId(movieId));
                        }
                      }}
                    >
                      {rec?.poster_path && (
                        <img
                          src={`https://image.tmdb.org/t/p/w200${rec.poster_path}`}
                          alt={rec?.movie_title || rec?.message || "Movie"}
                          className="w-12 h-16 object-cover rounded"
                          loading="lazy"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">
                          {rec?.movie_title || rec?.message || "Unknown Movie"}
                        </p>
                        <p className="text-xs text-emerald-400 truncate">
                          {rec?.message || "Recommended by a friend"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const notifId = rec?.id || rec?.notificationId;
                          if (notifId) {
                            dispatch(deleteNotificationThunk(notifId));
                            toast.success("Recommendation removed");
                          }
                        }}
                        className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold"
                        title="Delete recommendation"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              ) : friendRecommendations?.length > 0 ? (
                <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  {friendRecommendations.map((rec) => (
                    <div
                      key={rec?.tmdb_id || rec?.id}
                      className="flex-shrink-0 w-48 flex items-center gap-3 p-3 bg-slate-950/80 rounded-xl border border-slate-700/80 hover:border-emerald-500/70 transition-colors cursor-pointer relative group"
                      onClick={() => rec?.tmdb_id && dispatch(openModalWithId(rec.tmdb_id))}
                    >
                      {rec?.poster_path && (
                      <img
                        src={`https://image.tmdb.org/t/p/w200${rec.poster_path}`}
                          alt={rec?.movie_title || "Movie"}
                        className="w-12 h-16 object-cover rounded"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                      />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">
                          {rec?.movie_title || "Unknown Movie"}
                        </p>
                        <p className="text-xs text-emerald-400">
                          {rec?.rating ? `Rated ${rec.rating}/10` : ""} {rec?.recommended_by ? `by ${rec.recommended_by}` : ""}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  🎥 Every movie has a story. Start your cinematic journey today!
                </p>
              )}
            </div>

            <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-2xl">
              <h3 className="mb-4 font-bold">Your Friends</h3>
              {friends?.length > 0 ? (
                <ul className="space-y-3">
                  {friends.map((f) => (
                    <li key={f.id}>
                      <Link
                        to={`/profile/${f.id}`}
                        className="flex items-center gap-3 p-2 bg-slate-950/80 rounded-xl border border-slate-700/80 hover:border-sky-500/70 hover:bg-slate-900/80 transition-colors"
                      >
                        <div className="w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center font-bold">
                          {f?.username?.[0]?.toUpperCase() || "?"}
                        </div>
                        <span className="text-sm">{f?.username || "Unknown"}</span>
                      </Link>
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => handleUnfriend(f.id)}
                          className="px-3 py-1 rounded-md text-xs bg-red-600 hover:bg-red-500 text-white"
                        >
                          Unfriend
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500">No friends yet.</p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ProfileDashboard;

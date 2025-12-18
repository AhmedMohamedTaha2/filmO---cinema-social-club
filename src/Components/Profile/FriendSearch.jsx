import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  searchUsersByUsernameThunk,
  addFriendThunk,
} from "../../Features/Profile/ProfileSlice";
import InlineError from "../../ui/InlineError";
import Spinner from "../../ui/Spinner";
import toast from "react-hot-toast";

function FriendSearch() {
  const [query, setQuery] = useState("");
  const [localError, setLocalError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const dispatch = useDispatch();
  const { searchResults, isSearchingUsers, error } = useSelector(
    (state) => state.profile
  );

  const handleSearch = async (e) => {
    e.preventDefault();
    setLocalError("");
    setSuccessMessage("");

    if (!query || query.trim().length < 2) {
      setLocalError("Type at least 2 characters to search by username.");
      return;
    }

    await dispatch(searchUsersByUsernameThunk(query.trim()));
  };

  const handleAddFriend = async (friendId) => {
    if (!friendId) {
      setLocalError("Invalid friend ID.");
      return;
    }
    setLocalError("");
    setSuccessMessage("");
    try {
      const result = await dispatch(addFriendThunk(friendId));
      if (addFriendThunk.fulfilled.match(result)) {
        toast.success("Friend request sent successfully on filmO!");
        setSuccessMessage("Friend request sent successfully.");
      } else {
        const errorMsg = result?.payload || result?.error?.message || "Failed to send friend request.";
        setLocalError(errorMsg);
        toast.error(`filmO: ${errorMsg}`);
      }
    } catch (err) {
      const errorMsg = err?.message || "Failed to send friend request.";
      setLocalError(errorMsg);
      toast.error(errorMsg);
    }
  };

  const mergedError = localError || error;

  return (
    <div className="w-full bg-slate-900/70 border border-slate-800/80 rounded-2xl px-4 py-4 sm:px-5 sm:py-5 space-y-4 shadow-lg shadow-slate-950/40">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm sm:text-base font-semibold text-slate-100">
            Find friends
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-400">
            Search by username to add friends to your movie universe.
          </p>
        </div>
      </div>

      {mergedError && (
        <InlineError title="Friend search issue" message={mergedError} />
      )}

      {successMessage && (
        <div className="w-full rounded-xl border border-emerald-500/40 bg-emerald-950/70 text-emerald-100 px-3 py-2 text-[11px] sm:text-xs shadow-md shadow-emerald-900/40">
          {successMessage}
        </div>
      )}

      <form
        onSubmit={handleSearch}
        className="flex flex-col sm:flex-row gap-2 sm:gap-3"
        noValidate
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 rounded-xl bg-slate-950/60 border border-slate-700/80 px-3 py-2 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
          placeholder="Search by username..."
        />
        <button
          type="submit"
          disabled={isSearchingUsers}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:bg-sky-700/60 disabled:cursor-not-allowed px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-md shadow-sky-700/40 transition-transform hover:scale-[1.01] active:scale-[0.98]"
        >
          {isSearchingUsers ? (
            <>
              <Spinner size="sm" />
              <span>Searching...</span>
            </>
          ) : (
            "Search"
          )}
        </button>
      </form>

      {Array.isArray(searchResults) && searchResults.length > 0 && (
        <div className="mt-2 max-h-64 overflow-y-auto custom-scrollbar space-y-2">
          {searchResults.map((user) => (
            <div
              key={user.id}
              className="flex items-center justify-between gap-3 rounded-xl bg-slate-950/60 border border-slate-800/80 px-3 py-2 hover:border-sky-500/50 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                {user.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={user.full_name || user.username}
                    className="h-8 w-8 rounded-full object-cover border border-slate-700"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                ) : null}
                <div className={`h-8 w-8 rounded-full bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-[11px] font-semibold text-white uppercase ${user.avatar_url ? "hidden" : ""}`}>
                  {(user.full_name?.[0] || user.username?.[0] || "?")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-medium text-slate-100 truncate">
                    {user.full_name || user.username}
                  </p>
                  {user.full_name && (
                  <p className="text-[11px] text-slate-400 truncate">
                      @{user.username}
                  </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleAddFriend(user.id)}
                className="rounded-full bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-white transition-colors shadow-md shadow-sky-700/30"
              >
                Add Friend
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FriendSearch;

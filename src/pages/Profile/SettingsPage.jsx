import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateProfileInfoThunk,
  updateAvatarThunk,
  changePasswordThunk,
  fetchCurrentUserProfileThunk,
} from "../../Features/Profile/ProfileSlice";
import InlineError from "../../ui/InlineError";
import Spinner from "../../ui/Spinner";
import toast from "react-hot-toast";

function SettingsPage() {
  const dispatch = useDispatch();
  const { profile, isUpdatingProfile, isChangingPassword, error } = useSelector(
    (state) => state.profile
  );
  const { user, username: authUsername } = useSelector((state) => state.auth);

  const [username, setUsername] = useState(authUsername || "");
  const [fullName, setFullName] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState("");

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [localError, setLocalError] = useState("");

  useEffect(() => {
    if (profile) {
      if (profile.username) setUsername(profile.username);
      if (profile.full_name) setFullName(profile.full_name);
      if (profile.avatar_url) setAvatarUrl(profile.avatar_url);
    }
  }, [profile]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");

    if (!username || !fullName) {
      setLocalError("Please fill in both username and full name.");
      return;
    }

    try {
      const result = await dispatch(
        updateProfileInfoThunk({ full_name: fullName, username })
      );
      if (updateProfileInfoThunk.fulfilled.match(result)) {
        toast.success("Profile updated successfully.");
        // Sync profile in Redux
        dispatch(fetchCurrentUserProfileThunk());
      } else {
        toast.error(result.payload || "Failed to update profile.");
      }
    } catch (err) {
      toast.error(err?.message || "Failed to update profile.");
    }
  };

  const handleAvatarSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");

    if (!avatarFile && !avatarUrl) {
      setLocalError("Choose a file or provide an image URL for your avatar.");
      return;
    }

    try {
      const result = await dispatch(
        updateAvatarThunk({
          file: avatarFile || null,
          imageUrl: avatarUrl || null,
        })
      );
      if (updateAvatarThunk.fulfilled.match(result)) {
        toast.success("Avatar updated successfully.");
        setAvatarFile(null);
        // Sync profile in Redux to update avatar immediately
        dispatch(fetchCurrentUserProfileThunk());
      } else {
        toast.error(result.payload || "Failed to update avatar.");
      }
    } catch (err) {
      toast.error(err?.message || "Failed to update avatar.");
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");

    if (!oldPassword || !newPassword || !confirmPassword) {
      setLocalError("Please fill in all password fields.");
      return;
    }
    if (newPassword.length < 6) {
      setLocalError("New password should be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setLocalError("New password and confirmation do not match.");
      return;
    }

    try {
      const result = await dispatch(
        changePasswordThunk({ oldPassword, newPassword })
      );
      if (changePasswordThunk.fulfilled.match(result)) {
        toast.success("Password updated successfully.");
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        toast.error(result.payload || "Failed to update password.");
      }
    } catch (err) {
      toast.error(err?.message || "Failed to update password.");
    }
  };

  const mergedError = localError || error;
  const avatarInitial =
    profile?.username?.[0] || authUsername?.[0] || user?.email?.[0] || "?";

  return (
    <div className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-10 overflow-x-hidden">
      <div className="w-full max-w-5xl flex flex-col gap-6 sm:gap-8">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div>
            <p className="text-xs sm:text-sm text-sky-400 font-semibold uppercase tracking-wide">
              Settings
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-50">
              Account &amp; Profile
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Manage your avatar, profile information, and password securely.
            </p>
          </div>
        </header>

        {mergedError && (
          <InlineError
            title="Settings issue"
            message={mergedError}
            className="mb-2"
          />
        )}

        <section className="grid grid-cols-1 lg:grid-cols-[1.3fr,1.1fr] gap-6 lg:gap-8 items-start">
          <div className="space-y-4">
            <div className="w-full rounded-2xl bg-slate-900/80 border border-slate-800/80 shadow-xl shadow-slate-950/40 px-4 py-4 sm:px-5 sm:py-5 space-y-4">
              <div className="flex items-center gap-4">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt="Avatar"
                    className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover border border-sky-500/60 shadow-[0_0_0_2px_rgba(15,23,42,1)]"
                  />
                ) : (
                  <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-slate-800 flex items-center justify-center text-lg font-bold text-sky-300 border border-slate-700">
                    {avatarInitial}
                  </div>
                )}
                <div>
                  <h2 className="text-sm sm:text-base font-semibold text-slate-100">
                    Avatar
                  </h2>
                  <p className="text-[11px] sm:text-xs text-slate-400">
                    Upload a new avatar or use a direct image URL.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleAvatarSubmit}
                className="space-y-3 pt-1"
                noValidate
              >
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-medium text-slate-200">
                    Upload file
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
                    className="block w-full text-xs sm:text-sm text-slate-200 file:mr-3 file:rounded-md file:border-0 file:bg-sky-600 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-sky-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-medium text-slate-200">
                    Or image URL
                  </label>
                  <input
                    type="url"
                    value={avatarUrl}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                    className="w-full rounded-xl bg-slate-950/60 border border-slate-700/80 px-3 py-2 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    placeholder="https://example.com/avatar.jpg"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isUpdatingProfile}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:bg-sky-700/60 disabled:cursor-not-allowed px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-md shadow-sky-700/40 transition-transform hover:scale-[1.01] active:scale-[0.98]"
                >
                  {isUpdatingProfile ? (
                    <>
                      <Spinner size="sm" />
                      <span>Updating avatar...</span>
                    </>
                  ) : (
                    "Save avatar"
                  )}
                </button>
              </form>
            </div>

            <div className="w-full rounded-2xl bg-slate-900/80 border border-slate-800/80 shadow-xl shadow-slate-950/40 px-4 py-4 sm:px-5 sm:py-5 space-y-4">
              <h2 className="text-sm sm:text-base font-semibold text-slate-100">
                Profile information
              </h2>
              <form
                onSubmit={handleProfileSubmit}
                className="space-y-3"
                noValidate
              >
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-medium text-slate-200">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full rounded-xl bg-slate-950/60 border border-slate-700/80 px-3 py-2 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    placeholder="your_username"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-medium text-slate-200">
                    Full name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl bg-slate-950/60 border border-slate-700/80 px-3 py-2 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    placeholder="Your full name"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isUpdatingProfile}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:bg-sky-700/60 disabled:cursor-not-allowed px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-md shadow-sky-700/40 transition-transform hover:scale-[1.01] active:scale-[0.98]"
                >
                  {isUpdatingProfile ? (
                    <>
                      <Spinner size="sm" />
                      <span>Saving profile...</span>
                    </>
                  ) : (
                    "Save changes"
                  )}
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-4">
            <div className="w-full rounded-2xl bg-slate-900/80 border border-slate-800/80 shadow-xl shadow-slate-950/40 px-4 py-4 sm:px-5 sm:py-5 space-y-4">
              <h2 className="text-sm sm:text-base font-semibold text-slate-100">
                Password
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-400">
                For your security, we&apos;ll verify your current password
                before updating it using Supabase Auth.
              </p>

              <form
                onSubmit={handlePasswordSubmit}
                className="space-y-3"
                noValidate
              >
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-medium text-slate-200">
                    Old password
                  </label>
                  <input
                    type="password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    className="w-full rounded-xl bg-slate-950/60 border border-slate-700/80 px-3 py-2 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    placeholder="Current password"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-medium text-slate-200">
                    New password
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-xl bg-slate-950/60 border border-slate-700/80 px-3 py-2 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    placeholder="At least 6 characters"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-medium text-slate-200">
                    Confirm new password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-xl bg-slate-950/60 border border-slate-700/80 px-3 py-2 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    placeholder="Repeat new password"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isChangingPassword}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:bg-sky-700/60 disabled:cursor-not-allowed px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-md shadow-sky-700/40 transition-transform hover:scale-[1.01] active:scale-[0.98]"
                >
                  {isChangingPassword ? (
                    <>
                      <Spinner size="sm" />
                      <span>Updating password...</span>
                    </>
                  ) : (
                    "Change password"
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SettingsPage;

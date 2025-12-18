import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signInThunk } from "./AuthSlice";
import InlineError from "../../ui/InlineError";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");

    if (!email || !password) {
      setLocalError("Please fill in both fields.");
      return;
    }

    const result = await dispatch(signInThunk({ email, password }));
    if (signInThunk.fulfilled.match(result)) {
      toast.success("Welcome back to filmO!");
      navigate("/timeline");
    }
  };

  const currentError = localError || error;

  return (
    <div className="w-full max-w-md mx-auto bg-slate-900/80 border border-slate-700/70 rounded-2xl shadow-xl px-6 py-6 sm:px-8 sm:py-8 backdrop-blur-md">
      <div className="mb-6 text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-sky-400">Welcome back</h2>
        <p className="text-xs sm:text-sm text-slate-300">Sign in to sync your movie universe.</p>
      </div>

      {currentError && <InlineError title="Login issue" message={currentError} className="mb-4" />}

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        <div className="space-y-1.5">
          <label className="block text-xs sm:text-sm font-medium text-slate-200">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl bg-slate-950/60 border border-slate-700/80 px-3 py-2.5 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
            placeholder="you@example.com"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs sm:text-sm font-medium text-slate-200">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl bg-slate-950/60 border border-slate-700/80 px-3 py-2.5 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 inline-flex items-center justify-center rounded-xl bg-sky-600 hover:bg-sky-500 px-4 py-2.5 text-white font-semibold disabled:opacity-50 transition-all shadow-lg shadow-sky-700/40"
        >
          {isLoading ? "Signing in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
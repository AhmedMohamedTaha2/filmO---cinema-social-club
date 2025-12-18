import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signUpThunk } from "./AuthSlice";
import InlineError from "../../ui/InlineError";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function SignUpForm() {
  const [name, setName] = useState(""); // سنستخدم هذا كـ Username
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");

    if (!name || !email || !password || !confirmPassword) {
      setLocalError("Please fill in all fields to create your account.");
      return;
    }
    if (password.length < 6) {
      setLocalError("Password should be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setLocalError("Passwords do not match.");
      return;
    }

    const result = await dispatch(signUpThunk({ email, password, username: name }));
    if (signUpThunk.fulfilled.match(result)) {
      toast.success("Welcome back to filmO!");
      navigate("/timeline");
    }
  };

  const currentError = localError || error;

  return (
    <div className="w-full max-w-md mx-auto bg-slate-900/80 border border-slate-700/70 rounded-2xl shadow-xl px-6 py-6 sm:px-8 sm:py-8 backdrop-blur-md">
      <div className="mb-6 text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-sky-400">Create your account</h2>
        <p className="text-xs sm:text-sm text-slate-300 text-center">Join the movie universe today.</p>
      </div>

      {currentError && <InlineError title="Sign up issue" message={currentError} className="mb-4" />}

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
        <div className="space-y-1.5">
          <label className="block text-xs sm:text-sm font-medium text-slate-200">Username</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl bg-slate-950/60 border border-slate-700/80 px-3 py-2.5 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
            placeholder="Your username"
          />
        </div>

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
            placeholder="At least 6 characters"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs sm:text-sm font-medium text-slate-200">Confirm password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-xl bg-slate-950/60 border border-slate-700/80 px-3 py-2.5 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500"
            placeholder="Repeat your password"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 inline-flex items-center justify-center rounded-xl bg-sky-600 hover:bg-sky-500 px-4 py-2.5 text-white font-semibold disabled:opacity-50 transition-all shadow-lg shadow-sky-700/40"
        >
          {isLoading ? "Creating Account..." : "Create account"}
        </button>
      </form>
    </div>
  );
}

export default SignUpForm;
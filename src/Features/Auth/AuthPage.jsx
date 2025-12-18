import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import LoginForm from "./LoginForm";
import SignUpForm from "./SignUpForm";
import InlineError from "../../ui/InlineError";

function AuthPage({ mode = "login", routeError }) {
  const location = useLocation();
  const isLogin = mode === "login";

  const from =
    (location.state && typeof location.state.from === "string"
      ? location.state.from
      : "/") || "/";

  return (
    <div className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-10 overflow-x-hidden">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row items-stretch gap-8 lg:gap-10">
        <section className="flex-1 flex flex-col justify-center">
          <div className="max-w-xl space-y-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-sky-500/40 bg-sky-950/50 px-3 py-1 text-[11px] sm:text-xs font-medium text-sky-200 mb-1">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]" />
              Secure movie experience
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-50">
              {isLogin
                ? "Sign in to your movie universe"
                : "Join the movie universe"}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-md">
              {isLogin
                ? "Log in to keep your watchlist, ratings, and recommendations in sync across your devices."
                : "Create an account-style profile so we can personalize your recommendations and keep your favorites close."}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-400">
              <span className="text-slate-300">Quick links:</span>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-full border text-xs sm:text-[13px] transition-colors ${
                    isActive
                      ? "border-sky-500 bg-sky-500/10 text-sky-200"
                      : "border-slate-600/70 text-slate-300 hover:border-sky-500 hover:text-sky-200"
                  }`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-full border text-xs sm:text-[13px] transition-colors ${
                    isActive
                      ? "border-sky-500 bg-sky-500/10 text-sky-200"
                      : "border-slate-600/70 text-slate-300 hover:border-sky-500 hover:text-sky-200"
                  }`
                }
              >
                Sign up
              </NavLink>
              <span className="ml-auto hidden sm:inline text-[11px] text-slate-500">
                You will be redirected back to{" "}
                <span className="text-sky-300">{from}</span> after login.
              </span>
            </div>

            {routeError && (
              <InlineError
                title="Navigation issue"
                message={
                  routeError.statusText ||
                  routeError.message ||
                  "Something went wrong while navigating."
                }
                className="mt-4"
              />
            )}
          </div>
        </section>

        <section className="flex-1 flex items-center justify-center">
          {isLogin ? <LoginForm /> : <SignUpForm />}
        </section>
      </div>
    </div>
  );
}

export default AuthPage;

import React from "react";
import { Link, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-950 text-slate-100 px-4">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">
        Something went wrong
      </h1>
      <p className="text-sm md:text-base text-slate-300 mb-6 text-center max-w-md">
        {error?.statusText || error?.message || "An unexpected error occurred."}
      </p>
      <Link
        to="/"
        className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm md:text-base font-medium transition-colors"
      >
        Go back home
      </Link>
    </div>
  );
};

export default ErrorPage;

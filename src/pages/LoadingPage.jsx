import React from "react";
import Spinner from "../ui/Spinner";

const LoadingPage = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-950 text-slate-100">
      <Spinner size="lg" />
      <p className="mt-4 text-sm md:text-base text-slate-300">
        Loading, please wait...
      </p>
    </div>
  );
};

export default LoadingPage;

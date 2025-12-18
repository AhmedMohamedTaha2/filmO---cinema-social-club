import React from "react";

const baseClasses =
  "w-full rounded-xl border border-red-500/40 bg-red-950/70 text-red-100 px-4 py-3 text-sm sm:text-[15px] flex gap-2 items-start shadow-lg shadow-red-900/40";

const titleClasses = "font-semibold text-red-200";
const messageClasses = "text-xs sm:text-sm text-red-100/90";

function InlineError({ title = "Error", message, className = "" }) {
  if (!message) return null;

  return (
    <div className={`${baseClasses} ${className}`}>
      <div className="mt-0.5 h-2 w-2 rounded-full bg-red-400 shadow-[0_0_12px_rgba(248,113,113,0.8)]" />
      <div className="flex-1 space-y-0.5">
        <p className={titleClasses}>{title}</p>
        <p className={messageClasses}>{message}</p>
      </div>
    </div>
  );
}

export default InlineError;

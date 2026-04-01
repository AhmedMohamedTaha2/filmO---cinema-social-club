import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch } from "react-redux";

const Search = ({
  label = "دور على فيلم السهرة...",
  type = "text",
  value,
  onChange,
  id = "search-input",
  ...props
}) => {
  const clearInput = () => {
    onChange({ target: { value: "" } });
  };




  return (
    <div className="relative w-full max-w-md mx-auto group">

      {/* glow */}
      <motion.div
        className="absolute -inset-1 rounded-xl bg-gradient-to-r from-primary/20 via-green-400/20 to-primary/20 blur-xl opacity-0 group-focus-within:opacity-100"
        transition={{ duration: 0.5 }}
      />

      {/* input container */}
      <div className="relative flex items-center border-b border-white/10">

        {/* icon */}
        <motion.div
          className="absolute right-0 text-white/30 group-focus-within:text-primary"
          animate={
            value
              ? { scale: 1.1, rotate: 8 }
              : { scale: 1, rotate: 0 }
          }
          transition={{ type: "spring", stiffness: 250, damping: 15 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </motion.div>

        {/* input */}
        <input
          type={type}
          id={id}
          value={value}
          onChange={onChange}
          placeholder=" "
          className="
          peer w-full py-4 pr-8 pl-0
          bg-transparent text-white
          border-none outline-none
          sm:text-sm
          placeholder-transparent
          focus:pt-6 focus:pb-2
          [&:not(:placeholder-shown)]:pt-6
          [&:not(:placeholder-shown)]:pb-2
          transition-all duration-300
        "
          {...props}
        />

        {/* floating label */}
        <label
          htmlFor={id}
          className="
          absolute left-0 top-1/2 -translate-y-1/2
          text-white/40 text-sm
          pointer-events-none
          transition-all duration-300
          origin-left
          peer-focus:-translate-y-6
          peer-focus:scale-90
          peer-focus:text-primary
          peer-[:not(:placeholder-shown)]:-translate-y-6
          peer-[:not(:placeholder-shown)]:scale-90
          peer-[:not(:placeholder-shown)]:text-primary
        "
        >
          {label}
        </label>

        {/* clear button */}
        <AnimatePresence>
          {value && (
            <motion.button
              onClick={clearInput}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ rotate: 90 }}
              className="absolute right-7 text-white/40 hover:text-white transition"
            >
              ✕
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* animated underline */}
      <motion.span
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-primary via-green-400 to-primary"
        animate={{
          width: value ? "100%" : "0%"
        }}
        transition={{ duration: 0.4 }}
      />

      {/* glow line */}
      <motion.div
        className="absolute bottom-0 left-0 h-[4px] w-full bg-primary/20 blur-xl"
        animate={{ opacity: value ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />
    </div>
  );
};

export default Search;
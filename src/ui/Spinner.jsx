import React from "react";
import { motion } from "framer-motion";

export const Spinner = ({ size = "md", className = "" }) => {
  const sizeClasses = {
    sm: "h-8 w-8 border-2",
    md: "h-16 w-16 border-t-2 border-b-2",
    lg: "h-24 w-24 border-t-3 border-b-3",
    xl: "h-32 w-32 border-t-4 border-b-4",
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <motion.div
        className={`${sizeClasses[size]} border-sky-500 rounded-full ${className}`}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
};

export default Spinner;

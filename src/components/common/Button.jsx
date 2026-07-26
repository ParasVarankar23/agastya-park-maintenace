"use client";

import { motion } from "framer-motion";

export default function Button({
  children,
  type = "button",
  onClick,
  className = "",
  disabled = false,
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full
        rounded-lg
        bg-blue-600
        px-5
        py-3
        font-semibold
        text-white
        shadow-md
        transition-all
        duration-300
        hover:bg-blue-700
        disabled:cursor-not-allowed
        disabled:bg-gray-400
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
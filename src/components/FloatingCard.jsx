"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";

export default function FloatingCard({
  color = "bg-blue-600",
  rotation = "rotate-0",
  icon: Icon,
  label,
  className = "",
  variant = "default",
  message,
}) {
  return (
    <motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  whileHover={{ scale: 1.05 }}
  className={`
    ${rotation}
    rounded-full
    shadow-xl
    absolute
    flex items-center gap-3

    min-w-[140px] sm:min-w-[160px] lg:min-w-[180px]
    px-5 py-3

    text-lg lg:text-xl

    ${
      variant === "portal"
        ? "bg-indigo-200 dark:bg-indigo-400/30 text-slate-900 dark:text-white"
        : `${color} text-white`
    }

    ${className}
  `}
>
  {variant === "portal" ? (
    <>
      <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
  <User size={22} className="text-white" />
</div>
      <div className="text-sm">
        <p className="font-medium">{label}</p>
        <p className="text-xs opacity-70">{message}</p>
      </div>
    </>
  ) : (
    <>
      {Icon && <Icon size={22} className="shrink-0" />}
      <span className="font-medium whitespace-nowrap">
        {label}
      </span>
    </>
  )}
</motion.div>
  );
}
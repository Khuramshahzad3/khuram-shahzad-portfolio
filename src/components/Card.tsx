import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  glass?: boolean;
  variants?: any;
}

export default function Card({
  children,
  className = "",
  onClick,
  hoverable = true,
  glass = true,
  variants
}: CardProps) {
  const baseClasses = glass ? "glass-card" : "bg-bg-card border border-border-line";
  const hoverClasses = hoverable 
    ? "hover:-translate-y-1.5 hover:shadow-lg hover:border-primary/20 transition-all duration-300 cursor-pointer" 
    : "";

  if (variants) {
    return (
      <motion.div
        variants={variants}
        onClick={onClick}
        className={`p-8 rounded-2xl ${baseClasses} ${hoverClasses} ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`p-8 rounded-2xl ${baseClasses} ${hoverClasses} ${className}`}
    >
      {children}
    </div>
  );
}

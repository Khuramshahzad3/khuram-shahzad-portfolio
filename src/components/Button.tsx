import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  download?: string;
  variant?: "primary" | "secondary" | "link";
  className?: string;
}

export default function Button({
  children,
  onClick,
  href,
  download,
  variant = "primary",
  className = ""
}: ButtonProps) {
  const baseClasses = "px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer inline-flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95";
  
  const variantStyles = {
    primary: "text-white bg-primary hover:bg-primary-hover shadow-lg shadow-primary/20",
    secondary: "text-text-sub bg-bg-page border border-border-line hover:bg-bg-card",
    link: "text-text-sub hover:text-primary !p-0 !bg-transparent !border-0 hover:scale-100 active:scale-100 cursor-pointer"
  };

  const resolvedClasses = variant === "link" 
    ? `${variantStyles.link} transition-colors ${className}`
    : `${baseClasses} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} download={download} className={resolvedClasses}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={resolvedClasses}>
      {children}
    </button>
  );
}

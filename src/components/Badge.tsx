interface BadgeProps {
  label: string;
  variant?: "primary" | "secondary" | "neutral" | "success";
  className?: string;
}

export default function Badge({ label, variant = "neutral", className = "" }: BadgeProps) {
  const variantStyles = {
    primary: "bg-brand-primary-light border-primary/10 text-primary",
    secondary: "bg-indigo-50 border-indigo-100 text-accent-indigo",
    neutral: "bg-bg-card border-border-line text-text-sub",
    success: "bg-accent-emerald-light border-accent-emerald/10 text-accent-emerald"
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono-code font-medium border ${variantStyles[variant]} ${className}`}>
      {label}
    </span>
  );
}

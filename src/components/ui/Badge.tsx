interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "navy" | "outline";
  className?: string;
}

const variants = {
  gold: "bg-gold text-white",
  navy: "bg-navy text-white",
  outline: "border border-gold text-gold",
};

export default function Badge({ children, variant = "gold", className = "" }: BadgeProps) {
  return (
    <span className={`inline-block px-3 py-1 text-xs font-display font-semibold uppercase tracking-widest ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}

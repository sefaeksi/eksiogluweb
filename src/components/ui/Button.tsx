import Link from "next/link";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const variants: Record<Variant, string> = {
  primary: "bg-gold text-white hover:opacity-90 transition-opacity",
  outline: "border border-navy text-navy hover:bg-navy hover:text-white transition-colors",
  ghost: "text-navy hover:text-gold transition-colors",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2.5 text-sm tracking-widest",
  md: "px-7 py-3.5 text-sm tracking-widest",
  lg: "px-10 py-4 text-base tracking-widest",
};

export default function Button({
  children, variant = "primary", size = "md",
  href, onClick, className = "", type = "button", disabled = false,
}: ButtonProps) {
  const base = `inline-flex items-center justify-center font-display font-semibold uppercase ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) return <Link href={href} className={base}>{children}</Link>;
  return <button type={type} onClick={onClick} disabled={disabled} className={base}>{children}</button>;
}

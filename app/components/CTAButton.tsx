import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

type CTAButtonProps = {
  to?: string;
  href?: string;
  label: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variantClasses = {
  primary:
    "bg-[var(--color-navy)] text-white hover:bg-[var(--color-navy-soft)] shadow-[var(--shadow-card)]",
  secondary:
    "border border-[var(--color-line)] bg-white text-[var(--color-navy)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]",
  ghost:
    "bg-transparent text-[var(--color-navy)] hover:text-[var(--color-gold)]",
};

export function CTAButton({
  to,
  href,
  label,
  variant = "primary",
  className = "",
}: CTAButtonProps) {
  const classes = `inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-[0.06em] transition-all duration-300 ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <a className={classes} href={href}>
        {label}
        <ArrowRight className="h-4 w-4" />
      </a>
    );
  }

  return (
    <Link className={classes} to={to ?? "/contact"}>
      {label}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

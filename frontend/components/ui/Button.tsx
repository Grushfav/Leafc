import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, MouseEventHandler } from "react";

const variants = {
  primary:
    "bg-accent text-accent-foreground hover:bg-brand-orange-light shadow-sm hover:shadow-glow accent-focus",
  secondary:
    "bg-charcoal text-white hover:bg-charcoal-light shadow-sm hover:shadow-md",
  outline:
    "border-2 border-charcoal bg-transparent text-charcoal hover:bg-charcoal hover:text-white",
  accent:
    "bg-gradient-to-r from-brand-orange to-brand-gold text-brand-navy font-bold shadow-sm hover:shadow-glow hover:brightness-105 accent-focus",
} as const;

const sizes = {
  sm: "h-8 px-3 text-[0.875rem]",
  /** 44px — header and other compact public targets. */
  touch: "h-11 px-4 text-[0.875rem]",
  md: "h-10 px-5 text-[0.875rem]",
  lg: "h-12 px-7 text-base",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
}

function buttonClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  className?: string,
) {
  return cn(
    "type-button inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold tracking-wide",
    "transition-all duration-200 ease-out",
    "disabled:pointer-events-none disabled:opacity-50",
    "active:scale-[0.98]",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  href,
  disabled,
  children,
  onClick,
  style,
  ...props
}: ButtonProps) {
  const classes = buttonClassName(variant, size, className);

  if (href) {
    const external = /^https?:\/\//i.test(href);
    const linkClass = cn(classes, disabled && "pointer-events-none opacity-50");
    if (external) {
      return (
        <a
          href={href}
          className={linkClass}
          style={style}
          aria-disabled={disabled || undefined}
          tabIndex={disabled ? -1 : undefined}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick as MouseEventHandler<HTMLAnchorElement> | undefined}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={linkClass}
        style={style}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={onClick as MouseEventHandler<HTMLAnchorElement> | undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      style={style}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}

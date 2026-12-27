import { Link } from "react-router-dom";
import type { ComponentProps, ReactNode } from "react";
import SiteIcon from "./SiteIcon";

type IconName = "arrow" | "calendar" | "whatsapp" | "call" | "local" | "check" | "none";
type Variant = "dark" | "light" | "sage" | "whatsapp" | "outline" | "outline-dark";

type SharedProps = {
  children: ReactNode;
  variant?: Variant;
  /** Some buttons carry an icon, some are plain text. Default: arrow. */
  icon?: IconName;
  className?: string;
};
type ButtonProps = SharedProps & (
  | ({ href: string } & Omit<ComponentProps<"a">, keyof SharedProps>)
  | ({ href?: never } & Omit<ComponentProps<"button">, keyof SharedProps>)
);

/**
 * Button system:
 * - Every button is a rounded pill.
 * - Filled buttons use a border in exactly the fill colour, so the
 *   edge never reads as a different outline.
 * - Outline buttons stay transparent (only a soft tint on hover) so
 *   photographs show through them.
 * - Icons, where present, sit in a different colour from the label:
 *   brass for arrows/calendar/call/location, green for WhatsApp.
 */
const variants: Record<Variant, { button: string; icon: string }> = {
  dark: {
    button: "border-forest bg-forest text-white hover:border-[#42604d] hover:bg-[#42604d]",
    icon: "text-[#d3ab6d]",
  },
  light: {
    button: "border-white bg-white text-forest hover:border-sage hover:bg-sage",
    icon: "text-[#a97c3f]",
  },
  sage: {
    button: "border-sage bg-sage text-forest hover:border-[#dcdccb] hover:bg-[#dcdccb]",
    icon: "text-[#a97c3f]",
  },
  whatsapp: {
    button: "border-[#1faa55] bg-[#1faa55] text-white hover:border-[#178a44] hover:bg-[#178a44]",
    icon: "text-white",
  },
  outline: {
    button: "border-white/70 bg-transparent text-white hover:border-white hover:bg-white/10",
    icon: "text-[#d3ab6d]",
  },
  "outline-dark": {
    button: "border-forest/40 bg-transparent text-forest hover:border-forest hover:bg-forest/5",
    icon: "text-[#a97c3f]",
  },
};

export default function Button({ children, variant = "dark", icon = "arrow", className = "", ...props }: ButtonProps) {
  const style = variants[variant];
  const iconColour = icon === "whatsapp" && variant !== "whatsapp"
    ? (variant === "light" || variant === "sage" || variant === "outline-dark" ? "text-[#178a44]" : "text-[#35d07f]")
    : style.icon;
  const classes = `group inline-flex min-h-12 max-w-full items-center justify-center gap-2.5 rounded-full border px-6 py-3 text-center text-sm font-medium leading-5 transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(20,35,28,0.55)] active:translate-y-0 focus-visible:outline-[#d3ab6d] motion-reduce:transition-none motion-reduce:hover:translate-y-0 disabled:pointer-events-none disabled:opacity-50 ${style.button} ${className}`;
  const content = <>{children}{icon !== "none" && <SiteIcon name={icon} size={17} className={`${iconColour} transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none`} />}</>;
  if ("href" in props && typeof props.href === "string") {
    const { href, ...linkProps } = props as ComponentProps<"a"> & { href: string };
    return href.startsWith("/") ? <Link {...linkProps} to={href} className={classes}>{content}</Link> : <a {...linkProps} href={href} className={classes}>{content}</a>;
  }
  return <button {...props as ComponentProps<"button">} className={classes}>{content}</button>;
}

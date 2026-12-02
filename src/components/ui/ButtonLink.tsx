import type { ComponentProps } from "react";

const variants = {
  gold: "btn-sheen bg-gold-gradient text-obsidian shadow-[0_0_28px_-8px_rgb(212_175_55/0.7)] hover:shadow-[0_0_40px_-6px_rgb(212_175_55/0.9)] hover:brightness-110",
  outline: "border border-gold/50 text-champagne hover:border-gold hover:bg-gold/10",
};

const sizes = {
  sm: "px-5 py-2.5",
  md: "px-8 py-4",
};

type Props = ComponentProps<"a"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** Opens in a new tab, for WhatsApp and other outside links. */
  external?: boolean;
};

export function ButtonLink({
  variant = "gold",
  size = "md",
  external = false,
  className = "",
  ...props
}: Props) {
  return (
    <a
      {...props}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`label-caps inline-flex items-center justify-center gap-2 rounded-full text-center sm:whitespace-nowrap transition duration-300 hover:-translate-y-0.5 active:translate-y-0 ${variants[variant]} ${sizes[size]} ${className}`}
    />
  );
}

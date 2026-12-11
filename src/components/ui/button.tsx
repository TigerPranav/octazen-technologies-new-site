"use client";

import type { ComponentProps, ElementType } from "react";
import MuiButton from "@mui/material/Button";
import NextLink from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
type ButtonSize = "default" | "sm" | "lg" | "icon";

function Button({
  className,
  variant = "default",
  size = "default",
  href,
  asChild: _asChild,
  ...props
}: Omit<ComponentProps<typeof MuiButton>, "variant" | "size" | "color" | "href"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  asChild?: boolean;
}) {
  const mapped =
    variant === "destructive"
      ? { variant: "contained" as const, color: "error" as const }
      : variant === "outline"
        ? { variant: "outlined" as const, color: "primary" as const }
        : variant === "secondary"
          ? { variant: "contained" as const, color: "secondary" as const }
          : variant === "ghost" || variant === "link"
            ? { variant: "text" as const, color: "primary" as const }
            : { variant: "contained" as const, color: "primary" as const };

  const external = Boolean(href && /^https?:/i.test(href));
  const linkProps = href
    ? external
      ? { component: "a" as ElementType, href, target: "_blank", rel: "noreferrer" }
      : { component: NextLink as ElementType, href }
    : {};

  return (
    <MuiButton
      disableElevation={false}
      {...linkProps}
      {...mapped}
      size={size === "lg" ? "large" : size === "sm" || size === "icon" ? "small" : "medium"}
      className={cn(size === "icon" && "min-w-9 px-0", variant === "link" && "underline-offset-4 hover:underline", className)}
      {...props}
    />
  );
}

export { Button };

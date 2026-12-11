import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  corners?: boolean;
}

export function Card({ className, corners, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-line",
        "bg-surface/80 backdrop-blur-sm",
        corners && "frame-corners",
        className,
      )}
      {...props}
    />
  );
}

import * as React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-1 text-xs font-medium",
  {
    variants: {
      variant: {
        default: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100",
        violet: "border-violet-300/20 bg-violet-300/10 text-violet-100",
        neutral: "border-white/10 bg-white/5 text-slate-200",
        success: "border-emerald-300/20 bg-emerald-300/10 text-emerald-100",
        warning: "border-amber-300/20 bg-amber-300/10 text-amber-100",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps): React.JSX.Element {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[color:var(--color-border-soft)] bg-[color:var(--color-surface)] text-[color:var(--text-dark)]",
        primary:
          "border-[color:#b5d4f4] bg-[color:var(--primary-light)] text-[color:var(--primary)]",
        teal: "border-[#1d9e75] bg-[var(--teal-light)] text-[#085041]",
        outline:
          "border-[color:var(--color-border-soft)] bg-transparent text-[color:var(--text-muted)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };

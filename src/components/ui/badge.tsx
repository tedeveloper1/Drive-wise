import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground border-border",
        available: "border-success/20 bg-success/10 text-success",
        rented: "border-primary/20 bg-primary/10 text-primary",
        sold: "border-muted-foreground/20 bg-muted text-muted-foreground",
        maintenance: "border-warning/20 bg-warning/10 text-warning",
        pending: "border-accent/20 bg-accent/10 text-accent-foreground",
        premium: "border-transparent bg-gradient-to-r from-accent to-warning text-accent-foreground",
        featured: "border-transparent bg-primary text-primary-foreground",
        new: "border-success/30 bg-success text-success-foreground",
        sale: "border-transparent bg-destructive/90 text-destructive-foreground",
        rent: "border-transparent bg-primary/90 text-primary-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };

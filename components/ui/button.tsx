import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn relative inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold tracking-[-0.005em] transition-[transform,box-shadow,background,border-color,color] duration-200 ease-out active:translate-y-px active:scale-[0.985] disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  {
    variants: {
      variant: {
        default:
          "btn-shine overflow-hidden [background:var(--btn-bg)] text-[var(--btn-fg)] shadow-[var(--btn-shadow)] hover:[background:var(--btn-bg-hover)] hover:-translate-y-px hover:[&_svg]:translate-x-0.5",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-card text-foreground shadow-e1 hover:border-ring/60 hover:bg-accent hover:text-accent-foreground hover:[&_svg]:translate-x-0.5",
        secondary:
          "border border-line bg-secondary text-secondary-foreground hover:border-ring/50",
        ghost: "text-muted-foreground hover:bg-secondary hover:text-foreground",
        link: "h-auto px-0 py-0 text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 text-[0.9375rem]",
        sm: "h-9 gap-1.5 rounded-[0.625rem] px-3.5 text-sm",
        lg: "h-[3.25rem] rounded-[0.875rem] px-6 text-base",
        icon: "size-11 p-0",
        "icon-sm": "size-9 p-0",
        "icon-lg": "size-12 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };

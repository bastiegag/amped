import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../../utils/cn";

export const buttonVariants = cva(
  "ui:inline-flex ui:items-center ui:justify-center ui:rounded-control ui:border-0 ui:font-sans ui:font-medium ui:transition-colors ui:focus-visible:outline-2 ui:focus-visible:outline-offset-2 ui:focus-visible:outline-focus ui:disabled:cursor-not-allowed ui:disabled:opacity-50 ui:motion-reduce:transition-none",
  {
    variants: {
      variant: {
        primary:
          "ui:bg-primary ui:text-primary-foreground ui:hover:bg-primary-hover",
        secondary:
          "ui:bg-secondary ui:text-secondary-foreground ui:hover:bg-secondary-hover",
      },
      size: {
        sm: "ui:min-h-9 ui:px-3 ui:text-sm",
        md: "ui:min-h-11 ui:px-4 ui:text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = ComponentPropsWithoutRef<"button"> &
  VariantProps<typeof buttonVariants>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { className, variant, size, type = "button", ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);

import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding font-sans text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-[transform,background-color,border-color,color,opacity] duration-200 outline-none select-none rounded-full shadow-sm focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:opacity-90 shadow-md shadow-primary/20",
        outline:
          "border-border/50 text-foreground bg-card/60 hover:bg-card/80 hover:border-primary/30",
        secondary:
          "bg-card/70 border border-border/40 text-secondary-foreground hover:bg-card/90",
        ghost:
          "text-foreground hover:bg-muted/60",
        destructive:
          "bg-destructive/10 text-destructive-strong hover:bg-destructive/20",
        link: "text-primary-strong underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-10 px-5 text-sm",
        xs: "h-7 px-3 text-xs",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-sm font-bold",
        icon: "size-10",
        "icon-xs": "size-7",
        "icon-sm": "size-9",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>

function Button({ className, variant = "default", size = "default", ...props }: ButtonProps) {
  return (
    <button data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
}

export { Button, buttonVariants }

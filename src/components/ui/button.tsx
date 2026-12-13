import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Anti-SLOP (docs/diseno-anti-slop.md): rectangular, sin píldora, sin sombra
// de color ni escala al presionar. El hover es un cambio de tinta, no de forma.
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding font-sans text-sm font-semibold whitespace-nowrap transition-[background-color,border-color,color] duration-150 outline-none select-none rounded-lg focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-strong",
        outline:
          "border-border text-foreground bg-card hover:border-primary-strong hover:text-primary-strong",
        secondary:
          "bg-card border border-border text-foreground hover:border-foreground/40",
        ghost:
          "text-foreground hover:bg-muted",
        destructive:
          "bg-destructive/10 text-destructive-strong hover:bg-destructive/20",
        link: "text-primary-strong underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-10 px-5",
        xs: "h-7 px-3 text-xs",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-base font-bold",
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

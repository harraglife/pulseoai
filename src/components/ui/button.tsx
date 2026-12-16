import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import "@/styles/lion/forms.css"

// Bouton lion (classes .btn du socle, src/styles/lion/base.css) : mêmes variantes qu'avant,
// pour que les appels existants restent valides.
const buttonVariants = cva("btn", {
  variants: {
    variant: {
      default: "btn--solid",
      outline: "btn--ghost",
      secondary: "btn--ghost",
      ghost: "btn--ghost",
      destructive: "btn--ghost",
      link: "btn--link no-arrow",
    },
    size: {
      default: "",
      xs: "btn--sm",
      sm: "btn--sm",
      lg: "btn--lg",
      icon: "btn--icon no-arrow",
      "icon-xs": "btn--sm btn--icon no-arrow",
      "icon-sm": "btn--sm btn--icon no-arrow",
      "icon-lg": "btn--lg btn--icon no-arrow",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
})

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

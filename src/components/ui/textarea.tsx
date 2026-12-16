import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      // zone de texte lion (src/styles/lion/base.css, réglée dans forms.css)
      className={cn("textarea", className)}
      {...props}
    />
  )
}

export { Textarea }

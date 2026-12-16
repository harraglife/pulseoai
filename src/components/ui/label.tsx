"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      // libellé lion (src/styles/lion/base.css, réglé dans forms.css)
      className={cn("label", className)}
      {...props}
    />
  )
}

export { Label }

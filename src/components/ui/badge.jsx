import * as React from "react"
import { cn } from "../../lib/utils"

function Badge({ className, variant = "default", ...props }) {
  const variants = {
    default: "bg-primary/20 text-primary hover:bg-primary/30 border-transparent",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 border-transparent",
    destructive: "bg-destructive/20 text-destructive border-transparent hover:bg-destructive/30",
    outline: "text-foreground",
    success: "bg-emerald-500/20 text-emerald-500 border-transparent hover:bg-emerald-500/30",
    warning: "bg-amber-500/20 text-amber-500 border-transparent hover:bg-amber-500/30",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }

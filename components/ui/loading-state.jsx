import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export function LoadingState({ children = "Loading…", className }) {
  return (
    <div
      role="status"
      className={cn("flex min-w-0 flex-col items-center justify-center gap-2 p-4 text-center text-xs font-medium text-muted-foreground", className)}
    >
      <Loader2 aria-hidden="true" className="size-6 shrink-0 text-primary motion-safe:animate-spin" />
      <span>{children}</span>
    </div>
  )
}

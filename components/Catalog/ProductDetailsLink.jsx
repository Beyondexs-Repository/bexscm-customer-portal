import Link from "next/link"
import { cn } from "@/lib/utils"

export function ProductDetailsLink({ productId, children, className, ...props }) {
  const id = String(productId ?? "").trim()

  if (!id) {
    return <span {...props} className={className}>{children}</span>
  }

  return (
    <Link
      {...props}
      href={`/catalog/details/?id=${encodeURIComponent(id)}`}
      className={cn(className, "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring")}
    >
      {children}
    </Link>
  )
}

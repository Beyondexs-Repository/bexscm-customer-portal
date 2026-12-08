import { Suspense } from "react"

import { ProductDetailsPageClient } from "@/components/Catalog/ProductDetailsPageClient"
import { LoadingState } from "@/components/ui/loading-state"

export default function ProductDetailsPage() {
  return (
    <Suspense fallback={<LoadingState className="min-h-full">Loading product…</LoadingState>}>
      <ProductDetailsPageClient />
    </Suspense>
  )
}

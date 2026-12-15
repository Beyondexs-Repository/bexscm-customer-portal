import { Suspense } from "react"
import { Catalog } from "@/components/Catalog/Catalog"
import { LoadingState } from "@/components/ui/loading-state"

export default function CatalogPage() {
  return (
    <Suspense fallback={<LoadingState className="h-full" />}>
      <Catalog />
    </Suspense>
  )
}

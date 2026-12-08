import { Suspense } from "react"

import InvoiceDetailsPageClient from "@/components/invoices/InvoiceDetailsPageClient"
import { LoadingState } from "@/components/ui/loading-state"

export default function InvoiceDetailsPage() {
  return (
    <Suspense fallback={<LoadingState className="min-h-full">Loading invoice...</LoadingState>}>
      <InvoiceDetailsPageClient />
    </Suspense>
  )
}

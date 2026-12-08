import { Suspense } from "react"

import InvoicesPageClient from "@/components/invoices/InvoicesPageClient"
import { LoadingState } from "@/components/ui/loading-state"

export default function InvoicesPage() {
  return (
    <Suspense fallback={<LoadingState className="min-h-full">Loading invoices...</LoadingState>}>
      <InvoicesPageClient />
    </Suspense>
  )
}

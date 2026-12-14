import { Suspense } from "react"

import InvoicesPageClient from "@/components/invoices/InvoicesPageClient"
import InvoiceSkeleton from "@/components/invoices/invoiceskeleton"

export default function InvoicesPage() {
  return (
    <Suspense fallback={<InvoiceSkeleton />}>
      <InvoicesPageClient />
    </Suspense>
  )
}

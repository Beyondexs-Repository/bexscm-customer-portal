// "use client"

// import Link from "next/link"
// import { useEffect, useState, useMemo } from "react"
// import { useSearchParams } from "next/navigation"
// import { useDispatch, useSelector } from "react-redux"
// import { ArrowLeft, FileDown, Share2, Loader2 } from "lucide-react"

// import { GetInvoicedetails, GetinvoicePDF } from "../../redux/slices/getSlice"
// import InvoicePagination from "@/components/invoices/InvoicePagination"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import { LoadingState } from "@/components/ui/loading-state"
// import ProductImage from "@/components/product-image"
// import { can } from "@/lib/permissions"


// const money = new Intl.NumberFormat("en-US", {
//   style: "currency",
//   currency: "USD",
// })

// const clean = (value) => String(value ?? "").trim()

// const date = (value) => {
//   const d = new Date(value)
//   return Number.isNaN(d.getTime())
//     ? "-"
//     : new Intl.DateTimeFormat("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//     }).format(d)
// }

// const rowOptions = [5, 10, 20, 50, 100]

// export default function InvoiceDetails({ invoiceId }) {
//   const searchParams = useSearchParams()
//   const dispatch = useDispatch()

//   const invoiceData = useSelector((state) => state.getSlice.GetInvoicedetailsdata)
//   const error = useSelector((state) => state.getSlice.GetInvoicedetailserror)

//   const pdfLoading = useSelector((state) => state.getSlice.GetinvoicePDFloading)

//   const requestedPage = Number.parseInt(searchParams.get("page") ?? "", 10) || 1
//   const requestedPageSize = Number.parseInt(searchParams.get("rows") ?? "", 10) || 5
//   const pageSize = rowOptions.includes(requestedPageSize) ? requestedPageSize : 5

//   const [role, setRole] = useState(null)
//   useEffect(() => {
//     setRole(localStorage.getItem("roles"))
//   }, [])

//   // false on every mount / invoice change -> loader shows until fresh data arrives
//   const [detailsReady, setDetailsReady] = useState(false)

//   // Fetch on every visit (cached Redux data is never shown first)
//   useEffect(() => {
//     // No invoice id -> nothing to fetch, show "Invoice not found." instead of an endless loader
//     if (!invoiceId) {
//       setDetailsReady(true)
//       return
//     }

//     let cancelled = false
//     setDetailsReady(false)

//     // a dispatched thunk resolves for success AND failure, so .finally always runs
//     dispatch(GetInvoicedetails(invoiceId)).finally(() => {
//       if (!cancelled) setDetailsReady(true)
//     })

//     return () => {
//       cancelled = true // ignore the result if the screen was left
//     }
//   }, [invoiceId, dispatch])

//   // Ignore stale data from a previously opened invoice
//   const invoice = useMemo(() => {
//     if (!invoiceData || clean(invoiceData.invoiceNumber) !== clean(invoiceId)) return null
//     return invoiceData
//   }, [invoiceData, invoiceId])

//   const lines = invoice?.items ?? []

//   const backButton = (
//     <Button asChild variant="ghost" size="sm" className="px-0">
//       <Link href="/invoices">
//         <ArrowLeft className="size-4" />
//         Back to Invoices
//       </Link>
//     </Button>
//   )

//   // Loader on first load AND every time you open this screen.
//   // IMPORTANT: keep this below every hook above.
//   if (!detailsReady) {
//     return <LoadingState className="min-h-full">Loading invoice...</LoadingState>
//   }

//   // Finished loading but there is nothing to show (error / wrong id)
//   if (!invoice) {
//     const message =
//       typeof error === "string"
//         ? error
//         : error?.message || "Invoice not found."

//     return (
//       <main className="space-y-3 p-4">
//         {backButton}
//         <div
//           role="alert"
//           className="flex flex-col items-center justify-center gap-2 py-16 text-center text-muted-foreground"
//         >
//           <p className="text-xs font-medium">{message}</p>
//         </div>
//       </main>
//     )
//   }

//   const total = Number(invoice.total) || 0
//   const balance = Number(invoice.balance) || 0
//   const paidAmount = Number(invoice.paidAmount) || 0
//   const statusLabel = clean(invoice.status) || "Open"

//   const totalPages = Math.max(1, Math.ceil(lines.length / pageSize))
//   const currentPage = Math.min(Math.max(requestedPage, 1), totalPages)
//   const start = (currentPage - 1) * pageSize
//   const products = lines.slice(start, start + pageSize)

//   const handleDownloadPdf = () => {
//     dispatch(GetinvoicePDF(invoiceId))
//       .unwrap()
//       .catch((err) => console.error("PDF download failed:", err))
//   }


//   return (
//     <main className="space-y-5 p-4">
//       {backButton}

//       <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
//         <div>
//           <div className="flex flex-wrap items-center gap-3">
//             <h1 className="text-2xl font-bold">Invoice No: {invoiceId}</h1>
//             <Badge className="bg-sky-500/10 text-sky-600" variant="secondary">
//               {statusLabel}
//             </Badge>
//           </div>
//           <p className="mt-1 text-sm text-muted-foreground">
//             {date(invoice.invoiceDate)} - Due {date(invoice.dueDate)}
//           </p>
//         </div>

//         <div className="grid w-full grid-cols-2 gap-2 sm:w-auto sm:min-w-80">
//           <Button variant="outline" size="sm" className="w-full"
//             onClick={handleDownloadPdf}
//             disabled={pdfLoading}>
//             {pdfLoading ? (
//               <Loader2 className="size-4 animate-spin" />
//             ) : (
//               <FileDown className="size-4" />
//             )}
//             {pdfLoading ? "Downloading..." : "Download"}
//           </Button>
//           {can(role, "invoice.share") && (
//             <Button size="sm" className="w-full">
//               <Share2 className="size-4" />
//               Share
//             </Button>
//           )}
//         </div>
//       </div>

//       <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
//         {[
//           ["Total", money.format(total)],
//           ["Paid Amount", money.format(paidAmount)],
//           ["Balance", money.format(balance)],
//           ["Status", statusLabel],
//         ].map(([label, value]) => (
//           <Card key={label} className="py-0">
//             <CardContent className="p-4">
//               <p className="text-xs font-semibold text-muted-foreground">{label}</p>
//               <p className="mt-2 text-lg font-bold">{value}</p>
//             </CardContent>
//           </Card>
//         ))}
//       </section>

//       <section className="space-y-2">
//         <h2 className="text-sm font-bold">Products Ordered ({lines.length})</h2>

//         <Card className="overflow-hidden py-0">
//           <CardContent className="p-0">
//             <div className="overflow-x-auto">
//               <table className="w-full min-w-[820px] text-left text-sm">
//                 <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
//                   <tr>
//                     <th className="px-4 py-3 font-medium">Product</th>
//                     <th className="px-4 py-3 font-medium">Unit Price</th>
//                     <th className="px-4 py-3 font-medium">Quantity</th>
//                     <th className="px-4 py-3 font-medium">Unit</th>
//                     <th className="px-4 py-3 text-right font-medium">Total</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y">
//                   {products.length > 0 ? (
//                     products.map((product, index) => (
//                       <tr key={`${product.itemNumber}-${start + index}`}>
//                         <td className="px-4 py-3">
//                           <div className="flex min-w-0 items-center gap-3">
//                             <ProductImage
//                               item={product}
//                               alt={clean(product.itemDescription)}
//                               className="size-11 shrink-0 rounded-md border object-cover"
//                             />
//                             <div className="min-w-0">
//                               <p className="truncate font-semibold">
//                                 {clean(product.itemDescription)}
//                               </p>
//                               <p className="truncate text-xs text-muted-foreground">
//                                 {clean(product.packSizeDescription)}
//                               </p>
//                             </div>
//                           </div>
//                         </td>
//                         <td className="px-4 py-3">
//                           {money.format(Number(product.unitPrice) || 0)}
//                         </td>
//                         <td className="px-4 py-3">{Number(product.quantity) || 0}</td>
//                         <td className="px-4 py-3">{clean(product.unit)}</td>
//                         <td className="px-4 py-3 text-right font-semibold">
//                           {money.format(Number(product.total) || 0)}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={5}
//                         className="px-4 py-12 text-center text-muted-foreground"
//                       >
//                         No products found.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>

//             <div className="@container flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs text-muted-foreground">
//               <span>
//                 Showing {lines.length === 0 ? 0 : start + 1} to{" "}
//                 {Math.min(start + pageSize, lines.length)} of {lines.length} products
//               </span>
//               <InvoicePagination
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 pageSize={pageSize}
//                 basePath={`/invoices/details/?id=${encodeURIComponent(invoiceId)}`}
//                 rowOptions={rowOptions}
//               />
//             </div>
//           </CardContent>
//         </Card>
//       </section>
//     </main>
//   )
// }
//Changed by Radhika on 11-12-2026 new invoicedetails page
"use client"

import Link from "next/link"
import { useEffect, useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { useDispatch, useSelector } from "react-redux"
import { useTranslations } from "next-intl"
import { toast } from "sonner"
import { ArrowLeft, FileDown, Share2, Loader2 } from "lucide-react"

import { Getbiinvoicesdetails, GetinvoicePDF } from "../../redux/slices/getSlice"
import InvoicePagination from "@/components/invoices/InvoicePagination"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { LoadingState } from "@/components/ui/loading-state"
import ProductImage from "@/components/product-image"
import { can } from "@/lib/permissions"

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })

const clean = (value) => String(value ?? "").trim()

// API date "11/22/2026" -> "Nov 22, 2026" (no timezone shift)
const date = (value) => {
  const m = clean(value).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/)
  const d = m ? new Date(Number(m[3]), Number(m[1]) - 1, Number(m[2])) : null
  return !d || Number.isNaN(d.getTime())
    ? "-"
    : new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(d)
}

const rowOptions = [5, 10, 20, 50, 100]

export default function InvoiceDetails({ invoiceId }) {
  const searchParams = useSearchParams()
  const dispatch = useDispatch()
  const t = useTranslations("invoicesPage")

  const invoiceData = useSelector((state) => state.getSlice.Getbiinvoicesdetaildata)
  const error = useSelector((state) => state.getSlice.Getbiinvoicesdetailserror)
  const headerList = useSelector((state) => state.getSlice.customerbiinvoicesdata)

  const pdfLoading = useSelector((state) => state.getSlice.GetinvoicePDFloading)

  const requestedPage = Number.parseInt(searchParams.get("page") ?? "", 10) || 1
  const requestedPageSize = Number.parseInt(searchParams.get("rows") ?? "", 10) || 5
  const pageSize = rowOptions.includes(requestedPageSize) ? requestedPageSize : 5

  const [role, setRole] = useState(null)
  useEffect(() => {
    setRole(localStorage.getItem("roles"))
  }, [])

  // Read localStorage only on the client
  const [custnmbr, setCustnmbr] = useState(null)
  useEffect(() => {
    setCustnmbr(localStorage.getItem("custnmbr") ?? "")
  }, [])

  // false on every mount / invoice change -> loader shows until fresh data arrives
  const [detailsReady, setDetailsReady] = useState(false)

  // Fetch on every visit (cached Redux data is never shown first)
  useEffect(() => {
    if (custnmbr === null) return // still reading localStorage

    // Missing id or customer -> nothing to fetch, show "Invoice not found." instead of an endless loader
    if (!invoiceId || !custnmbr) {
      setDetailsReady(true)
      return
    }

    let cancelled = false
    setDetailsReady(false)

    // a dispatched thunk resolves for success AND failure, so .finally always runs
    dispatch(Getbiinvoicesdetails({ custnmbr, invoiceNo: invoiceId })).finally(() => {
      if (!cancelled) setDetailsReady(true)
    })

    return () => {
      cancelled = true // ignore the result if the screen was left
    }
  }, [custnmbr, invoiceId, dispatch])

  // Ignore stale data from a previously opened invoice
  const invoice = useMemo(() => {
    if (!invoiceData || clean(invoiceData.invoiceNo) !== clean(invoiceId)) return null
    return invoiceData
  }, [invoiceData, invoiceId])

  // The detail API only returns lines. Header info (date, terms, ship to, invoice total)
  // comes from the invoices list already in Redux, when the user came from that list.
  const header = useMemo(() => {
    const match = (headerList ?? []).find(
      (inv) => clean(inv?.invoiceNo ?? inv?.details?.InvoiceNo) === clean(invoiceId),
    )
    return match?.details ?? null
  }, [headerList, invoiceId])

  const lines = invoice?.lines ?? []

  const backButton = (
    <Button asChild variant="ghost" size="sm" className="px-0">
      <Link href="/invoices">
        <ArrowLeft className="size-4" />
        Back to Invoices
      </Link>
    </Button>
  )

  // Loader on first load AND every time you open this screen.
  // IMPORTANT: keep this below every hook above.
  if (!detailsReady) {
    return <LoadingState className="min-h-full">Loading invoice...</LoadingState>
  }

  // Finished loading but there is nothing to show (error / wrong id)
  if (!invoice) {
    const message =
      typeof error === "string"
        ? error
        : error?.message || error?.Msg || "Invoice not found."

    return (
      <main className="space-y-3 p-4">
        {backButton}
        <div
          role="alert"
          className="flex flex-col items-center justify-center gap-2 py-16 text-center text-muted-foreground"
        >
          <p className="text-xs font-medium">{message}</p>
        </div>
      </main>
    )
  }

  const linesTotal = lines.reduce((sum, line) => sum + (Number(line.extension) || 0), 0)
  const totalWeight = lines.reduce((sum, line) => sum + (Number(line.itemWeight) || 0), 0)
  const total = header?.InvTotal != null ? Number(header.InvTotal) || 0 : linesTotal

  const totalPages = Math.max(1, Math.ceil(lines.length / pageSize))
  const currentPage = Math.min(Math.max(requestedPage, 1), totalPages)
  const start = (currentPage - 1) * pageSize
  const products = lines.slice(start, start + pageSize)

  const subtitle = [
    header?.InvoiceDate ? date(header.InvoiceDate) : null,
    header?.Terms ? clean(header.Terms) : null,
    header?.ShipToName ? `Ship to ${clean(header.ShipToName)}` : null,
  ]
    .filter(Boolean)
    .join(" - ")

  const handleOpenPdf = () => {
    dispatch(GetinvoicePDF(invoiceId))
      .unwrap()
      .catch((error) => toast.error(typeof error === "string" ? error : error?.message || t("openPdfFailed")))
  }

  return (
    <main className="space-y-5 p-4">
      {backButton}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold">Invoice No: {invoiceId}</h1>
            {header?.Route ? (
              <Badge className="bg-sky-500/10 text-sky-600" variant="secondary">
                Route {clean(header.Route)}
              </Badge>
            ) : null}
          </div>
          {subtitle ? <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p> : null}
        </div>

        <div className="grid w-full grid-cols-2 gap-2 sm:w-auto sm:min-w-80">
          <Button variant="outline" size="sm" className="w-full" onClick={handleOpenPdf} disabled={pdfLoading}>
            {pdfLoading ? <Loader2 className="size-4 animate-spin" /> : <FileDown className="size-4" />}
            {pdfLoading ? t("openingPdf") : t("invoiceButton")}
          </Button>
          {can(role, "invoice.share") && (
            <Button size="sm" className="w-full">
              <Share2 className="size-4" />
              Share
            </Button>
          )}
        </div>
      </div>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ["Total", money.format(total)],
          ["Total Weight", number.format(totalWeight)],
          ["Line Items", String(lines.length)],
          ["Sales Rep", clean(header?.SalesRep) || "-"],
        ].map(([label, value]) => (
          <Card key={label} className="py-0">
            <CardContent className="p-4">
              <p className="text-xs font-semibold text-muted-foreground">{label}</p>
              <p className="mt-2 text-lg font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="text-sm font-bold">Products Ordered ({lines.length})</h2>

        <Card className="overflow-hidden py-0">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Product</th>
                    <th className="px-4 py-3 font-medium">Ordered / Shipped</th>
                    <th className="px-4 py-3 text-right font-medium">Weight</th>
                    <th className="px-4 py-3 text-right font-medium">Unit Price</th>
                    <th className="px-4 py-3 font-medium">Unit</th>
                    <th className="px-4 py-3 text-right font-medium">Extension</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {products.length > 0 ? (
                    products.map((line, index) => (
                      <tr key={`${line.itemNo}-${line.lineSeq ?? start + index}`}>
                        <td className="px-4 py-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <ProductImage
                              item={{ ...line, itemNumber: line.itemNo, itemDescription: line.itemDesc }}
                              alt={clean(line.itemDesc)}
                              className="size-11 shrink-0 rounded-md border object-cover"
                            />
                            <div className="min-w-0">
                              <p className="truncate font-semibold">{clean(line.itemDesc)}</p>
                              <p className="truncate text-xs text-muted-foreground">
                                #{clean(line.itemNo)}
                                {line.frsFrzDry ? ` - ${clean(line.frsFrzDry)}` : ""}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">{clean(line.ordShipd) || "-"}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums">
                          {number.format(Number(line.itemWeight) || 0)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums">
                          {money.format(Number(line.unitPrice) || 0)}
                        </td>
                        <td className="px-4 py-3">{clean(line.uofM)}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-right font-semibold tabular-nums">
                          {money.format(Number(line.extension) || 0)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                        No products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="@container flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs text-muted-foreground">
              <span>
                Showing {lines.length === 0 ? 0 : start + 1} to {Math.min(start + pageSize, lines.length)} of{" "}
                {lines.length} products
              </span>
              <InvoicePagination
                currentPage={currentPage}
                totalPages={totalPages}
                pageSize={pageSize}
                basePath={`/invoices/details/?id=${encodeURIComponent(invoiceId)}`}
                rowOptions={rowOptions}
              />
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}

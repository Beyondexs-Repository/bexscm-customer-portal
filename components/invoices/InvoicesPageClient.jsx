// "use client"

// import Form from "next/form"
// import Link from "next/link"
// import { useEffect, useMemo, useRef, useState } from "react"
// import { useRouter, useSearchParams } from "next/navigation"
// import { useDispatch, useSelector } from "react-redux"
// import { useLocale, useTranslations } from "next-intl"
// import { Search, X, Filter, ReceiptText, DollarSign, CircleCheck, Clock, Download, Loader2 } from "lucide-react"

// import { GetCustomerInvoiceItems, GetinvoicePDF } from "../../redux/slices/getSlice"
// import InvoicePagination from "@/components/invoices/InvoicePagination"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuLabel,
//   DropdownMenuRadioGroup,
//   DropdownMenuRadioItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import { Input } from "@/components/ui/input"
// import { LoadingState } from "@/components/ui/loading-state"
// import { can } from "@/lib/permissions"


// const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })
// const rowOptions = [10, 20, 50, 100]
// const invoiceStatuses = ["open", "paid", "closed", "overdue"]

// export default function InvoicesPageClient() {
//   const t = useTranslations("invoicesPage")
//   const locale = useLocale()

//   const router = useRouter()
//   const searchParams = useSearchParams()
//   const searchFormRef = useRef(null)
//   const query = (searchParams.get("query") ?? "").trim()
//   const requestedStatus = (searchParams.get("status") ?? "").trim().toLowerCase()
//   const requestedPage = Number.parseInt(searchParams.get("page") ?? "", 10) || 1
//   const requestedPageSize = Number.parseInt(searchParams.get("rows") ?? "", 10) || 10
//   const pageSize = rowOptions.includes(requestedPageSize) ? requestedPageSize : 10

//   const dispatch = useDispatch()

//   const customerInvoicesdata = useSelector((state) => state.getSlice.customerInvoicesdata)
//   const error = useSelector((state) => state.getSlice.customerInvoiceserror)

//   const [downloadingId, setDownloadingId] = useState(null)

//   // Locale-aware date formatting
//   const formatDate = useMemo(() => {
//     const formatter = new Intl.DateTimeFormat(locale, {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//     })
//     return (value) => {
//       const d = new Date(value)
//       return Number.isNaN(d.getTime()) ? "-" : formatter.format(d)
//     }
//   }, [locale])

//   // Translate API status if a key exists, otherwise show the raw value
//   const translateStatus = (status) => {
//     const key = `status.${status.toLowerCase()}`
//     return t.has(key) ? t(key) : status
//   }

//   // Read localStorage only on the client
//   const [custnmbr, setCustnmbr] = useState(null)
//   useEffect(() => {
//     setCustnmbr(localStorage.getItem("custnmbr") ?? "")
//   }, [])

//   // false on every mount -> loader shows until fresh data arrives
//   const [invoicesReady, setInvoicesReady] = useState(false)

//   // Fetch on every visit once custnmbr is known (cached Redux data is never shown first)
//   useEffect(() => {
//     if (custnmbr === null) return // still reading localStorage

//     // No customer number -> nothing to fetch, show the empty state instead of an endless loader
//     if (!custnmbr) {
//       setInvoicesReady(true)
//       return
//     }

//     let cancelled = false
//     setInvoicesReady(false)

//     // a dispatched thunk resolves for success AND failure, so .finally always runs
//     dispatch(GetCustomerInvoiceItems(custnmbr)).finally(() => {
//       if (!cancelled) setInvoicesReady(true)
//     })

//     return () => {
//       cancelled = true // ignore the result if the screen was left
//     }
//   }, [custnmbr, dispatch])

//   const allInvoices = useMemo(
//     () =>
//       (customerInvoicesdata ?? []).map((inv) => {
//         const invoiceNumber = String(inv.invoiceNumber ?? "").trim() // API has trailing spaces
//         const status = String(inv.status ?? "").trim() || "Open"
//         const statusKey = status.toLowerCase()
//         return {
//           id: invoiceNumber,
//           invoiceNumber,
//           invoiceDateLabel: formatDate(inv.invoiceDate),
//           dueDateLabel: formatDate(inv.dueDate),
//           itemCount: inv.itemsCount ?? 0,
//           units: inv.unitsCount ?? 0,
//           total: Number(inv.total) || 0,
//           paidAmount: Number(inv.paidAmount) || 0,
//           balance: Number(inv.balance) || 0,
//           status,
//           statusKey,
//           statusTone: statusKey === "open" ? "blue" : "orange",
//         }
//       }),
//     [customerInvoicesdata, formatDate],
//   )

//   const statusOptions = new Map(invoiceStatuses.map((status) => [status, status]))
//   for (const { status, statusKey } of allInvoices) {
//     statusOptions.set(statusKey, status)
//   }
//   const statusFilter = statusOptions.has(requestedStatus) ? requestedStatus : ""
//   const statusLabel = statusFilter ? translateStatus(statusOptions.get(statusFilter)) : t("allStatuses")
//   const filterParams = new URLSearchParams()
//   if (statusFilter) filterParams.set("status", statusFilter)
//   const clearSearchParams = new URLSearchParams(filterParams)
//   clearSearchParams.set("rows", String(pageSize))

//   const normalizedQuery = query.toLowerCase()
//   const filteredInvoices = allInvoices.filter(
//     (invoice) =>
//       (!statusFilter || invoice.statusKey === statusFilter) &&
//       (!normalizedQuery ||
//         invoice.invoiceNumber.toLowerCase().includes(normalizedQuery) ||
//         invoice.statusKey.includes(normalizedQuery) ||
//         translateStatus(invoice.status).toLowerCase().includes(normalizedQuery)),
//   )

//   const totals = filteredInvoices.reduce(
//     (sum, invoice) => ({
//       amount: sum.amount + invoice.total,
//       paid: sum.paid + invoice.paidAmount,
//       due: sum.due + invoice.balance,
//     }),
//     { amount: 0, paid: 0, due: 0 },
//   )

//   const stats = [
//     { label: t("stats.totalInvoices"), value: filteredInvoices.length.toLocaleString(locale), icon: ReceiptText, color: "bg-blue-500/10 text-blue-600" },
//     { label: t("stats.totalAmount"), value: money.format(totals.amount), icon: DollarSign, color: "bg-violet-500/10 text-violet-600" },
//     { label: t("stats.paidAmount"), value: money.format(totals.paid), icon: CircleCheck, color: "bg-emerald-500/10 text-emerald-600" },
//     { label: t("stats.dueAmount"), value: money.format(totals.due), icon: Clock, color: "bg-amber-500/10 text-amber-600" },
//   ]

//   const totalPages = Math.max(1, Math.ceil(filteredInvoices.length / pageSize))
//   const currentPage = Math.min(Math.max(requestedPage, 1), totalPages)
//   const start = (currentPage - 1) * pageSize
//   const invoices = filteredInvoices.slice(start, start + pageSize)

//   const [role, setRole] = useState(null)
//   useEffect(() => {
//     setRole(localStorage.getItem("roles"))
//   }, [])
//   // role is null until localStorage is read; treat the list as visible until then
//   const showList = role === null || can(role, "invoice.list")

//   const handleStatusChange = (status) => {
//     const form = searchFormRef.current
//     if (!form) return

//     const query = String(new FormData(form).get("query") ?? "").trim()
//     const params = new URLSearchParams({ rows: String(pageSize) })
//     if (query) params.set("query", query)
//     if (status) params.set("status", status)
//     router.push(`/invoices?${params}`, { scroll: false })
//   }

//   const handleDownloadPdf = (invoiceNumber) => {
//     setDownloadingId(invoiceNumber)
//     dispatch(GetinvoicePDF(invoiceNumber))
//       .unwrap()
//       .catch((err) => console.error("PDF download failed:", err))
//       .finally(() => setDownloadingId(null))
//   }

//   const emptyMessage = error
//     ? typeof error === "string"
//       ? error
//       : error?.message || String(error)
//     : t("empty")

//   // Loader on first load AND every time you come back to this screen.
//   // IMPORTANT: keep this below every hook above.
//   if (!invoicesReady) {
//     return <LoadingState className="min-h-full">{t("loading")}</LoadingState>
//   }

//   return (
//     <main className="space-y-4 p-2 sm:space-y-5 sm:p-4">
//       <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4">
//         {stats.map(({ label, value, icon: Icon, color }) => (
//           <Card key={label} className="py-2.5 sm:py-4">
//             <CardContent className="flex items-center gap-1.5 px-2.5 sm:gap-3 sm:px-4">
//               <span className={`grid size-7 shrink-0 place-items-center rounded-lg sm:size-10 ${color}`}><Icon className="size-3.5 sm:size-5" /></span>
//               <div className="min-w-0">
//                 <p className="text-[10px] leading-3 font-medium text-muted-foreground sm:text-xs sm:leading-normal">{label}</p>
//                 <p className="mt-0.5 whitespace-nowrap text-[11px] font-semibold tabular-nums sm:mt-1 sm:text-xl">{value}</p>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       <div className="flex items-center justify-between gap-2 sm:gap-3">
//         <Form ref={searchFormRef} action="/invoices" scroll={false} className="relative min-w-0 flex-1 sm:max-w-64">
//           <Input
//             key={query}
//             name="query"
//             defaultValue={query}
//             className="h-9 pr-14 text-xs md:text-xs"
//             placeholder={t("searchPlaceholder")}
//             aria-label={t("searchAria")}
//             enterKeyHint="search"
//           />
//           <button
//             type="submit"
//             aria-label={t("searchButton")}
//             className="absolute inset-y-0 right-1 grid w-7 place-items-center rounded-md text-muted-foreground hover:text-foreground"
//           >
//             <Search aria-hidden="true" className="size-4" />
//           </button>
//           {query ? (
//             <Link
//               href={`/invoices?${clearSearchParams}`}
//               aria-label={t("clearSearchAria")}
//               className="absolute right-8 top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
//             >
//               <X className="size-4" />
//             </Link>
//           ) : null}
//           <input type="hidden" name="rows" value={pageSize} />
//           <input type="hidden" name="status" value={statusFilter} />
//         </Form>
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button
//               type="button"
//               variant={statusFilter ? "secondary" : "outline"}
//               size="sm"
//               className="h-9 w-9 px-0 text-xs sm:w-auto sm:gap-2 sm:px-3"
//               aria-label={`${t("columns.status")} (${statusLabel})`}
//             >
//               <Filter aria-hidden="true" className="size-3.5" />
//               <span className="hidden max-w-40 truncate sm:inline">{statusLabel}</span>
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end" className="min-w-40">
//             <DropdownMenuLabel>{t("columns.status")}</DropdownMenuLabel>
//             <DropdownMenuRadioGroup value={statusFilter} onValueChange={handleStatusChange}>
//               <DropdownMenuRadioItem value="">{t("allStatuses")}</DropdownMenuRadioItem>
//               {Array.from(statusOptions, ([value, status]) => (
//                 <DropdownMenuRadioItem key={value} value={value}>
//                   {translateStatus(status)}
//                 </DropdownMenuRadioItem>
//               ))}
//             </DropdownMenuRadioGroup>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </div>

//       {showList && (
//         <Card className="overflow-hidden py-0">
//           <CardContent className="p-0">
//             <div className="overflow-x-auto">
//               <table aria-label={t("title")} className="w-full min-w-[1040px] text-left text-sm">
//                 <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
//                   <tr>
//                     <th className="px-6 py-3 font-medium">{t("columns.invoice")}</th>
//                     <th className="px-4 py-3 font-medium">{t("columns.invoiceDate")}</th>
//                     <th className="px-4 py-3 font-medium">{t("columns.dueDate")}</th>
//                     <th className="px-4 py-3 font-medium">{t("columns.items")}</th>
//                     <th className="px-4 py-3 font-medium">{t("columns.total")}</th>
//                     <th className="px-4 py-3 font-medium">{t("columns.paidAmount")}</th>
//                     <th className="px-4 py-3 font-medium">{t("columns.balance")}</th>
//                     <th className="px-4 py-3 font-medium">{t("columns.status")}</th>
//                     <th className="px-4 py-3 font-medium">{t("columns.action")}</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y">
//                   {invoices.length > 0 ? (
//                     invoices.map((invoice) => (
//                       <tr key={invoice.id} className="hover:bg-muted/30">
//                         <td className="px-6 py-4">
//                           <Link
//                             href={`/invoices/details/?id=${encodeURIComponent(invoice.invoiceNumber)}`}
//                             className="font-semibold hover:text-primary"
//                           >
//                             {invoice.invoiceNumber}
//                           </Link>
//                         </td>
//                         <td className="whitespace-nowrap px-4 py-4">{invoice.invoiceDateLabel}</td>
//                         <td className="whitespace-nowrap px-4 py-4">{invoice.dueDateLabel}</td>
//                         <td className="px-4 py-4">
//                           {t("products", { count: invoice.itemCount })}
//                           <p className="text-xs text-muted-foreground">
//                             {t("units", { count: invoice.units })}
//                           </p>
//                         </td>
//                         <td className="whitespace-nowrap px-4 py-4 font-semibold">
//                           {money.format(invoice.total)}
//                         </td>
//                         <td className="whitespace-nowrap px-4 py-4">
//                           {money.format(invoice.paidAmount)}
//                         </td>
//                         <td className="whitespace-nowrap px-4 py-4 font-semibold">
//                           {money.format(invoice.balance)}
//                         </td>
//                         <td className="px-4 py-4">
//                           <Badge
//                             variant="secondary"
//                             className={
//                               invoice.statusTone === "orange"
//                                 ? "bg-amber-500/10 text-amber-600"
//                                 : "bg-sky-500/10 text-sky-600"
//                             }
//                           >
//                             {translateStatus(invoice.status)}
//                           </Badge>
//                         </td>
//                         <td className="px-4 py-4">
//                           <Button
//                             variant="outline"
//                             size="sm"
//                             disabled={downloadingId === invoice.invoiceNumber}
//                             onClick={() => handleDownloadPdf(invoice.invoiceNumber)}
//                           >
//                             {downloadingId === invoice.invoiceNumber ? (
//                               <>
//                                 <Loader2 className="size-4 animate-spin" />
//                                 Downloading
//                               </>
//                             ) : (
//                               <>
//                                 <Download className="size-4" />
//                                 {t("invoiceButton")}
//                               </>
//                             )}
//                           </Button>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan={9} className={`px-6 py-12 text-center ${error ? "font-medium text-destructive" : "text-muted-foreground"}`}>
//                         {emptyMessage}
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>

//             <div className="@container flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs text-muted-foreground">
//               <span>
//                 {t("showing", {
//                   from: filteredInvoices.length === 0 ? 0 : start + 1,
//                   to: Math.min(start + pageSize, filteredInvoices.length),
//                   total: filteredInvoices.length,
//                 })}
//               </span>
//               <InvoicePagination
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 pageSize={pageSize}
//                 query={query}
//                 basePath={statusFilter ? `/invoices?${filterParams}` : "/invoices"}
//               />
//             </div>
//           </CardContent>
//         </Card>
//       )}
//     </main>
//   )
// }

// Changed by Radhika on 11-12-2026

"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useDispatch, useSelector } from "react-redux"
import { useLocale, useTranslations } from "next-intl"
import { toast } from "sonner"
import {
  ReceiptText,
  DollarSign,
  Package,
  Scale,
  Download,
  AlertTriangle,
  Loader2,
} from "lucide-react"

import OrderHistoryFilters from "@/components/OrderHistoryFilters"
import { useCustomerOrders } from "@/hooks/useCustomerOrders"
import { useSelectedStoreNo } from "@/hooks/useSelectedStoreNo"
import { getCustomerNumber } from "@/lib/customer"
import {
  invoiceFilters, invoiceFilterParams, invoiceOrderFields, matchesOrderFilters,
  ordersByInvoice, parseHistoryDate, sortHistory,
} from "@/lib/order-history-filters"
import { GetCustomerbiinvoicesheader, GetinvoicePDF } from "../../redux/slices/getSlice"
import InvoicePagination from "@/components/invoices/InvoicePagination"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  InvoicePaginationSkeleton,
  InvoiceRowsSkeleton,
  InvoiceValueSkeleton,
} from "./invoiceskeleton"
import { can, canAct } from "@/lib/permissions"

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })
const rowOptions = [10, 20, 50, 100]
const clean = (value) => String(value ?? "").trim()
const statusOptions = [["all", "All"], ["open", "Open"], ["overdue", "Overdue"]]

// Same rule for the Overdue card and the Open / Overdue filter
function isOverdue(invoice) {
  const days = invoice.terms.match(/\d+/)?.[0] // "Net 21" -> 21
  const date = parseHistoryDate(invoice.invoiceDate)
  if (!days || !date || Number.isNaN(date.getTime()) || invoice.total <= 0) return false

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const dueDate = new Date(date)
  dueDate.setHours(0, 0, 0, 0)
  dueDate.setDate(dueDate.getDate() + Number(days))
  return dueDate < today
}

export default function InvoicesPageClient() {
  const t = useTranslations("invoicesPage")
  const locale = useLocale()

  const router = useRouter()
  const searchParams = useSearchParams()
  const dispatch = useDispatch()

  // Search text that is saved in the URL (used for first load, pagination, back/forward)
  const query = (searchParams.get("query") ?? "").trim()
  const requestedPage = Number.parseInt(searchParams.get("page") ?? "", 10) || 1
  const requestedPageSize = Number.parseInt(searchParams.get("rows") ?? "", 10) || 10
  const pageSize = rowOptions.includes(requestedPageSize) ? requestedPageSize : 10

  // What the person is typing right now. The table filters on this, so results update on every letter.
  const [draftQuery, setDraftQuery] = useState(query)

  const [previousQuery, setPreviousQuery] = useState(query)
  if (query !== previousQuery) {
    setPreviousQuery(query)
    setDraftQuery(query)
  }

  // Invoices have no Order Type / Order Status filter; "due" holds the Invoice Status
  const filters = { ...invoiceFilters(searchParams), type: "all", status: "all" }
  const requestedDue = searchParams.get("due")
  const due = requestedDue === "open" || requestedDue === "overdue" ? requestedDue : "all"
  const { from: fromDate, to: toDate } = filters
  const customerbiinvoicesdata = useSelector((state) => state.getSlice.customerbiinvoicesdata)
  const error = useSelector((state) => state.getSlice.customerbiinvoiceserror)

  const [openingInvoiceId, setOpeningInvoiceId] = useState(null)

  // Locale-aware date formatting for API dates
  const formatDate = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    return (value) => {
      const d = parseHistoryDate(value)
      return !d || Number.isNaN(d.getTime()) ? "-" : formatter.format(d)
    }
  }, [locale])

  const custnmbr = getCustomerNumber()
  const role = typeof window === "undefined" ? null : localStorage.getItem("roles")
  const showList = role === null || can(role, "invoice.list")
  const { orders, isLoading: loadingOrders } = useCustomerOrders(
    showList && canAct(role, "order.history") ? custnmbr : null,
  )

  const linkedOrders = useMemo(() => ordersByInvoice(orders), [orders])
  const needsOrderData = filters.type !== "all" || filters.status !== "all"

const addressCode = useSelectedStoreNo()
const [loadedRange, setLoadedRange] = useState(null)
const rangeKey = `${custnmbr}:${addressCode}:${fromDate}:${toDate}`
  const loading = useSelector((state) => state.getSlice.customerbiinvoicesloading)
  const invoicesReady = !custnmbr || (!loading && loadedRange === rangeKey && !(needsOrderData && loadingOrders))

useEffect(() => {
  if (!custnmbr || addressCode === null) return

  const request = dispatch(
    GetCustomerbiinvoicesheader({ custnmbr, fromDate, toDate, addressCode }),
  )
  request.then((action) => {
    if (!action.meta.aborted) setLoadedRange(rangeKey)
  })

  return () => request.abort()
}, [custnmbr, fromDate, toDate, addressCode, dispatch, rangeKey])

  // Map the biinvoices response -> table rows
  const allInvoices = useMemo(
    () =>
      (customerbiinvoicesdata ?? []).map((inv, index) => {
        const d = inv?.details ?? {}
        const invoiceNo = clean(inv?.invoiceNo ?? d.InvoiceNo)
        return {
          id: `${invoiceNo}-${index}`,
          invoiceNo,
          ...invoiceOrderFields(inv, linkedOrders),
          invoiceDate: d.InvoiceDate ?? inv.invoiceDate,
          invoiceDateLabel: formatDate(d.InvoiceDate ?? inv.invoiceDate),
          terms: clean(d.Terms) || "-",
          salesRep: clean(d.SalesRep) || "-",
          route: clean(d.Route) || "-",
          shipTo: clean(d.ShipToName) || "-",
          shipToCity: clean(d.ShipToCityStZip),
          cases: Number(d.TotCases) || 0,
          weight: Number(d.TotWeight) || 0,
          total: Number(d.InvTotal) || 0,
        }
      }),
    [customerbiinvoicesdata, formatDate, linkedOrders],
  )

  // Live filter: runs on every keystroke
  const searchText = draftQuery.trim()
  const normalizedQuery = searchText.toLowerCase()
  // The invoice endpoint already scopes the records to the requested dates.
  const matchedInvoices = sortHistory(
    allInvoices.filter((invoice) => matchesOrderFilters(invoice, filters) && (
      !normalizedQuery || [invoice.invoiceNo, invoice.salesRep, invoice.route, invoice.shipTo]
        .some((value) => value.toLowerCase().includes(normalizedQuery))
    )),
    { sort: filters.sort },
    (invoice) => invoice.invoiceDate,
  )

  const filteredInvoices = matchedInvoices.filter(
    (invoice) => due === "all" || isOverdue(invoice) === (due === "overdue"),
  )

  const totals = filteredInvoices.reduce(
    (sum, invoice) => ({
      amount: sum.amount + invoice.total,
      cases: sum.cases + invoice.cases,
      weight: sum.weight + invoice.weight,
    }),
    { amount: 0, cases: 0, weight: 0 },
  )


  // Counted before the status filter, so the card stays the same on All / Open / Overdue
  const overdue = matchedInvoices.filter(isOverdue).reduce(
    (sum, invoice) => ({ amount: sum.amount + invoice.total, count: sum.count + 1 }),
    { amount: 0, count: 0 },
  )

const invoiceCount = `${filteredInvoices.length.toLocaleString(locale)} ${filteredInvoices.length === 1 ? "invoice" : "invoices"}`

const stats = [
  {
    label: "Total Invoices",
    value: filteredInvoices.length.toLocaleString(locale),
    icon: ReceiptText,
  },
  { label: "Total Billed", value: money.format(totals.amount), icon: DollarSign },
  {
    label: "Overdue",
    value: money.format(overdue.amount),
    note: `${overdue.count} overdue`,
    danger: overdue.amount > 0,
    icon: AlertTriangle,
    onClick: () => changeFilters({ ...filters, status: "overdue" }),
  },
  {
    label: "Total Weight",
    value: totals.weight.toLocaleString(locale, { maximumFractionDigits: 1 }),
    icon: Scale,
  },
]
//   const stats = [
//     // { label: t("stats.totalInvoices"), value: filteredInvoices.length.toLocaleString(locale), icon: ReceiptText },
//     {
//     label: "Outstanding",
//     value: money.format(totals.amount),
//     note: `${filteredInvoices.length.toLocaleString(locale)} ${filteredInvoices.length === 1 ? "invoice" : "invoices"}`,
//     icon: ReceiptText,
//   },
// {
//   label: "Overdue",
//   value: money.format(overdue.amount),
//   note: overdue.count > 0 ? `⚠ ${overdue.count} overdue` : "0 overdue",
//   danger: overdue.amount > 0,
// },  {
//       label: "Total Weight",
//       value: totals.weight.toLocaleString(locale, { maximumFractionDigits: 1 }),
//       icon: Scale,
//   },
//   { label: "Total billed", value: money.format(totals.amount), icon: DollarSign },

//   ]

  const totalPages = Math.max(1, Math.ceil(filteredInvoices.length / pageSize))
  const currentPage = Math.min(Math.max(requestedPage, 1), totalPages)
  const start = (currentPage - 1) * pageSize
  const invoices = filteredInvoices.slice(start, start + pageSize)

  const rangeParams = invoiceFilterParams(filters)

  function changeFilters(next) {
    const params = invoiceFilterParams({ ...next, type: "all", status: "all" })
    const nextDue = next.status
    if (nextDue !== "all") params.set("due", nextDue)
    params.set("rows", String(pageSize))
    if (searchText) params.set("query", searchText)
    router.push(`/invoices?${params}`, { scroll: false })
  }

  function changeSearch(value) {
    setDraftQuery(value)
    if (requestedPage > 1) {
      const params = new URLSearchParams(searchParams.toString())
      params.delete("page")
      router.replace(`/invoices?${params}`, { scroll: false })
    }
  }

  const handleOpenPdf = (invoiceNo) => {
    setOpeningInvoiceId(invoiceNo)
    dispatch(GetinvoicePDF(invoiceNo))
      .unwrap()
      .catch((error) => toast.error(typeof error === "string" ? error : error?.message || t("openPdfFailed")))
      .finally(() => setOpeningInvoiceId((current) => current === invoiceNo ? null : current))
  }

  const emptyMessage = error
    ? typeof error === "string"
      ? error
      : error?.message || error?.Msg || String(error)
    : t("empty")

  return (
    <main className="space-y-4 p-2 sm:space-y-5 sm:p-4">
      {!invoicesReady && <span role="status" className="sr-only">{t("loading")}</span>}
      <div aria-busy={!invoicesReady} className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4">
       {stats.map(({ label, value, note, danger, onClick, icon: Icon }) => {
  const red = invoicesReady && danger
  const muted = red ? "text-red-700 dark:text-red-300" : "text-muted-foreground"

  return (
    <Card
      key={label}
      {...(onClick && {
        role: "button",
        tabIndex: 0,
        "aria-pressed": due === "overdue",
        onClick,
        onKeyDown: (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            onClick()
          }
        },
      })}
      className={`py-2.5 sm:py-4 ${onClick ? "cursor-pointer hover:shadow-md" : ""} ${red ? "bg-red-50 ring-red-200 dark:bg-red-950/40 dark:ring-red-800" : ""}`}>
      <CardContent className="flex items-center gap-1.5 px-2.5 sm:gap-3 sm:px-4">
        {/* {Icon && (
          <span className="icon-badge size-7 sm:size-10">
            <Icon aria-hidden="true" className="size-3.5 sm:size-5" />
          </span>
        )} */}
        {Icon && (
  <span className={`icon-badge size-7 sm:size-10 ${red ? "!bg-red-100 !text-red-700 dark:!bg-red-900 dark:!text-red-200" : ""}`}>
    <Icon aria-hidden="true" className="size-3.5 sm:size-5" />
  </span>
)}
        <div className="min-w-0">
          <p className={`text-[10px] leading-3 font-medium sm:text-xs sm:leading-normal ${muted}`}>{label}</p>
          {invoicesReady ? (
            <>
              <p className={`mt-0.5 whitespace-nowrap text-[11px] font-semibold tabular-nums sm:mt-1 sm:text-xl ${red ? muted : ""}`}>{value}</p>
              {note && <p className={`text-[10px] sm:text-xs ${muted}`}>{note}</p>}
            </>
          ) : (
            <InvoiceValueSkeleton />
          )}
        </div>
      </CardContent>
    </Card>
  )
})}
      </div>

      <OrderHistoryFilters
        filters={{ ...filters, status: due }}
        hideType
        statusLabel="Invoice Status"
        statusChoices={statusOptions}
        records={allInvoices}
        onChange={changeFilters}
        search={draftQuery}
        onSearch={changeSearch}
        placeholder={t("searchPlaceholder")}
      />

      {showList && (
        <Card className="overflow-hidden py-0">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table aria-busy={!invoicesReady} aria-label={t("title")} className="w-full min-w-[1100px] text-left text-sm">
                <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="px-6 py-3 font-medium">{t("columns.invoice")}</th>
                    <th className="px-4 py-3 font-medium">{t("columns.invoiceDate")}</th>
                    <th className="px-4 py-3 font-medium">Terms</th>
                    <th className="px-4 py-3 font-medium">Sales Rep</th>
                    <th className="px-4 py-3 font-medium">Route</th>
                    <th className="px-4 py-3 font-medium">Ship To</th>
                    <th className="px-4 py-3 text-right font-medium">Cases</th>
                    <th className="px-4 py-3 text-right font-medium">Weight</th>
                    <th className="px-4 py-3 text-right font-medium">{t("columns.total")}</th>
                    <th className="px-4 py-3 font-medium">{t("columns.action")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {!invoicesReady ? (
                    <InvoiceRowsSkeleton rows={pageSize} />
                  ) : invoices.length > 0 ? (
                    invoices.map((invoice) => (
                      <tr key={invoice.id} className="hover:bg-muted/30">
                        <td className="px-6 py-4">
                          <Link
                            href={`/invoices/details/?id=${encodeURIComponent(invoice.invoiceNo)}`}
                            className="font-semibold hover:text-primary"
                          >
                            {invoice.invoiceNo}
                          </Link>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4">{invoice.invoiceDateLabel}</td>
                        <td className="whitespace-nowrap px-4 py-4">{invoice.terms}</td>
                        <td className="whitespace-nowrap px-4 py-4">{invoice.salesRep}</td>
                        <td className="whitespace-nowrap px-4 py-4">{invoice.route}</td>
                        <td className="px-4 py-4">
                          <p className="max-w-56 truncate">{invoice.shipTo}</p>
                          {invoice.shipToCity ? (
                            <p className="max-w-56 truncate text-xs text-muted-foreground">{invoice.shipToCity}</p>
                          ) : null}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-right tabular-nums">
                          {invoice.cases.toLocaleString(locale)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-right tabular-nums">
                          {invoice.weight.toLocaleString(locale, { maximumFractionDigits: 1 })}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-right font-semibold tabular-nums">
                          {money.format(invoice.total)}
                        </td>
                        <td className="px-4 py-4">
                          <Button
                            variant="default"
                            size="sm"
                            disabled={openingInvoiceId === invoice.invoiceNo}
                            onClick={() => handleOpenPdf(invoice.invoiceNo)}
                          >
                            {openingInvoiceId === invoice.invoiceNo ? (
                              <>
                                <Loader2 className="size-4 animate-spin" />
                                {t("openingPdf")}
                              </>
                            ) : (
                              <>
                                <Download className="size-4" />
                                {t("invoiceButton")}
                              </>
                            )}
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={10} className={`px-6 py-12 text-center ${error ? "font-medium text-destructive" : "text-muted-foreground"}`}>
                        {emptyMessage}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {invoicesReady ? (
              <div className="@container flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs text-muted-foreground">
                <span>
                  {t("showing", {
                    from: filteredInvoices.length === 0 ? 0 : start + 1,
                    to: Math.min(start + pageSize, filteredInvoices.length),
                    total: filteredInvoices.length,
                  })}
                </span>
                <InvoicePagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  pageSize={pageSize}
                  query={searchText}
                  basePath={`/invoices?${rangeParams}${due === "all" ? "" : `&due=${due}`}`}
                />
              </div>
            ) : (
              <InvoicePaginationSkeleton />
            )}
          </CardContent>
        </Card>
      )}
    </main>
  )
}
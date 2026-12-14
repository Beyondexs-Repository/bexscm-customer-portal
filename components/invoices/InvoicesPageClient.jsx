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

import Form from "next/form"
import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useDispatch, useSelector } from "react-redux"
import { useLocale, useTranslations } from "next-intl"
import {
  Search,
  X,
  ReceiptText,
  DollarSign,
  Package,
  Scale,
  Download,
  Loader2,
  CalendarDays,
  RotateCcw,
} from "lucide-react"

import {GetCustomerbiinvoicesheader, GetinvoicePDF } from "../../redux/slices/getSlice"
import InvoicePagination from "@/components/invoices/InvoicePagination"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { LoadingState } from "@/components/ui/loading-state"
import { can } from "@/lib/permissions"

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })
const rowOptions = [10, 20, 50, 100]
const DEFAULT_RANGE_DAYS = 7

// ---------- date helpers (no timezone shifts) ----------
const pad = (n) => String(n).padStart(2, "0")

// Date -> "YYYY-MM-DD" using LOCAL date parts
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

const isISODate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value ?? "")

const defaultDates = () => {
  const to = new Date()
  const from = new Date()
  from.setDate(to.getDate() - DEFAULT_RANGE_DAYS)
  return { from: toISO(from), to: toISO(to) }
}

// API date "11/22/2026" -> Date (local). Also accepts "YYYY-MM-DD".
const parseApiDate = (value) => {
  const text = String(value ?? "").trim()
  const us = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/)
  if (us) return new Date(Number(us[3]), Number(us[1]) - 1, Number(us[2]))
  const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (iso) return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]))
  return null
}

const clean = (value) => String(value ?? "").trim()

export default function InvoicesPageClient() {
  const t = useTranslations("invoicesPage")
  const locale = useLocale()

  const router = useRouter()
  const searchParams = useSearchParams()
  const searchFormRef = useRef(null)
  const dispatch = useDispatch()

  const query = (searchParams.get("query") ?? "").trim()
  const requestedPage = Number.parseInt(searchParams.get("page") ?? "", 10) || 1
  const requestedPageSize = Number.parseInt(searchParams.get("rows") ?? "", 10) || 10
  const pageSize = rowOptions.includes(requestedPageSize) ? requestedPageSize : 10

  // Applied date range lives in the URL (?from=YYYY-MM-DD&to=YYYY-MM-DD)
  const defaults = defaultDates()
  const fromParam = searchParams.get("from")
  const toParam = searchParams.get("to")
  const fromDate = isISODate(fromParam) ? fromParam : defaults.from
  const toDate = isISODate(toParam) ? toParam : defaults.to

  // Draft values typed in the date inputs (applied only when "Apply" is clicked)
  const [draftFrom, setDraftFrom] = useState(fromDate)
  const [draftTo, setDraftTo] = useState(toDate)
  const [dateError, setDateError] = useState("")


  const [draftQuery, setDraftQuery] = useState(query)

// keep the box in sync when the URL changes (e.g. clear button, back/forward)
useEffect(() => {
  setDraftQuery(query)
}, [query])


const skipFirstRun = useRef(true)
useEffect(() => {
  if (skipFirstRun.current) {
    skipFirstRun.current = false
    return
  }
  if (requestedPage > 1) {
    const params = new URLSearchParams(searchParams.toString())
    params.delete("page")
    router.replace(`/invoices?${params}`, { scroll: false })
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [draftQuery])

  useEffect(() => {
    setDraftFrom(fromDate)
    setDraftTo(toDate)
    setDateError("")
  }, [fromDate, toDate])

  const customerbiinvoicesdata = useSelector((state) => state.getSlice.customerbiinvoicesdata)
  const error = useSelector((state) => state.getSlice.customerbiinvoiceserror)

  const [downloadingId, setDownloadingId] = useState(null)

  // Locale-aware date formatting for API dates
  const formatDate = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    return (value) => {
      const d = parseApiDate(value)
      return !d || Number.isNaN(d.getTime()) ? "-" : formatter.format(d)
    }
  }, [locale])

  // Read localStorage only on the client
  const [custnmbr, setCustnmbr] = useState(null)
  useEffect(() => {
    setCustnmbr(localStorage.getItem("custnmbr") ?? "")
  }, [])

  const [role, setRole] = useState(null)
  useEffect(() => {
    setRole(localStorage.getItem("roles"))
  }, [])
  // role is null until localStorage is read; treat the list as visible until then
  const showList = role === null || can(role, "invoice.list")

  // false while a (re)fetch is running -> loader shows until fresh data arrives
  const [invoicesReady, setInvoicesReady] = useState(false)

  // Fetch whenever the customer or the APPLIED date range changes
  useEffect(() => {
    if (custnmbr === null) return // still reading localStorage

    // No customer number -> nothing to fetch, show the empty state instead of an endless loader
    if (!custnmbr) {
      setInvoicesReady(true)
      return
    }

    let cancelled = false
    setInvoicesReady(false)

    // a dispatched thunk resolves for success AND failure, so .finally always runs
    dispatch(GetCustomerbiinvoicesheader({ custnmbr, fromDate, toDate })).finally(() => {
      if (!cancelled) setInvoicesReady(true)
    })

    return () => {
      cancelled = true // ignore the result if the screen was left / range changed
    }
  }, [custnmbr, fromDate, toDate, dispatch])

  // Map the biinvoices response -> table rows
  const allInvoices = useMemo(
    () =>
      (customerbiinvoicesdata ?? []).map((inv, index) => {
        const d = inv?.details ?? {}
        const invoiceNo = clean(inv?.invoiceNo ?? d.InvoiceNo)
        return {
          id: `${invoiceNo}-${index}`,
          invoiceNo,
          invoiceDateLabel: formatDate(d.InvoiceDate),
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
    [customerbiinvoicesdata, formatDate],
  )

  // const normalizedQuery = query.toLowerCase()
  // const filteredInvoices = allInvoices.filter(
  //   (invoice) =>
  //     !normalizedQuery ||
  //     invoice.invoiceNo.toLowerCase().includes(normalizedQuery) ||
  //     invoice.salesRep.toLowerCase().includes(normalizedQuery) ||
  //     invoice.route.toLowerCase().includes(normalizedQuery) ||
  //     invoice.shipTo.toLowerCase().includes(normalizedQuery),
  // )

  const normalizedQuery = draftQuery.trim().toLowerCase()
const filteredInvoices = allInvoices.filter(
  (invoice) =>
    !normalizedQuery ||
    invoice.invoiceNo.toLowerCase().includes(normalizedQuery) ||
    invoice.salesRep.toLowerCase().includes(normalizedQuery) ||
    invoice.route.toLowerCase().includes(normalizedQuery) ||
    invoice.shipTo.toLowerCase().includes(normalizedQuery),
)

  const totals = filteredInvoices.reduce(
    (sum, invoice) => ({
      amount: sum.amount + invoice.total,
      cases: sum.cases + invoice.cases,
      weight: sum.weight + invoice.weight,
    }),
    { amount: 0, cases: 0, weight: 0 },
  )

  const stats = [
    { label: t("stats.totalInvoices"), value: filteredInvoices.length.toLocaleString(locale), icon: ReceiptText, color: "bg-blue-500/10 text-blue-600" },
    { label: t("stats.totalAmount"), value: money.format(totals.amount), icon: DollarSign, color: "bg-violet-500/10 text-violet-600" },
    { label: "Total Cases", value: totals.cases.toLocaleString(locale), icon: Package, color: "bg-emerald-500/10 text-emerald-600" },
    {
      label: "Total Weight",
      value: totals.weight.toLocaleString(locale, { maximumFractionDigits: 1 }),
      icon: Scale,
      color: "bg-amber-500/10 text-amber-600",
    },
  ]

  const totalPages = Math.max(1, Math.ceil(filteredInvoices.length / pageSize))
  const currentPage = Math.min(Math.max(requestedPage, 1), totalPages)
  const start = (currentPage - 1) * pageSize
  const invoices = filteredInvoices.slice(start, start + pageSize)

  // Params kept across search / pagination
  const rangeParams = new URLSearchParams({ from: fromDate, to: toDate })
  const clearSearchParams = new URLSearchParams(rangeParams)
  clearSearchParams.set("rows", String(pageSize))

  const handleApplyDates = (event) => {
    event.preventDefault()

    if (!isISODate(draftFrom) || !isISODate(draftTo)) {
      setDateError("Please select both From and To dates.")
      return
    }
    if (draftFrom > draftTo) {
      setDateError("From date cannot be after To date.")
      return
    }

    setDateError("")
    const params = new URLSearchParams({ from: draftFrom, to: draftTo, rows: String(pageSize) })
    if (query) params.set("query", query)
    router.push(`/invoices?${params}`, { scroll: false })
  }


  const handleSearch = (event) => {
  event.preventDefault()
  const params = new URLSearchParams({ from: fromDate, to: toDate, rows: String(pageSize) })
  const q = draftQuery.trim()
  if (q) params.set("query", q) // page is dropped so results start on page 1
  router.push(`/invoices?${params}`, { scroll: false })
}
  const handleResetDates = () => {
    const params = new URLSearchParams({ rows: String(pageSize) })
    if (query) params.set("query", query)
    router.push(`/invoices?${params}`, { scroll: false })
  }

  const handleDownloadPdf = (invoiceNo) => {
    setDownloadingId(invoiceNo)
    dispatch(GetinvoicePDF(invoiceNo))
      .unwrap()
      .catch((err) => console.error("PDF download failed:", err))
      .finally(() => setDownloadingId(null))
  }

  const emptyMessage = error
    ? typeof error === "string"
      ? error
      : error?.message || error?.Msg || String(error)
    : t("empty")

  // Loader on first load AND every time the date range is applied.
  // IMPORTANT: keep this below every hook above.
  if (!invoicesReady) {
    return <LoadingState className="min-h-full">{t("loading")}</LoadingState>
  }

  return (
    <main className="space-y-4 p-2 sm:space-y-5 sm:p-4">
      <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="py-2.5 sm:py-4">
            <CardContent className="flex items-center gap-1.5 px-2.5 sm:gap-3 sm:px-4">
              <span className={`grid size-7 shrink-0 place-items-center rounded-lg sm:size-10 ${color}`}><Icon className="size-3.5 sm:size-5" /></span>
              <div className="min-w-0">
                <p className="text-[10px] leading-3 font-medium text-muted-foreground sm:text-xs sm:leading-normal">{label}</p>
                <p className="mt-0.5 whitespace-nowrap text-[11px] font-semibold tabular-nums sm:mt-1 sm:text-xl">{value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters: search | From date | To date | Apply | Reset */}
      <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
        {/* <Form ref={searchFormRef} action="/invoices" scroll={false} className="relative min-w-0 lg:w-64">
          <Input
            key={query}
            name="query"
            defaultValue={query}
            className="h-9 pr-14 text-xs md:text-xs"
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchAria")}
            enterKeyHint="search"
          />
          <button
            type="submit"
            aria-label={t("searchButton")}
            className="absolute inset-y-0 right-1 grid w-7 place-items-center rounded-md text-muted-foreground hover:text-foreground"
          >
            <Search aria-hidden="true" className="size-4" />
          </button>
          {query ? (
            <Link
              href={`/invoices?${clearSearchParams}`}
              aria-label={t("clearSearchAria")}
              className="absolute right-8 top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </Link>
          ) : null}
          <input type="hidden" name="rows" value={pageSize} />
          <input type="hidden" name="from" value={fromDate} />
          <input type="hidden" name="to" value={toDate} />
        </Form> */}
        
        {/* <form onSubmit={handleSearch} className="relative min-w-0 lg:w-64">
  <Input
    value={draftQuery}
    onChange={(e) => setDraftQuery(e.target.value)}
    className="h-9 pr-14 text-xs md:text-xs"
    placeholder={t("searchPlaceholder")}
    aria-label={t("searchAria")}
    enterKeyHint="search"
  />
  <button
    type="submit"
    aria-label={t("searchButton")}
    className="absolute inset-y-0 right-1 grid w-7 place-items-center rounded-md text-muted-foreground hover:text-foreground"
  >
    <Search aria-hidden="true" className="size-4" />
  </button>
  {query ? (
    <Link
      href={`/invoices?${clearSearchParams}`}
      aria-label={t("clearSearchAria")}
      className="absolute right-8 top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
    >
      <X className="size-4" />
    </Link>
  ) : null}
</form> */}

<form onSubmit={(e) => e.preventDefault()} className="relative min-w-0 lg:w-64">
  <Input
    value={draftQuery}
    onChange={(e) => setDraftQuery(e.target.value)}
    className="h-9 pr-14 text-xs md:text-xs"
    placeholder={t("searchPlaceholder")}
    aria-label={t("searchAria")}
    enterKeyHint="search"
  />
  <span className="pointer-events-none absolute inset-y-0 right-1 grid w-7 place-items-center text-muted-foreground">
    <Search aria-hidden="true" className="size-4" />
  </span>
  {draftQuery ? (
    <button
      type="button"
      onClick={() => setDraftQuery("")}
      aria-label={t("clearSearchAria")}
      className="absolute right-8 top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
    >
      <X className="size-4" />
    </button>
  ) : null}
</form>
        <form onSubmit={handleApplyDates} className="flex flex-wrap items-end gap-2" noValidate>
          <label className="flex flex-col gap-1 text-[11px] font-medium text-muted-foreground">
            From Date
            <span className="relative">
              <CalendarDays aria-hidden="true" className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2" />
              <Input
                type="date"
                value={draftFrom}
                max={draftTo || undefined}
                onChange={(e) => setDraftFrom(e.target.value)}
                className="h-9 w-40 pl-8 text-xs md:text-xs"
                aria-label="From date"
              />
            </span>
          </label>

          <label className="flex flex-col gap-1 text-[11px] font-medium text-muted-foreground">
            To Date
            <span className="relative">
              <CalendarDays aria-hidden="true" className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2" />
              <Input
                type="date"
                value={draftTo}
                min={draftFrom || undefined}
                onChange={(e) => setDraftTo(e.target.value)}
                className="h-9 w-40 pl-8 text-xs md:text-xs"
                aria-label="To date"
              />
            </span>
          </label>

          <Button type="submit" size="sm" className="h-9 px-4 text-xs">
            Apply
          </Button>
          <Button type="button" variant="outline" size="sm" className="h-9 gap-1.5 px-3 text-xs" onClick={handleResetDates}>
            <RotateCcw className="size-3.5" />
            Reset
          </Button>
        </form>
      </div>

      {dateError ? (
        <p role="alert" className="text-xs font-medium text-destructive">
          {dateError}
        </p>
      ) : null}

      {showList && (
        <Card className="overflow-hidden py-0">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table aria-label={t("title")} className="w-full min-w-[1100px] text-left text-sm">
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
                  {invoices.length > 0 ? (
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
                            variant="outline"
                            size="sm"
                            disabled={downloadingId === invoice.invoiceNo}
                            onClick={() => handleDownloadPdf(invoice.invoiceNo)}
                          >
                            {downloadingId === invoice.invoiceNo ? (
                              <>
                                <Loader2 className="size-4 animate-spin" />
                                Downloading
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
                query={query}
                basePath={`/invoices?${rangeParams}`}
              />
            </div>
          </CardContent>
        </Card>
      )}
    </main>
  )
}

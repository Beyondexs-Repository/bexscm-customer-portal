// "use client"

// import Link from "next/link"
// import { useEffect, useMemo, useRef, useState } from "react"
// import { useLocale, useTranslations } from "next-intl"
// import { useDispatch, useSelector } from "react-redux"
// import { ChevronRight, Loader2, PackageCheck, RotateCcw } from "lucide-react"
// import { toast } from "sonner"
// import ReorderDialog from "@/components/myorders/ReorderDialog"
// import { LoadingState } from "@/components/ui/loading-state"

// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { can } from "@/lib/permissions"
// import { normalizeOrderNumber } from "@/lib/reorder-draft"
// import { cn } from "@/lib/utils"
// import { GetCustomerOrders } from "@/redux/slices/getSlice"

// const RECENT_LIMIT = 5
// const normalizeReference = (value) => String(value ?? "").trim().toLowerCase()

// const statusStyles = {
//   green:
//     "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-800",
//   orange:
//     "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-800",
//   violet:
//     "bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-950/40 dark:text-violet-200 dark:ring-violet-800",
//   blue:
//     "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-950/40 dark:text-sky-200 dark:ring-sky-800",
//   slate:
//     "bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700",
// }

// function getStatusTone(status = "") {
//   const value = String(status).toLowerCase()
//   if (value.includes("delivered") || value.includes("completed")) return "orange"
//   if (value.includes("sent") || value.includes("pending") || value.includes("open") || value.includes("created")) return "green"
//   if (value.includes("processing") || value.includes("shipped")) return "violet"
//   if (value.includes("cancelled") || value.includes("canceled") || value.includes("void")) return "slate"
//   return "blue"
// }

// function formatDate(value, locale) {
//   if (!value) return "—"

//   // Treat API date-only values as local calendar dates to avoid timezone shifts.
//   const dateOnly = typeof value === "string" && /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
//   const date = dateOnly
//     ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
//     : new Date(value)

//   if (Number.isNaN(date.getTime())) return String(value)

//   return new Intl.DateTimeFormat(locale, {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   }).format(date)
// }

// function formatCurrency(value, locale) {
//   const amount = Number(value)
//   return new Intl.NumberFormat(locale, {
//     style: "currency",
//     currency: "USD",
//   }).format(Number.isFinite(amount) ? amount : 0)
// }

// export default function RecentOrdersTable() {
//   const dispatch = useDispatch()
//   const t = useTranslations("recentInvoices")
//   const tOrders = useTranslations("myOrders")
//   const locale = useLocale()

//   const orders = useSelector((state) => state.getSlice.overviewData?.recentOrders)
//   const isLoading = useSelector((state) => state.getSlice.overviewLoading)
//   const error = useSelector((state) => state.getSlice.overviewError)

//   const [role, setRole] = useState(null)
//   const [reorderOrder, setReorderOrder] = useState(null)
//   const [loadingReorderKey, setLoadingReorderKey] = useState(null)
//   const reorderRequest = useRef(null)
//   useEffect(() => {
//     setRole(localStorage.getItem("roles"))
//     return () => {
//       const request = reorderRequest.current
//       reorderRequest.current = null
//       request?.abort()
//     }
//   }, [])

//   // The Overview API already returns recent orders newest first.
//   const recentOrders = useMemo(
//     () => (Array.isArray(orders) ? orders : []).slice(0, RECENT_LIMIT),
//     [orders],
//   )
//   const errorMessage =
//     typeof error === "string" ? error : error?.message || "Something went wrong"

  
//   const displayOrders = useMemo(
//     () => recentOrders.map((order, index) => {
//       const orderNumber = normalizeOrderNumber(
//         order.orderNumber ?? order.OrderNumber ?? order.orderNo ?? order.SOPNUMBE ?? order.gpOrderNumber ?? order.id ?? order.orderId,
//       )
//       const status = String(order.status ?? order.Status ?? "—").trim()
//       const deliveryDate = order.deliveryDate ?? order.DeliveryDate ?? order.reqDate ?? order.REQDATE
//       const statusKey = `status.${status.toLowerCase()}`

//       return {
//         key: order.id ?? order.orderNumber ?? `${orderNumber}-${index}`,
//         orderId: String(order.id ?? order.orderId ?? orderNumber),
//         orderNumber: orderNumber || "—",
//         // Shown in the ORDER NO. column; orderNumber is still used for the link and reorder
//         displayNumber: order.gpOrderNumber || orderNumber || "—",
//         orderHref: order.gpOrderNumber ? `/my-orders?id=${encodeURIComponent(order.gpOrderNumber)}` : "/my-orders",
//         placedOn: formatDate(order.orderDate, locale),
//         deliveryDate: formatDate(deliveryDate, locale),
//         orderType: order.type ?? order.createType ?? order.source ?? order.Source ?? "—",
//         total: formatCurrency(order.total ?? order.Total ?? order.orderAmount ?? order.amount, locale),
//         status,
//         statusKey,
//         statusTone: statusStyles[order.statusTone] ? order.statusTone : getStatusTone(status),
//       }
//     }),
//     [locale, recentOrders],
//   )

//   if (role === null || !can(role, "dashboard.recentInvoices")) return null

//   async function openReorder(order) {
//     if (reorderRequest.current) return

//     const request = dispatch(GetCustomerOrders())
//     reorderRequest.current = request
//     setLoadingReorderKey(order.key)

//     try {
//       const { orders } = await request.unwrap()
//       if (reorderRequest.current !== request) return

//       const orderNumber = normalizeReference(order.orderNumber)
//       const orderId = normalizeReference(order.orderId)
//       const details = orders.find((candidate) => orderNumber &&
//         [candidate.orderNumber, candidate.gpOrderNumber].some((number) => normalizeOrderNumber(number).toLowerCase() === orderNumber),
//       ) ?? orders.find((candidate) => orderId &&
//         [candidate.id, candidate.orderId].some((id) => normalizeReference(id) === orderId),
//       )

//       if (!Array.isArray(details?.items)) throw new Error("Unable to load items for this order.")
//       if (normalizeReference(details.status ?? order.status) !== "delivered") {
//         throw new Error("Only delivered orders can be reordered.")
//       }

//       setReorderOrder({ ...details, displayOrderNumber: order.displayNumber === "—" ? undefined : order.displayNumber })
//     } catch (error) {
//       if (reorderRequest.current === request) {
//         toast.error(typeof error === "string" ? error : error?.Msg || error?.message || "Unable to load order items.")
//       }
//     } finally {
//       if (reorderRequest.current === request) {
//         reorderRequest.current = null
//         setLoadingReorderKey(null)
//       }
//     }
//   }

//   function reorderButton(order) {
//     const isLoadingOrder = loadingReorderKey === order.key
//     return (
//       <Button
//         type="button"
//         size="xs"
//         className="whitespace-nowrap"
//         disabled={loadingReorderKey !== null}
//         aria-busy={isLoadingOrder}
//         onClick={() => openReorder(order)}
//       >
//         {isLoadingOrder ? <Loader2 className="animate-spin" aria-hidden="true" /> : <RotateCcw aria-hidden="true" />}
//         {t("reorder")}
//       </Button>
//     )
//   }

//   return (
//     <section className="flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
//       <div className="flex flex-col gap-3 border-b px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex min-w-0 items-center gap-3">
//           <div className="icon-badge size-10">
//             <PackageCheck className="size-5" />
//           </div>
//           <div>
//             <h2 className="text-base font-bold sm:text-lg">Recent Orders</h2>
//             <p className="text-xs text-muted-foreground">
//               View and manage your latest orders
//             </p>
//           </div>
//         </div>

//         <Button asChild variant="outline" size="sm">
//           <Link href="/my-orders">
//             {t("viewAll")}
//             <ChevronRight className="size-4" />
//           </Link>
//         </Button>
//       </div>

//       {isLoading && <LoadingState className="min-h-32 flex-1">Loading orders...</LoadingState>}
//       <div className={cn("space-y-3 p-3 md:hidden", isLoading && "hidden")}>
//         {error ? (
//           <p className="py-8 text-center text-xs font-semibold text-destructive">{errorMessage}</p>
//         ) : displayOrders.length > 0 ? (
//           displayOrders.map((order) => (
//             <div key={order.key} className="relative rounded-xl border bg-card p-3 text-left shadow-sm transition-colors hover:bg-muted/40">
//               <div className="flex items-start justify-between gap-3">
//                 <div className="min-w-0">
//                   <p className="text-[11px] text-muted-foreground">Order No.</p>
//                   <Link
//                     href={order.orderHref}
//                     className="block truncate text-sm font-bold after:absolute after:inset-0 after:rounded-xl"
//                     aria-label={`View order ${order.displayNumber}`}
//                   >
//                     {order.displayNumber}
//                   </Link>
//                 </div>
//                 <div className="flex shrink-0 items-center gap-2">
//                   <Badge className={cn("shrink-0 whitespace-nowrap px-2 text-[10px] ring-1", statusStyles[order.statusTone])}>
//                     {t.has(order.statusKey) ? t(order.statusKey) : order.status}
//                   </Badge>
//                   {order.statusKey === "status.delivered" && (
//                     <div className="relative">{reorderButton(order)}</div>
//                   )}
//                 </div>
//               </div>

//               <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
//                 <div>
//                   <p className="text-[11px] text-muted-foreground">{tOrders("placedOnLabel")}</p>
//                   <p className="font-semibold">{order.placedOn}</p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] text-muted-foreground">{tOrders("deliveryDate")}</p>
//                   <p className="font-semibold">{order.deliveryDate}</p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] text-muted-foreground">{tOrders("type")}</p>
//                   <p className="font-semibold">{order.orderType}</p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] text-muted-foreground">{t("columns.total")}</p>
//                   <p className="font-semibold">{order.total}</p>
//                 </div>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="py-8 text-center text-sm text-muted-foreground">No orders found</p>
//         )}
//       </div>

//       <div className={cn("hidden overflow-x-auto", !isLoading && "md:block")}>
//         <table className="w-full min-w-[680px] text-left text-sm">
//           <thead className="bg-muted/50 text-[11px] uppercase tracking-wide text-muted-foreground">
//             <tr>
//               <th scope="col" className="px-4 py-3 font-semibold">Order No.</th>
//               <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">{tOrders("placedOnLabel")}</th>
//               <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">{tOrders("deliveryDate")}</th>
//               <th scope="col" className="px-4 py-3 font-semibold">{tOrders("type")}</th>
//               <th scope="col" className="px-4 py-3 font-semibold">{t("columns.total")}</th>
//               <th scope="col" className="px-4 py-3 font-semibold">{t("columns.status")}</th>
//               <th scope="col" className="px-4 py-3 font-semibold">{t("columns.action")}</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y">
//             {error ? (
//               <tr>
//                 <td colSpan={7} className="px-4 py-12 text-center text-xs font-semibold text-destructive">
//                   {errorMessage}
//                 </td>
//               </tr>
//             ) : displayOrders.length > 0 ? (
//               displayOrders.map((order) => (
//                   <tr key={order.key} className="transition-colors hover:bg-muted/40">
//                     <td className="whitespace-nowrap px-4 py-3 text-xs">
//                       <Link
//                         href={order.orderHref}
//                         className="font-semibold text-foreground hover:text-primary hover:underline"
//                         aria-label={`View order ${order.displayNumber}`}
//                       >
//                         {order.displayNumber}
//                       </Link>
//                     </td>
//                     <td className="whitespace-nowrap px-4 py-3 text-xs">
//                       {order.placedOn}
//                     </td>
//                     <td className="whitespace-nowrap px-4 py-3 text-xs">
//                       {order.deliveryDate}
//                     </td>
//                     <td className="px-4 py-3 text-xs">{order.orderType}</td>
//                     <td className="whitespace-nowrap px-4 py-3 text-xs font-semibold">
//                       {order.total}
//                     </td>
//                     <td className="px-4 py-3">
//                       <Badge className={cn("whitespace-nowrap px-2 text-[10px] ring-1", statusStyles[order.statusTone])}>
//                         {t.has(order.statusKey) ? t(order.statusKey) : order.status}
//                       </Badge>
//                     </td>
//                     <td className="px-4 py-2">
//                       {order.statusKey === "status.delivered" ? reorderButton(order) : "-"}
//                     </td>
//                   </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan={7} className="px-4 py-12 text-center text-sm text-muted-foreground">
//                   No orders found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//       {reorderOrder && (
//         <ReorderDialog
//           order={reorderOrder}
//           canRemoveItems={can(role, "orderGuide.groupMove")}
//           onClose={() => setReorderOrder(null)}
//         />
//       )}
//     </section>
//   )
// }

"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { useSelector } from "react-redux"
import { ChevronRight, PackageCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { LoadingState } from "@/components/ui/loading-state"
import { can } from "@/lib/permissions"

const RECENT_LIMIT = 5
const COLUMNS = ["Order No.", "Order Date", "Sales Rep", "Cases", "Weight", "Total"]

function formatDate(value, locale) {
  const date = new Date(value)
  if (!value || Number.isNaN(date.getTime())) return "—"
  return new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", year: "numeric" }).format(date)
}

export default function RecentOrdersTable() {
  const t = useTranslations("recentInvoices")
  const locale = useLocale()

  // API shape: recentOrders = { orders: [{ orderNo, details: {...} }] }
  const orders = useSelector((state) => state.getSlice.overviewData?.recentOrders?.orders)
  const isLoading = useSelector((state) => state.getSlice.overviewLoading)
  const error = useSelector((state) => state.getSlice.overviewError)

  const [role, setRole] = useState(null)
  useEffect(() => {
    setRole(localStorage.getItem("roles"))
  }, [])

  if (role === null || !can(role, "dashboard.recentInvoices")) return null

  const money = new Intl.NumberFormat(locale, { style: "currency", currency: "USD" })
  const rows = (orders ?? []).slice(0, RECENT_LIMIT).map(({ orderNo, details = {} }) => ({
    orderNo,
    href: `/my-orders?id=${encodeURIComponent(orderNo)}`,
    cells: [
      formatDate(details.OrderDate, locale),
      details.SalesRep || "—",
      Number(details.TotCases) || 0,
      (Number(details.TotWeight) || 0).toLocaleString(locale, { maximumFractionDigits: 1 }),
      money.format(Number(details.InvTotal) || 0),
    ],
  }))

  const message = error
    ? typeof error === "string" ? error : error?.message || "Something went wrong"
    : rows.length === 0 ? "No orders found" : null
  const messageClass = error ? "text-destructive" : "text-muted-foreground"

  const orderLink = (row) => (
    <Link href={row.href} className="font-semibold hover:text-primary hover:underline" aria-label={`View order ${row.orderNo}`}>
      {row.orderNo}
    </Link>
  )

  return (
    <section className="flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="flex flex-col gap-3 border-b px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="icon-badge size-10">
            <PackageCheck className="size-5" />
          </div>
          <div>
            <h2 className="text-base font-bold sm:text-lg">Recent Orders</h2>
            <p className="text-xs text-muted-foreground">View and manage your latest orders</p>
          </div>
        </div>

        <Button asChild variant="outline" size="sm">
          <Link href="/my-orders">
            {t("viewAll")}
            <ChevronRight className="size-4" />
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <LoadingState className="min-h-32 flex-1">Loading orders...</LoadingState>
      ) : message ? (
        <p className={`px-4 py-12 text-center text-sm ${messageClass}`}>{message}</p>
      ) : (
        <>
          {/* Mobile cards */}
          <div className="space-y-3 p-3 md:hidden">
            {rows.map((row) => (
              <div key={row.orderNo} className="rounded-xl border p-3 text-xs">
                <p className="text-sm">{orderLink(row)}</p>
                <dl className="mt-2 grid grid-cols-2 gap-2">
                  {row.cells.map((cell, index) => (
                    <div key={COLUMNS[index + 1]}>
                      <dt className="text-[11px] text-muted-foreground">{COLUMNS[index + 1]}</dt>
                      <dd className="font-semibold">{cell}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          {/* Desktop table */}
         <div className="hidden flex-1 overflow-x-auto md:block">
  <table className="h-full w-full min-w-[560px] text-left text-xs">
    <thead className="h-9 bg-muted/50 text-[11px] uppercase tracking-wide text-muted-foreground">
                <tr>
                  {COLUMNS.map((column) => (
                    <th key={column} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {rows.map((row) => (
                  <tr key={row.orderNo} className="transition-colors hover:bg-muted/40">
                    <td className="whitespace-nowrap px-4 py-3">{orderLink(row)}</td>
                    {row.cells.map((cell, index) => (
                      <td key={COLUMNS[index + 1]} className="whitespace-nowrap px-4 py-3">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}
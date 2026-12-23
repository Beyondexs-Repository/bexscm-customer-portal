// "use client"

// import { useTranslations } from "next-intl"
// import { toast } from "sonner"
// import {
//   Building2,
//   CalendarClock,
//   ChevronLeft,
//   CircleDollarSign,
//   Download,
//   MapPin,
//   PackageCheck,
//   Phone,
//   RotateCcw,
//   Store,
//   Loader2,
//   User,
//   X,
// } from "lucide-react"
// import { useState, useEffect, useMemo } from "react"
// import { useDispatch } from "react-redux"
// import OrderItemRatings, { buildRatingsFormData } from "./OrderItemRatings"
// import ReorderDialog from "./ReorderDialog"
// import { myOrderitemsRating } from "../../redux/slices/postSlice"
// import { GetinvoicePDF } from "../../redux/slices/getSlice"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { normalizeOrderNumber } from "@/lib/reorder-draft"
// import { cn } from "@/lib/utils"
// import { formatCurrency, statusStyles } from "./MyOrders"
// import ProductImage from "@/components/product-image"
// import { can } from "@/lib/permissions"


// export default function OrderDetails({ order, onBack, onClose, onReorderSuccess }) {
//   const dispatch = useDispatch()

// function formatDisplayDate(value) {
//   if (!value) return ""
//   const date = new Date(value)
//   if (Number.isNaN(date.getTime())) return String(value)

//   const datePart = date.toLocaleDateString("en-US", {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   })
//   const timePart = date.toLocaleTimeString("en-US", {
//     hour: "numeric",
//     minute: "2-digit",
//     hour12: true,
//   })
//   return `${datePart} at ${timePart}`
// }
//   const [ratingsByOrder, setRatingsByOrder] = useState({})
//   const [isOpeningInvoice, setIsOpeningInvoice] = useState(false)
//   const [reorderOrder, setReorderOrder] = useState(null)
//   const [ratingOrderId, setRatingOrderId] = useState(null);

//   const t = useTranslations("myOrders")
//   const tInvoice = useTranslations("invoicesPage")
//   const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0)
//   const isDelivered = String(order.status ?? "").trim().toLowerCase() === "delivered"
//   const invoiceNumber = String(order.invoiceNumber ?? "").trim()

//   const [role, setRole] = useState(null)
//   useEffect(() => {
//     setRole(localStorage.getItem("roles"))
//   }, [])

//   const handleOpenInvoice = async () => {
//     if (!invoiceNumber || isOpeningInvoice) return

//     try {
//       setIsOpeningInvoice(true)
//       await dispatch(GetinvoicePDF({ invoiceNumber, source: "order" })).unwrap()
//     } catch (error) {
//       toast.error(
//         typeof error === "string"
//           ? error
//           : error?.Msg || error?.message || tInvoice("openPdfFailed")
//       )
//     } finally {
//       setIsOpeningInvoice(false)
//     }
//   }
//   const serverRatings = useMemo(() => {
//     const map = {}
//     order.items.forEach((item) => {
//       if (!item.isRated) return
//       map[item.id] = {
//         rating: item.isPositive ? "up" : "down",
//         review: item.review || "",
//         image: item.reviewImageUrl || "",
//         locked: true,
//       }
//     })
//     return map
//   }, [order.items])

//   const ratings = { ...serverRatings, ...(ratingsByOrder[order.id] || {}) }

//   // const handleSubmitRatings = async (drafts) => {
//   //   const { formData, count } = buildRatingsFormData(order.items, drafts, ratings)
//   //   if (!count) {
//   //     toast.error("Please like or dislike at least one item.")
//   //     return false                       // keeps the dialog open
//   //   }
//   //   try {
//   //     await dispatch(myOrderitemsRating(formData)).unwrap()
//   //     toast.success("Thanks for your feedback.")

//   //     const locked = {}
//   //     Object.entries(drafts).forEach(([id, fb]) => {
//   //       if (fb?.rating) locked[id] = { ...fb, locked: true }
//   //     })
//   //     setRatingsByOrder((cur) => ({ ...cur, [order.id]: { ...(cur[order.id] || {}), ...locked } }))
//   //     return true
//   //   } catch (error) {
//   //     toast.error(
//   //       typeof error === "string" ? error : error?.Msg || error?.message || "Unable to submit ratings."
//   //     )
//   //     return false
//   //   }
//   // }
//   const handleSubmitRatings = async (drafts) => {
//   const { formData, count } = buildRatingsFormData(order.items, drafts, ratings)  // ratings, not savedRatings

//   // debug: confirm what's actually being sent
//   for (const [k, v] of formData.entries()) console.log(k, v)

//   if (count === 0) {
//     toast.error("Please like or dislike at least one item.")
//     return false
//   }

//   try {
//     const res = await dispatch(myOrderitemsRating({ data: formData })).unwrap()

//     if (res?.savedCount > 0) {
//       const lockedMap = {}
//       res.data.saved.forEach((s) => {
//         // key must match item.id used by the dialog
//         const item = order.items.find(
//           (i) => String(i.orderDetailID ?? i.id).replace(/^item-/, "") === String(s.orderDetailID)
//         )
//         if (!item) return
//         lockedMap[item.id] = {
//           rating: s.isPositive ? "up" : "down",
//           review: s.review || "",
//           image: s.reviewImageUrl || "",
//           locked: true,
//         }
//       })
//       setRatingsByOrder((cur) => ({
//         ...cur,
//         [order.id]: { ...(cur[order.id] || {}), ...lockedMap },
//       }))
//       toast.success("Thanks for your feedback.")
//     }

//     if (res?.errorCount > 0) {
//       console.error(res.data.errors)
//       toast.error(`${res.errorCount} item(s) failed to save.`)
//       return false
//     }
//     if (!res?.savedCount) {
//       toast.error("Nothing was saved.")
//       return false
//     }
//     return true
//   } catch (err) {
//     console.error(err)
//     toast.error(typeof err === "string" ? err : err?.Msg || err?.message || "Unable to submit ratings.")
//     return false
//   }
// }

//   return (
//     <section className="flex h-full min-h-0 flex-col rounded-lg border bg-card shadow-sm">
//       <div className="flex shrink-0 items-start justify-between gap-3 border-b p-3 sm:p-4">
//         <div className="min-w-0">
//           <div className="flex min-w-0 items-center gap-2">
//             <p className="min-w-0 truncate text-xs font-bold text-muted-foreground">
//               {t("orderNumber", { number: normalizeOrderNumber(order.orderNumber || order.gpOrderNumber) })}
//             </p>

//             <Badge className={cn("h-auto shrink-0 px-2 py-0.5 text-[10px] leading-none ring-1", statusStyles[order.statusTone])}>
//               {order.status}
//             </Badge>
//           </div>

//           <h2 className="mt-3 text-lg font-bold leading-tight sm:text-xl">
//              {t("deliveryOn", { deliveryDate: formatDisplayDate(order.deliveryDate) })}
//           </h2>
//         </div>

//         <Button
//           variant="outline"
//           size="sm"
//           className="shrink-0 xl:hidden"
//           aria-label={t("backToOrders")}
//           onClick={onBack}
//         >
//           <ChevronLeft className="size-4" />
//           {t("back")}
//         </Button>

//         <Button
//           variant="ghost"
//           size="icon-sm"
//           className="hidden xl:inline-flex"
//           aria-label={t("closeDetails")}
//           onClick={onClose}
//         >
//           <X />
//         </Button>
//       </div>

//       <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
//         <div className="grid grid-cols-3 gap-2 sm:gap-3">
//           <div className="min-w-0 rounded-lg bg-emerald-50 p-2 text-foreground dark:bg-emerald-800/5 dark:ring-1 dark:ring-emerald-900/80 sm:p-3">
//             <span aria-hidden="true" className="icon-badge mb-2 size-7">
//               <CalendarClock className="size-4" />
//             </span>
//             <p className="text-[10px] flex flex-col leading-snug sm:text-[11px]">
//               <span className="text-muted-foreground dark:text-emerald-100/70">
//                 {t("placedOnLabel")}{" "}
//               </span>
//               <span className="break-words text-[11px] font-bold leading-snug sm:text-xs">
//                 {order.placedOn}
//               </span>
//             </p>
//           </div>

//           <div className="min-w-0 rounded-lg bg-emerald-50 p-2 text-foreground dark:bg-emerald-800/5 dark:ring-1 dark:ring-emerald-900/80 sm:p-3">
//             <span aria-hidden="true" className="icon-badge mb-2 size-7">
//               <PackageCheck className="size-4" />
//             </span>
//             <p className="text-[10px] text-muted-foreground dark:text-emerald-100/70 sm:text-[11px]">
//               {t("orderType")}
//             </p>
//             <p className="break-words text-[11px] font-bold leading-snug sm:text-xs">
//               {order.type}
//             </p>
//           </div>

//           <div className="min-w-0 rounded-lg bg-emerald-50 p-2 text-foreground dark:bg-emerald-800/5 dark:ring-1 dark:ring-emerald-900/80 sm:p-3">
//             <span aria-hidden="true" className="icon-badge mb-2 size-7">
//               <CircleDollarSign className="size-4" />
//             </span>
//             <p className="text-[10px] text-muted-foreground dark:text-emerald-100/70 sm:text-[11px]">
//               {t("orderTotal")}
//             </p>
//             <p className="truncate text-sm font-bold leading-tight sm:text-lg">
//               {formatCurrency(order.total)}
//             </p>
//           </div>
//         </div>

//         {/* Customer Details Card */}
//         <div className="mt-4 rounded-xl border bg-slate-50/70 p-3.5 sm:p-4 text-slate-800 dark:bg-slate-900/40 dark:text-slate-100 shadow-2xs">
//           <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
//             <div className="flex items-center gap-3">
//               <div className="icon-badge size-9">
//                 <Store className="size-4.5" />
//               </div>
//               <div>
//                 <h4 className="text-sm font-bold leading-tight text-foreground">
//                   {order.customerName || "Central Foodservice, Inc."}
//                 </h4>
//                 <p className="text-[11px] font-semibold text-muted-foreground mt-0.5">
//                   ID: {order.customerID || "400001"}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="mt-3 space-y-2 text-xs">
//             <div className="flex items-start justify-between gap-2">
//               <div className="flex items-center gap-2 text-muted-foreground font-semibold shrink-0">
//                 <span aria-hidden="true" className="icon-badge size-6"><Building2 className="size-3.5" /></span>
//                 <span>Ship To</span>
//               </div>
//               <span className="font-bold text-right text-foreground">
//                 {order.shipToName || order.customerName || "Central Foodservice, Inc."}
//               </span>
//             </div>

//             <div className="flex items-start justify-between gap-2">
//               <div className="flex items-center gap-2 text-muted-foreground font-semibold shrink-0">
//                 <span aria-hidden="true" className="icon-badge size-6"><MapPin className="size-3.5" /></span>
//                 <span>Address</span>
//               </div>
//               <span className="font-bold text-right text-sky-600 dark:text-sky-400">
//                 {order.address1 || "308 Government Road, Mattawa, WA, 99349"}
//               </span>
//             </div>

//             <div className="flex items-start justify-between gap-2">
//               <div className="flex items-center gap-2 text-muted-foreground font-semibold shrink-0">
//                 <span aria-hidden="true" className="icon-badge size-6"><User className="size-3.5" /></span>
//                 <span>Sales Rep</span>
//               </div>
//               <span className="font-bold text-right text-foreground">
//                 {order.salesPerson || "Laura Parker"}
//               </span>
//             </div>

//             <div className="flex items-start justify-between gap-2">
//               <div className="flex items-center gap-2 text-muted-foreground font-semibold shrink-0">
//                 <span aria-hidden="true" className="icon-badge size-6"><Phone className="size-3.5" /></span>
//                 <span>Phone</span>
//               </div>
//               <span className="font-bold text-right text-sky-600 dark:text-sky-400">
//                 {order.phone1 || "(509) 932-4219"}
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="mt-5 flex items-center justify-between gap-3">
//           <h3 className="text-sm font-bold">{t("orderItems")}</h3>
//           <Button variant="link" size="sm" className="h-auto p-0" onClick={() => setRatingOrderId(order.id)}>Rate items</Button>
//         </div>
//         <OrderItemRatings key={order.id} open={ratingOrderId === order.id} onOpenChange={(open) => setRatingOrderId(open ? order.id : null)} items={order.items}
//           ratings={ratings}
//           onSubmit={handleSubmitRatings}
//         />

//         <div className="mt-3 divide-y rounded-lg border">
//           {order.items.map((item) => {
//             return (
//               <div key={item.id} className="flex gap-3 p-3">
//                 <div className="relative size-14 shrink-0 overflow-hidden rounded-md border bg-muted">
//                   <ProductImage
//                     item={item}
//                     className="size-full object-cover"
//                   />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="truncate text-sm font-bold">{item.name}</p>
//                   {item.brand !== "" && (
//                     <p className="truncate text-xs text-muted-foreground">
//                     {t("brand")} {item.brand}
//                   </p>)}
//                   <p className="truncate text-xs text-muted-foreground">
//                     {t("packSize")} {item.packSize}
//                   </p>
//                   <p className="truncate text-xs text-muted-foreground">
//                     {t("itemNumber")} {item.itemNumber}
//                   </p>
//                 </div>

//                 <div className="max-w-20 shrink-0 text-right sm:max-w-none">
//                   <p className="text-xs font-bold leading-snug">{t("units", { count: item.quantity })}</p>
//                   <p className="mt-1 text-xs leading-snug">{formatCurrency(item.price)}</p>
//                 </div>
//               </div>
//             )
//           })}
//           {/* {order.items.map((item) => (
//             <div key={item.id} className="flex gap-3 p-3">
//               <div className="relative size-14 shrink-0 overflow-hidden rounded-md border bg-muted">
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="size-full object-cover"
//                   onError={(e) => {
//                     e.currentTarget.style.display = "none"
//                   }}
//                 />
               
//               </div>

//               <div className="min-w-0 flex-1">
//                 <p className="truncate text-sm font-bold">{item.name}</p>
//                 <p className="truncate text-xs text-muted-foreground">
//                   {t("brand")} {item.brand}
//                 </p>
//                 <p className="truncate text-xs text-muted-foreground">
//                   {t("packSize")} {item.packSize}
//                 </p>
//                 <p className="truncate text-xs text-muted-foreground">
//                   {t("itemNumber")} {item.itemNumber}
//                 </p>
//               </div>

//               <div className="max-w-20 shrink-0 text-right sm:max-w-none">
//                 <p className="text-xs font-bold leading-snug">{t("units", { count: item.quantity })}</p>
//                 <p className="mt-1 text-xs leading-snug">{formatCurrency(item.price)}</p>
//               </div>
//             </div>
//           ))} */}
//         </div>

//         <div className="mt-4 space-y-2 text-sm">
//           <div className="flex justify-between gap-3">
//             <span className="font-semibold">{t("totalUnits")}</span>
//             <span className="font-bold">{totalItems}</span>
//           </div>

//           <div className="flex justify-between gap-3">
//             <span className="font-semibold">{t("orderTotal")}</span>
//             <span className="font-bold">{formatCurrency(order.total)}</span>
//           </div>
//         </div>
//       </div>

//       <div className="z-10 shrink-0 border-t bg-card p-3 sm:p-4">
//         <div className={cn("grid gap-3", isDelivered ? "grid-cols-2" : "grid-cols-1")}>
//           {isDelivered && (
//             <Button
//               variant="default"
//               className="h-11 w-full"
//               onClick={() => setReorderOrder(order)}
//             >
//               <RotateCcw aria-hidden="true" className="size-4" />
//               Reorder
//             </Button>
//           )}

//           <Button
//             variant="default"
//             className="h-11 w-full"
//             disabled={!invoiceNumber || isOpeningInvoice}
//             onClick={handleOpenInvoice}
//           >
//             {isOpeningInvoice ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
//             {isOpeningInvoice ? tInvoice("openingPdf") : t("invoicePdf")}
//           </Button>
//         </div>
//       </div>

//       {isDelivered && reorderOrder?.orderNumber === order.orderNumber && reorderOrder && (
//         <ReorderDialog
//           order={reorderOrder}
//           canRemoveItems={can(role, "orderGuide.groupMove")}
//           onClose={() => setReorderOrder(null)}
//           onReorderSuccess={onReorderSuccess}
//         />
//       )}
//     </section>
//   )
// }

// Changed by Radhika at 21-12-2026 --4 o clk


// "use client"

// import { useTranslations } from "next-intl"
// import { toast } from "sonner"
// import {
//   Building2,
//   CalendarClock,
//   ChevronLeft,
//   CircleDollarSign,
//   Download,
//   MapPin,
//   PackageCheck,
//   Phone,
//   RotateCcw,
//   Store,
//   Loader2,
//   User,
//   X,
// } from "lucide-react"
// import { useState, useEffect, useMemo } from "react"
// import { useDispatch } from "react-redux"
// import OrderItemRatings, { buildRatingsFormData } from "./OrderItemRatings"
// import ReorderDialog from "./ReorderDialog"
// import { myOrderitemsRating } from "../../redux/slices/postSlice"
// import { GetinvoicePDF } from "../../redux/slices/getSlice"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { normalizeOrderNumber } from "@/lib/reorder-draft"
// import { cn } from "@/lib/utils"
// import { formatCurrency, statusStyles } from "./MyOrders"
// import ProductImage from "@/components/product-image"
// import { can } from "@/lib/permissions"


// export default function OrderDetails({ order, onBack, onClose, onReorderSuccess }) {
//   const dispatch = useDispatch()

//   console.log(order, "--find order in details section line")
// function formatDisplayDate(value) {
//   if (!value) return ""
//   const date = new Date(value)
//   if (Number.isNaN(date.getTime())) return String(value)

//   const datePart = date.toLocaleDateString("en-US", {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   })
//   const timePart = date.toLocaleTimeString("en-US", {
//     hour: "numeric",
//     minute: "2-digit",
//     hour12: true,
//   })
//   return `${datePart} at ${timePart}`
// }
//   const [ratingsByOrder, setRatingsByOrder] = useState({})
//   const [isOpeningInvoice, setIsOpeningInvoice] = useState(false)
//   const [reorderOrder, setReorderOrder] = useState(null)
//   const [ratingOrderId, setRatingOrderId] = useState(null);

//   const t = useTranslations("myOrders")
//   const tInvoice = useTranslations("invoicesPage")
//   const totalItems = order.totalCases || order.items.reduce((sum, item) => sum + item.quantity, 0)
//   const invoiceNumber = String(order.invoiceNumber ?? "").trim()

//   const [role, setRole] = useState(null)
//   useEffect(() => {
//     setRole(localStorage.getItem("roles"))
//   }, [])

//   const handleOpenInvoice = async () => {
//     if (!invoiceNumber || isOpeningInvoice) return

//     try {
//       setIsOpeningInvoice(true)
//       await dispatch(GetinvoicePDF({ invoiceNumber, source: "order" })).unwrap()
//     } catch (error) {
//       toast.error(
//         typeof error === "string"
//           ? error
//           : error?.Msg || error?.message || tInvoice("openPdfFailed")
//       )
//     } finally {
//       setIsOpeningInvoice(false)
//     }
//   }
//   const serverRatings = useMemo(() => {
//     const map = {}
//     order.items.forEach((item) => {
//       if (!item.isRated) return
//       map[item.id] = {
//         rating: item.isPositive ? "up" : "down",
//         review: item.review || "",
//         image: item.reviewImageUrl || "",
//         locked: true,
//       }
//     })
//     return map
//   }, [order.items])

//   const ratings = { ...serverRatings, ...(ratingsByOrder[order.id] || {}) }

//   // const handleSubmitRatings = async (drafts) => {
//   //   const { formData, count } = buildRatingsFormData(order.items, drafts, ratings)
//   //   if (!count) {
//   //     toast.error("Please like or dislike at least one item.")
//   //     return false                       // keeps the dialog open
//   //   }
//   //   try {
//   //     await dispatch(myOrderitemsRating(formData)).unwrap()
//   //     toast.success("Thanks for your feedback.")

//   //     const locked = {}
//   //     Object.entries(drafts).forEach(([id, fb]) => {
//   //       if (fb?.rating) locked[id] = { ...fb, locked: true }
//   //     })
//   //     setRatingsByOrder((cur) => ({ ...cur, [order.id]: { ...(cur[order.id] || {}), ...locked } }))
//   //     return true
//   //   } catch (error) {
//   //     toast.error(
//   //       typeof error === "string" ? error : error?.Msg || error?.message || "Unable to submit ratings."
//   //     )
//   //     return false
//   //   }
//   // }
//   const handleSubmitRatings = async (drafts) => {
//   const { formData, count } = buildRatingsFormData(order.items, drafts, ratings)  // ratings, not savedRatings

//   // debug: confirm what's actually being sent
//   for (const [k, v] of formData.entries()) console.log(k, v)

//   if (count === 0) {
//     toast.error("Please like or dislike at least one item.")
//     return false
//   }

//   try {
//     const res = await dispatch(myOrderitemsRating({ data: formData })).unwrap()

//     if (res?.savedCount > 0) {
//       const lockedMap = {}
//       res.data.saved.forEach((s) => {
//         // key must match item.id used by the dialog
//         const item = order.items.find(
//           (i) => String(i.orderDetailID ?? i.id).replace(/^item-/, "") === String(s.orderDetailID)
//         )
//         if (!item) return
//         lockedMap[item.id] = {
//           rating: s.isPositive ? "up" : "down",
//           review: s.review || "",
//           image: s.reviewImageUrl || "",
//           locked: true,
//         }
//       })
//       setRatingsByOrder((cur) => ({
//         ...cur,
//         [order.id]: { ...(cur[order.id] || {}), ...lockedMap },
//       }))
//       toast.success("Thanks for your feedback.")
//     }

//     if (res?.errorCount > 0) {
//       console.error(res.data.errors)
//       toast.error(`${res.errorCount} item(s) failed to save.`)
//       return false
//     }
//     if (!res?.savedCount) {
//       toast.error("Nothing was saved.")
//       return false
//     }
//     return true
//   } catch (err) {
//     console.error(err)
//     toast.error(typeof err === "string" ? err : err?.Msg || err?.message || "Unable to submit ratings.")
//     return false
//   }
// }

//   return (
//     <section className="flex h-full min-h-0 flex-col rounded-lg border bg-card shadow-sm">
//       <div className="flex shrink-0 items-start justify-between gap-3 border-b p-3 sm:p-4">
//         <div className="min-w-0">
//           <div className="flex min-w-0 items-center gap-2">
//             <p className="min-w-0 truncate text-xs font-bold text-muted-foreground">
//               {t("orderNumber", { number: normalizeOrderNumber(order.orderNumber || order.gpOrderNumber) })}
//             </p>

//             <Badge className={cn("h-auto shrink-0 px-2 py-0.5 text-[10px] leading-none ring-1", statusStyles[order.statusTone])}>
//               {order.status}
//             </Badge>
//           </div>

//           <h2 className="mt-3 text-lg font-bold leading-tight sm:text-xl">
//              Invoice date: {order.placedOn || "—"}
//           </h2>
//         </div>

//         <Button
//           variant="outline"
//           size="sm"
//           className="shrink-0 xl:hidden"
//           aria-label={t("backToOrders")}
//           onClick={onBack}
//         >
//           <ChevronLeft className="size-4" />
//           {t("back")}
//         </Button>

//         <Button
//           variant="ghost"
//           size="icon-sm"
//           className="hidden xl:inline-flex"
//           aria-label={t("closeDetails")}
//           onClick={onClose}
//         >
//           <X />
//         </Button>
//       </div>

//       <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
//         <div className="grid grid-cols-3 gap-2 sm:gap-3">
//           <div className="min-w-0 rounded-lg bg-emerald-50 p-2 text-foreground dark:bg-emerald-800/5 dark:ring-1 dark:ring-emerald-900/80 sm:p-3">
//             <span aria-hidden="true" className="icon-badge mb-2 size-7">
//               <CalendarClock className="size-4" />
//             </span>
//             <p className="text-[10px] flex flex-col leading-snug sm:text-[11px]">
//               <span className="text-muted-foreground dark:text-emerald-100/70">
//                 Invoice Date{" "}
//               </span>
//               <span className="break-words text-[11px] font-bold leading-snug sm:text-xs">
//                 {order.placedOn}
//               </span>
//             </p>
//           </div>

//           <div className="min-w-0 rounded-lg bg-emerald-50 p-2 text-foreground dark:bg-emerald-800/5 dark:ring-1 dark:ring-emerald-900/80 sm:p-3">
//             <span aria-hidden="true" className="icon-badge mb-2 size-7">
//               <PackageCheck className="size-4" />
//             </span>
//             <p className="text-[10px] text-muted-foreground dark:text-emerald-100/70 sm:text-[11px]">
//               Terms
//             </p>
//             <p className="break-words text-[11px] font-bold leading-snug sm:text-xs">
//               {order.terms || "—"}
//             </p>
//           </div>

//           <div className="min-w-0 rounded-lg bg-emerald-50 p-2 text-foreground dark:bg-emerald-800/5 dark:ring-1 dark:ring-emerald-900/80 sm:p-3">
//             <span aria-hidden="true" className="icon-badge mb-2 size-7">
//               <CircleDollarSign className="size-4" />
//             </span>
//             <p className="text-[10px] text-muted-foreground dark:text-emerald-100/70 sm:text-[11px]">
//               {t("orderTotal")}
//             </p>
//             <p className="truncate text-sm font-bold leading-tight sm:text-lg">
//               {formatCurrency(order.total)}
//             </p>
//           </div>
//         </div>

//         {/* Customer Details Card */}
//         <div className="mt-4 rounded-xl border bg-slate-50/70 p-3.5 sm:p-4 text-slate-800 dark:bg-slate-900/40 dark:text-slate-100 shadow-2xs">
//           <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
//             <div className="flex items-center gap-3">
//               <div className="icon-badge size-9">
//                 <Store className="size-4.5" />
//               </div>
//               <div>
//                 <h4 className="text-sm font-bold leading-tight text-foreground">
//                   {order.customerName || "Central Foodservice, Inc."}
//                 </h4>
//                 <p className="text-[11px] font-semibold text-muted-foreground mt-0.5">
//                   ID: {order.customerID || "400001"}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="mt-3 space-y-2 text-xs">
//             <div className="flex items-start justify-between gap-2">
//               <div className="flex items-center gap-2 text-muted-foreground font-semibold shrink-0">
//                 <span aria-hidden="true" className="icon-badge size-6"><Building2 className="size-3.5" /></span>
//                 <span>Ship To</span>
//               </div>
//               <span className="font-bold text-right text-foreground">
//                 {order.shipToName || order.customerName || "Central Foodservice, Inc."}
//               </span>
//             </div>

//             <div className="flex items-start justify-between gap-2">
//               <div className="flex items-center gap-2 text-muted-foreground font-semibold shrink-0">
//                 <span aria-hidden="true" className="icon-badge size-6"><MapPin className="size-3.5" /></span>
//                 <span>Address</span>
//               </div>
//               <span className="font-bold text-right text-sky-600 dark:text-sky-400">
//                 {order.address1 || "308 Government Road, Mattawa, WA, 99349"}
//               </span>
//             </div>

//             <div className="flex items-start justify-between gap-2">
//               <div className="flex items-center gap-2 text-muted-foreground font-semibold shrink-0">
//                 <span aria-hidden="true" className="icon-badge size-6"><User className="size-3.5" /></span>
//                 <span>Sales Rep</span>
//               </div>
//               <span className="font-bold text-right text-foreground">
//                 {order.salesPerson || "Laura Parker"}
//               </span>
//             </div>

//             <div className="flex items-start justify-between gap-2">
//               <div className="flex items-center gap-2 text-muted-foreground font-semibold shrink-0">
//                 <span aria-hidden="true" className="icon-badge size-6"><Phone className="size-3.5" /></span>
//                 <span>Phone</span>
//               </div>
//               <span className="font-bold text-right text-sky-600 dark:text-sky-400">
//                 {order.phone1 || "(509) 932-4219"}
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="mt-5 flex items-center justify-between gap-3">
//           <h3 className="text-sm font-bold">{t("orderItems")}</h3>
//           {/* {order.items.some((item) => item.orderDetailID) && ( */}
//             <Button variant="link" size="sm" className="h-auto p-0" onClick={() => setRatingOrderId(order.id)}>Rate items</Button>
//           {/* // )} */}
//         </div>
//         <OrderItemRatings key={order.id} open={ratingOrderId === order.id} onOpenChange={(open) => setRatingOrderId(open ? order.id : null)} items={order.items}
//           ratings={ratings}
//           onSubmit={handleSubmitRatings}
//         />

//         <div className="mt-3 divide-y rounded-lg border">
//           {/* {order.items.map((item) => {
//             return (
//               <div key={item.id} className="flex gap-3 p-3">
//                 <div className="relative size-14 shrink-0 overflow-hidden rounded-md border bg-muted">
//                   <ProductImage
//                     item={item}
//                     className="size-full object-cover"
//                   />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="truncate text-sm font-bold">{item.name}</p>
//                   {item.brand !== "" && (
//                     <p className="truncate text-xs text-muted-foreground">
//                     {t("brand")} {item.brand}
//                   </p>)}
//                   <p className="truncate text-xs text-muted-foreground">
//                     {t("packSize")} {item.packSize}
//                   </p>
//                   <p className="truncate text-xs text-muted-foreground">
//                     {t("itemNumber")} {item.itemNumber}
//                   </p>
//                 </div>

//                 <div className="max-w-20 shrink-0 text-right sm:max-w-none">
//                   <p className="text-xs font-bold leading-snug">{t("units", { count: item.quantity })}</p>
//                   <p className="mt-1 text-xs leading-snug">{formatCurrency(item.price)}</p>
//                 </div>
//               </div>
//             )
//           })} */}
//           {order.isLoadingItems && <p className="p-3 text-xs text-muted-foreground" role="status">Loading items…</p>}
//           {order.itemsError && <p className="p-3 text-xs text-destructive" role="alert">{order.itemsError}</p>}
//             {order.items.map((item) => {
//             return (
//               <div key={item.id} className="flex gap-3 p-3">
//                 <div className="relative size-14 shrink-0 overflow-hidden rounded-md border bg-muted">
//                   <ProductImage
//                     item={item}
//                     className="size-full object-cover"
//                   />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="truncate text-sm font-bold">{item.name}</p>
//                   {item.brand && (
//                     <p className="truncate text-xs text-muted-foreground">
//                     {t("brand")} {item.brand}
//                   </p>)}
//                   <p className="truncate text-xs text-muted-foreground">
//                     {item.packSize ? `${t("packSize")} ${item.packSize}` : item.storageType}
//                   </p>
//                   <p className="truncate text-xs text-muted-foreground">
//                     {t("itemNumber")} {item.itemNumber}
//                   </p>
//                 </div>

//                 <div className="max-w-20 shrink-0 text-right sm:max-w-none">
//                   <p className="text-xs font-bold leading-snug">{t("units", { count: item.quantity })}</p>
//                   <p className="mt-1 text-xs leading-snug">{formatCurrency(item.price)}</p>
//                 </div>
//               </div>
//             )
//           })}
//           {/* {order.items.map((item) => (
//             <div key={item.id} className="flex gap-3 p-3">
//               <div className="relative size-14 shrink-0 overflow-hidden rounded-md border bg-muted">
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="size-full object-cover"
//                   onError={(e) => {
//                     e.currentTarget.style.display = "none"
//                   }}
//                 />
               
//               </div>

//               <div className="min-w-0 flex-1">
//                 <p className="truncate text-sm font-bold">{item.name}</p>
//                 <p className="truncate text-xs text-muted-foreground">
//                   {t("brand")} {item.brand}
//                 </p>
//                 <p className="truncate text-xs text-muted-foreground">
//                   {t("packSize")} {item.packSize}
//                 </p>
//                 <p className="truncate text-xs text-muted-foreground">
//                   {t("itemNumber")} {item.itemNumber}
//                 </p>
//               </div>

//               <div className="max-w-20 shrink-0 text-right sm:max-w-none">
//                 <p className="text-xs font-bold leading-snug">{t("units", { count: item.quantity })}</p>
//                 <p className="mt-1 text-xs leading-snug">{formatCurrency(item.price)}</p>
//               </div>
//             </div>
//           ))} */}
//         </div>

//         <div className="mt-4 space-y-2 text-sm">
//           <div className="flex justify-between gap-3">
//             <span className="font-semibold">{t("totalUnits")}</span>
//             <span className="font-bold">{totalItems}</span>
//           </div>

//           <div className="flex justify-between gap-3">
//             <span className="font-semibold">{t("orderTotal")}</span>
//             <span className="font-bold">{formatCurrency(order.total)}</span>
//           </div>
//         </div>
//       </div>

//       <div className="z-10 shrink-0 border-t bg-card p-3 sm:p-4">
//         <div className="grid grid-cols-2 gap-3">
//           <Button
//             variant="default"
//             className="h-11 w-full"
//             // disabled={order.isLoadingItems || !order.items.length}
//             disabled={order.isLoadingItems || !order.items.length}
//             // fromCatalog adds each line straight to the cart, so no portal order number is needed
//             onClick={() => setReorderOrder({ ...order, items: order.items.map((item) => ({ ...item, fromCatalog: true })) })}
//           >
//             <RotateCcw aria-hidden="true" className="size-4" />
//             Reorder
//           </Button>

//           <Button
//             variant="default"
//             className="h-11 w-full"
//             disabled={!invoiceNumber || isOpeningInvoice}
//             onClick={handleOpenInvoice}
//           >
//             {isOpeningInvoice ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
//             {isOpeningInvoice ? tInvoice("openingPdf") : t("invoicePdf")}
//           </Button>
//         </div>
//       </div>

//       {reorderOrder?.orderNumber === order.orderNumber && reorderOrder && (
//         <ReorderDialog
//           order={reorderOrder}
//           canRemoveItems={can(role, "orderGuide.groupMove")}
//           onClose={() => setReorderOrder(null)}
//           onReorderSuccess={onReorderSuccess}
//         />
//       )}
//     </section>
//   )
// }

// 22-12-2026 6: 40 PM
"use client"

import { useTranslations } from "next-intl"
import { toast } from "sonner"
import {
  Building2,
  CalendarClock,
  ChevronLeft,
  CircleDollarSign,
  Download,
  MapPin,
  PackageCheck,
  Phone,
  RotateCcw,
  Store,
  Loader2,
  ThumbsDown,
  ThumbsUp,
  User,
  X,
} from "lucide-react"
import { useState, useEffect, useMemo } from "react"
import { useDispatch } from "react-redux"
import OrderItemRatings, { buildRatingsFormData } from "./OrderItemRatings"
import ReorderDialog from "./ReorderDialog"
import { myOrderitemsRating } from "../../redux/slices/postSlice"
import { GetinvoicePDF } from "../../redux/slices/getSlice"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { normalizeOrderNumber } from "@/lib/reorder-draft"
import { cn } from "@/lib/utils"
import { formatCurrency, statusStyles } from "./MyOrders"
import ProductImage from "@/components/product-image"
import { can } from "@/lib/permissions"


export default function OrderDetails({ order, onBack, onClose, onReorderSuccess }) {
  const dispatch = useDispatch()

  console.log(order, "--find order in details section line")
function formatDisplayDate(value) {
  if (!value) return ""
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)

  const datePart = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
  const timePart = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
  return `${datePart} at ${timePart}`
}
  const [ratingsByOrder, setRatingsByOrder] = useState({})
  const [expandedFeedback, setExpandedFeedback] = useState({})
  const [isOpeningInvoice, setIsOpeningInvoice] = useState(false)
  const [reorderOrder, setReorderOrder] = useState(null)
  // Reorder and Rate items are only for orders placed through SCM
  const isScmOrder = String(order.batchNumber ?? "").trim().toUpperCase() === "SCMORDERS"
  const [ratingOrderId, setRatingOrderId] = useState(null);

  const t = useTranslations("myOrders")
  const tInvoice = useTranslations("invoicesPage")
  const totalItems = order.totalCases || order.items.reduce((sum, item) => sum + item.quantity, 0)
  const invoiceNumber = String(order.invoiceNumber ?? "").trim()

  const [role, setRole] = useState(null)
  useEffect(() => {
    setRole(localStorage.getItem("roles"))
  }, [])

  const handleOpenInvoice = async () => {
    if (!invoiceNumber || isOpeningInvoice) return

    try {
      setIsOpeningInvoice(true)
      await dispatch(GetinvoicePDF({ invoiceNumber, source: "order" })).unwrap()
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : error?.Msg || error?.message || tInvoice("openPdfFailed")
      )
    } finally {
      setIsOpeningInvoice(false)
    }
  }
  const serverRatings = useMemo(() => {
    const map = {}
    order.items.forEach((item) => {
      if (!item.isRated) return
      map[item.id] = {
        rating: item.isPositive ? "up" : "down",
        review: item.review || "",
        image: item.reviewImageUrl || "",
        locked: true,
      }
    })
    return map
  }, [order.items])

  const ratings = { ...serverRatings, ...(ratingsByOrder[order.id] || {}) }

  // const handleSubmitRatings = async (drafts) => {
  //   const { formData, count } = buildRatingsFormData(order.items, drafts, ratings)
  //   if (!count) {
  //     toast.error("Please like or dislike at least one item.")
  //     return false                       // keeps the dialog open
  //   }
  //   try {
  //     await dispatch(myOrderitemsRating(formData)).unwrap()
  //     toast.success("Thanks for your feedback.")

  //     const locked = {}
  //     Object.entries(drafts).forEach(([id, fb]) => {
  //       if (fb?.rating) locked[id] = { ...fb, locked: true }
  //     })
  //     setRatingsByOrder((cur) => ({ ...cur, [order.id]: { ...(cur[order.id] || {}), ...locked } }))
  //     return true
  //   } catch (error) {
  //     toast.error(
  //       typeof error === "string" ? error : error?.Msg || error?.message || "Unable to submit ratings."
  //     )
  //     return false
  //   }
  // }
  const handleSubmitRatings = async (drafts) => {
  const { formData, count } = buildRatingsFormData(order.items, drafts, ratings)  // ratings, not savedRatings

  // debug: confirm what's actually being sent
  for (const [k, v] of formData.entries()) console.log(k, v)

  if (count === 0) {
    toast.error("Please like or dislike at least one item.")
    return false
  }

  try {
    const res = await dispatch(myOrderitemsRating({ data: formData })).unwrap()

    if (res?.savedCount > 0) {
      const lockedMap = {}
      res.data.saved.forEach((s) => {
        // key must match item.id used by the dialog
        const item = order.items.find(
          (i) => String(i.orderDetailID ?? i.id).replace(/^item-/, "") === String(s.orderDetailID)
        )
        if (!item) return
        const draft = drafts[item.id]
        const isPositive = s.isPositive ?? (draft?.rating === "up")
        const negativeDraft = isPositive ? undefined : draft
        lockedMap[item.id] = {
          rating: isPositive ? "up" : "down",
          review: s.review ?? negativeDraft?.review?.trim() ?? "",
          image: s.reviewImageUrl ?? negativeDraft?.image ?? "",
          date: negativeDraft?.date,
          locked: true,
        }
      })
      setRatingsByOrder((cur) => ({
        ...cur,
        [order.id]: { ...(cur[order.id] || {}), ...lockedMap },
      }))
      toast.success("Thanks for your feedback.")
    }

    if (res?.errorCount > 0) {
      console.error(res.data.errors)
      toast.error(`${res.errorCount} item(s) failed to save.`)
      return false
    }
    if (!res?.savedCount) {
      toast.error("Nothing was saved.")
      return false
    }
    return true
  } catch (err) {
    console.error(err)
    toast.error(typeof err === "string" ? err : err?.Msg || err?.message || "Unable to submit ratings.")
    return false
  }
}

  return (
    <section className="flex h-full min-h-0 flex-col rounded-lg border bg-card shadow-sm">
      <div className="flex shrink-0 items-start justify-between gap-3 border-b p-3 sm:p-4">
        <div className="min-w-0">
          <div className="flex min-w-0 items-center gap-2">
            <p className="min-w-0 truncate text-xs font-bold text-muted-foreground">
              {t("orderNumber", { number: normalizeOrderNumber(order.orderNumber || order.gpOrderNumber) })}
            </p>

            <Badge className={cn("h-auto shrink-0 px-2 py-0.5 text-[10px] leading-none ring-1", statusStyles[order.statusTone])}>
              {order.status}
            </Badge>
          </div>

          <h2 className="mt-3 text-lg font-bold leading-tight sm:text-xl">
             Invoice date: {order.placedOn || "—"}
          </h2>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="shrink-0 xl:hidden"
          aria-label={t("backToOrders")}
          onClick={onBack}
        >
          <ChevronLeft className="size-4" />
          {t("back")}
        </Button>

        <Button
          variant="ghost"
          size="icon-sm"
          className="hidden xl:inline-flex"
          aria-label={t("closeDetails")}
          onClick={onClose}
        >
          <X />
        </Button>
      </div>

      <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <div className="min-w-0 rounded-lg bg-emerald-50 p-2 text-foreground dark:bg-emerald-800/5 dark:ring-1 dark:ring-emerald-900/80 sm:p-3">
            <span aria-hidden="true" className="icon-badge mb-2 size-7">
              <CalendarClock className="size-4" />
            </span>
            <p className="text-[10px] flex flex-col leading-snug sm:text-[11px]">
              <span className="text-muted-foreground dark:text-emerald-100/70">
                Invoice Date{" "}
              </span>
              <span className="break-words text-[11px] font-bold leading-snug sm:text-xs">
                {order.placedOn}
              </span>
            </p>
          </div>

          <div className="min-w-0 rounded-lg bg-emerald-50 p-2 text-foreground dark:bg-emerald-800/5 dark:ring-1 dark:ring-emerald-900/80 sm:p-3">
            <span aria-hidden="true" className="icon-badge mb-2 size-7">
              <PackageCheck className="size-4" />
            </span>
            <p className="text-[10px] text-muted-foreground dark:text-emerald-100/70 sm:text-[11px]">
              Terms hii
            </p>
            <p className="break-words text-[11px] font-bold leading-snug sm:text-xs">
              {order.terms || "—"}
            </p>
          </div>

          <div className="min-w-0 rounded-lg bg-emerald-50 p-2 text-foreground dark:bg-emerald-800/5 dark:ring-1 dark:ring-emerald-900/80 sm:p-3">
            <span aria-hidden="true" className="icon-badge mb-2 size-7">
              <CircleDollarSign className="size-4" />
            </span>
            <p className="text-[10px] text-muted-foreground dark:text-emerald-100/70 sm:text-[11px]">
              {t("orderTotal")}
            </p>
            <p className="truncate text-sm font-bold leading-tight sm:text-lg">
              {formatCurrency(order.total)}
            </p>
          </div>
        </div>

        {/* Customer Details Card */}
        <div className="mt-4 rounded-xl border bg-slate-50/70 p-3.5 sm:p-4 text-slate-800 dark:bg-slate-900/40 dark:text-slate-100 shadow-2xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="icon-badge size-9">
                <Store className="size-4.5" />
              </div>
              <div>
                <h4 className="text-sm font-bold leading-tight text-foreground">
                  {order.customerName || "Central Foodservice, Inc."}
                </h4>
                <p className="text-[11px] font-semibold text-muted-foreground mt-0.5">
                  ID: {order.customerID || "400001"}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 space-y-2 text-xs">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-muted-foreground font-semibold shrink-0">
                <span aria-hidden="true" className="icon-badge size-6"><Building2 className="size-3.5" /></span>
                <span>Ship To</span>
              </div>
              <span className="font-bold text-right text-foreground">
                {order.shipToName || order.customerName || "Central Foodservice, Inc."}
              </span>
            </div>

            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-muted-foreground font-semibold shrink-0">
                <span aria-hidden="true" className="icon-badge size-6"><MapPin className="size-3.5" /></span>
                <span>Address</span>
              </div>
              <span className="font-bold text-right text-sky-600 dark:text-sky-400">
                {order.address1 || "308 Government Road, Mattawa, WA, 99349"}
              </span>
            </div>

            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-muted-foreground font-semibold shrink-0">
                <span aria-hidden="true" className="icon-badge size-6"><User className="size-3.5" /></span>
                <span>Sales Rep</span>
              </div>
              <span className="font-bold text-right text-foreground">
                {order.salesPerson || "Laura Parker"}
              </span>
            </div>

            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-muted-foreground font-semibold shrink-0">
                <span aria-hidden="true" className="icon-badge size-6"><Phone className="size-3.5" /></span>
                <span>Phone</span>
              </div>
              <span className="font-bold text-right text-sky-600 dark:text-sky-400">
                {order.phone1 || "(509) 932-4219"}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold">{t("orderItems")}</h3>
          {isScmOrder && (
            <Button variant="link" size="sm" className="h-auto p-0" onClick={() => setRatingOrderId(order.id)}>Rate items</Button>
          )}
        </div>
        <OrderItemRatings key={order.id} open={ratingOrderId === order.id} onOpenChange={(open) => setRatingOrderId(open ? order.id : null)} items={order.items}
          ratings={ratings}
          onSubmit={handleSubmitRatings}
        />

        <div className="mt-3 divide-y rounded-lg border">
          {/* {order.items.map((item) => {
            return (
              <div key={item.id} className="flex gap-3 p-3">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-md border bg-muted">
                  <ProductImage
                    item={item}
                    className="size-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{item.name}</p>
                  {item.brand !== "" && (
                    <p className="truncate text-xs text-muted-foreground">
                    {t("brand")} {item.brand}
                  </p>)}
                  <p className="truncate text-xs text-muted-foreground">
                    {t("packSize")} {item.packSize}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {t("itemNumber")} {item.itemNumber}
                  </p>
                </div>

                <div className="max-w-20 shrink-0 text-right sm:max-w-none">
                  <p className="text-xs font-bold leading-snug">{t("units", { count: item.quantity })}</p>
                  <p className="mt-1 text-xs leading-snug">{formatCurrency(item.price)}</p>
                </div>
              </div>
            )
          })} */}
          {order.isLoadingItems && <p className="p-3 text-xs text-muted-foreground" role="status">Loading items…</p>}
          {order.itemsError && <p className="p-3 text-xs text-destructive" role="alert">{order.itemsError}</p>}
          {order.items.map((item) => {
            const feedback = ratings[item.id]
            const feedbackId = `feedback-${encodeURIComponent(`${order.id}-${item.id}`)}`
            const toggleId = `${feedbackId}-toggle`
            const isExpanded = Boolean(expandedFeedback[feedbackId])
            const hasFeedback = Boolean(feedback?.rating === "down" && (feedback.review?.trim() || feedback.image))
            const isLiked = feedback?.rating === "up"
            const Thumb = isLiked ? ThumbsUp : ThumbsDown
            const ratingLabel = `${isLiked ? "Liked" : "Disliked"} ${item.name}`

            return (
              <div key={item.id} className="p-3">
                <div className="flex gap-3">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-md border bg-muted">
                    <ProductImage item={item} className="size-full object-cover" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{item.name}</p>
                    {item.brand && (
                      <p className="truncate text-xs text-muted-foreground">
                        {t("brand")} {item.brand}
                      </p>
                    )}
                    <p className="truncate text-xs text-muted-foreground">
                      {item.packSize ? `${t("packSize")} ${item.packSize}` : item.storageType}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {t("itemNumber")} {item.itemNumber}
                    </p>
                  </div>

                  <div className="flex max-w-20 shrink-0 flex-col items-end text-right sm:max-w-none">
                    <p className="text-xs font-bold leading-snug">{t("units", { count: item.quantity })}</p>
                    <p className="mt-1 text-xs leading-snug">{formatCurrency(item.price)}</p>
                    {feedback?.rating && (
                      <Button
                        id={toggleId}
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        className={cn(
                          "mt-2 disabled:opacity-100",
                          isLiked
                            ? "bg-green-500/10 text-green-600 hover:bg-green-500/20 hover:text-green-600"
                            : "bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:text-red-500 aria-expanded:bg-red-500/10 aria-expanded:text-red-500",
                        )}
                        aria-label={hasFeedback ? `${ratingLabel}. ${isExpanded ? "Hide" : "Show"} feedback` : ratingLabel}
                        aria-expanded={hasFeedback ? isExpanded : undefined}
                        aria-controls={hasFeedback ? feedbackId : undefined}
                        disabled={!hasFeedback}
                        onClick={() => setExpandedFeedback((current) => ({ ...current, [feedbackId]: !current[feedbackId] }))}
                      >
                        <Thumb aria-hidden="true" className="size-4" />
                      </Button>
                    )}
                  </div>
                </div>

                {hasFeedback && isExpanded && (
                  <div id={feedbackId} className="mt-3 space-y-2 rounded-md border bg-muted/30 p-3">
                    <div className="flex items-start justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold">Your feedback</span>
                        {feedback.date && (
                          <time dateTime={feedback.date} className="text-muted-foreground">
                            {new Date(feedback.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          </time>
                        )}
                      </div>
                      <button
                        type="button"
                        className="shrink-0 text-blue-500 hover:text-blue-400 hover:underline"
                        onClick={() => {
                          setExpandedFeedback((current) => ({ ...current, [feedbackId]: false }))
                          document.getElementById(toggleId)?.focus()
                        }}
                      >
                        Hide
                      </button>
                    </div>
                    {feedback.review?.trim() && <p className="whitespace-pre-wrap break-words text-xs">{feedback.review}</p>}
                    {feedback.image && (
                      <a
                        href={feedback.image}
                        download={`feedback-${item.sku || item.id}`}
                        aria-label={`Download feedback image for ${item.name}`}
                        title="Download image"
                        className="block w-fit rounded-md focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element -- Feedback images can be remote URLs or local previews. */}
                        <img src={feedback.image} alt={`Feedback for ${item.name}`} className="h-20 w-28 rounded-md object-cover" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            )
          })}
          {/* {order.items.map((item) => (
            <div key={item.id} className="flex gap-3 p-3">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-md border bg-muted">
                <img
                  src={item.image}
                  alt={item.name}
                  className="size-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none"
                  }}
                />
               
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{item.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {t("brand")} {item.brand}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {t("packSize")} {item.packSize}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {t("itemNumber")} {item.itemNumber}
                </p>
              </div>

              <div className="max-w-20 shrink-0 text-right sm:max-w-none">
                <p className="text-xs font-bold leading-snug">{t("units", { count: item.quantity })}</p>
                <p className="mt-1 text-xs leading-snug">{formatCurrency(item.price)}</p>
              </div>
            </div>
          ))} */}
        </div>

        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between gap-3">
            <span className="font-semibold">{t("totalUnits")}</span>
            <span className="font-bold">{totalItems}</span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="font-semibold">{t("orderTotal")}</span>
            <span className="font-bold">{formatCurrency(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="z-10 shrink-0 border-t bg-card p-3 sm:p-4">
        <div className="grid grid-cols-1 gap-3">
          {isScmOrder && (
            <Button
              variant="default"
              className="h-11 w-full"
              // disabled={order.isLoadingItems || !order.items.length}
              disabled={order.isLoadingItems || !order.items.length}
              // fromCatalog adds each line straight to the cart, so no portal order number is needed
              onClick={() => setReorderOrder({ ...order, items: order.items.map((item) => ({ ...item, fromCatalog: true })) })}
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Reorder
            </Button>
          )}

          {/* <Button
            variant="default"
            className="h-11 w-full"
            disabled={!invoiceNumber || isOpeningInvoice}
            onClick={handleOpenInvoice}
          >
            {isOpeningInvoice ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
            {isOpeningInvoice ? tInvoice("openingPdf") : t("invoicePdf")}
          </Button> */}
        </div>
      </div>

      {/* <div className="z-10 shrink-0 border-t bg-card p-3 sm:p-4">
        <div className={`grid gap-3 ${isScmOrder ? "grid-cols-2" : "grid-cols-1"}`}>
          {isScmOrder && (
            <Button
              variant="default"
              className="h-11 w-full"
              // disabled={order.isLoadingItems || !order.items.length}
              disabled={order.isLoadingItems || !order.items.length}
              // fromCatalog adds each line straight to the cart, so no portal order number is needed
              onClick={() => setReorderOrder({ ...order, items: order.items.map((item) => ({ ...item, fromCatalog: true })) })}
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Reorder
            </Button>
          )}

          <Button
            variant="default"
            className="h-11 w-full"
            disabled={!invoiceNumber || isOpeningInvoice}
            onClick={handleOpenInvoice}
          >
            {isOpeningInvoice ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
            {isOpeningInvoice ? tInvoice("openingPdf") : t("invoicePdf")}
          </Button>
        </div>
      </div> */}

      {reorderOrder?.orderNumber === order.orderNumber && reorderOrder && (
        <ReorderDialog
          order={reorderOrder}
          canRemoveItems={can(role, "orderGuide.groupMove")}
          onClose={() => setReorderOrder(null)}
          onReorderSuccess={onReorderSuccess}
        />
      )}
    </section>
  )
}

// "use client"

// import { useCallback, useEffect, useMemo, useState } from "react"
// import { useTranslations } from "next-intl"

// import { fetchCustomerOrdersApi, DEFAULT_CUSTNMBR } from "@/lib/api/ordersApi"
// import { cn } from "@/lib/utils"

// import OrderList from "./OrderList"
// import OrderDetails from "./OrderDetails"

// export const statusFilters = ["all", "upcoming", "past"]
// export const typeFilters = ["App/Web", "Others"]

// export const statusStyles = {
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

// export function formatCurrency(value) {
//   return new Intl.NumberFormat("en-US", {
//     style: "currency",
//     currency: "USD",
//   }).format(value)
// }

// export function getOrderBucket(order) {
//   const status = String(order.status || "").toLowerCase()
//   if (
//     status.includes("sent") ||
//     status.includes("created") ||
//     status.includes("pending") ||
//     status.includes("open") ||
//     status.includes("processing")
//   ) {
//     return "upcoming"
//   }
//   return "past"
// }

// export default function MyOrders() {
//   const t = useTranslations("myOrders")
//   const canViewOrderDetails = true
//   const [selectedOrderId, setSelectedOrderId] = useState(null)
//   const [statusFilter, setStatusFilter] = useState("all")
//   const [typeFilter, setTypeFilter] = useState("All Types")
//   const [customerId, setCustomerId] = useState(DEFAULT_CUSTNMBR)
//   // const [orders, setOrders] = useState([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState(null)
//   const [refreshKey, setRefreshKey] = useState(0)
//   const [orderList, setOrderList] = useState([]);

//   const handleRefresh = useCallback(() => {
//     setRefreshKey((prev) => prev + 1)
//   }, [])

//   // useEffect(() => {
//   //   let ignore = false

//   //   fetchCustomerOrdersApi(customerId)
//   //     .then((data) => {
//   //       if (!ignore) {
//   //         setOrders(data)
//   //         setError(null)
//   //         setIsLoading(false)
//   //       }
//   //     })
//   //     .catch((err) => {
//   //       if (!ignore) {
//   //         console.error("Failed to load customer orders:", err)
//   //         setError(err.message || "Failed to fetch orders")
//   //         setOrders([])
//   //         setIsLoading(false)
//   //       }
//   //     })

//   //   return () => {
//   //     ignore = true
//   //   }
//   // }, [customerId, refreshKey])

//   const handleCustomerIdChange = useCallback((newId) => {
//     setIsLoading(true)
//     setCustomerId(newId)
//   }, [])

//   const filteredOrders = useMemo(
//     () =>
//       orderList.filter((order) => {
//         const matchesStatus =
//           statusFilter === "all" || getOrderBucket(order) === statusFilter

//         const matchesType =
//           typeFilter === "All Types" ||
//           (typeFilter === "App/Web" && order.type === "App/Web") ||
//           (typeFilter === "Others" && order.type !== "App/Web")

//         return matchesStatus && matchesType
//       }),
//     [orderList, statusFilter, typeFilter],
//   )

//   const selectedOrder =
//     filteredOrders.find((order) => order.id === selectedOrderId) || null

//   const fetchCustomerOrders = async (customerId) => {
//     setIsLoading(true);

//     try {
//       const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/customers/400001/orders`;

//       console.log("Customer ID:", customerId);
//       console.log("Customer Orders API URL:", url);

//       const response = await fetch(url, {
//         method: "GET",
//         headers: {
//           Accept: "application/json",
//           Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//         },
//       });

//       console.log("Customer Orders HTTP Status:", response.status);
//       console.log("Customer Orders HTTP OK:", response.ok);

//       const responseText = await response.text();

//       console.log("Customer Orders Raw Response:", responseText);

//       let result = null;

//       try {
//         result = responseText ? JSON.parse(responseText) : null;
//       } catch (error) {
//         console.warn("Response is not JSON:", responseText);
//       }

//       console.log("Customer Orders Parsed Response:", result);

//       if (!response.ok) {
//         throw new Error(
//           result?.Msg ||
//           result?.message ||
//           result?.error ||
//           `Unable to fetch customer orders. HTTP ${response.status}`
//         );
//       }

//       setOrderList(result);

//       return result;
//     } catch (error) {
//       console.error("Customer Orders Error:", error);
//       setOrderList([]);
//       return null;
//     } finally {
//       setIsLoading(false);
//     }
//   };


//   useEffect(() => {
//     fetchCustomerOrders(customerId);
//     console.log("Orderview", orderList);
//   }, [customerId, refreshKey])

//   useEffect(() => {
//     console.log("Orderview Updated:", orderList);
//   }, [orderList]);

//   return (
//     <main className="grid min-h-full gap-4 bg-background p-3 sm:p-4 xl:grid-cols-[minmax(0,1fr)_minmax(360px,430px)] xl:pb-6">
//       <div className={cn("min-h-0", selectedOrder ? "hidden xl:block" : "block")}>
//         <OrderList
//           orders={orderList}
//           filteredOrders={filteredOrders}
//           selectedOrder={selectedOrder}
//           statusFilter={statusFilter}
//           typeFilter={typeFilter}
//           customerId={customerId}
//           isLoading={isLoading}
//           error={error}
//           onCustomerIdChange={handleCustomerIdChange}
//           onRefresh={handleRefresh}
//           onStatusFilterChange={setStatusFilter}
//           onTypeFilterChange={setTypeFilter}
//           onSelectOrder={canViewOrderDetails ? setSelectedOrderId : () => { }}
//           canViewOrderDetails={canViewOrderDetails}
//         />
//       </div>

//       <div
//         className={cn(
//           "h-full min-h-0 xl:sticky xl:top-4 xl:h-[calc(100svh-6.5rem)] xl:self-start",
//           selectedOrder ? "block" : "hidden xl:block",
//         )}
//       >
//         {selectedOrder ? (
//           <OrderDetails
//             order={selectedOrder}
//             onBack={() => setSelectedOrderId(null)}
//             onClose={() => setSelectedOrderId(null)}
//             onReorderSuccess={handleRefresh} 
//           />
//         ) : (
//           <section className="hidden h-full min-h-[18rem] place-items-center rounded-lg border bg-card xl:grid">
//             <p className="px-4 text-center text-sm text-muted-foreground">
//               {t("selectOrder")}
//             </p>
//           </section>
//         )}
//       </div>
//     </main>
//   )
// }

//Changed BY Radhika 23/09/2026-- 4-30 PM
// "use client"

// import { useCallback, useEffect, useMemo, useRef, useState } from "react"
// import { useTranslations } from "next-intl"
// import { useSearchParams } from "next/navigation"

// import { normalizeOrderNumber } from "@/lib/reorder-draft"
// import { cn } from "@/lib/utils"
// import { getCustomerNumber } from "@/lib/customer"
// import { useCustomerOrders } from "@/hooks/useCustomerOrders"
// import { dateRange, matchesOrderFilters, sortHistory } from "@/lib/order-history-filters"

// import OrderList from "./OrderList"
// import OrderDetails from "./OrderDetails"

// const MIN_DETAILS_WIDTH = 430
// const DEFAULT_DETAILS_WIDTH = 460

// export const statusStyles = {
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

// export function formatCurrency(value) {
//   return new Intl.NumberFormat("en-US", {
//     style: "currency",
//     currency: "USD",
//   }).format(value)
// }

// export default function MyOrders() {
//   const searchParams = useSearchParams()
//   const initialOrderId = searchParams.get("id") ?? ""
//   const t = useTranslations("myOrders")
//   const canViewOrderDetails = true
//   const [selectedOrderId, setSelectedOrderId] = useState(initialOrderId || null)
//   const [filters, setFilters] = useState({ ...dateRange("all"), status: "all", type: "all", sort: "newest" })
//   const [refreshKey, setRefreshKey] = useState(0)
//   const { orders: orderList, isLoading, error } = useCustomerOrders(getCustomerNumber(), refreshKey)
//   const [previousId, setPreviousId] = useState(initialOrderId)
//   if (previousId !== initialOrderId) {
//     setPreviousId(initialOrderId)
//     setSelectedOrderId(initialOrderId || null)
//   }

//   const gridRef = useRef(null)
//   const dragRef = useRef(null)
//   const [detailsWidth, setDetailsWidth] = useState(DEFAULT_DETAILS_WIDTH)
//   const [maxDetailsWidth, setMaxDetailsWidth] = useState(DEFAULT_DETAILS_WIDTH)
//   const [isResizing, setIsResizing] = useState(false)
//   const panelWidth = Math.min(detailsWidth, maxDetailsWidth)

//   useEffect(() => {
//     const grid = gridRef.current

//     const observer = new ResizeObserver(([entry]) => {
//       const gap = parseFloat(getComputedStyle(grid).columnGap) || 0
//       setMaxDetailsWidth(Math.max(DEFAULT_DETAILS_WIDTH, (entry.contentRect.width - gap) * 0.4))
//     })

//     observer.observe(grid)
//     return () => observer.disconnect()
//   }, [])

//   function resizeDetails(width) {
//     setDetailsWidth(Math.min(maxDetailsWidth, Math.max(MIN_DETAILS_WIDTH, width)))
//   }

//   const handleRefresh = useCallback(() => {
//     setRefreshKey((prev) => prev + 1)
//   }, [])

//   // Let other parts of the app (e.g. the header's checkout flow) trigger
//   // the same refresh as the Refresh button, without a full page reload.
//   useEffect(() => {
//     const onExternalRefresh = () => handleRefresh()
//     window.addEventListener("aloha-orders-refresh", onExternalRefresh)
//     return () => {
//       window.removeEventListener("aloha-orders-refresh", onExternalRefresh)
//     }
//   }, [handleRefresh])

 

//   const filteredOrders = useMemo(() => sortHistory(
//     orderList.filter((order) => matchesOrderFilters(order, filters)),
//     filters,
//     (order) => order.orderDate || order.placedOn || order.createdDTS,
//   ), [orderList, filters])

//   const selectedReference = String(selectedOrderId ?? "").trim().toLowerCase()
//   const selectedOrder = selectedReference
//     ? filteredOrders.find((order) =>
//         [order.id, order.orderId, order.orderNumber, order.gpOrderNumber].some(
//           (value) => String(value ?? "").trim().toLowerCase() === selectedReference,
//         ),
//       ) ?? filteredOrders.find((order) =>
//         [order.orderNumber, order.gpOrderNumber, order.id, order.orderId].some(
//           (value) => normalizeOrderNumber(value).toLowerCase() === selectedReference,
//         ),
//       ) ?? null
//     : null

//   return (
//   <main
//     ref={gridRef}
//     style={{ "--details-width": `${panelWidth}px` }}
//     className={cn(
//       "grid min-h-full gap-4 bg-background p-3 sm:p-4 xl:grid-cols-[minmax(0,1fr)_minmax(360px,var(--details-width))] xl:pb-6",
//       isResizing && "select-none cursor-col-resize",
//     )}
//   >
//     <div
//       className={cn(
//         "min-h-0 min-w-0 flex-col",
//         selectedOrder ? "hidden xl:flex" : "flex",
//       )}
//     >
//       <OrderList
//         orders={orderList}
//         filteredOrders={filteredOrders}
//         selectedOrder={selectedOrder}
//         initialSearch={initialOrderId}
//         filters={filters}
//         onFiltersChange={setFilters}
//         isLoading={isLoading}
//         error={error}
//         onRefresh={handleRefresh}
//         onSelectOrder={
//           canViewOrderDetails ? setSelectedOrderId : () => {}
//         }
//         canViewOrderDetails={canViewOrderDetails}
//       />
//     </div>

//     <div
//       className={cn(
//         "relative h-full min-h-0 min-w-0 xl:sticky xl:top-4 xl:h-[calc(100svh-6.5rem)] xl:self-start",
//         selectedOrder ? "block" : "hidden xl:block",
//       )}
//     >
//       {/* Draggable divider — desktop only */}
//       <div
//         role="separator"
//         aria-label="Resize order details"
//         aria-orientation="vertical"
//         aria-controls="order-details-panel"
//         aria-valuemin={MIN_DETAILS_WIDTH}
//         aria-valuemax={Math.round(maxDetailsWidth)}
//         aria-valuenow={Math.round(panelWidth)}
//         tabIndex={0}
//         className="group absolute -left-4 top-0 hidden h-full w-4 touch-none cursor-col-resize items-center justify-center outline-none xl:flex"
//         onPointerDown={(event) => {
//           if (event.button !== 0) return

//           event.preventDefault()
//           event.currentTarget.focus()
//           event.currentTarget.setPointerCapture(event.pointerId)

//           dragRef.current = {
//             x: event.clientX,
//             width: panelWidth,
//           }

//           setIsResizing(true)
//         }}
//         onPointerMove={(event) => {
//           if (!dragRef.current) return

//           resizeDetails(
//             dragRef.current.width +
//               dragRef.current.x -
//               event.clientX,
//           )
//         }}
//         onPointerUp={(event) => {
//           if (
//             event.currentTarget.hasPointerCapture(event.pointerId)
//           ) {
//             event.currentTarget.releasePointerCapture(
//               event.pointerId,
//             )
//           }

//           dragRef.current = null
//           setIsResizing(false)
//         }}
//         onLostPointerCapture={() => {
//           dragRef.current = null
//           setIsResizing(false)
//         }}
//         onKeyDown={(event) => {
//           if (
//             !["ArrowLeft", "ArrowRight", "Home", "End"].includes(
//               event.key,
//             )
//           ) {
//             return
//           }

//           event.preventDefault()

//           if (event.key === "Home") {
//             resizeDetails(MIN_DETAILS_WIDTH)
//           } else if (event.key === "End") {
//             resizeDetails(maxDetailsWidth)
//           } else {
//             resizeDetails(
//               panelWidth +
//                 (event.key === "ArrowLeft" ? 20 : -20),
//             )
//           }
//         }}
//         onDoubleClick={() => setDetailsWidth(DEFAULT_DETAILS_WIDTH)}
//       >
//         <span
//           className={cn(
//             "h-12 w-1 rounded-full bg-border transition-colors group-hover:bg-primary group-focus-visible:bg-primary",
//             isResizing && "bg-primary",
//           )}
//         />
//       </div>

//       <div id="order-details-panel" className="h-full min-w-0">
//         {selectedOrder ? (
//           <OrderDetails
//             order={selectedOrder}
//             onBack={() => setSelectedOrderId(null)}
//             onClose={() => setSelectedOrderId(null)}
//             onReorderSuccess={handleRefresh}
//           />
//         ) : (
//           <section className="hidden h-full min-h-[18rem] place-items-center rounded-lg border bg-card xl:grid">
//             <p className="px-4 text-center text-sm text-muted-foreground">
//               {t("selectOrder")}
//             </p>
//           </section>
//         )}
//       </div>
//     </div>
//   </main>
// )
// }
// changed by Radhika at 21-12-2026 --4 o clk
// "use client"

// import { useCallback, useEffect, useMemo, useRef, useState } from "react"
// import { useTranslations } from "next-intl"
// import { useDispatch, useSelector } from "react-redux"
// import { useSearchParams } from "next/navigation"

// import { normalizeOrderNumber } from "@/lib/reorder-draft"
// import { cn } from "@/lib/utils"
// import { getCustomerNumber } from "@/lib/customer"
// import { GetBiOrderDetails, GetBiOrdersHeader, GetItems } from "../../redux/slices/getSlice"
// import { useSelectedStoreNo } from "@/hooks/useSelectedStoreNo"
// import { invoiceFilters, matchesOrderFilters, sortHistory } from "@/lib/order-history-filters"

// import OrderList from "./OrderList"
// import OrderDetails from "./OrderDetails"

// const MIN_DETAILS_WIDTH = 430
// const DEFAULT_DETAILS_WIDTH = 460

// function toApiDate(value) {
//   const date = value instanceof Date ? value : new Date(value)
//   const pad = (n) => String(n).padStart(2, "0")
//   return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
// }

// // "10116 N.E. 8th St,," + "Bellevue, WA 98004"
// const joinAddress = (...parts) =>
//   parts.map((part) => String(part ?? "").replace(/[\s,]+$/, "")).filter(Boolean).join(", ")

// // SOPSTATUS values from the order header table
// const SOP_STATUS = {
//   0: "Not a fulfillment order",
//   1: "New Order",
//   2: "Ready to Print Pick Ticket",
//   3: "Unconfirmed Pick",
//   4: "Ready to Print Pack Slip",
//   5: "Unconfirmed Pack",
//   6: "Shipped",
//   7: "Ready to Post Invoice",
//   8: "In Process",
//   9: "Complete",
// }

// // [value, label] pairs for the two dropdowns
// export const orderTypeOptions = [["all", "All Types"], ["app", "App"], ["others", "Others"]]
// export const orderStatusOptions = [["all", "All Statuses"], ...Object.entries(SOP_STATUS)]

// function toOrder({ orderNo, details: rawDetails }) {
//   const details = rawDetails ?? {} // the API sends null for some orders
//   const date = details.OrderDate ? new Date(details.OrderDate) : null
//   const valid = date && !Number.isNaN(date.getTime())

//   return {
//     id: orderNo,
//     orderId: orderNo,
//     orderNumber: orderNo,
//     gpOrderNumber: orderNo,
//     orderDate: valid ? `${toApiDate(date)}T00:00:00` : "",
//     placedOn: valid ? date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "",
//     // Not returned by /biorders
//     placedAt: "",
//     deliveryDate: "",
//     status: SOP_STATUS[details.SOPSTATUS] ?? "",
//     statusCode: String(details.SOPSTATUS ?? ""),
//     statusTone: "blue",
//     type: String(details.BACHNUMB ?? "").trim().toUpperCase() === "SCMORDERS" ? "App" : "Others",
//     invoiceNumber: "",
//     total: Number(details.InvTotal) || 0,
//     totalCases: Number(details.TotCases) || 0,
//     customerName: details.BillToName,
//     customerID: details.Account,
//     shipToName: details.ShipToName,
//     address1: joinAddress(details.ShipToAddress, details.ShipToCityStZip),
//     salesPerson: details.SalesRep,
//     phone1: details.Phone,
//     terms: details.Terms,
//     route: details.Route,
//     weight: Number(details.TotWeight) || 0,
//     biOrderNo: orderNo,
//     batchNumber: details.BACHNUMB,
//     items: [],
//   }
// }

// function toItem(line) {
//   return {
//     id: `${line.lineSeq}-${line.itemNo}`,
//     orderDetailID: line.orderDetailId,
//     itemNumber: line.itemNo,
//     sku: line.itemNo,
//     name: line.itemDesc,
//     brand: "",
//     packSize: "",
//     storageType: line.frsFrzDry,
//     orderedShipped: line.ordShipd,
//     quantity: Number(String(line.ordShipd ?? "").match(/\/\s*([\d.]+)/)?.[1]) || 0,
//     price: Number(line.extension) || 0,
//   }
// }

// export const statusStyles = {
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

// export function formatCurrency(value) {
//   return new Intl.NumberFormat("en-US", {
//     style: "currency",
//     currency: "USD",
//   }).format(value)
// }

// const matchKey = (value) => String(value ?? "").trim().toUpperCase()

// // Adds brand, pack size, name and image details from the catalog items
// function addCatalogDetails(items, catalogItems = []) {
//   const byNumber = new Map(catalogItems.map((entry) => [matchKey(entry.ITEMNMBR || entry.itemnmbr), entry]))
//   return items.map((item) => {
//     const entry = byNumber.get(matchKey(item.itemNumber))
//     const done = { ...item, orderedShipped: undefined } // show "1 units", as in the design
//     if (!entry) return done

//     const text = (...values) => String(values.find(Boolean) ?? "").trim()
//     return {
//       ...done,
//       name: text(entry.ItemName, entry.itemName, entry.ITEMDESC, entry.itemdesc, item.name),
//       brand: text(item.brand, entry.ppc_Brand, entry.brand, entry.itmshnam),
//       packSize: text(item.packSize, entry.ppc_PackSize, entry.ppc_packSize, entry.packSize),
//       category: text(entry.MainGroup, entry.mainGroup),
//       subcategory: text(entry["Sub-Group"], entry.subGroup, entry.SubGroup),
//       image: item.image || text(entry.image, entry.Image, entry.IMAGE),
//     }
//   })
// }

// export default function MyOrders() {
//   const searchParams = useSearchParams()
//   const initialOrderId = searchParams.get("id") ?? ""
//   const t = useTranslations("myOrders")
//   const canViewOrderDetails = true
//   const [selectedOrderId, setSelectedOrderId] = useState(initialOrderId || null)
//   const [filters, setFilters] = useState(() => ({
//     // Same default Date Range as the Invoices page (Last 7 Days)
//     ...invoiceFilters(new URLSearchParams()),
//     status: "all",
//     type: "all",
//     sort: "newest",
//   }))
//   const [refreshKey, setRefreshKey] = useState(0)
//   const custnmbr = getCustomerNumber()
//   const dispatch = useDispatch()
//   const { biOrdersData, biOrdersStore, biOrdersStatus, biOrdersError, itemsData, itemsStatus } =
//     useSelector((state) => state.getSlice)

//   const { from: fromDate, to: toDate } = filters
//   const addressCode = useSelectedStoreNo()

//   useEffect(() => {
//     if (!custnmbr || addressCode === null) return
//     const request = dispatch(GetBiOrdersHeader({ custnmbr, fromDate, toDate, addressCode }))
//     return () => request.abort()
//   }, [dispatch, custnmbr, fromDate, toDate, addressCode, refreshKey])

//   const currentStore = biOrdersStore === addressCode
//   const orderList = useMemo(() => currentStore ? (biOrdersData ?? []).map(toOrder) : [], [biOrdersData, currentStore])
//   const isLoading = Boolean(custnmbr) && (!currentStore || biOrdersStatus === "idle" || biOrdersStatus === "loading")
//   const error = currentStore && biOrdersError ? String(biOrdersError?.message ?? biOrdersError) : null
//   const [previousStore, setPreviousStore] = useState(addressCode)
//   if (previousStore !== addressCode) {
//     setPreviousStore(addressCode)
//     if (previousStore !== null) setSelectedOrderId(null)
//   }
//   const [previousId, setPreviousId] = useState(initialOrderId)
//   if (previousId !== initialOrderId) {
//     setPreviousId(initialOrderId)
//     setSelectedOrderId(initialOrderId || null)
//   }

//   const gridRef = useRef(null)
//   const dragRef = useRef(null)
//   const [detailsWidth, setDetailsWidth] = useState(DEFAULT_DETAILS_WIDTH)
//   const [maxDetailsWidth, setMaxDetailsWidth] = useState(DEFAULT_DETAILS_WIDTH)
//   const [isResizing, setIsResizing] = useState(false)
//   const panelWidth = Math.min(detailsWidth, maxDetailsWidth)

//   useEffect(() => {
//     const grid = gridRef.current

//     const observer = new ResizeObserver(([entry]) => {
//       const gap = parseFloat(getComputedStyle(grid).columnGap) || 0
//       setMaxDetailsWidth(Math.max(DEFAULT_DETAILS_WIDTH, (entry.contentRect.width - gap) * 0.4))
//     })

//     observer.observe(grid)
//     return () => observer.disconnect()
//   }, [])

//   function resizeDetails(width) {
//     setDetailsWidth(Math.min(maxDetailsWidth, Math.max(MIN_DETAILS_WIDTH, width)))
//   }

//   const handleRefresh = useCallback(() => {
//     setRefreshKey((prev) => prev + 1)
//   }, [])

//   // Let other parts of the app (e.g. the header's checkout flow) trigger
//   // the same refresh as the Refresh button, without a full page reload.
//   useEffect(() => {
//     const onExternalRefresh = () => handleRefresh()
//     window.addEventListener("aloha-orders-refresh", onExternalRefresh)
//     return () => {
//       window.removeEventListener("aloha-orders-refresh", onExternalRefresh)
//     }
//   }, [handleRefresh])

 

//   const filteredOrders = useMemo(() => sortHistory(
//     orderList.filter((order) =>
//       // Type and status are checked here; the shared helper handles the rest
//       matchesOrderFilters(order, { ...filters, type: "all", status: "all" }) &&
//       (filters.type === "all" || order.type.toLowerCase() === filters.type) &&
//       (filters.status === "all" || order.statusCode === filters.status),
//     ),
//     // The API already applies the date range. Headers without details have no invoice date.
//     { sort: filters.sort },
//     (order) => order.orderDate,
//   ), [orderList, filters])

//   const selectedReference = String(selectedOrderId ?? "").trim().toLowerCase()
//   const selectedOrder = selectedReference
//     ? filteredOrders.find((order) =>
//         [order.id, order.orderId, order.orderNumber, order.gpOrderNumber].some(
//           (value) => String(value ?? "").trim().toLowerCase() === selectedReference,
//         ),
//       ) ?? filteredOrders.find((order) =>
//         [order.orderNumber, order.gpOrderNumber, order.id, order.orderId].some(
//           (value) => normalizeOrderNumber(value).toLowerCase() === selectedReference,
//         ),
//       ) ?? null
//     : null

//   const selectedOrderNo = selectedOrder?.biOrderNo

//   const linesKey = selectedOrderNo ? `${custnmbr}|${addressCode}|${selectedOrderNo}|${refreshKey}` : ""
//   const [lineResult, setLineResult] = useState({ key: "", lines: [], error: null })

//   useEffect(() => {
//     if (!custnmbr || !selectedOrderNo) return
//     let active = true
//     const request = dispatch(GetBiOrderDetails({ custnmbr, orderNo: selectedOrderNo }))
//     request
//       .unwrap()
//       .then((result) => {
//         const lines = Array.isArray(result) ? result : result?.lines ?? result?.data?.lines ?? []
//         if (active) setLineResult({ key: linesKey, lines, error: null })
//       })
//       .catch((error) => {
//         if (active) setLineResult({ key: linesKey, lines: [], error: String(error?.message ?? error) })
//       })
//     return () => {
//       active = false
//       request.abort()
//     }
//   }, [dispatch, custnmbr, selectedOrderNo, linesKey])

//   // Catalog items supply brand and pack size
//   useEffect(() => {
//     if (itemsStatus === "idle") dispatch(GetItems())
//   }, [itemsStatus, dispatch])

//   const loaded = lineResult.key === linesKey
//   const details = {
//     items: loaded
//       ? addCatalogDetails(lineResult.lines.map(toItem), itemsData)
//       : [],
//     isLoadingItems: Boolean(linesKey) && !loaded,
//     itemsError: loaded ? lineResult.error : null,
//   }

//   return (
//   <main
//     ref={gridRef}
//     style={{ "--details-width": `${panelWidth}px` }}
//     className={cn(
//       "grid min-h-full gap-4 bg-background p-3 sm:p-4 xl:grid-cols-[minmax(0,1fr)_minmax(360px,var(--details-width))] xl:pb-6",
//       isResizing && "select-none cursor-col-resize",
//     )}
//   >
//     <div
//       className={cn(
//         "min-h-0 min-w-0 flex-col",
//         selectedOrder ? "hidden xl:flex" : "flex",
//       )}
//     >
//       <OrderList
//         key={addressCode}
//         orders={orderList}
//         filteredOrders={filteredOrders}
//         selectedOrder={selectedOrder}
//         initialSearch={initialOrderId}
//         filters={filters}
//         onFiltersChange={setFilters}
//         isLoading={isLoading}
//         error={error}
//         onRefresh={handleRefresh}
//         onSelectOrder={
//           canViewOrderDetails ? setSelectedOrderId : () => {}
//         }
//         canViewOrderDetails={canViewOrderDetails}
//       />
//     </div>

//     <div
//       className={cn(
//         "relative h-full min-h-0 min-w-0 xl:sticky xl:top-4 xl:h-[calc(100svh-6.5rem)] xl:self-start",
//         selectedOrder ? "block" : "hidden xl:block",
//       )}
//     >
//       {/* Draggable divider — desktop only */}
//       <div
//         role="separator"
//         aria-label="Resize order details"
//         aria-orientation="vertical"
//         aria-controls="order-details-panel"
//         aria-valuemin={MIN_DETAILS_WIDTH}
//         aria-valuemax={Math.round(maxDetailsWidth)}
//         aria-valuenow={Math.round(panelWidth)}
//         tabIndex={0}
//         className="group absolute -left-4 top-0 hidden h-full w-4 touch-none cursor-col-resize items-center justify-center outline-none xl:flex"
//         onPointerDown={(event) => {
//           if (event.button !== 0) return

//           event.preventDefault()
//           event.currentTarget.focus()
//           event.currentTarget.setPointerCapture(event.pointerId)

//           dragRef.current = {
//             x: event.clientX,
//             width: panelWidth,
//           }

//           setIsResizing(true)
//         }}
//         onPointerMove={(event) => {
//           if (!dragRef.current) return

//           resizeDetails(
//             dragRef.current.width +
//               dragRef.current.x -
//               event.clientX,
//           )
//         }}
//         onPointerUp={(event) => {
//           if (
//             event.currentTarget.hasPointerCapture(event.pointerId)
//           ) {
//             event.currentTarget.releasePointerCapture(
//               event.pointerId,
//             )
//           }

//           dragRef.current = null
//           setIsResizing(false)
//         }}
//         onLostPointerCapture={() => {
//           dragRef.current = null
//           setIsResizing(false)
//         }}
//         onKeyDown={(event) => {
//           if (
//             !["ArrowLeft", "ArrowRight", "Home", "End"].includes(
//               event.key,
//             )
//           ) {
//             return
//           }

//           event.preventDefault()

//           if (event.key === "Home") {
//             resizeDetails(MIN_DETAILS_WIDTH)
//           } else if (event.key === "End") {
//             resizeDetails(maxDetailsWidth)
//           } else {
//             resizeDetails(
//               panelWidth +
//                 (event.key === "ArrowLeft" ? 20 : -20),
//             )
//           }
//         }}
//         onDoubleClick={() => setDetailsWidth(DEFAULT_DETAILS_WIDTH)}
//       >
//         <span
//           className={cn(
//             "h-12 w-1 rounded-full bg-border transition-colors group-hover:bg-primary group-focus-visible:bg-primary",
//             isResizing && "bg-primary",
//           )}
//         />
//       </div>

//       <div id="order-details-panel" className="h-full min-w-0">
//         {selectedOrder ? (
//           <OrderDetails
//             order={{ ...selectedOrder, ...details }}
//             onBack={() => setSelectedOrderId(null)}
//             onClose={() => setSelectedOrderId(null)}
//             onReorderSuccess={handleRefresh}
//           />
//         ) : (
//           <section className="hidden h-full min-h-[18rem] place-items-center rounded-lg border bg-card xl:grid">
//             <p className="px-4 text-center text-sm text-muted-foreground">
//               {t("selectOrder")}
//             </p>
//           </section>
//         )}
//       </div>
//     </div>
//   </main>
// )
// }


// changed by 24-12-2026
"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"
import { useSearchParams } from "next/navigation"

import { normalizeOrderNumber } from "@/lib/reorder-draft"
import { cn } from "@/lib/utils"
import { can } from "@/lib/permissions"
import { getCustomerNumber } from "@/lib/customer"
import { GetBiOrderDetails, GetBiOrdersHeader, GetItems } from "../../redux/slices/getSlice"
import { useSelectedStoreNo } from "@/hooks/useSelectedStoreNo"
import { invoiceFilters, matchesOrderFilters, sortHistory } from "@/lib/order-history-filters"

import OrderList from "./OrderList"
import OrderDetails from "./OrderDetails"

const MIN_DETAILS_WIDTH = 430
const DEFAULT_DETAILS_WIDTH = 460

function toApiDate(value) {
  const date = value instanceof Date ? value : new Date(value)
  const pad = (n) => String(n).padStart(2, "0")
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

// "10116 N.E. 8th St,," + "Bellevue, WA 98004"
const joinAddress = (...parts) =>
  parts.map((part) => String(part ?? "").replace(/[\s,]+$/, "")).filter(Boolean).join(", ")

// SOPSTATUS values from the order header table
const SOP_STATUS = {
  0: "Not a fulfillment order",
  1: "New Order",
  2: "Ready to Print Pick Ticket",
  3: "Unconfirmed Pick",
  4: "Ready to Print Pack Slip",
  5: "Unconfirmed Pack",
  6: "Shipped",
  7: "Ready to Post Invoice",
  8: "In Process",
  9: "Completed",
}

// [value, label] pairs for the two dropdowns
export const orderTypeOptions = [["all", "All"], ["app", "App"], ["others", "External"]]
// export const orderStatusOptions = [["all", "All Statuses"], ...Object.entries(SOP_STATUS)]
export const orderStatusOptions = [
  ["all", "All"],
  ...["1", "8", "6", "9"].map((code) => [code, SOP_STATUS[code]]),
]

function toOrder({ orderNo, details: rawDetails }) {
  const details = rawDetails ?? {} // the API sends null for some orders
  const date = details.OrderDate ? new Date(details.OrderDate) : null
  const valid = date && !Number.isNaN(date.getTime())

  return {
    id: orderNo,
    orderId: orderNo,
    orderNumber: orderNo,
    gpOrderNumber: orderNo,
    orderDate: valid ? `${toApiDate(date)}T00:00:00` : "",
    placedOn: valid ? date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "",
    // Not returned by /biorders
    placedAt: "",
    deliveryDate: "",
    status: SOP_STATUS[details.SOPSTATUS] ?? "",
    statusCode: String(details.SOPSTATUS ?? ""),
    statusTone: "blue",
    type: String(details.BACHNUMB ?? "").trim().toUpperCase() === "SCMORDERS" ? "App" : "Others",
    invoiceNumber: "",
    total: Number(details.InvTotal) || 0,
    totalCases: Number(details.TotCases) || 0,
    customerName: details.BillToName,
    customerID: details.Account,
    shipToName: details.ShipToName,
    address1: joinAddress(details.ShipToAddress, details.ShipToCityStZip),
    salesPerson: details.SalesRep,
    phone1: details.Phone,
    terms: details.Terms,
    route: details.Route,
    weight: Number(details.TotWeight) || 0,
    biOrderNo: orderNo,
    batchNumber: details.BACHNUMB,
    items: [],
  }
}

function toItem(line) {
  return {
    id: `${line.lineSeq}-${line.itemNo}`,
    orderDetailID: line.orderDetailId,
    // filled once the order details API returns rating fields
    isRated: line.isRated,
    isPositive: line.isPositive,
    review: line.review,
    reviewImageUrl: line.reviewImageUrl,
    itemNumber: line.itemNo,
    sku: line.itemNo,
    name: line.itemDesc,
    brand: "",
    packSize: "",
    storageType: line.frsFrzDry,
    orderedShipped: line.ordShipd,
    quantity: Number(String(line.ordShipd ?? "").match(/\/\s*([\d.]+)/)?.[1]) || 0,
    price: Number(line.extension) || 0,
    isRated: line.isRated,
    isPositive: line.isPositive,
    review: line.review,
    reviewImageUrl: line.reviewImageUrl,
  }
}

export const statusStyles = {
  green:
    "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-800",
  orange:
    "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-800",
  violet:
    "bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-950/40 dark:text-violet-200 dark:ring-violet-800",
  blue:
    "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-950/40 dark:text-sky-200 dark:ring-sky-800",
  slate:
    "bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700",
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value)
}

const matchKey = (value) => String(value ?? "").trim().toUpperCase()

// Adds brand, pack size, name and image details from the catalog items
function addCatalogDetails(items, catalogItems = []) {
  const byNumber = new Map(catalogItems.map((entry) => [matchKey(entry.ITEMNMBR || entry.itemnmbr), entry]))
  return items.map((item) => {
    const entry = byNumber.get(matchKey(item.itemNumber))
    const done = { ...item, orderedShipped: undefined } // show "1 units", as in the design
    if (!entry) return done

    const text = (...values) => String(values.find(Boolean) ?? "").trim()
    return {
      ...done,
      name: text(entry.ItemName, entry.itemName, entry.ITEMDESC, entry.itemdesc, item.name),
      brand: text(item.brand, entry.ppc_Brand, entry.brand, entry.itmshnam),
      packSize: text(item.packSize, entry.ppc_PackSize, entry.ppc_packSize, entry.packSize),
      category: text(entry.MainGroup, entry.mainGroup),
      subcategory: text(entry["Sub-Group"], entry.subGroup, entry.SubGroup),
      image: item.image || text(entry.image, entry.Image, entry.IMAGE),
    }
  })
}

// useState that survives a page refresh (per browser tab). Pass key = null to skip saving.
export function useSessionState(key, initialValue) {
  const [value, setValue] = useState(initialValue)
  const [loadedKey, setLoadedKey] = useState(null)

  useEffect(() => {
    if (!key) return
    try {
      const saved = window.sessionStorage.getItem(key)
      if (saved !== null) setValue(JSON.parse(saved))
    } catch {}
    setLoadedKey(key)
  }, [key])

  useEffect(() => {
    if (!key || loadedKey !== key) return
    try {
      window.sessionStorage.setItem(key, JSON.stringify(value))
    } catch {}
  }, [key, loadedKey, value])

  return [value, setValue, !key || loadedKey === key]
}

// false until the role is read, so prices never flash for employees
export function useCanViewPrice() {
  const [allowed, setAllowed] = useState(false)
  useEffect(() => {
    setAllowed(can(localStorage.getItem("roles"), "catalog.price"))
  }, [])
  return allowed
}

export default function MyOrders() {
  const searchParams = useSearchParams()
  const initialOrderId = searchParams.get("id") ?? ""
  const t = useTranslations("myOrders")
  const canViewOrderDetails = true
  // keeps the open order after a refresh; a ?id= link takes priority
  const [selectedOrderId, setSelectedOrderId] = useSessionState(
    initialOrderId ? null : "myOrders.selectedOrder",
    initialOrderId || null,
  )
  const [filters, setFilters, filtersReady] = useSessionState("myOrders.filters", () => ({
    // Same default Date Range as the Invoices page (Last 7 Days)
    ...invoiceFilters(new URLSearchParams()),
    status: "all",
    type: "all",
    sort: "newest",
  }))
  const [refreshKey, setRefreshKey] = useState(0)
  const custnmbr = getCustomerNumber()
  const dispatch = useDispatch()
  const { biOrdersData, biOrdersStore, biOrdersStatus, biOrdersError, itemsData, itemsStatus } =
    useSelector((state) => state.getSlice)

  const { from: fromDate, to: toDate } = filters
  const addressCode = useSelectedStoreNo()

  useEffect(() => {
    if (!filtersReady || !custnmbr || addressCode === null) return
    const request = dispatch(GetBiOrdersHeader({ custnmbr, fromDate, toDate, addressCode }))
    return () => request.abort()
  }, [dispatch, filtersReady, custnmbr, fromDate, toDate, addressCode, refreshKey])

  const currentStore = biOrdersStore === addressCode
  const orderList = useMemo(() => currentStore ? (biOrdersData ?? []).map(toOrder) : [], [biOrdersData, currentStore])
  const isLoading = Boolean(custnmbr) && (!currentStore || biOrdersStatus === "idle" || biOrdersStatus === "loading")
  const error = currentStore && biOrdersError ? String(biOrdersError?.message ?? biOrdersError) : null
  const [previousStore, setPreviousStore] = useState(addressCode)
  if (previousStore !== addressCode) {
    setPreviousStore(addressCode)
    if (previousStore !== null) setSelectedOrderId(null)
  }
  const [previousId, setPreviousId] = useState(initialOrderId)
  if (previousId !== initialOrderId) {
    setPreviousId(initialOrderId)
    setSelectedOrderId(initialOrderId || null)
  }

  const gridRef = useRef(null)
  const dragRef = useRef(null)
  const [detailsWidth, setDetailsWidth] = useState(DEFAULT_DETAILS_WIDTH)
  const [maxDetailsWidth, setMaxDetailsWidth] = useState(DEFAULT_DETAILS_WIDTH)
  const [isResizing, setIsResizing] = useState(false)
  const panelWidth = Math.min(detailsWidth, maxDetailsWidth)

  useEffect(() => {
    const grid = gridRef.current

    const observer = new ResizeObserver(([entry]) => {
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0
      setMaxDetailsWidth(Math.max(DEFAULT_DETAILS_WIDTH, (entry.contentRect.width - gap) * 0.4))
    })

    observer.observe(grid)
    return () => observer.disconnect()
  }, [])

  function resizeDetails(width) {
    setDetailsWidth(Math.min(maxDetailsWidth, Math.max(MIN_DETAILS_WIDTH, width)))
  }

  const handleRefresh = useCallback(() => {
    setRefreshKey((prev) => prev + 1)
  }, [])

  // Let other parts of the app (e.g. the header's checkout flow) trigger
  // the same refresh as the Refresh button, without a full page reload.
  useEffect(() => {
    const onExternalRefresh = () => handleRefresh()
    window.addEventListener("aloha-orders-refresh", onExternalRefresh)
    return () => {
      window.removeEventListener("aloha-orders-refresh", onExternalRefresh)
    }
  }, [handleRefresh])

 

  const filteredOrders = useMemo(() => sortHistory(
    orderList.filter((order) =>
      // Type and status are checked here; the shared helper handles the rest
      matchesOrderFilters(order, { ...filters, type: "all", status: "all" }) &&
      (filters.type === "all" || order.type.toLowerCase() === filters.type) &&
      (filters.status === "all" || order.statusCode === filters.status),
    ),
    // The API already applies the date range. Headers without details have no invoice date.
    { sort: filters.sort },
    (order) => order.orderDate,
  ), [orderList, filters])

  const selectedReference = String(selectedOrderId ?? "").trim().toLowerCase()
  const selectedOrder = selectedReference
    ? filteredOrders.find((order) =>
        [order.id, order.orderId, order.orderNumber, order.gpOrderNumber].some(
          (value) => String(value ?? "").trim().toLowerCase() === selectedReference,
        ),
      ) ?? filteredOrders.find((order) =>
        [order.orderNumber, order.gpOrderNumber, order.id, order.orderId].some(
          (value) => normalizeOrderNumber(value).toLowerCase() === selectedReference,
        ),
      ) ?? null
    : null

  const selectedOrderNo = selectedOrder?.biOrderNo

  const linesKey = selectedOrderNo ? `${custnmbr}|${addressCode}|${selectedOrderNo}|${refreshKey}` : ""
  const [lineResult, setLineResult] = useState({ key: "", lines: [], error: null })
  const [linesVersion, setLinesVersion] = useState(0) // bump to reload lines after rating

  useEffect(() => {
    if (!custnmbr || !selectedOrderNo) return
    let active = true
    const request = dispatch(GetBiOrderDetails({ custnmbr, orderNo: selectedOrderNo }))
    request
      .unwrap()
      .then((result) => {
        const lines = Array.isArray(result) ? result : result?.lines ?? result?.data?.lines ?? []
        if (active) setLineResult({ key: linesKey, lines, error: null })
      })
      .catch((error) => {
        if (!active) return
        // keep the lines already on screen if only a reload failed
        setLineResult((cur) => cur.key === linesKey && cur.lines.length
          ? cur
          : { key: linesKey, lines: [], error: String(error?.message ?? error) })
      })
    return () => {
      active = false
      request.abort()
    }
  }, [dispatch, custnmbr, selectedOrderNo, linesKey, linesVersion])

  // Catalog items supply brand and pack size
  useEffect(() => {
    if (itemsStatus === "idle") dispatch(GetItems())
  }, [itemsStatus, dispatch])

  const loaded = lineResult.key === linesKey
  const details = {
    items: loaded
      ? addCatalogDetails(lineResult.lines.map(toItem), itemsData)
      : [],
    isLoadingItems: Boolean(linesKey) && !loaded,
    itemsError: loaded ? lineResult.error : null,
  }

  return (
  <main
    ref={gridRef}
    style={{ "--details-width": `${panelWidth}px` }}
    className={cn(
      "grid min-h-full gap-4 bg-background p-3 sm:p-4 xl:grid-cols-[minmax(0,1fr)_minmax(360px,var(--details-width))] xl:pb-6",
      isResizing && "select-none cursor-col-resize",
    )}
  >
    <div
      className={cn(
        "min-h-0 min-w-0 flex-col",
        selectedOrder ? "hidden xl:flex" : "flex",
      )}
    >
      <OrderList
        key={addressCode}
        storageKey={`myOrders.${custnmbr}.${addressCode}`}
        orders={orderList}
        filteredOrders={filteredOrders}
        selectedOrder={selectedOrder}
        initialSearch={initialOrderId}
        filters={filters}
        onFiltersChange={setFilters}
        isLoading={isLoading}
        error={error}
        onRefresh={handleRefresh}
        onSelectOrder={
          canViewOrderDetails ? setSelectedOrderId : () => {}
        }
        canViewOrderDetails={canViewOrderDetails}
      />
    </div>

    <div
      className={cn(
        "relative h-full min-h-0 min-w-0 xl:sticky xl:top-4 xl:h-[calc(100svh-6.5rem)] xl:self-start",
        selectedOrder ? "block" : "hidden xl:block",
      )}
    >
      {/* Draggable divider — desktop only */}
      <div
        role="separator"
        aria-label="Resize order details"
        aria-orientation="vertical"
        aria-controls="order-details-panel"
        aria-valuemin={MIN_DETAILS_WIDTH}
        aria-valuemax={Math.round(maxDetailsWidth)}
        aria-valuenow={Math.round(panelWidth)}
        tabIndex={0}
        className="group absolute -left-4 top-0 hidden h-full w-4 touch-none cursor-col-resize items-center justify-center outline-none xl:flex"
        onPointerDown={(event) => {
          if (event.button !== 0) return

          event.preventDefault()
          event.currentTarget.focus()
          event.currentTarget.setPointerCapture(event.pointerId)

          dragRef.current = {
            x: event.clientX,
            width: panelWidth,
          }

          setIsResizing(true)
        }}
        onPointerMove={(event) => {
          if (!dragRef.current) return

          resizeDetails(
            dragRef.current.width +
              dragRef.current.x -
              event.clientX,
          )
        }}
        onPointerUp={(event) => {
          if (
            event.currentTarget.hasPointerCapture(event.pointerId)
          ) {
            event.currentTarget.releasePointerCapture(
              event.pointerId,
            )
          }

          dragRef.current = null
          setIsResizing(false)
        }}
        onLostPointerCapture={() => {
          dragRef.current = null
          setIsResizing(false)
        }}
        onKeyDown={(event) => {
          if (
            !["ArrowLeft", "ArrowRight", "Home", "End"].includes(
              event.key,
            )
          ) {
            return
          }

          event.preventDefault()

          if (event.key === "Home") {
            resizeDetails(MIN_DETAILS_WIDTH)
          } else if (event.key === "End") {
            resizeDetails(maxDetailsWidth)
          } else {
            resizeDetails(
              panelWidth +
                (event.key === "ArrowLeft" ? 20 : -20),
            )
          }
        }}
        onDoubleClick={() => setDetailsWidth(DEFAULT_DETAILS_WIDTH)}
      >
        <span
          className={cn(
            "h-12 w-1 rounded-full bg-border transition-colors group-hover:bg-primary group-focus-visible:bg-primary",
            isResizing && "bg-primary",
          )}
        />
      </div>

      <div id="order-details-panel" className="h-full min-w-0">
        {selectedOrder ? (
          <OrderDetails
            order={{ ...selectedOrder, ...details }}
            onBack={() => setSelectedOrderId(null)}
            onClose={() => setSelectedOrderId(null)}
            onReorderSuccess={handleRefresh}
            onRated={() => setLinesVersion((version) => version + 1)}
          />
        ) : (
          <section className="hidden h-full min-h-[18rem] place-items-center rounded-lg border bg-card xl:grid">
            <p className="px-4 text-center text-sm text-muted-foreground">
              {t("selectOrder")}
            </p>
          </section>
        )}
      </div>
    </div>
  </main>
)
}
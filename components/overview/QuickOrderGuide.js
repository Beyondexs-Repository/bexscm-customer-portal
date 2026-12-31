// "use client"

// import { useState } from "react"
// import Link from "next/link"
// import {
//   BookOpen,
//   ChevronRight,
//   FolderOpen,
//   ShoppingCart,
// } from "lucide-react"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { useCart, useQuickOrders } from "@/app/context/app-context"

// function getGuideProducts(guide) {
//   return guide.groups.flatMap((group) => group.products)
// }

// export default function QuickOrderGuide() {
//   const { quickOrders, dashboardQuickOrderIds } = useQuickOrders()
//   const { items: cartItems, addItem } = useCart()
//   const [selectedGuideIds, setSelectedGuideIds] = useState([])
//   const cartProductIds = new Set(cartItems.map((item) => item.id))

//   const visibleGuides = dashboardQuickOrderIds
//     .map((id) => quickOrders.find((guide) => guide.id === id))
//     .filter(Boolean)
//     .slice(0, 4)

//   const visibleGuideIds = visibleGuides.map((guide) => guide.id)

//   const selectedIds = selectedGuideIds.filter((id) =>
//     visibleGuideIds.includes(id),
//   )

//   const allSelected =
//     visibleGuides.length > 0 && selectedIds.length === visibleGuides.length

//   const productsById = new Map()

//   quickOrders
//     .filter((guide) => selectedIds.includes(guide.id))
//     .flatMap(getGuideProducts)
//     .forEach((product) => {
//       productsById.set(product.id, product)
//     })

//   const selectedProducts = Array.from(productsById.values())
//   const missingSelectedProducts = selectedProducts.filter(
//     (product) => !cartProductIds.has(product.id),
//   )
//   const selectedProductsAdded =
//     selectedProducts.length > 0 && missingSelectedProducts.length === 0

//   function toggleGuide(guideId) {
//     setSelectedGuideIds((current) =>
//       current.includes(guideId)
//         ? current.filter((id) => id !== guideId)
//         : [...current, guideId],
//     )
//   }

//   function toggleAllGuides() {
//     setSelectedGuideIds(allSelected ? [] : visibleGuideIds)
//   }

//   return (
//     <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
//       <div className="flex items-center justify-between gap-2 border-b px-4 py-4">
//         <div className="flex min-w-0 items-center gap-3">
//           <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
//             <BookOpen className="size-5" />
//           </div>

//           <div className="min-w-0">
//             <h2 className="text-base font-bold sm:text-lg">
//               Quick Order Guides
//             </h2>
//             <p className="truncate text-xs text-muted-foreground">
//               Select guides to add their products
//             </p>
//           </div>
//         </div>

//         <Button asChild variant="outline" size="icon-sm">
//           <Link href="/order-guide" aria-label="Open order guides">
//             <ChevronRight className="size-4" />
//           </Link>
//         </Button>
//       </div>

//       <div className="flex h-full flex-1 flex-col p-3">
//         {visibleGuides.length > 0 ? (
//           <div className="flex-1">
//             <div className="grid gap-2">
//               {visibleGuides.map((guide) => {
//                 const products = getGuideProducts(guide)
//                 const isSelected = selectedIds.includes(guide.id)
//                 const addedCount = products.filter((product) =>
//                   cartProductIds.has(product.id),
//                 ).length
//                 const hasAddedProducts = addedCount > 0
//                 const allGuideProductsAdded =
//                   products.length > 0 && addedCount === products.length

//                 return (
//                   <article
//   key={guide.id}
//   role="button"
//   tabIndex={0}
//   onClick={() => toggleGuide(guide.id)}
//   onKeyDown={(event) => {
//     if (event.key === "Enter" || event.key === " ") {
//       event.preventDefault()
//       toggleGuide(guide.id)
//     }
//   }}
//   className="group flex cursor-pointer items-center gap-2 rounded-lg border bg-background p-3 transition-colors hover:border-primary/30 hover:bg-muted/40"
// >
//                     <input
//     type="checkbox"
//     checked={isSelected}
//     onChange={() => toggleGuide(guide.id)}
//     onClick={(event) => event.stopPropagation()}
//     className="size-4 shrink-0 cursor-pointer rounded border-border accent-primary"
//     aria-label={`Select ${guide.name}`}
//   />

//                     <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
//                       <FolderOpen className="size-4" />
//                     </div>

//                     <div className="min-w-0 flex-1">
//                       <p className="truncate text-sm font-semibold">
//                         {guide.name}
//                       </p>
//                       <p className="mt-0.5 text-[11px] text-muted-foreground">
//                         {guide.groups.length}{" "}
//                         {guide.groups.length === 1 ? "group" : "groups"} ·{" "}
//                         {products.length}{" "}
//                         {products.length === 1 ? "product" : "products"}
//                       </p>
//                     </div>
//                     {hasAddedProducts ? (
//                       <Badge
//                         variant={allGuideProductsAdded ? "default" : "secondary"}
//                         className="ml-auto shrink-0"
//                       >
//                         {allGuideProductsAdded
//                           ? "Added"
//                           : `Added ${addedCount}/${products.length}`}
//                       </Badge>
//                     ) : null}
//                   </article>
//                 )
//               })}
//             </div>
//           </div>
//         ) : (
//           <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed p-5 text-center">
//             <div className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
//               <BookOpen className="size-5" />
//             </div>
//             <p className="mt-3 text-sm font-semibold">No Order Guides Yet</p>
//             <p className="mt-1 max-w-48 text-xs leading-relaxed text-muted-foreground">
//               Create a reusable guide for products you order regularly.
//             </p>
//           </div>
//         )}

//         <div className="mt-auto grid grid-cols-2 gap-2 border-t pt-3">
//           <Button
//             type="button"
//             variant="outline"
//             size="sm"
//             className="h-10 w-full"
//             disabled={visibleGuides.length === 0}
//             onClick={toggleAllGuides}
//           >
//             {allSelected ? "Clear all" : "Select all"}
//           </Button>

//           <Button
//             type="button"
//             className="h-10 w-full"
//             size="sm"
//             disabled={selectedIds.length === 0 || selectedProductsAdded}
//             onClick={() =>
//               missingSelectedProducts.forEach((product) => addItem(product, 1))
//             }
//           >
//             <ShoppingCart className="size-4" />
//             {selectedProductsAdded ? "Added" : "Add to cart"}
//             {!selectedProductsAdded && missingSelectedProducts.length > 0
//               ? ` (${missingSelectedProducts.length})`
//               : ""}
//           </Button>
//         </div>
//       </div>
//     </section>
//   )
// }

//changed by Radhika 30-09-2026 
// "use client"

// import { useEffect, useState } from "react"
// import Link from "next/link"
// import { useDispatch } from "react-redux"
// import { useTranslations } from "next-intl"
// import {
//   BookOpen,
//   ChevronRight,
//   Eye,
//   FolderOpen,
//   Loader2,
//   MoreVertical,
//   ShoppingCart,
//   X,
// } from "lucide-react"
// import { toast } from "sonner"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import { useCart, useQuickOrders } from "@/app/context/app-context"
// import { GetOrderGuideList } from "../../redux/slices/getSlice"
// import { PutOrderGuideQuikorders, QuickOrdeguidetocartPOST } from "../../redux/slices/postSlice"

// const ADDED_KEY = "quickOrder.addedGuideIds"

// function getCartLineId(item) {
//   return String(item.cartId ?? item.id)
// }

// function readAddedGuides() {
//   try {
//     const saved = JSON.parse(localStorage.getItem(ADDED_KEY))
//     // Older saved entries contain only guide IDs and cannot be matched to a cart.
//     if (saved?.byCart && saved.custNmbr === localStorage.getItem("custnmbr") &&
//       Object.values(saved.byCart).every((entry) => Array.isArray(entry?.guideIds) && Array.isArray(entry.lineIds))) {
//       return saved
//     }
//   } catch {
//     // Unavailable or invalid storage does not affect adding to the cart.
//   }
//   return null
// }

// export default function QuickOrderGuide() {
//   const t = useTranslations("quickOrderGuide")
//   const dispatch = useDispatch()

//   const { fetchCustomerCart, items: cartItems, setCartOpen, selectedCartGroupID, cartGroups } = useCart()
//   const { setQuickOrders } = useQuickOrders()

//   const [guides, setGuides] = useState([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [selectedGuideIds, setSelectedGuideIds] = useState([])
//   const [addedGuides, setAddedGuides] = useState(null)
//   const [isAddingToCart, setIsAddingToCart] = useState(false)
//   const [removingGuideId, setRemovingGuideId] = useState(null)

//   const defaultCartGroupId = (cartGroups.find((group) => group.isDefault) ?? cartGroups[0])?.cartGroupID
//   const cartGroupId = selectedCartGroupID ?? defaultCartGroupId ?? null
//   const cartKey = String(cartGroupId)
//   const cartEntry = addedGuides?.byCart[cartKey]
//   const cartLineIds = new Set(cartItems.map(getCartLineId))
//   const addedGuideIds = cartEntry?.lineIds?.length && cartEntry.lineIds.every((id) => cartLineIds.has(id))
//     ? cartEntry.guideIds
//     : []

//   // Fetch order guides and keep only the quick-order ones
//   useEffect(() => {
//     let ignore = false

//     async function loadQuickOrders() {
//       try {
//         setIsLoading(true)
//         const list = await dispatch(GetOrderGuideList()).unwrap()

//         if (ignore) return

//         const quickGuides = list
//           .filter((guide) => guide.quickOrder === "Y")
//           .slice(0, 4)
//           .map((guide) => ({
//             id: String(guide.orderGuideID),
//             name: guide.name,
//             groupCount: Number(guide.groupCount ?? 0),
//             itemsCount: Number(guide.itemsCount ?? 0),
//           }))
// /

//         setGuides(quickGuides)
//         setAddedGuides(readAddedGuides())
//       } catch (error) {
//         if (ignore) return
//         console.error("Failed to load quick order guides:", error)
//         toast.error(
//           typeof error === "string"
//             ? error
//             : error?.Msg || error?.message || t("toast.loadFailed"),
//         )
//         setGuides([])
//       } finally {
//         if (!ignore) setIsLoading(false)
//       }
//     }

//     loadQuickOrders()
//     return () => {
//       ignore = true
//     }
//   }, [dispatch, t])

//   function saveAddedGuides(next) {
//     setAddedGuides(next)
//     try {
//       localStorage.setItem(ADDED_KEY, JSON.stringify(next))
//     } catch {
//       // The cart update succeeded even if browser storage is unavailable.
//     }
//   }

//   const visibleGuideIds = guides.map((guide) => guide.id)
//   const selectedIds = selectedGuideIds.filter((id) => visibleGuideIds.includes(id))
//   const allSelected = guides.length > 0 && selectedIds.length === guides.length

//   // Only guides not yet added get sent to the API
//   const pendingIds = selectedIds.filter((id) => !addedGuideIds.includes(id))
//   const selectedAllAdded = selectedIds.length > 0 && pendingIds.length === 0

//   function toggleGuide(guideId) {
//     setSelectedGuideIds((current) =>
//       current.includes(guideId)
//         ? current.filter((id) => id !== guideId)
//         : [...current, guideId],
//     )
//   }

//   function toggleAllGuides() {
//     setSelectedGuideIds(allSelected ? [] : visibleGuideIds)
//   }

//   async function handleRemoveGuide(guideId) {
//     if (removingGuideId || isAddingToCart) return

//     const userId = localStorage.getItem("loggedInUser")?.trim()
//     if (!userId) {
//       toast.error(t("toast.userNotFound"))
//       return
//     }

//     try {
//       setRemovingGuideId(guideId)
//       await dispatch(PutOrderGuideQuikorders({
//         orderGuideID: Number(guideId),
//         quickOrder: "N",
//         modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//       })).unwrap()

//       setGuides((current) => current.filter((guide) => guide.id !== guideId))
//       setSelectedGuideIds((current) => current.filter((id) => id !== guideId))
//       if (addedGuides) {
//         const byCart = Object.fromEntries(Object.entries(addedGuides.byCart).map(([key, entry]) => [
//           key,
//           { ...entry, guideIds: entry.guideIds.filter((id) => id !== guideId) },
//         ]))
//         saveAddedGuides({ ...addedGuides, byCart })
//       }
//       setQuickOrders((current) => current.map((guide) =>
//         String(guide.id) === guideId ? { ...guide, quickOrder: "N" } : guide,
//       ))
//       toast.success(t("toast.removed"))
//     } catch (error) {
//       toast.error(typeof error === "string" ? error : error?.Msg || error?.message || t("toast.removeFailed"))
//     } finally {
//       setRemovingGuideId(null)
//     }
//   }

//   async function handleAddToCart() {
//     if (pendingIds.length === 0 || isAddingToCart || removingGuideId) return

//     const custNmbr = localStorage.getItem("custnmbr")
//     if (!custNmbr) {
//       toast.error(t("toast.customerNotFound"))
//       return
//     }

//     try {
//       setIsAddingToCart(true)

//       const result = await dispatch(
//         QuickOrdeguidetocartPOST({
//           data: {
//             custNmbr,
//             orderGuideIDs: pendingIds.map(Number),
//             cartGroupId,
//           },
//         }),
//       ).unwrap()

//       const added = result?.totalAdded ?? result?.added?.length
//       const skipped = result?.skipped?.length ?? 0
//       if (Number(added) === 0) {
//         if (skipped > 0) toast.warning(t("toast.addedSkipped", { added, skipped }))
//         else toast.error(t("toast.addFailed"))
//         return
//       }

//       // Keep the Added marker only while these cart lines still exist.
//       const updatedCart = await fetchCustomerCart(custNmbr)
//       const lineIds = updatedCart?.filter((item) =>
//         cartGroupId === null || String(item.cartGroupID ?? defaultCartGroupId) === cartKey,
//       ).map(getCartLineId)
//       if (lineIds?.length) {
//         const byCart = addedGuides?.custNmbr === custNmbr ? addedGuides.byCart : {}
//         const guideIds = Array.from(new Set([...addedGuideIds, ...pendingIds]))
//         saveAddedGuides({ custNmbr, byCart: { ...byCart, [cartKey]: { guideIds, lineIds } } })
//       }

//       if (skipped > 0) toast.warning(t("toast.addedSkipped", { added: added ?? 0, skipped }))
//       else
//         toast.success(
//           added > 0 ? t("toast.itemsAdded", { count: added }) : t("toast.addedToCart"),
//         )

//       setSelectedGuideIds([])
//       setCartOpen?.(true) // open the cart sidebar (no-op if not wired up in app-context)
//     } catch (error) {
//       console.error("Quick order add to cart failed:", error)
//       toast.error(
//         typeof error === "string"
//           ? error
//           : error?.Msg || error?.message || t("toast.addFailed"),
//       )
//     } finally {
//       setIsAddingToCart(false)
//     }
//   }

//   return (
//     <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
//       <div className="flex shrink-0 items-center justify-between gap-2 border-b px-4 py-4">
//         <div className="flex min-w-0 items-center gap-3">
//           <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
//             <BookOpen className="size-5" />
//           </div>

//           <div className="min-w-0">
//             <h2 className="text-base font-bold sm:text-lg">{t("title")}</h2>
//             <p className="truncate text-xs text-muted-foreground">
//               {t("description")}
//             </p>
//           </div>
//         </div>

//         <Button asChild variant="outline" size="icon-sm">
//           <Link href="/order-guide" aria-label={t("openGuidesAria")}>
//             <ChevronRight className="size-4" />
//           </Link>
//         </Button>
//       </div>

//       <div className="flex min-h-0 flex-1 flex-col gap-3 p-3">
//         {isLoading ? (
//           <div
//             role="status"
//             aria-live="polite"
//             className="flex flex-1 flex-col items-center justify-center gap-2 text-muted-foreground"
//           >
//             <Loader2 className="size-5 animate-spin text-primary" />
//             <p className="text-xs font-medium">{t("loading")}</p>
//           </div>
//         ) : guides.length > 0 ? (
//           <div className="min-h-0 flex-1 overflow-y-auto pr-2">
//             <div className="grid gap-2">
//               {guides.map((guide) => {
//                 const isSelected = selectedIds.includes(guide.id)
//                 const isAdded = addedGuideIds.includes(guide.id)

//                 return (
//                   <article
//                     key={guide.id}
//                     className="flex items-center rounded-lg border bg-background pr-2 transition-colors hover:border-primary/30 hover:bg-muted/40"
//                   >
//                     <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 p-3">
//                       <input
//                         type="checkbox"
//                         checked={isSelected}
//                         onChange={() => toggleGuide(guide.id)}
//                         className="size-4 shrink-0 cursor-pointer rounded border-border accent-primary"
//                         aria-label={t("selectGuideAria", { name: guide.name })}
//                       />

//                       <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
//                         <FolderOpen className="size-4" />
//                       </span>

//                       <span className="min-w-0 flex-1">
//                         <span className="block truncate text-sm font-semibold">{guide.name}</span>
//                         <span className="mt-0.5 block text-[11px] text-muted-foreground">
//                           {t("groups", { count: guide.groupCount })} ·{" "}
//                           {t("products", { count: guide.itemsCount })}
//                         </span>
//                       </span>

//                       {isAdded && <Badge className="shrink-0">{t("added")}</Badge>}
//                     </label>

//                     <DropdownMenu>
//                       <DropdownMenuTrigger asChild>
//                         <Button type="button" variant="ghost" size="icon-sm" aria-label={t("guideActionsAria", { name: guide.name })}>
//                           {removingGuideId === guide.id ? <Loader2 className="animate-spin" /> : <MoreVertical />}
//                         </Button>
//                       </DropdownMenuTrigger>
//                       <DropdownMenuContent align="end">
//                         <DropdownMenuItem asChild>
//                           <Link href={{ pathname: "/order-guide", query: { orderGuideId: guide.id } }}>
//                             <Eye />
//                             {t("view")}
//                           </Link>
//                         </DropdownMenuItem>
//                         <DropdownMenuItem
//                           disabled={Boolean(removingGuideId) || isAddingToCart}
//                           onSelect={() => handleRemoveGuide(guide.id)}
//                         >
//                           <X />
//                           {t("remove")}
//                         </DropdownMenuItem>
//                       </DropdownMenuContent>
//                     </DropdownMenu>
//                   </article>
//                 )
//               })}
//             </div>
//           </div>
//         ) : (
//           <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed p-5 text-center">
//             <div className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
//               <BookOpen className="size-5" />
//             </div>
//             <p className="mt-3 text-sm font-semibold">{t("emptyTitle")}</p>
//             <p className="mt-1 max-w-48 text-xs leading-relaxed text-muted-foreground">
//               {t("emptyDescription")}
//             </p>
//           </div>
//         )}

//         <div className="mt-auto grid shrink-0 grid-cols-2 gap-2 border-t pt-3">
//           <Button
//             type="button"
//             variant="outline"
//             size="sm"
//             className="h-10 w-full"
//             disabled={guides.length === 0}
//             onClick={toggleAllGuides}
//           >
//             {allSelected ? t("clearAll") : t("selectAll")}
//           </Button>

//           <Button
//             type="button"
//             className="h-10 w-full"
//             size="sm"
//             disabled={selectedIds.length === 0 || selectedAllAdded || isAddingToCart || Boolean(removingGuideId)}
//             onClick={handleAddToCart}
//           >
//             {isAddingToCart ? (
//               <Loader2 className="size-4 animate-spin" />
//             ) : (
//               <ShoppingCart className="size-4" />
//             )}
//             {isAddingToCart
//               ? t("adding")
//               : selectedAllAdded
//                 ? t("added")
//                 : t("addToCart")}
//           </Button>
//         </div>
//       </div>
//     </section>
//   )
// }


//changed by 08-12-2026
// "use client"

// import { useEffect, useState } from "react"
// import Link from "next/link"
// import { useDispatch } from "react-redux"
// import { useTranslations } from "next-intl"
// import {
//   BookOpen,
//   Eye,
//   FolderOpen,
//   Loader2,
//   MoreVertical,
//   ShoppingCart,
//   X,
//   Zap,
// } from "lucide-react"
// import { toast } from "sonner"
// import QuickOrderModal from "./QuickOrderModal"
// import ProductImage from "@/components/product-image"
// import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { LoadingState } from "@/components/ui/loading-state"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import { useCart, useQuickOrders } from "@/app/context/app-context"
// import { useGuideProducts } from "@/hooks/useGuideProducts"
// import { formatProductPrice } from "@/lib/catalog-products"
// import { requireCustomerNumber } from "@/lib/customer"
// import { GetoverviewquickorderGuideList, GetQuickOrderItems } from "../../redux/slices/getSlice"
// import { PostCart, PutOrderGuideQuikorders, PutQuickOrderItems, QuickOrdeguidetocartPOST } from "../../redux/slices/postSlice"

// const ADDED_KEY = "quickOrder.addedGuideIds"

// function getCartLineId(item) {
//   return String(item.cartId ?? item.id)
// }

// function readAddedGuides() {
//   try {
//     const saved = JSON.parse(localStorage.getItem(ADDED_KEY))
//     // Older saved entries contain only guide IDs and cannot be matched to a cart.
//     if (saved?.byCart && saved.custNmbr === localStorage.getItem("custnmbr") &&
//       Object.values(saved.byCart).every((entry) => Array.isArray(entry?.guideIds) && Array.isArray(entry.lineIds))) {
//       return saved
//     }
//   } catch {
//     // Unavailable or invalid storage does not affect adding to the cart.
//   }
//   return null
// }

// export default function QuickOrderGuide() {
//   const t = useTranslations("quickOrderGuide")
//   const dispatch = useDispatch()

//   const { fetchCustomerCart, items: cartItems, setCartOpen, selectedCartGroupID, cartGroups } = useCart()
//   const { setQuickOrders } = useQuickOrders()

//   const [guides, setGuides] = useState([])
//   const [products, setProducts] = useState([])
//   const quickProducts = useGuideProducts(products)
//   const entries = [...quickProducts, ...guides]
//   const [isLoading, setIsLoading] = useState(true)
//   const [selectedIds, setSelectedEntryIds] = useState([])
//   const [addedGuides, setAddedGuides] = useState(null)
//   const [isAddingToCart, setIsAddingToCart] = useState(false)
//   const [removingEntryId, setRemovingEntryId] = useState(null)

//   const defaultCartGroupId = (cartGroups.find((group) => group.isDefault) ?? cartGroups[0])?.cartGroupID
//   const cartGroupId = selectedCartGroupID ?? defaultCartGroupId ?? null
//   const cartKey = String(cartGroupId)
//   const cartEntry = addedGuides?.byCart[cartKey]
//   const cartLineIds = new Set(cartItems.map(getCartLineId))
//   const addedGuideIds = cartEntry?.lineIds?.length && cartEntry.lineIds.every((id) => cartLineIds.has(id))
//     ? cartEntry.guideIds
//     : []

//   useEffect(() => {
//     let ignore = false

//     async function loadQuickOrders() {
//       try {
//         setIsLoading(true)
//         const [itemsResult, guidesResult] = await Promise.allSettled([
//           dispatch(GetQuickOrderItems()).unwrap(),
//           dispatch(GetoverviewquickorderGuideList()).unwrap(),
//         ])
//         if (ignore) return

//         setAddedGuides(readAddedGuides())
//         const items = itemsResult.status === "fulfilled" ? itemsResult.value : []
//         setProducts(items.map((item) => ({
//           id: `item:${item.orderGroupItemId}`,
//           orderGroupItemID: item.orderGroupItemId,
//           sku: String(item.itemNumber ?? "").trim(),
//           name: item.itemName,
//           guideId: String(item.orderGuideId),
//           guideName: item.orderGuideName,
//         })))

//         const list = guidesResult.status === "fulfilled" ? guidesResult.value : []
//         setGuides(list
//           .filter((guide) => guide.quickOrder === "Y")
//           .map((guide) => ({
//             id: String(guide.orderGuideID),
//             name: guide.name,
//             groupCount: Number(guide.groupCount ?? 0),
//             itemsCount: Number(guide.itemsCount ?? 0),
//           })))

//         const failure = [itemsResult, guidesResult].find((result) => result.status === "rejected")
//         if (failure) throw failure.reason
//       } catch (error) {
//         if (ignore) return
//         console.error("Failed to load Quick Order:", error)
//         toast.error(
//           typeof error === "string"
//             ? error
//             : error?.Msg || error?.message || t("toast.loadFailed"),
//         )
//       } finally {
//         if (!ignore) setIsLoading(false)
//       }
//     }

//     loadQuickOrders()
//     return () => {
//       ignore = true
//     }
//   }, [dispatch, t])

//   function saveAddedGuides(next) {
//     setAddedGuides(next)
//     try {
//       localStorage.setItem(ADDED_KEY, JSON.stringify(next))
//     } catch {
//       // The cart update succeeded even if browser storage is unavailable.
//     }
//   }

//   const cartSkus = new Set(cartItems.map((item) => String(item.itemNumber || item.sku || item.id).trim()))
//   const pendingProducts = products.filter((item) => selectedIds.includes(item.id) && !cartSkus.has(item.sku))
//   const pendingIds = guides.filter((guide) => selectedIds.includes(guide.id) && !addedGuideIds.includes(guide.id)).map((guide) => guide.id)
//   const pendingCount = pendingProducts.length + pendingIds.length
//   const selectedAllAdded = selectedIds.length > 0 && pendingCount === 0

//   function toggleEntry(guideId) {
//     setSelectedEntryIds((current) =>
//       current.includes(guideId)
//         ? current.filter((id) => id !== guideId)
//         : [...current, guideId],
//     )
//   }

//   async function handleRemoveEntry(entry) {
//     const entryId = entry.id
//     if (removingEntryId || isAddingToCart) return

//     const userId = localStorage.getItem("loggedInUser")?.trim()
//     if (!userId) {
//       toast.error(t("toast.userNotFound"))
//       return
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId)
//     try {
//       setRemovingEntryId(entryId)
//       if (entry.orderGroupItemID) {
//         await dispatch(PutQuickOrderItems({
//           custnmbr: requireCustomerNumber(),
//           orderGroupItemIds: [entry.orderGroupItemID],
//           quickOrder: "N",
//           modifyBY,
//         })).unwrap()

//         setProducts((current) => current.filter((item) => item.id !== entryId))
//         setSelectedEntryIds((current) => current.filter((id) => id !== entryId))
//         toast.success(t("toast.removed"))
//         return
//       }

//       await dispatch(PutOrderGuideQuikorders({
//         orderGuideID: Number(entryId),
//         quickOrder: "N",
//         modifyBY,
//       })).unwrap()

//       setGuides((current) => current.filter((guide) => guide.id !== entryId))
//       setSelectedEntryIds((current) => current.filter((id) => id !== entryId))
//       if (addedGuides) {
//         const byCart = Object.fromEntries(Object.entries(addedGuides.byCart).map(([key, entry]) => [
//           key,
//           { ...entry, guideIds: entry.guideIds.filter((id) => id !== entryId) },
//         ]))
//         saveAddedGuides({ ...addedGuides, byCart })
//       }
//       setQuickOrders((current) => current.map((guide) =>
//         String(guide.id) === entryId ? { ...guide, quickOrder: "N" } : guide,
//       ))
//       toast.success(t("toast.removed"))
//     } catch (error) {
//       toast.error(typeof error === "string" ? error : error?.Msg || error?.message || t("toast.removeFailed"))
//     } finally {
//       setRemovingEntryId(null)
//     }
//   }

//   async function handleAddToCart() {
//     if ((!pendingIds.length && !pendingProducts.length) || isAddingToCart || removingEntryId) return

//     const custNmbr = localStorage.getItem("custnmbr")
//     if (!custNmbr) {
//       toast.error(t("toast.customerNotFound"))
//       return
//     }

//     try {
//       setIsAddingToCart(true)

//       const requests = []
//       if (pendingProducts.length) {
//         const orderGroupItemIds = pendingProducts.map((item) => item.orderGroupItemID)
//         requests.push(dispatch(PostCart({ data: { custNmbr, orderGroupItemIds, cartGroupId } })).unwrap())
//       }
//       if (pendingIds.length) {
//         const orderGuideIDs = pendingIds.map(Number)
//         requests.push(dispatch(QuickOrdeguidetocartPOST({ data: { custNmbr, orderGuideIDs, cartGroupId } })).unwrap())
//       }

//       const results = await Promise.allSettled(requests)
//       const updatedCart = await fetchCustomerCart(custNmbr)
//       const failure = results.find((result) => result.status === "rejected")
//       if (failure) throw failure.reason

//       const added = results.reduce((sum, { value }) => sum + Number(value.totalAdded ?? value.added?.length ?? 0), 0)
//       const skipped = results.reduce((sum, { value }) => sum + (value.skipped?.length ?? 0), 0)
//       if (Number(added) === 0) {
//         if (skipped > 0) toast.warning(t("toast.addedSkipped", { added, skipped }))
//         else toast.error(t("toast.addFailed"))
//         return
//       }

//       // Keep the Added marker only while these cart lines still exist.
//       const lineIds = updatedCart?.filter((item) =>
//         cartGroupId === null || String(item.cartGroupID ?? defaultCartGroupId) === cartKey,
//       ).map(getCartLineId)
//       if (pendingIds.length && lineIds?.length) {
//         const byCart = addedGuides?.custNmbr === custNmbr ? addedGuides.byCart : {}
//         const guideIds = Array.from(new Set([...addedGuideIds, ...pendingIds]))
//         saveAddedGuides({ custNmbr, byCart: { ...byCart, [cartKey]: { guideIds, lineIds } } })
//       }

//       if (skipped > 0) toast.warning(t("toast.addedSkipped", { added: added ?? 0, skipped }))
//       else
//         toast.success(
//           added > 0 ? t("toast.itemsAdded", { count: added }) : t("toast.addedToCart"),
//         )

//       setSelectedEntryIds([])
//       setCartOpen?.(true) // open the cart sidebar (no-op if not wired up in app-context)
//     } catch (error) {
//       console.error("Quick order add to cart failed:", error)
//       toast.error(
//         typeof error === "string"
//           ? error
//           : error?.Msg || error?.message || t("toast.addFailed"),
//       )
//     } finally {
//       setIsAddingToCart(false)
//     }
//   }

//   function renderList(visibleEntries, expanded = false) {
//     const visibleIds = visibleEntries.map((entry) => entry.id)
//     const hasEntries = visibleIds.length > 0
//     const showActions = !isLoading && hasEntries
//     const allSelected = hasEntries && visibleIds.every((id) => selectedIds.includes(id))

//     return (
//       <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2.5 p-2.5">
//         <div className={`flex flex-col ${expanded ? "min-h-0 flex-1" : showActions ? "h-[13.5rem] shrink-0" : "min-h-[12.75rem] flex-1"}`}>
//           {isLoading ? (
//             <LoadingState className="min-h-0 flex-1">{t("loading")}</LoadingState>
//           ) : hasEntries ? (
//             <div className="-mr-[5px] min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain pr-[5px]">
//               <div className={expanded ? "grid grid-cols-1 auto-rows-[5rem] gap-2" : "grid grid-cols-1 auto-rows-[4.25rem] gap-1.5"}>
//                 {visibleEntries.map((entry) => {
//                   const isProduct = Boolean(entry.orderGroupItemID)
//                   const isSelected = selectedIds.includes(entry.id)
//                   const isAdded = isProduct ? cartSkus.has(entry.sku) : addedGuideIds.includes(entry.id)

//                   return (
//                     <article
//                       key={entry.id}
//                       className="flex min-w-0 items-center rounded-lg border bg-background pr-1.5 transition-colors hover:border-primary/30 hover:bg-muted/40"
//                     >
//                       <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 p-1">
//                         <span className={expanded ? "relative size-16 shrink-0" : "relative size-13 shrink-0"}>
//                           {isProduct ? (
//                             <ProductImage item={entry} loading="lazy" className="size-full rounded-md bg-muted object-contain" />
//                           ) : (
//                             <span className="icon-badge size-full rounded-md"><FolderOpen className="size-4" /></span>
//                           )}
//                           <input
//                             type="checkbox"
//                             checked={isSelected}
//                             disabled={isAddingToCart}
//                             onChange={() => toggleEntry(entry.id)}
//                             className="absolute top-1 left-1 size-3.5 cursor-pointer rounded-sm bg-white accent-primary ring-1 ring-white"
//                             aria-label={t("selectGuideAria", { name: entry.name })}
//                           />
//                         </span>

//                         <span className="min-w-0 flex-1">
//                           <Tooltip>
//                             <TooltipTrigger asChild onPointerMove={(event) => {
//                               const { scrollWidth, clientWidth } = event.currentTarget
//                               if (scrollWidth <= clientWidth) event.preventDefault()
//                             }}>
//                               <span className="block truncate text-[13px] leading-5 font-semibold hover:text-primary">
//                                 {entry.name}
//                               </span>
//                             </TooltipTrigger>
//                             <TooltipContent sideOffset={4} className="max-w-[min(20rem,90vw)] wrap-anywhere">
//                               {entry.name}
//                             </TooltipContent>
//                           </Tooltip>
//                           {isProduct ? (
//                             <>
//                               <span className="block truncate text-[11px] leading-4 text-muted-foreground" title={entry.sku + " | Pack Size: " + (entry.packSize || "—")}>
//                                 {entry.sku} · Pack Size: {entry.packSize || "—"}
//                               </span>
//                               <span className="mt-1.5 block truncate text-xs font-semibold">
//                                 {formatProductPrice(entry.price, entry.unit)}
//                               </span>
//                             </>
//                           ) : (
//                             <span className="block truncate text-[11px] text-muted-foreground">
//                               {t("groups", { count: entry.groupCount })} · {t("products", { count: entry.itemsCount })}
//                             </span>
//                           )}
//                         </span>
//                       </label>

//                       <div className="flex h-full shrink-0 flex-col items-end justify-between py-1">
//                         <DropdownMenu>
//                           <DropdownMenuTrigger asChild>
//                             <Button type="button" variant="ghost" size="icon-sm" aria-label={t("guideActionsAria", { name: entry.name })}>
//                               {removingEntryId === entry.id ? <Loader2 className="animate-spin" /> : <MoreVertical />}
//                             </Button>
//                           </DropdownMenuTrigger>
//                           <DropdownMenuContent align="end">
//                             <DropdownMenuItem asChild>
//                               <Link href={{ pathname: "/order-guide", query: { orderGuideId: entry.guideId ?? entry.id } }}>
//                                 <Eye />
//                                 {t("view")}
//                               </Link>
//                             </DropdownMenuItem>
//                             <DropdownMenuItem
//                               disabled={Boolean(removingEntryId) || isAddingToCart}
//                               onSelect={() => handleRemoveEntry(entry)}
//                             >
//                               <X />
//                               {t("remove")}
//                             </DropdownMenuItem>
//                           </DropdownMenuContent>
//                         </DropdownMenu>
//                         {isAdded && <Badge className="mb-1 py-0 text-center text-[11px] leading-none">{t("added")}</Badge>}
//                       </div>
//                     </article>
//                   )
//                 })}
//               </div>
//             </div>
//           ) : (
//             <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto rounded-lg border border-dashed p-2 text-center">
//               <div className="icon-badge size-11">
//                 <BookOpen className="size-5" />
//               </div>
//               <p className="mt-3 text-sm font-semibold">{t("emptyTitle")}</p>
//               <p className="mt-1 max-w-48 text-xs leading-relaxed text-muted-foreground">
//                 {t("emptyDescription")}
//               </p>
//               <Button asChild size="sm" className="mt-3">
//                 <Link href="/order-guide">{t("openOrderGuide")}</Link>
//               </Button>
//             </div>
//           )}
//         </div>

//         {showActions && (
//           <div className="mt-auto grid shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] gap-2 border-t pt-3">
//             <Button
//               type="button"
//               variant="outline"
//               size="sm"
//               className="h-9 w-full min-w-0 gap-1 px-1 text-xs"
//               disabled={isAddingToCart}
//               onClick={() => setSelectedEntryIds((current) => allSelected
//                 ? current.filter((id) => !visibleIds.includes(id))
//                 : [...new Set([...current, ...visibleIds])]
//               )}
//             >
//               {allSelected ? t("clearAll") : t("selectAll")}
//             </Button>

//             <Button
//               type="button"
//               className="h-9 w-full min-w-0 gap-1 px-1 text-xs"
//               size="sm"
//               disabled={selectedIds.length === 0 || selectedAllAdded || isAddingToCart || Boolean(removingEntryId)}
//               onClick={handleAddToCart}
//             >
//               {isAddingToCart ? (
//                 <Loader2 className="size-4 animate-spin" />
//               ) : (
//                 <ShoppingCart className="size-4" />
//               )}
//               {isAddingToCart
//                 ? t("adding")
//                 : selectedAllAdded
//                   ? t("added")
//                   : pendingCount ? t("addCountToCart", { count: pendingCount }) : t("addToCart")}
//             </Button>
//           </div>
//         )}
//       </div>
//     )
//   }

//   return (
//     <section className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
//       <div className="flex shrink-0 items-center justify-between gap-2 border-b px-4 py-4">
//         <div className="flex min-w-0 items-center gap-3">
//           <div className="icon-badge size-10">
//             <Zap aria-hidden="true" className="size-5" />
//           </div>

//           <div className="min-w-0">
//             <h2 className="text-base font-bold sm:text-lg">{t("title")} {!isLoading && <span className="text-sm font-medium text-muted-foreground">({entries.length})</span>}</h2>
//             <p className="text-xs text-muted-foreground">
//               {t("description")}
//             </p>
//           </div>
//         </div>

//         <QuickOrderModal entries={entries}>
//           {(filtered) => renderList(filtered, true)}
//         </QuickOrderModal>
//       </div>
//       {renderList(entries)}
//     </section>
//   )
// }
//Changed By 18-12-2026
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useDispatch } from "react-redux"
import { useTranslations } from "next-intl"
import {
  BookOpen,
  Eye,
  FolderOpen,
  Loader2,
  Minus,
  MoreVertical,
  Plus,
  ShoppingCart,
  X,
  Zap,
} from "lucide-react"
import { toast } from "sonner"
import QuickOrderModal from "./QuickOrderModal"
import { MAX_QUANTITY } from "@/components/Catalog/Quantityinput"
import ProductImage from "@/components/product-image"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LoadingState } from "@/components/ui/loading-state"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useCart, useQuickOrders } from "@/app/context/app-context"
import { useGuideProducts } from "@/hooks/useGuideProducts"
import { formatProductPrice } from "@/lib/catalog-products"
import { can } from "@/lib/permissions"
import { requireCustomerNumber } from "@/lib/customer"
import { GetoverviewquickorderGuideList, GetQuickOrderItems } from "../../redux/slices/getSlice"
import { PostCart, PostCartcatelog, PutOrderGuideQuikorders, PutQuickOrderItems, QuickOrdeguidetocartPOST } from "../../redux/slices/postSlice"

const ADDED_KEY = "quickOrder.addedGuideIds"

function getCartLineId(item) {
  return String(item.cartId ?? item.id)
}

function readAddedGuides() {
  try {
    const saved = JSON.parse(localStorage.getItem(ADDED_KEY))
    // Older saved entries contain only guide IDs and cannot be matched to a cart.
    if (saved?.byCart && saved.custNmbr === localStorage.getItem("custnmbr") &&
      Object.values(saved.byCart).every((entry) => Array.isArray(entry?.guideIds) && Array.isArray(entry.lineIds))) {
      return saved
    }
  } catch {
    // Unavailable or invalid storage does not affect adding to the cart.
  }
  return null
}

export default function QuickOrderGuide() {
  const t = useTranslations("quickOrderGuide")
  const cartText = useTranslations("cart")
  const dispatch = useDispatch()

  // false until the role is read, so the price never flashes for employees
  const [canViewPrice, setCanViewPrice] = useState(false)
  useEffect(() => {
    setCanViewPrice(can(localStorage.getItem("roles"), "catalog.price"))
  }, [])

  const { fetchCustomerCart, items: cartItems, incrementItem, decrementItem, setCartOpen, selectedCartGroupID, cartGroups } = useCart()
  const { setQuickOrders } = useQuickOrders()

  const [guides, setGuides] = useState([])
  const [products, setProducts] = useState([])
  const quickProducts = useGuideProducts(products)
  const entries = [...quickProducts, ...guides]
  const [isLoading, setIsLoading] = useState(true)
  const [selectedIds, setSelectedEntryIds] = useState([])
  const [draftQuantities, setDraftQuantities] = useState({})
  const [addedGuides, setAddedGuides] = useState(null)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [removingEntryId, setRemovingEntryId] = useState(null)

  const defaultCartGroupId = (cartGroups.find((group) => group.isDefault) ?? cartGroups[0])?.cartGroupID
  const cartGroupId = selectedCartGroupID ?? defaultCartGroupId ?? null
  const cartKey = String(cartGroupId)
  const cartEntry = addedGuides?.byCart[cartKey]
  const cartLineIds = new Set(cartItems.map(getCartLineId))
  const addedGuideIds = cartEntry?.lineIds?.length && cartEntry.lineIds.every((id) => cartLineIds.has(id))
    ? cartEntry.guideIds
    : []

  useEffect(() => {
    let ignore = false

    async function loadQuickOrders() {
      try {
        setIsLoading(true)
        const [itemsResult, guidesResult] = await Promise.allSettled([
          dispatch(GetQuickOrderItems()).unwrap(),
          dispatch(GetoverviewquickorderGuideList()).unwrap(),
        ])
        if (ignore) return

        setAddedGuides(readAddedGuides())
        const items = itemsResult.status === "fulfilled" ? itemsResult.value : []
        setProducts(items.map((item) => {
          // Items added straight from the catalog come back with orderGroupItemId 0 / source "Direct"
          const isDirect = item.source === "Direct" || !item.orderGroupItemId
          return {
            id: isDirect
              ? `direct:${item.quickOrderItemId ?? item.itemNumber}`
              : `item:${item.orderGroupItemId}`,
            orderGroupItemID: item.orderGroupItemId,
            quickOrderItemId: item.quickOrderItemId,
            isDirect,
            sku: String(item.itemNumber ?? "").trim(),
            name: item.itemName,
            guideId: item.orderGuideId == null ? null : String(item.orderGuideId),
            guideName: item.orderGuideName,
          }
        }))

        const list = guidesResult.status === "fulfilled" ? guidesResult.value : []
        setGuides(list
          .filter((guide) => guide.quickOrder === "Y")
          .map((guide) => ({
            id: String(guide.orderGuideID),
            name: guide.name,
            groupCount: Number(guide.groupCount ?? 0),
            itemsCount: Number(guide.itemsCount ?? 0),
          })))

        const failure = [itemsResult, guidesResult].find((result) => result.status === "rejected")
        if (failure) throw failure.reason
      } catch (error) {
        if (ignore) return
        console.error("Failed to load Quick Order:", error)
        toast.error(
          typeof error === "string"
            ? error
            : error?.Msg || error?.message || t("toast.loadFailed"),
        )
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }

    loadQuickOrders()
    return () => {
      ignore = true
    }
  }, [dispatch, t])

  function saveAddedGuides(next) {
    setAddedGuides(next)
    try {
      localStorage.setItem(ADDED_KEY, JSON.stringify(next))
    } catch {
      // The cart update succeeded even if browser storage is unavailable.
    }
  }

  const cartBySku = new Map(cartItems.map((item) => [String(item.itemNumber || item.sku || item.id).trim(), item]))
  const selectedProducts = products.filter((item) => selectedIds.includes(item.id) && !cartBySku.has(item.sku))
  const pendingProducts = [...new Map(selectedProducts.map((item) => [item.sku, item])).values()]
  const pendingIds = guides.filter((guide) => selectedIds.includes(guide.id) && !addedGuideIds.includes(guide.id)).map((guide) => guide.id)
  const pendingCount = pendingProducts.length + pendingIds.length
  const selectedAllAdded = selectedIds.length > 0 && pendingCount === 0

  function changeQuantity(entry, cartItem, delta) {
    if (cartItem) {
      if (delta > 0) incrementItem(cartItem.id)
      else if (cartItem.quantity > 1) decrementItem(cartItem.id)
      return
    }

    const key = `${cartKey}:${entry.sku}`
    setDraftQuantities((current) => ({
      ...current,
      [key]: Math.max(1, Math.min(MAX_QUANTITY, (current[key] ?? 1) + delta)),
    }))
  }

  function toggleEntry(guideId) {
    setSelectedEntryIds((current) =>
      current.includes(guideId)
        ? current.filter((id) => id !== guideId)
        : [...current, guideId],
    )
  }

  async function handleRemoveEntry(entry) {
    const entryId = entry.id
    if (removingEntryId || isAddingToCart) return

    const userId = localStorage.getItem("loggedInUser")?.trim()
    if (!userId) {
      toast.error(t("toast.userNotFound"))
      return
    }

    const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId)

    if (entry.isDirect) {
      // TODO: call the "remove direct quick order item" API with entry.quickOrderItemId
      toast.error("Removing items added from the catalog isn't available yet.")
      return
    }

    try {
      setRemovingEntryId(entryId)
      if (entry.sku) {
        await dispatch(PutQuickOrderItems({
          custnmbr: requireCustomerNumber(),
          orderGroupItemIds: [entry.orderGroupItemID],
          quickOrder: "N",
          modifyBY,
        })).unwrap()

        setProducts((current) => current.filter((item) => item.id !== entryId))
        setSelectedEntryIds((current) => current.filter((id) => id !== entryId))
        toast.success(t("toast.removed"))
        return
      }

      await dispatch(PutOrderGuideQuikorders({
        orderGuideID: Number(entryId),
        quickOrder: "N",
        modifyBY,
      })).unwrap()

      setGuides((current) => current.filter((guide) => guide.id !== entryId))
      setSelectedEntryIds((current) => current.filter((id) => id !== entryId))
      if (addedGuides) {
        const byCart = Object.fromEntries(Object.entries(addedGuides.byCart).map(([key, entry]) => [
          key,
          { ...entry, guideIds: entry.guideIds.filter((id) => id !== entryId) },
        ]))
        saveAddedGuides({ ...addedGuides, byCart })
      }
      setQuickOrders((current) => current.map((guide) =>
        String(guide.id) === entryId ? { ...guide, quickOrder: "N" } : guide,
      ))
      toast.success(t("toast.removed"))
    } catch (error) {
      toast.error(typeof error === "string" ? error : error?.Msg || error?.message || t("toast.removeFailed"))
    } finally {
      setRemovingEntryId(null)
    }
  }

  async function handleAddToCart() {
    if ((!pendingIds.length && !pendingProducts.length) || isAddingToCart || removingEntryId) return

    const custNmbr = localStorage.getItem("custnmbr")
    if (!custNmbr) {
      toast.error(t("toast.customerNotFound"))
      return
    }

    try {
      setIsAddingToCart(true)

      const requests = []
      const orderGroupItemIds = []
      for (const item of pendingProducts) {
        const quantity = draftQuantities[`${cartKey}:${item.sku}`] ?? 1
        // The bulk guide endpoint only accepts IDs. Use the cart endpoint for explicit quantities.
        if (!item.isDirect && quantity === 1) {
          orderGroupItemIds.push(item.orderGroupItemID)
          continue
        }
        requests.push(dispatch(PostCartcatelog({
          custnmbr: custNmbr,
          itemNumber: item.sku,
          itemName: item.name,
          quantity,
          cartGroupID: cartGroupId,
        })).unwrap().then(() => ({ totalAdded: 1 })))
      }
      if (orderGroupItemIds.length) {
        requests.push(dispatch(PostCart({ data: { custNmbr, orderGroupItemIds, cartGroupId } })).unwrap())
      }
      if (pendingIds.length) {
        const orderGuideIDs = pendingIds.map(Number)
        requests.push(dispatch(QuickOrdeguidetocartPOST({ data: { custNmbr, orderGuideIDs, cartGroupId } })).unwrap())
      }

      const results = await Promise.allSettled(requests)
      const updatedCart = await fetchCustomerCart(custNmbr)
      const failure = results.find((result) => result.status === "rejected")
      if (failure) throw failure.reason

      const added = results.reduce((sum, { value }) => sum + Number(value.totalAdded ?? value.added?.length ?? 0), 0)
      const skipped = results.reduce((sum, { value }) => sum + (value.skipped?.length ?? 0), 0)
      if (Number(added) === 0) {
        if (skipped > 0) toast.warning(t("toast.addedSkipped", { added, skipped }))
        else toast.error(t("toast.addFailed"))
        return
      }

      // Keep the Added marker only while these cart lines still exist.
      const lineIds = updatedCart?.filter((item) =>
        cartGroupId === null || String(item.cartGroupID ?? defaultCartGroupId) === cartKey,
      ).map(getCartLineId)
      if (pendingIds.length && lineIds?.length) {
        const byCart = addedGuides?.custNmbr === custNmbr ? addedGuides.byCart : {}
        const guideIds = Array.from(new Set([...addedGuideIds, ...pendingIds]))
        saveAddedGuides({ custNmbr, byCart: { ...byCart, [cartKey]: { guideIds, lineIds } } })
      }

      if (skipped > 0) toast.warning(t("toast.addedSkipped", { added: added ?? 0, skipped }))
      else
        toast.success(
          added > 0 ? t("toast.itemsAdded", { count: added }) : t("toast.addedToCart"),
        )

      setDraftQuantities((current) => {
        const next = { ...current }
        for (const item of pendingProducts) delete next[`${cartKey}:${item.sku}`]
        return next
      })
      setSelectedEntryIds([])
      setCartOpen?.(true) // open the cart sidebar (no-op if not wired up in app-context)
    } catch (error) {
      console.error("Quick order add to cart failed:", error)
      toast.error(
        typeof error === "string"
          ? error
          : error?.Msg || error?.message || t("toast.addFailed"),
      )
    } finally {
      setIsAddingToCart(false)
    }
  }

  function renderList(visibleEntries, closeModal) {
    const expanded = Boolean(closeModal)
    const visibleIds = visibleEntries.map((entry) => entry.id)
    const hasEntries = visibleIds.length > 0
    const showActions = !isLoading && hasEntries
    const allSelected = hasEntries && visibleIds.every((id) => selectedIds.includes(id))

    return (
      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2.5 p-2.5">
        <div className={`flex flex-col ${expanded ? "min-h-0 flex-1" : showActions ? "h-[15rem] shrink-0" : "min-h-[12.75rem] flex-1"}`}>
          {isLoading ? (
            <LoadingState className="min-h-0 flex-1">{t("loading")}</LoadingState>
          ) : hasEntries ? (
            <div className="-mr-[5px] min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain pr-[5px]">
              <div className={expanded ? "grid grid-cols-1 auto-rows-[5.5rem] gap-2" : "grid grid-cols-1 auto-rows-[4.75rem] gap-1.5"}>
                {visibleEntries.map((entry) => {
                  const isProduct = Boolean(entry.sku)
                  const isSelected = selectedIds.includes(entry.id)
                  const cartItem = isProduct ? cartBySku.get(entry.sku) : null
                  const quantity = cartItem?.quantity ?? draftQuantities[`${cartKey}:${entry.sku}`] ?? 1
                  const isAdded = isProduct ? Boolean(cartItem) : addedGuideIds.includes(entry.id)

                  return (
                    <article
                      key={entry.id}
                      className="flex min-w-0 items-center rounded-lg border bg-background pr-1.5 transition-colors hover:border-primary/30 hover:bg-muted/40"
                    >
                      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 p-1">
                        <span className={expanded ? "relative size-16 shrink-0" : "relative size-13 shrink-0"}>
                          {isProduct ? (
                            <ProductImage item={entry} loading="lazy" className="size-full rounded-md bg-muted object-contain" />
                          ) : (
                            <span className="icon-badge size-full rounded-md"><FolderOpen className="size-4" /></span>
                          )}
                          <input
                            type="checkbox"
                            checked={isSelected}
                            disabled={isAddingToCart}
                            onChange={() => toggleEntry(entry.id)}
                            className="absolute top-1 left-1 size-3.5 cursor-pointer rounded-sm bg-white accent-primary ring-1 ring-white"
                            aria-label={t("selectGuideAria", { name: entry.name })}
                          />
                        </span>

                        <span className="min-w-0 flex-1">
                          <Tooltip>
                            <TooltipTrigger asChild onPointerMove={(event) => {
                              const { scrollWidth, clientWidth } = event.currentTarget
                              if (scrollWidth <= clientWidth) event.preventDefault()
                            }}>
                              <span className="block truncate text-[13px] leading-5 font-semibold hover:text-primary">
                                {entry.name}
                              </span>
                            </TooltipTrigger>
                            <TooltipContent sideOffset={4} className="max-w-[min(20rem,90vw)] wrap-anywhere">
                              {entry.name}
                            </TooltipContent>
                          </Tooltip>
                          {isProduct ? (
                            <>
                              <span className="block truncate text-[11px] leading-4 text-muted-foreground" title={entry.sku + " | Pack Size: " + (entry.packSize || "—")}>
                                {entry.sku} · Pack Size: {entry.packSize || "—"}
                              </span>
                              {canViewPrice && (
                                <span className="mt-1.5 block truncate text-xs font-semibold">
                                  {formatProductPrice(entry.price, entry.unit)}
                                </span>
                              )}
                            </>
                          ) : (
                            <span className="block truncate text-[11px] text-muted-foreground">
                              {t("groups", { count: entry.groupCount })} · {t("products", { count: entry.itemsCount })}
                            </span>
                          )}
                        </span>
                      </label>

                      <div className="grid h-full shrink-0 grid-cols-[auto_auto] content-between items-center justify-items-end gap-x-1 py-1">
                        {isAdded && <Badge className="py-0 text-[11px] leading-none">{t("added")}</Badge>}
                        <DropdownMenu modal={false}>
                          <DropdownMenuTrigger asChild>
                            <Button type="button" variant="ghost" size="icon-sm" className="col-start-2" aria-label={t("guideActionsAria", { name: entry.name })}>
                              {removingEntryId === entry.id ? <Loader2 className="animate-spin" /> : <MoreVertical />}
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {!entry.isDirect && (
                              <DropdownMenuItem asChild>
                                <Link
                                  href={{ pathname: "/order-guide", query: { orderGuideId: entry.guideId ?? entry.id } }}
                                  onNavigate={closeModal}
                                >
                                  <Eye />
                                  {t("view")}
                                </Link>
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem
                              disabled={Boolean(removingEntryId) || isAddingToCart}
                              onSelect={() => handleRemoveEntry(entry)}
                            >
                              <X />
                              {t("remove")}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                        {isProduct && (
                          <div className="col-span-2 mb-1 flex items-center rounded-lg border">
                            <Button
                              type="button" variant="ghost" size="icon-xs"
                              aria-label={cartText("decrease", { name: entry.name })}
                              disabled={isAddingToCart || quantity <= 1}
                              onClick={() => changeQuantity(entry, cartItem, -1)}
                            >
                              <Minus />
                            </Button>
                            <span className="min-w-7 text-center text-xs font-medium tabular-nums" aria-live="polite">
                              {quantity}
                            </span>
                            <Button
                              type="button" variant="ghost" size="icon-xs"
                              aria-label={cartText("increase", { name: entry.name })}
                              disabled={isAddingToCart || quantity >= MAX_QUANTITY}
                              onClick={() => changeQuantity(entry, cartItem, 1)}
                            >
                              <Plus />
                            </Button>
                          </div>
                        )}
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto rounded-lg border border-dashed p-2 text-center">
              <div className="icon-badge size-11">
                <BookOpen className="size-5" />
              </div>
              <p className="mt-3 text-sm font-semibold">{t("emptyTitle")}</p>
              <p className="mt-1 max-w-48 text-xs leading-relaxed text-muted-foreground">
                {t("emptyDescription")}
              </p>
              <Button asChild size="sm" className="mt-3">
                <Link href="/order-guide">{t("openOrderGuide")}</Link>
              </Button>
            </div>
          )}
        </div>

        {showActions && (
          <div className="mt-auto grid shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] gap-2 border-t pt-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-9 w-full min-w-0 gap-1 px-1 text-xs"
              disabled={isAddingToCart}
              onClick={() => setSelectedEntryIds((current) => allSelected
                ? current.filter((id) => !visibleIds.includes(id))
                : [...new Set([...current, ...visibleIds])]
              )}
            >
              {allSelected ? t("clearAll") : t("selectAll")}
            </Button>

            <Button
              type="button"
              className="h-9 w-full min-w-0 gap-1 px-1 text-xs"
              size="sm"
              disabled={selectedIds.length === 0 || selectedAllAdded || isAddingToCart || Boolean(removingEntryId)}
              onClick={handleAddToCart}
            >
              {isAddingToCart ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <ShoppingCart className="size-4" />
              )}
              {isAddingToCart
                ? t("adding")
                : selectedAllAdded
                  ? t("added")
                  : pendingCount ? t("addCountToCart", { count: pendingCount }) : t("addToCart")}
            </Button>
          </div>
        )}
      </div>
    )
  }

  return (
    <section className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="flex shrink-0 items-center justify-between gap-2 border-b px-4 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="icon-badge size-10">
            <Zap aria-hidden="true" className="size-5" />
          </div>

          <div className="min-w-0">
            <h2 className="text-base font-bold sm:text-lg">{t("title")} {!isLoading && <span className="text-sm font-medium text-muted-foreground">({entries.length})</span>}</h2>
            <p className="text-xs text-muted-foreground">
              {t("description")}
            </p>
          </div>
        </div>

        <QuickOrderModal entries={entries} canViewPrice={canViewPrice}>{renderList}</QuickOrderModal>
      </div>
      {renderList(entries)}
    </section>
  )
}

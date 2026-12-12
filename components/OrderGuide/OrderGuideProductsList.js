// "use client";

// import { useState } from "react";
// import { DndContext, DragOverlay, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
// import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";
// import Link from "next/link";
// import { toast } from "sonner";
// import {
//   ArrowUpToLine,
//   ArrowDownToLine,
//   Copy,
//   Folder,
//   GripVertical,
//   ChevronLeft,
//   ChevronDown,
//   LayoutGrid,
//   List,
//   MoveRight,
//   MoreVertical,
//   Package2,
//   Plus,
//   Search,
//   ShoppingBasket,
//   ShoppingCart,
//   Trash2,
// } from "lucide-react";

// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuRadioGroup,
//   DropdownMenuRadioItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Input } from "@/components/ui/input";
// import { useCart, useQuickOrders } from "@/app/context/app-context";
// import { getCategoryPlaceholderImage } from "@/lib/category-placeholder-images";
// import { resolveItemImageUrl } from "@/lib/api/itemsApi";
// import { cn } from "@/lib/utils";
// import { useIsMobile } from "@/hooks/use-mobile";

// function formatPrice(price, unit) {
//   return `$${Number(price).toFixed(2)} / ${unit}`;
// }

// function touchOrder(order) {
//   return {
//     ...order,
//     updatedAt: new Date().toISOString(),
//   };
// }

// function ProductImage({ product, listLayout }) {
//   const resolvedImg = resolveItemImageUrl(product.image) || product.image;
//   const categoryFallback = getCategoryPlaceholderImage(product.category);
//   const initialImage = resolvedImg || categoryFallback;

//   const [imgSrc, setImgSrc] = useState(initialImage);
//   const [prevInitial, setPrevInitial] = useState(initialImage);

//   if (prevInitial !== initialImage) {
//     setPrevInitial(initialImage);
//     setImgSrc(initialImage);
//   }

//   return (
//     <div
//       className={cn(
//         "relative overflow-hidden bg-muted",
//         listLayout
//           ? "size-full"
//           : "aspect-[1.15] sm:aspect-[1.2] xl:aspect-[1.28]",
//       )}
//     >
//       <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,var(--muted),var(--background))] text-primary/70">
//         <Package2 className="size-8 sm:size-10" />
//       </div>
//       {/* eslint-disable-next-line @next/next/no-img-element */}
//       <img
//         src={imgSrc}
//         alt={product.name}
//         className="absolute inset-0 size-full object-cover"
//         onError={() => {
//           if (imgSrc !== categoryFallback) {
//             setImgSrc(categoryFallback);
//           }
//         }}
//       />
//     </div>
//   );
// }

// function EmptyProductsCard({ canAddProducts }) {
//   return (
//     <div className="flex min-h-[320px] items-center justify-center">
//       <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
//         <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
//           <ShoppingBasket className="size-8 text-muted-foreground" />
//         </div>

//         <h3 className="text-lg font-semibold">No products yet</h3>

//         <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
//           Add products from the catalog to build this order guide group.
//         </p>

//         {canAddProducts ? (
//           <Button asChild className="mt-5 h-9">
//             <Link href="/catalog">
//               <Plus className="size-4" />
//               Add Products
//             </Link>
//           </Button>
//         ) : null}
//       </div>
//     </div>
//   );
// }

// function SavedProductCard({
//   product,
//   layout,
//   selected,
//   onSelect,
//   cartQuantity,
//   onAddToCart,
//   onIncrement,
//   onDecrement,
//   onChangeGroup,
//   onEditPar,
//   onRequestDelete,
//   canEdit,
//   canPlaceOrder,
// }) {
//   const [draftQuantity, setDraftQuantity] = useState(1);
//   const isInCart = cartQuantity > 0;
//   const quantity = isInCart ? cartQuantity : draftQuantity;
//   const parValue = product.par;
//   const listLayout = layout === "list";
//   const { setNodeRef, setActivatorNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
//     id: product.id,
//     disabled: !canEdit || !listLayout,
//   });
//   const categoryLabel = product.category || product.subcategory;
//   const orderControls = canPlaceOrder ? (
//     <div className="grid w-full grid-cols-[1fr_2fr] gap-2">
//       <div className="grid h-8 grid-cols-3 overflow-hidden rounded-md border bg-background">
//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label={`Decrease ${product.name} quantity`}
//           className="h-full w-full min-w-0 rounded-none"
//           onClick={() => {
//             if (isInCart) {
//               onDecrement(product.id);
//               return;
//             }

//             setDraftQuantity((current) => Math.max(1, current - 1));
//           }}
//         >
//           <span className="grid size-full place-items-center">-</span>
//         </Button>

//         <Input
//           value={quantity}
//           readOnly
//           aria-label={`${product.name} quantity`}
//           className="h-full rounded-none border-0 px-0 text-center text-xs font-normal shadow-none focus-visible:ring-0"
//         />

//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label={`Increase ${product.name} quantity`}
//           className="h-full w-full min-w-0 rounded-none"
//           onClick={() => {
//             if (isInCart) {
//               onIncrement(product.id);
//               return;
//             }

//             setDraftQuantity((current) => current + 1);
//           }}
//         >
//           <span className="grid size-full place-items-center">+</span>
//         </Button>
//       </div>

//       <Button
//         variant={isInCart ? "secondary" : "default"}
//         className="h-8 min-w-0 rounded-md px-2 text-[0.65rem] font-bold lg:text-xs"
//         onClick={() => {
//           if (!isInCart) {
//             onAddToCart(product, draftQuantity);
//           }
//         }}
//       >
//         <ShoppingCart />
//         <span className="truncate">
//           {isInCart ? "Added" : "Add to Cart"}
//         </span>
//       </Button>
//     </div>
//   ) : null;

//   return (
//     <article
//       ref={setNodeRef}
//       style={{ transform: CSS.Transform.toString(transform), transition }}
//       className={cn(
//         "relative min-w-0 overflow-hidden rounded-lg border bg-card text-card-foreground",
//         listLayout && "flex items-start gap-2 p-2.5 sm:gap-3",
//         listLayout && canEdit && "pr-11",
//         isDragging && "opacity-40",
//         listLayout && selected && "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/40",
//       )}
//     >
//       {(canEdit || canPlaceOrder) && (
//         <div className={cn(
//           "flex shrink-0 flex-col items-center",
//           listLayout ? "w-6 self-stretch justify-between gap-3 py-1" : "absolute left-2 top-2 z-10",
//         )}>
//           <input
//             type="checkbox"
//             checked={selected}
//             onChange={onSelect}
//             aria-label={`Select ${product.name}`}
//             className="size-4 shrink-0 cursor-pointer accent-blue-600"
//           />
//         {listLayout && canEdit && (
//           <button
//             ref={setActivatorNodeRef}
//             type="button"
//             aria-label={`Drag ${product.name}`}
//             className="grid size-6 shrink-0 touch-none cursor-grab place-items-center rounded text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing"
//             {...attributes}
//             {...listeners}
//           >
//             <GripVertical className="size-4" />
//           </button>
//         )}
//         </div>
//       )}
//       {canEdit ? (
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button
//               variant="outline"
//               size="icon-sm"
//               aria-label={`${product.name} options`}
//               className={cn("absolute right-2 top-2 z-10 text-muted-foreground", listLayout ? "border-0 bg-transparent shadow-none" : "bg-background/95 shadow-sm")}
//             >
//               <MoreVertical />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end" className="w-44">
//             <DropdownMenuItem onSelect={() => onChangeGroup(product)}>
//               <MoveRight className="size-4" />
//               Change Group
//             </DropdownMenuItem>
//             <DropdownMenuItem onSelect={() => onEditPar(product)}>
//               <Package2 className="size-4" />
//               Edit PAR
//             </DropdownMenuItem>
//             <DropdownMenuItem
//               variant="destructive"
//               onSelect={() => onRequestDelete(product)}
//             >
//               <Trash2 className="size-4" />
//               Delete
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       ) : null}
//       <div
//         className={cn(
//           "relative",
//           listLayout && "w-12 shrink-0",
//         )}
//       >
//         <Link
//           href={`/catalog/details/?id=${encodeURIComponent(product.id)}`}
//           aria-label={`View details for ${product.name}`}
//           className={cn(
//             "block overflow-hidden rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
//             listLayout ? "h-12" : "h-full",
//           )}
//         >
//           <ProductImage product={product} listLayout={listLayout} />
//         </Link>

//         {parValue != null && parValue !== "" && !listLayout ? (
//           <div className="absolute bottom-2 right-2 rounded-md bg-blue-500/90 px-2 py-1 text-xs font-semibold text-white shadow-sm">
//             PAR {parValue}
//           </div>
//         ) : null}

//         {parValue != null && parValue !== "" && listLayout ? (
//           <div className="mt-1 rounded-md bg-blue-500/90 px-1 py-0.5 text-center text-[0.6rem] font-semibold text-white shadow-sm">
//             PAR {parValue}
//           </div>
//         ) : null}
//       </div>

//       <div
//         className={cn(
//           "relative space-y-1.5 p-2 lg:space-y-2 ",
//           listLayout && "grid min-w-0 flex-1 grid-cols-1 gap-2 self-stretch space-y-0 p-0 sm:grid-cols-[minmax(0,1fr)_18rem] sm:items-center sm:gap-4",
//         )}
//       >
//         <div className={cn("min-w-0 space-y-1", listLayout && "flex-1")}>
//           <div className="min-w-0 sm:flex sm:items-center sm:gap-2">
//             <Link
//               href={`/catalog/details/?id=${encodeURIComponent(product.id)}`}
//               className="block min-w-0 truncate text-[0.72rem] font-bold outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring lg:text-sm"
//             >
//               {product.name}
//             </Link>
//             {listLayout && categoryLabel ? (
//               <Badge
//                 variant="secondary"
//                 className="hidden h-5 shrink-0 px-1.5 text-[0.6rem] font-semibold sm:inline-flex"
//               >
//                 <span className="truncate">{categoryLabel}</span>
//               </Badge>
//             ) : null}
//           </div>
//           {listLayout ? (
//             <>
//               {categoryLabel ? (
//                 <Badge
//                   variant="secondary"
//                   className="h-5 max-w-full px-1.5 text-[0.6rem] font-semibold sm:hidden"
//                 >
//                   <span className="truncate">{categoryLabel}</span>
//                 </Badge>
//               ) : null}
//               <p className="truncate text-[0.7rem] font-medium text-muted-foreground lg:text-xs">
//                 {product.sku ? `Item code: ${product.sku}` : "Item code: —"}
//                 <span className="px-1.5 text-border">|</span>
//                 Pack Size: 1 {product.unit}
//               </p>
//             </>
//           ) : (
//             <>
//               <div className="flex items-start justify-between gap-2 text-[0.64rem] font-semibold text-muted-foreground lg:text-xs">
//                 <p className="min-w-0 truncate leading-tight">
//                   {product.subcategory || product.category || product.sku}
//                 </p>
//               </div>
//               <div className="grid gap-0.5 text-[0.6rem] font-medium text-muted-foreground lg:text-[0.7rem]">
//                 <span className="truncate">Pack Size: 1 {product.unit}</span>
//               </div>
//             </>
//           )}

//           <p
//             className={cn(
//               "text-[0.95rem] font-bold lg:text-base",
//               listLayout && "text-sm lg:text-sm",
//             )}
//           >
//             {formatPrice(product.price, product.unit)}
//           </p>
//         </div>

//         {orderControls}
//       </div>
//     </article>
//   );
// }

// export function OrderGuideProductsList({
//   selectedOrder,
//   selectedGroup,
//   setQuickOrders,
//   onBack,
//   canEdit,
//   canAddProducts,
//   canPlaceOrder,
// }) {
//   const { items, addItem, incrementItem, decrementItem } =
//     useCart();
//   const { dashboardQuickOrderIds, setDashboardQuickOrderIds } =
//     useQuickOrders();
//   const [productToMove, setProductToMove] = useState(null);
//   const [duplicate, setDuplicate] = useState(false);
//   const [activeProductId, setActiveProductId] = useState(null);
//   const sensors = useSensors(
//     useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
//     useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
//   );
//   const [newGroupName, setNewGroupName] = useState(null);
//   const [selection, setSelection] = useState({ group: null, ids: [] });
//   const selectionKey = `${selectedOrder?.id}:${selectedGroup?.id}`;
//   const selectedIds = selection.group === selectionKey ? selection.ids : [];
//   const [productToDelete, setProductToDelete] = useState(null);
//   const [productToEditPar, setProductToEditPar] = useState(null);
//   const [parDraft, setParDraft] = useState("");
//   const [productSearch, setProductSearch] = useState("");
//   const [sortBy, setSortBy] = useState("custom");
//   const isMobile = useIsMobile();
//   const [preferredLayout, setLayout] = useState(null);
//   const layout = preferredLayout ?? (isMobile ? "list" : "card");

//   const allProducts = selectedGroup?.products ?? [];
//   const normalizedSearch = productSearch.trim().toLowerCase();
//   const filteredProducts = normalizedSearch
//     ? allProducts.filter((product) =>
//         [product.name, product.sku, product.category, product.subcategory].some(
//           (value) =>
//             String(value ?? "")
//               .toLowerCase()
//               .includes(normalizedSearch),
//         ),
//       )
//     : allProducts;
//   const [sortField, sortDirection] = sortBy.split("-");
//   const products = [...filteredProducts].sort((a, b) => {
//     if (sortBy === "custom") return 0;
//     const field = sortField === "code" ? "sku" : "name";
//     const comparison = String(a[field] ?? "").localeCompare(
//       String(b[field] ?? ""),
//       undefined,
//       {
//         numeric: true,
//         sensitivity: "base",
//       },
//     );
//     return sortDirection === "desc" ? -comparison : comparison;
//   });

//   const activeProduct = products.find((product) => product.id === activeProductId);
//   const cartQuantities = new Map(items.map((item) => [item.id, item.quantity]));

//   const selectedProducts = products.filter((product) => selectedIds.includes(product.id));
//   const selectedCount = selectedProducts.length;
//   const allSelected = products.length > 0 && selectedCount === products.length;
//   const isOnDashboard =
//     Boolean(selectedOrder) && dashboardQuickOrderIds.includes(selectedOrder.id);

//   function toggleDashboardQuickOrder() {
//     if (!selectedOrder) return;

//     if (isOnDashboard) {
//       setDashboardQuickOrderIds((ids) =>
//         ids.filter((id) => id !== selectedOrder.id),
//       );
//       toast.success("Removed from the Quick Order card.");
//       return;
//     }

//     if (dashboardQuickOrderIds.length >= 4) {
//       toast.error("You can show only 4 quick orders on the overview.");
//       return;
//     }

//     setDashboardQuickOrderIds((ids) => [...ids, selectedOrder.id]);
//     toast.success("Added to the Quick Order card.");
//   }

//   function reorderProducts(position, draggedId, targetId) {
//     const visibleIds = products.map((product) => product.id);
//     let reorderedIds;
//     if (draggedId != null) {
//       const from = visibleIds.indexOf(draggedId);
//       const to = visibleIds.indexOf(targetId);
//       if (from < 0 || to < 0) return;
//       reorderedIds = arrayMove(visibleIds, from, to);
//     } else {
//       const moving = visibleIds.filter((id) => selectedIds.includes(id));
//       const remaining = visibleIds.filter((id) => !selectedIds.includes(id));
//       reorderedIds = position === "top" ? [...moving, ...remaining] : [...remaining, ...moving];
//     }
//     // Keep filtered-out products in their existing positions.
//     let visibleIndex = 0;
//     const orderedIds = allProducts.map((product) =>
//       visibleIds.includes(product.id) ? reorderedIds[visibleIndex++] : product.id,
//     );
//     const ranks = new Map(orderedIds.map((id, index) => [id, index]));
//     setSortBy("custom");
//     setQuickOrders((orders) => orders.map((order) =>
//       order.id !== selectedOrder.id ? order : touchOrder({
//         ...order,
//         ...(selectedGroup.isAll ? { productOrderIds: orderedIds } : {}),
//         groups: order.groups.map((group) =>
//           !selectedGroup.isAll && group.id !== selectedGroup.id ? group : {
//             ...group,
//             products: [...group.products].sort((a, b) => ranks.get(a.id) - ranks.get(b.id)),
//           },
//         ),
//       }),
//     ));
//   }

//   function removeFromGroup(productId) {
//     if (!selectedOrder || !selectedGroup) return;

//     setQuickOrders((orders) =>
//       orders.map((order) =>
//         order.id === selectedOrder.id
//           ? touchOrder({
//               ...order,
//               groups: order.groups.map((group) =>
//                 selectedGroup.isAll || group.id === selectedGroup.id
//                   ? {
//                       ...group,
//                       products: group.products.filter(
//                         (product) => product.id !== productId,
//                       ),
//                     }
//                   : group,
//               ),
//             })
//           : order,
//       ),
//     );
//   }

//   function updateProductInGroup(productId, updates) {
//     if (!selectedOrder || !selectedGroup) return;

//     setQuickOrders((orders) =>
//       orders.map((order) =>
//         order.id === selectedOrder.id
//           ? touchOrder({
//               ...order,
//               groups: order.groups.map((group) =>
//                 selectedGroup.isAll || group.id === selectedGroup.id
//                   ? {
//                       ...group,
//                       products: group.products.map((product) =>
//                         product.id === productId
//                           ? {
//                               ...product,
//                               ...updates,
//                             }
//                           : product,
//                       ),
//                     }
//                   : group,
//               ),
//             })
//           : order,
//       ),
//     );
//   }

//   function moveProductToGroup(targetGroupId) {
//     if (!selectedOrder || !selectedGroup || !productToMove) return;
//     const movingIds = productToMove.map((product) => product.id);
//     setQuickOrders((orders) => orders.map((order) => order.id !== selectedOrder.id ? order : touchOrder({
//       ...order,
//       groups: order.groups.map((group) => {
//         if (group.id === targetGroupId) {
//           return { ...group, products: [...group.products, ...productToMove
//             .filter((product) => !group.products.some((existing) => existing.id === product.id))
//             .map((product) => ({ ...product, par: group.par ?? product.par ?? null }))] };
//         }
//         if (!duplicate && (selectedGroup.isAll || group.id === selectedGroup.id)) {
//           return { ...group, products: group.products.filter((product) => !movingIds.includes(product.id)) };
//         }
//         return group;
//       }),
//     })));
//     setProductToMove(null);
//     setSelection({ group: selectionKey, ids: [] });
//   }

//   function confirmDeleteProduct() {
//     if (!productToDelete) return;

//     removeFromGroup(productToDelete.id);
//     setProductToDelete(null);
//   }

//   function openEditParDialog(product) {
//     setProductToEditPar(product);
//     setParDraft(
//       product.par === null || product.par === undefined
//         ? ""
//         : String(product.par),
//     );
//   }

//   function saveProductPar() {
//     if (!productToEditPar) return;

//     const nextPar = parDraft.trim() === "" ? null : Number(parDraft);
//     if (nextPar !== null && (!Number.isFinite(nextPar) || nextPar < 0)) return;

//     updateProductInGroup(productToEditPar.id, {
//       par: nextPar,
//     });

//     setProductToEditPar(null);
//     setParDraft("");
//   }

//   if (!selectedOrder || !selectedGroup) {
//     return (
//       <section className="grid h-full min-h-[420px] place-items-center rounded-lg border bg-card">
//         <p className="text-sm text-muted-foreground">
//           Select or create a group to begin.
//         </p>
//       </section>
//     );
//   }

//   return (
//     <>
//       <section className="flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-lg border bg-card shadow-sm">
//         <div className="flex shrink-0 flex-col gap-2 p-2 sm:flex-row sm:items-start sm:justify-between lg:p-3">
//           <div className="flex min-w-0 gap-2 lg:gap-3">
//             <Button
//               variant="outline"
//               size="icon-sm"
//               className="mt-0.5 shrink-0 lg:hidden"
//               aria-label="Back to order guides"
//               onClick={onBack}
//             >
//               <ChevronLeft />
//             </Button>

//             <div className="min-w-0">
//               <div className="flex min-w-0 items-center gap-2 text-[0.7rem] font-semibold text-muted-foreground lg:text-xs">
//                 <span className="truncate">{selectedOrder.name}</span>
//                 <span>/</span>
//                 <span className="truncate text-foreground">
//                   {selectedGroup.name}
//                 </span>
//               </div>

//               <div className="mt-1 flex min-w-0 items-center gap-2">
//                 <h2 className="truncate text-lg font-bold lg:text-xl">
//                   {selectedGroup.name}
//                 </h2>
//                 <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
//                   {normalizedSearch
//                     ? `${products.length} of ${allProducts.length} items`
//                     : selectedGroup.isAll
//                       ? `${selectedOrder.groups.reduce((total, group) => total + group.products.length, 0)} items · ${allProducts.length} unique`
//                       : `${allProducts.length} items`}
//                 </Badge>
//               </div>
//             </div>
//           </div>

//           <div className="flex w-full min-w-0 flex-wrap items-center gap-2 [&>a]:flex-1 [&>button]:flex-1 sm:w-auto sm:self-center sm:[&>a]:flex-none sm:[&>button]:flex-none">
//             {canAddProducts ? (
//               <Button asChild variant="outline" size="sm" className="h-8">
//                 <Link href="/catalog">
//                   <Plus className="size-4" />
//                   Add Products
//                 </Link>
//               </Button>
//             ) : null}

//             {canAddProducts ? (
//               <Button
//                 type="button"
//                 variant={isOnDashboard ? "destructive" : "outline"}
//                 size="sm"
//                 className="h-8"
//                 onClick={toggleDashboardQuickOrder}
//               >
//                 {!isOnDashboard ? <Plus className="size-4" /> : null}
//                 {isOnDashboard
//                   ? "Remove from Quick Order"
//                   : "Add to Quick Order"}
//               </Button>
//             ) : null}
//           </div>
//         </div>

//         <div className="flex shrink-0 flex-wrap items-center gap-2 border-b px-2 pb-2 pt-0 lg:px-3 lg:pb-3">
//           <div className="relative min-w-0 basis-full sm:basis-auto sm:flex-1">
//             <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
//             <Input
//               value={productSearch}
//               onChange={(event) => setProductSearch(event.target.value)}
//               placeholder="Search products..."
//               aria-label="Search order guide products"
//               className="h-9 pl-9 text-sm"
//             />
//           </div>

//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="outline" className="h-9">
//                 Sort by <ChevronDown className="size-4" />
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className="w-48">
//               <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
//                 <DropdownMenuRadioItem value="custom">Custom order</DropdownMenuRadioItem>
//                 <DropdownMenuRadioItem value="name-asc">
//                   Item name A-Z
//                 </DropdownMenuRadioItem>
//                 <DropdownMenuRadioItem value="name-desc">
//                   Item name Z-A
//                 </DropdownMenuRadioItem>
//                 <DropdownMenuRadioItem value="code-asc">
//                   Item code A-Z
//                 </DropdownMenuRadioItem>
//                 <DropdownMenuRadioItem value="code-desc">
//                   Item code Z-A
//                 </DropdownMenuRadioItem>
//               </DropdownMenuRadioGroup>
//             </DropdownMenuContent>
//           </DropdownMenu>
//           <div
//             role="group"
//             aria-label="Product layout"
//             className="flex items-center rounded-lg border bg-muted/40 p-1"
//           >
//             <Button
//               variant={layout === "list" ? "secondary" : "ghost"}
//               size="icon-sm"
//               className={
//                 layout === "list" ? "shadow-sm" : "text-muted-foreground"
//               }
//               aria-label="List layout"
//               title="List layout"
//               aria-pressed={layout === "list"}
//               onClick={() => setLayout("list")}
//             >
//               <List className="size-4" />
//             </Button>
//             <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />
//             <Button
//               variant={layout === "card" ? "secondary" : "ghost"}
//               size="icon-sm"
//               className={
//                 layout === "card" ? "shadow-sm" : "text-muted-foreground"
//               }
//               aria-label="Card layout"
//               title="Card layout"
//               aria-pressed={layout === "card"}
//               onClick={() => setLayout("card")}
//             >
//               <LayoutGrid className="size-4" />
//             </Button>
//           </div>

//         </div>

//         {products.length > 0 && (canEdit || canPlaceOrder) && (
//           <div className="mx-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-blue-50 p-2 lg:mx-3 dark:bg-blue-950/40 mt-2">
//             <label className="flex shrink-0 cursor-pointer items-center gap-2 text-[10px] font-medium sm:text-xs">
//               <input type="checkbox" checked={allSelected}
//                 ref={(node) => { if (node) node.indeterminate = selectedCount > 0 && !allSelected; }}
//                 onChange={() => setSelection({ group: selectionKey, ids: allSelected ? [] : products.map((product) => product.id) })}
//                 aria-label="Select all products" className="size-4 accent-blue-600" />
//               {selectedCount ? `${selectedCount} selected` : "Select all"}
//             </label>
//             <div className="ml-auto flex items-center gap-1.5 lg:flex-wrap lg:gap-2">
//             {canEdit  && (
//               <div className="hidden flex-wrap gap-2 lg:flex">
//                 <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("top")}><ArrowUpToLine />Move to Top</Button>
//                 <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("bottom")}><ArrowDownToLine />Move to Bottom</Button>
//                 <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => { setDuplicate(false); setProductToMove(selectedProducts); }}><Folder />Change Group</Button>
//                 <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => { setDuplicate(true); setNewGroupName(null); setProductToMove(selectedProducts); }}><Copy />Duplicate</Button>
//               </div>
//             )}
//             {canPlaceOrder && (
//               <Button size="sm" className="h-8 gap-1 px-2 text-[10px] sm:gap-2 sm:px-3 sm:text-xs" disabled={!selectedCount} onClick={() => {
//                 selectedProducts.forEach((product) => { if (!cartQuantities.get(product.id)) addItem(product, 1); });
//               }}><ShoppingCart /><span className="lg:hidden">Add to Cart</span><span className="hidden lg:inline">{selectedCount ? `Add ${selectedCount} to Cart` : "Add to Cart"}</span></Button>
//             )}
//             {canEdit && (
//               <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                   <Button size="sm" className="h-8 gap-1 px-2 text-[10px] sm:text-xs lg:hidden" disabled={!selectedCount}>
//                     Actions <ChevronDown className="size-3" />
//                   </Button>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent align="end" className="w-44 lg:hidden">
//                   <DropdownMenuItem onSelect={() => reorderProducts("top")}>
//                     <ArrowUpToLine />Move to Top
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onSelect={() => reorderProducts("bottom")}>
//                     <ArrowDownToLine />Move to Bottom
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onSelect={() => { setDuplicate(false); setProductToMove(selectedProducts); }}>
//                     <Folder />Change Group
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onSelect={() => { setDuplicate(true); setNewGroupName(null); setProductToMove(selectedProducts); }}>
//                     <Copy />Duplicate
//                   </DropdownMenuItem>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             )}
//             </div>
//           </div>
//         )}

//         <div className="min-h-0 flex-1 p-2 lg:p-3">
//           {allProducts.length === 0 ? (
//             <EmptyProductsCard canAddProducts={canAddProducts} />
//           ) : products.length === 0 ? (
//             <div className="grid min-h-[240px] place-items-center text-sm text-muted-foreground">
//               No products match your search.
//             </div>
//           ) : (
//             <DndContext
//               sensors={sensors}
//               collisionDetection={closestCenter}
//               onDragStart={({ active }) => setActiveProductId(active.id)}
//               onDragCancel={() => setActiveProductId(null)}
//               onDragEnd={({ active, over }) => {
//                 setActiveProductId(null);
//                 if (canEdit && layout === "list" && over && active.id !== over.id) {
//                   reorderProducts(null, active.id, over.id);
//                 }
//               }}
//             >
//               <SortableContext items={products.map((product) => product.id)} strategy={verticalListSortingStrategy}>
//             <div className="no-scrollbar h-full overflow-y-auto">
//               <div
//                 className={cn(
//                   "grid gap-2 sm:gap-3",
//                   layout === "list"
//                     ? "grid-cols-1"
//                     : "grid-cols-1 min-[460px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
//                 )}
//               >
//                 {products.map((product) => (
//                   <SavedProductCard
//                     key={product.id}
//                     product={product}
//                     layout={layout}
//                     selected={selectedIds.includes(product.id)}
//                     onSelect={() => setSelection({ group: selectionKey, ids: selectedIds.includes(product.id) ? selectedIds.filter((id) => id !== product.id) : [...selectedIds, product.id] })}
//                     cartQuantity={cartQuantities.get(product.id) ?? 0}
//                     onAddToCart={addItem}
//                     onIncrement={incrementItem}
//                     onDecrement={decrementItem}
//                     onChangeGroup={(product) => { setDuplicate(false); setProductToMove([product]); }}
//                     onEditPar={openEditParDialog}
//                     onRequestDelete={setProductToDelete}
//                     canEdit={canEdit}
//                     canPlaceOrder={canPlaceOrder}
//                   />
//                 ))}
//               </div>
//             </div>
//               </SortableContext>
//               <DragOverlay>
//                 {activeProduct ? (
//                   <div className="flex items-center gap-3 rounded-lg border border-primary/80 bg-background/95 p-3 shadow-2xl">
//                     <GripVertical className="size-4 text-primary" />
//                     <div className="size-12 shrink-0 overflow-hidden rounded">
//                       <ProductImage product={activeProduct} listLayout />
//                     </div>
//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-semibold">{activeProduct.name}</p>
//                       <p className="text-sm text-muted-foreground">{formatPrice(activeProduct.price, activeProduct.unit)}</p>
//                     </div>
//                   </div>
//                 ) : null}
//               </DragOverlay>
//             </DndContext>
//           )}
//         </div>
//       </section>

//       <Dialog
//         open={Boolean(productToMove)}
//         onOpenChange={(open) => !open && setProductToMove(null)}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>{duplicate ? "Duplicate to Group" : "Change Group"}</DialogTitle>
//             <DialogDescription>
//               {duplicate ? "Copy" : "Move"} the selected products to another group in {selectedOrder.name}.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-2 py-2">
//             {selectedOrder.groups.map((group) => (
//               <Button
//                 key={group.id}
//                 variant={
//                   group.id === selectedGroup.id ? "secondary" : "outline"
//                 }
//                 className="h-11 w-full justify-between"
//                 disabled={group.id === selectedGroup.id}
//                 onClick={() => moveProductToGroup(group.id)}
//               >
//                 <span className="truncate">{group.name}</span>
//                 <span className="rounded-full bg-background/70 px-2 py-0.5 text-xs">
//                   {group.products.length}
//                 </span>
//               </Button>
//             ))}
//           </div>
//           {duplicate && (
//             <div className="space-y-3 border-t pt-3">
//               <Button
//                 type="button"
//                 variant="outline"
//                 className="w-full justify-start"
//                 aria-expanded={newGroupName !== null}
//                 aria-controls="duplicate-create-group"
//                 onClick={() => setNewGroupName((name) => name ?? "")}
//               >
//                 <Plus className="size-4" />
//                 Create group
//               </Button>
//               {newGroupName !== null && (
//                 <form
//                   id="duplicate-create-group"
//                   className="space-y-2"
//                   onSubmit={(event) => {
//                     event.preventDefault();
//                     const name = newGroupName.trim();
//                     if (!name || !productToMove?.length) return;

//                     const group = {
//                       id: crypto.randomUUID(),
//                       name,
//                       products: productToMove.map((product) => ({ ...product })),
//                     };
//                     setQuickOrders((orders) =>
//                       orders.map((order) =>
//                         order.id === selectedOrder.id
//                           ? touchOrder({ ...order, groups: [...order.groups, group] })
//                           : order,
//                       ),
//                     );
//                     setProductToMove(null);
//                     setNewGroupName(null);
//                     setSelection({ group: selectionKey, ids: [] });
//                     toast.success(`Created "${name}" with the selected products.`);
//                   }}
//                 >
//                   <label htmlFor="duplicate-group-name" className="block text-sm font-medium">
//                     Group name
//                   </label>
//                   <Input
//                     id="duplicate-group-name"
//                     autoFocus
//                     value={newGroupName}
//                     onChange={(event) => setNewGroupName(event.target.value)}
//                     placeholder="Enter group name"
//                     required
//                   />
//                   <div className="flex justify-end pt-2">
//                     <Button type="submit" disabled={!newGroupName.trim()}>
//                       Create
//                     </Button>
//                   </div>
//                 </form>
//               )}
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={Boolean(productToDelete)}
//         onOpenChange={(open) => !open && setProductToDelete(null)}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>Delete Product</DialogTitle>
//             <DialogDescription>
//               Remove {productToDelete?.name} from {selectedGroup.name}?
//             </DialogDescription>
//           </DialogHeader>

//           <DialogFooter>
//             <Button variant="outline" onClick={() => setProductToDelete(null)}>
//               Cancel
//             </Button>
//             <Button variant="destructive" onClick={confirmDeleteProduct}>
//               Delete
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={Boolean(productToEditPar)}
//         onOpenChange={(open) => {
//           if (!open) {
//             setProductToEditPar(null);
//             setParDraft("");
//           }
//         }}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>Edit PAR</DialogTitle>
//             <DialogDescription>
//               Update the PAR value for {productToEditPar?.name}.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-2 py-2">
//             <Input
//               type="number"
//               min="0"
//               value={parDraft}
//               onChange={(event) => setParDraft(event.target.value)}
//               placeholder="Enter PAR"
//               aria-label="PAR value"
//             />
//           </div>

//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => {
//                 setProductToEditPar(null);
//                 setParDraft("");
//               }}
//             >
//               Cancel
//             </Button>
//             <Button onClick={saveProductPar}>Save</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }



//changed by Radhika 23/09/2026 --12:02 PM =================================================================================>
// "use client";
// import { useDispatch } from "react-redux";
// import { PutItemSequence, PostCart, DeleteOrderGroupItem, PutOrderGuideQuikorders, Essentialupdate, Notesupdate } from "../../redux/slices/postSlice";
// import { useEffect, useState } from "react";
// import { DndContext, DragOverlay, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
// import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";
// import Link from "next/link";
// import { useTranslations } from "next-intl";
// import { toast } from "sonner";
// import {
//   ArrowUpToLine,
//   ArrowDownToLine,
//   Copy,
//   Folder,
//   GripVertical,
//   ChevronLeft,
//   ChevronDown,
//   LayoutGrid,
//   List,
//   MoveRight,
//   MoreVertical,
//   Package2,
//   Plus,
//   Search,
//   ShoppingBasket,
//   ShoppingCart,
//   StickyNote,
//   Bookmark,
//   Info,
//   Trash2,
//   Loader2,
// } from "lucide-react";

// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuRadioGroup,
//   DropdownMenuRadioItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Input } from "@/components/ui/input";
// import { useCart, useQuickOrders } from "@/app/context/app-context";
// import { ProductDetailsLink } from "@/components/Catalog/ProductDetailsLink";
// import ItemProductImage from "@/components/product-image";
// import { cn } from "@/lib/utils";
// import { useIsMobile } from "@/hooks/use-mobile";
// import { can, canAct, getManageableRoles } from "@/lib/permissions"

// function formatPrice(price, unit) {
//   return `$${Number(price).toFixed(2)} / ${unit}`;
// }

// function touchOrder(order) {
//   return {
//     ...order,
//     updatedAt: new Date().toISOString(),
//   };
// }


// //PRIMARY & SECONDARY GROUP DELETE FUNCTION
// // const deleteOrderGroupItemApiv1_DEL = async (orderGroupItemID) => {
// //   try {
// //     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/${orderGroupItemID}`;

// //     console.log("Delete Order Group items ID:", orderGroupItemID);
// //     console.log("Delete Order Group items URL:", url);

// //     const response = await fetch(url, {
// //       method: "DELETE",
// //       headers: {
// //         Accept: "application/json",
// //         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
// //       },
// //     });

// //     console.log("Delete Order Group items HTTP Status:", response.status);
// //     console.log("Delete Order Group items HTTP OK:", response.ok);

// //     const responseText = await response.text();

// //     console.log("Delete Order Group items Raw Response:", responseText);

// //     let result = null;

// //     try {
// //       result = responseText ? JSON.parse(responseText) : null;
// //     } catch (error) {
// //       console.warn("Response is not JSON:", responseText);
// //     }

// //     console.log("Delete Order Group items Parsed Response:", result);

// //     if (!response.ok) {
// //       throw new Error(
// //         result?.Msg ||
// //           result?.message ||
// //           result?.error ||
// //           `Unable to delete Order Group items. HTTP ${response.status}`,
// //       );
// //     }

// //     if (!result?.success) {
// //       throw new Error(
// //         result?.Msg ||
// //           result?.message ||
// //           result?.error ||
// //           "Failed to delete Order Group items.",
// //       );
// //     }

// //     return result;
// //   } catch (error) {
// //     console.error("Delete Order Group items Error:", error);
// //     throw error;
// //   }
// // };


// //SEONDARY-GROUP_PRODUCT_LIST_CHANGE GROUP

// const changeGroupPUT = async ({
//   itemIds,
//   targetOrderGuideGroupID, // existing group
//   newGroupName,            // OR create a new group
//   modifyBY,
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/move-items`;

//     const requestBody = { itemIds, modifyBY };

//     if (newGroupName) {
//       requestBody.newGroupName = newGroupName;
//     } else {
//       requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID;
//     }

//     console.log("Move Items URL:", url);
//     console.log("Move Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "PUT",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     console.log("Move Items HTTP Status:", response.status);
//     console.log("Move Items HTTP OK:", response.ok);

//     const responseText = await response.text();

//     console.log("Move Items Raw Response:", responseText);

//     let result = null;

//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     console.log("Move Items Parsed Response:", result);

//     // Fail only on an HTTP error or an explicit success:false.
//     // An empty body or a missing "success" field is treated as OK.
//     if (!response.ok || result?.success === false) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to move items. HTTP ${response.status}`,
//       );
//     } // <-- this closing brace was missing

//     return result;
//   } catch (error) {
//     console.error("Move Items Error:", error);
//     throw error;
//   }
// };

// //SECONDARY GROUP_PRODUCT LIST Move to top & Bottom
// const moveTotop = async ({
//   itemIds,
//   position,
//   modifyBY,
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/move-items`;

//     const requestBody = {
//       itemIds,
//       position,
//       modifyBY,
//     };

//     console.log("Move to top Items URL:", url);
//     console.log("Move to top Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "PUT",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     console.log("Move to top Items HTTP Status:", response.status);
//     console.log("Move Items HTTP OK:", response.ok);

//     const responseText = await response.text();

//     console.log("Move to top Items Raw Response:", responseText);

//     let result = null;

//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     console.log("Move to top Items Parsed Response:", result);

//     if (!response.ok) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to Move to top items. HTTP ${response.status}`,
//       );
//     }

//     if (!result?.success) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         "Failed to Move to top items.",
//       );
//     }

//     return result;
//   } catch (error) {
//     console.error("Move to top Items Error:", error);
//     throw error;
//   }
// };

// //Secondary_group_Duplicate items

// const itemsDuplicatePost = async ({
//   itemIds,
//   targetOrderGuideGroupID, // existing group
//   newGroupName,            // OR new group
//   createdBY,
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/duplicate-items`;

//     // Build the body for whichever scenario we're in
//     const requestBody = { itemIds, createdBY };

//     if (newGroupName) {
//       requestBody.newGroupName = newGroupName;                     // create group
//     } else {
//       requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID; // existing group
//     }

//     console.log("Duplicate Items URL:", url);
//     console.log("Duplicate Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "POST",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     const responseText = await response.text();
//     console.log("Duplicate Items Raw Response:", responseText);

//     let result = null;
//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     if (!response.ok) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to duplicate items. HTTP ${response.status}`,
//       );
//     }

//     if (!result?.success) {
//       throw new Error(
//         result?.Msg || result?.message || "Failed to duplicate items.",
//       );
//     }

//     return result; // { success: true, duplicatedCount: 1 }
//   } catch (error) {
//     console.error("Duplicate Items Error:", error);
//     throw error;
//   }
// };


// //SINGLE PAR VALUE UPDATE
// //SECONDARY GROUP_PRODUCT LIST - UPDATE PAR (single item)
// const updateParPUT = async ({ orderGroupItemID, parValue, modifyBY }) => {
//   const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/par/${orderGroupItemID}`;
//   const requestBody = { parValue, modifyBY };

//   console.log("Update PAR URL:", url);
//   console.log("Update PAR Request Body:", requestBody);

//   const response = await fetch(url, {
//     method: "PUT",
//     headers: {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//     },
//     body: JSON.stringify(requestBody),
//   });

//   const responseText = await response.text();
//   console.log("Update PAR Raw Response:", responseText);

//   let result = null;
//   try {
//     result = responseText ? JSON.parse(responseText) : null;
//   } catch (error) {
//     console.warn("Response is not JSON:", responseText);
//   }

//   if (!response.ok) {
//     throw new Error(
//       result?.Msg ||
//       result?.message ||
//       result?.error ||
//       `Unable to update PAR. HTTP ${response.status}`,
//     );
//   }

//   return result; // the updated item
// };




// function ProductImage({ product, listLayout }) {
//   return (
//     <div
//       className={cn(
//         "relative overflow-hidden bg-muted",
//         listLayout
//           ? "size-full"
//           : "aspect-[1.15] sm:aspect-[1.2] xl:aspect-[1.28]",
//       )}
//     >
//       <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,var(--muted),var(--background))] text-primary/70">
//         <Package2 className="size-8 sm:size-10" />
//       </div>
//       <ItemProductImage
//         item={product}
//         className="absolute inset-0 size-full object-cover"
//       />
//     </div>
//   );
// }

// function EmptyProductsCard({ canAddProducts }) {
//   return (
//     <div className="flex min-h-[320px] items-center justify-center">
//       <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
//         <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
//           <ShoppingBasket className="size-8 text-muted-foreground" />
//         </div>

//         <h3 className="text-lg font-semibold">No products yet</h3>

//         <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
//           Add products from the catalog to build this order guide group.
//         </p>

//         {canAddProducts ? (
//           <Button asChild className="mt-5 h-9">
//             <Link href="/catalog">
//               <Plus className="size-4" />
//               Add Products 
//             </Link>
//           </Button>
//         ) : null}
//       </div>
//     </div>
//   );
// }

// function getCartProductId(product) {
//   return String(product.itemNumber || product.sku || product.id).trim();
// }

// function SavedProductCard({
//   product,
//   groupName,
//   isUngrouped,
//   layout,
//   selected,
//   onSelect,
//   cartQuantity,
//   onAddToCart,
//   onIncrement,
//   onDecrement,
//   onChangeGroup,
//   onEditPar,
//   onToggleEssential,
//   onUpdateNote,
//   onRequestDelete,
//   canEdit,
//   canPlaceOrder,
//   isAllView,
// }) {
//   const t = useTranslations("catalog");
//   const [draftQuantity, setDraftQuantity] = useState(1);
//   const isInCart = cartQuantity > 0;
//   const quantity = isInCart ? cartQuantity : draftQuantity;
//   const parValue = product.par;
//   const listLayout = layout === "list";
//   const itemNumber = String(product.itemNumber ?? "").trim() || String(product.sku ?? "").trim();
//   const canDrag = canEdit && listLayout && !isAllView;   // add this
//   const [activeDialog, setActiveDialog] = useState(null);
//   // const [savedNote, setSavedNote] = useState({ text: "", preserve: false });
// const [preserveNote, setPreserveNote] = useState(false); // local only, see note below
// const [isSavingNote, setIsSavingNote] = useState(false);
// const savedNote = { text: product.notes ?? "", preserve: preserveNote };

//   const [noteDraft, setNoteDraft] = useState("");
//   const [preserveNoteDraft, setPreserveNoteDraft] = useState(false);


// // const [isEssential, setIsEssential] = useState(false);
// const isEssential = Boolean(product.essentialItems);
// const [isSavingEssential, setIsSavingEssential] = useState(false);
 
//   const { setNodeRef, setActivatorNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
//     id: product.id,
//     // disabled: !canEdit || !listLayout,
//     disabled: !canDrag,   // CHANGED from: !canEdit || !listLayout
//   });

  


//   const categoryLabel = product.category || product.subcategory;
//   const orderControls = canPlaceOrder ? (
//     <div className="grid w-full grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
//       <div className="grid h-8 grid-cols-3 overflow-hidden rounded-md border bg-background">
//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label={`Decrease ${product.name} quantity`}
//           className="h-full w-full min-w-0 rounded-none"
//           onClick={() => {
//             if (isInCart) {
//               onDecrement(product.id);
//               return;
//             }

//             setDraftQuantity((current) => Math.max(1, current - 1));
//           }}
//         >
//           <span className="grid size-full place-items-center">-</span>
//         </Button>

//         <Input
//           value={quantity}
//           readOnly
//           aria-label={`${product.name} quantity`}
//           className="h-full rounded-none border-0 px-0 text-center text-xs font-normal shadow-none focus-visible:ring-0"
//         />

//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label={`Increase ${product.name} quantity`}
//           className="h-full w-full min-w-0 rounded-none"
//           onClick={() => {
//             if (isInCart) {
//               onIncrement(product.id);
//               return;
//             }

//             setDraftQuantity((current) => current + 1);
//           }}
//         >
//           <span className="grid size-full place-items-center">+</span>
//         </Button>
//       </div>

//       <Button
//         variant={isInCart ? "secondary" : "default"}
//         aria-label={t(isInCart ? "addedToCart" : "addToCart")}
//         className="h-8 min-w-0 rounded-md px-2 text-[0.65rem] font-bold leading-tight lg:text-xs"
//         onClick={() => {
//           if (!isInCart) {
//             onAddToCart(product, draftQuantity);
//           }
//         }}
//       >
//         <ShoppingCart />
//         <span className={cn("min-w-0", !listLayout && "sm:hidden")}>
//           {t(isInCart ? "addedShort" : listLayout ? "addToCart" : "addShort")}
//         </span>
//         {!listLayout && <span className="hidden min-w-0 sm:inline">{t(isInCart ? "addedShort" : "addToCart")}</span>}
//       </Button>
//     </div>
//   ) : null;

//    const [role, setRole] = useState(null)
//     useEffect(() => {
//       setRole(localStorage.getItem("roles"))
//     }, [])

//   const groupBadge = groupName ? (
//     <Badge
//       variant="secondary"
//       title={groupName}
//       className={cn(
//         "max-w-[60%] text-[0.65rem] font-semibold sm:max-w-[45%]",
//         listLayout && isUngrouped
//           ? "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-100"
//           : "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100",
//       )}
//     >
//       <Folder className="shrink-0" data-icon="inline-start" aria-hidden="true" />
//       <span className="truncate">{groupName}</span>
//     </Badge>
//   ) : null;

//   return (
//     <article
//       ref={setNodeRef}
//       style={{ transform: CSS.Transform.toString(transform), transition }}
//       className={cn(
//         "relative min-w-0 overflow-hidden rounded-lg border bg-card text-card-foreground",
//         listLayout && "grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-2 p-2.5 sm:flex sm:gap-3",
//         listLayout && canEdit && "sm:pr-11",
//         isDragging && "opacity-40",
//         listLayout && selected && "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/40",
//       )}
//     >
//       {listLayout && (canEdit || canPlaceOrder) && (
//         <div className="contents sm:flex sm:w-6 sm:shrink-0 sm:flex-col sm:items-center sm:gap-3 sm:py-1">
//           <input
//             type="checkbox"
//             checked={selected}
//             onChange={onSelect}
//             aria-label={`Select ${product.name}`}
//             className="hidden size-4 shrink-0 cursor-pointer accent-blue-600 sm:block"
//           />
//           {/* {listLayout && canEdit && ( */}
//           {canDrag && (
//             <button
//               ref={setActivatorNodeRef}
//               type="button"
//               aria-label={`Drag ${product.name}`}
//               className="grid size-6 shrink-0 touch-none cursor-grab place-items-center rounded text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing max-sm:absolute max-sm:left-3.5 max-sm:top-16 max-sm:z-10 max-sm:bg-background/90"
//               {...attributes}
//               {...listeners}
//             >
//               <GripVertical className="size-4" />
//             </button>
//           )}
//         </div>
//       )}
//       {canEdit ? (
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button
//               variant="outline"
//               size="icon-sm"
//               aria-label={`${product.name} options`}
//               className={cn("absolute right-2 top-2 z-10 text-muted-foreground", listLayout ? "border-0 bg-transparent shadow-none" : "bg-background/95 shadow-sm")}
//             >
//               <MoreVertical />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end" className="w-44">
//             <DropdownMenuItem onSelect={() => onChangeGroup(product)}>
//               <MoveRight className="size-4" />
//               Change Group
//             </DropdownMenuItem>
//             {can(role, "orderGuide.groups") && (
//               <>
//             <DropdownMenuItem onSelect={() => onEditPar(product)}>
//               <Package2 className="size-4" />
//               Edit PAR 
//             </DropdownMenuItem>
//             <DropdownMenuItem
//               variant="destructive"
//               onSelect={() => onRequestDelete(product)}
//             >
//               <Trash2 className="size-4" />
//               Delete
//             </DropdownMenuItem>
//             </>
//             )}
//           </DropdownMenuContent>
//         </DropdownMenu>
//       ) : null}
//       <div
//         className={cn(
//           "relative",
//           listLayout && "w-20 shrink-0 sm:w-12",
//         )}
//       >
//         <ProductDetailsLink
//           productId={itemNumber}
//           aria-label={`View details for ${product.name}`}
//           className={cn(
//             "block overflow-hidden rounded-sm",
//             listLayout ? "h-20 sm:h-12" : "h-full",
//           )}
//         >
//           <ProductImage product={product} listLayout={listLayout} />
//         </ProductDetailsLink>
//         {(canEdit || canPlaceOrder) && (
//           <input
//             type="checkbox"
//             checked={selected}
//             onChange={onSelect}
//             aria-label={`Select ${product.name}`}
//             className={cn("absolute left-1.5 top-1.5 z-10 size-4 cursor-pointer accent-blue-600", listLayout && "sm:hidden")}
//           />
//         )}

//         {!listLayout ? (
//           <div className="pointer-events-none absolute inset-x-2 bottom-2 flex items-end justify-end gap-2">
//             {parValue != null && parValue !== "" ? (
//               <div className="mr-auto truncate rounded-md bg-blue-500/90 px-2 py-1 text-xs font-semibold text-white shadow-sm">
//                 PAR {parValue}
//               </div>
//             ) : null}
//             {groupBadge}
//           </div>
//         ) : null}

//         {parValue != null && parValue !== "" && listLayout ? (
//           <div className="mt-1 rounded-md bg-blue-500/90 px-1 py-0.5 text-center text-[0.6rem] font-semibold text-white shadow-sm">
//             PAR {parValue}
//           </div>
//         ) : null}
//       </div>

//       <div
//         className={cn(
//           "relative space-y-1.5 p-2 lg:space-y-2 ",
//           listLayout && "contents min-w-0 flex-1 self-stretch space-y-0 p-0 sm:grid sm:grid-cols-[minmax(0,1fr)_13rem] sm:items-center sm:gap-4",
//         )}
//       >
//         <div className={cn("min-w-0 space-y-1", listLayout && "flex-1", listLayout && canEdit && "max-sm:pr-8")}>
//           <div className={cn("min-w-0 items-center gap-1.5 sm:flex sm:gap-2", listLayout && "flex")}>
//             <ProductDetailsLink
//               productId={itemNumber}
//               className="block min-w-0 truncate text-xs font-bold hover:text-primary lg:text-sm"
//             >
//               {product.name}
//             </ProductDetailsLink>
//             {listLayout ? groupBadge : null}
//             {listLayout && categoryLabel ? (
//               <Badge
//                 variant="secondary"
//                 className="hidden h-5 max-w-[35%] px-1.5 text-[0.6rem] font-semibold sm:inline-flex"
//               >
//                 <span className="truncate">{categoryLabel}</span>
//               </Badge>
//             ) : null}
//           </div>
//           {listLayout ? (
//             <>
//               {categoryLabel ? (
//                 <Badge
//                   variant="secondary"
//                   className="h-5 max-w-full px-1.5 text-[0.6rem] font-semibold sm:hidden"
//                 >
//                   <span className="truncate">{categoryLabel}</span>
//                 </Badge>
//               ) : null}
//               <p className="flex min-w-0 flex-wrap items-center gap-x-1 text-[0.7rem] font-medium text-muted-foreground lg:text-xs">
//                 <span className="break-all">
//                   {product.sku ? `Item code: ${product.sku}` : "Item code: —"}
//                 </span>
//                 <span className="hidden px-0.5 text-border min-[480px]:inline">|</span>
//                 <span className="whitespace-nowrap">Pack Size: 1 {product.unit}</span>
//               </p>
//             </>
//           ) : (
//             <>
//               <div className="flex items-start justify-between gap-2 text-[0.64rem] font-semibold text-muted-foreground lg:text-xs">
//                 <p className="min-w-0 truncate leading-tight">
//                   {product.subcategory || product.category || product.sku}
//                 </p>
//               </div>
//               <div className="grid gap-0.5 text-[0.6rem] font-medium text-muted-foreground lg:text-[0.7rem]">
//                 <span className="truncate">Pack Size: 1 {product.unit}</span>
//               </div>
//             </>
//           )}

//           <p
//             className={cn(
//               "pt-2 text-[0.95rem] font-bold lg:text-base",
//               listLayout && "text-sm lg:text-sm",
//             )}
//           >
//             {formatPrice(product.price, product.unit)}
//           </p>
//         </div>

//         {canPlaceOrder && (
//           <div className={cn("min-w-0 space-y-4", listLayout && "max-sm:col-span-2")}>
//             {orderControls}
//             <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2">
//               <button
//                 type="button"
//                 className="inline-flex items-center gap-1.5 bg-transparent p-0 text-xs font-normal text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
//                 aria-label={`Note for ${product.name}`}
//                 aria-haspopup="dialog"
//                 onClick={() => {
//                   setNoteDraft(savedNote.text);
//                   setPreserveNoteDraft(savedNote.preserve);
//                   setActiveDialog("note");
//                 }}
//               >
//                 <StickyNote className={cn("size-3.5", savedNote.text && "fill-primary text-primary")} />
//                 Note
//               </button>
//               <button
//                 type="button"
//                 className="inline-flex items-center gap-1.5 bg-transparent p-0 text-xs font-normal text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
//                 aria-label={`Mark ${product.name} as essential`}
//                 aria-haspopup="dialog"
//                 aria-pressed={isEssential}
//                 onClick={() => setActiveDialog("essential")}
//               >
//                 <Bookmark className={cn("size-3.5", isEssential && "fill-primary text-primary")} />
//                 Essential
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//       <Dialog open={activeDialog === "note"} onOpenChange={(open) => !open && setActiveDialog(null)}>
//         <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
//           <DialogHeader className="pr-5">
//             <DialogTitle>Note</DialogTitle>
//             <DialogDescription>This note is for internal reference only.</DialogDescription>
//           </DialogHeader>
//           <form
//             className="space-y-4"
//            onSubmit={async (event) => {
//   event.preventDefault();
//   if (isSavingNote) return;
//   setIsSavingNote(true);
//   const ok = await onUpdateNote?.(product, noteDraft.trim());
//   setIsSavingNote(false);
//   if (ok) {
//     setPreserveNote(preserveNoteDraft);
//     setActiveDialog(null);
//   }
// }}
//           >
//             <div className="space-y-1.5 mb-2">
//               <textarea
//                 aria-label={`Note for ${product.name}`}
//                 aria-describedby={`note-count-${product.id}`}
//                 value={noteDraft}
//                 onChange={(event) => setNoteDraft(event.target.value)}
//                 maxLength={1000}
//                 placeholder="Add a note for this item..."
//                 className="min-h-28 w-full resize-y rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
//               />
//             </div>
//             <div className="flex items-center justify-between gap-2">
//               <label className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[10px] sm:gap-2 sm:text-sm">
//                 <input
//                   type="checkbox"
//                   checked={preserveNoteDraft}
//                   onChange={(event) => setPreserveNoteDraft(event.target.checked)}
//                   className="size-4 shrink-0 accent-primary"
//                 />
//                 Preserve note after order placement
//               </label>
//               <p id={`note-count-${product.id}`} className="shrink-0 whitespace-nowrap text-right text-[10px] tabular-nums text-muted-foreground sm:text-xs">
//                 {noteDraft.length}/1000
//               </p>
//             </div>
//             <DialogFooter className="grid grid-cols-2 sm:flex">
//              {savedNote.text ? (
//   <Button
//     type="button"
//     variant="destructive"
//     disabled={isSavingNote}
//     onClick={async () => {
//       setIsSavingNote(true);
//       const ok = await onUpdateNote?.(product, "");
//       setIsSavingNote(false);
//       if (ok) {
//         setNoteDraft("");
//         setPreserveNoteDraft(false);
//         setPreserveNote(false);
//         setActiveDialog(null);
//       }
//     }}
//   >
//     Remove Note
//   </Button>
// ) : (
//   <Button type="button" variant="outline" onClick={() => setActiveDialog(null)}>
//     Cancel
//   </Button>
// )}
// <Button type="submit" disabled={isSavingNote}>
//   {isSavingNote ? "Saving..." : "Save"}
// </Button>
//             </DialogFooter>
//           </form>
//         </DialogContent>
//       </Dialog>
//       <Dialog open={activeDialog === "essential"} onOpenChange={(open) => !open && setActiveDialog(null)}>
//         <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
//           <div className="grid size-10 place-items-center rounded-full bg-primary/10">
//             <Info className="size-5 text-primary" aria-hidden="true" />
//           </div>
//           <DialogHeader>
//             <DialogTitle>Essential item</DialogTitle>
//             <DialogDescription className="leading-relaxed">
//               We&apos;ll alert you if this item is not in your order at the time of order placement for each fulfillment date.
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter className="grid grid-cols-2 sm:flex">
//             <Button type="button" variant="outline" onClick={() => setActiveDialog(null)}>
//               Cancel
//             </Button>
//             {/* <Button
//               type="button"
//               variant={isEssential ? "destructive" : "default"}
//               onClick={() => {
//                 setIsEssential((current) => !current);
//                 setActiveDialog(null);
//               }}
//             >
//               {isEssential ? "Remove" : "Save"}
//             </Button> */}
//             <Button
//   type="button"
//   variant={isEssential ? "destructive" : "default"}
//   disabled={isSavingEssential}
//   onClick={async () => {
//     setIsSavingEssential(true);
//     const ok = await onToggleEssential?.(product, !isEssential);
//     setIsSavingEssential(false);
//     if (ok) setActiveDialog(null);
//   }}
// >
//   {isEssential ? "Remove" : "Save"}
// </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </article>
//   );
// }

// export function OrderGuideProductsList({
//   selectedOrder,
//   selectedGroup,
//   setQuickOrders,
//   userId,                    // add this
//   onRefresh,
//   onBack,
//   canEdit,
//   canAddProducts,
//   canPlaceOrder,

// }) {

//   const dispatch = useDispatch();
//   const t = useTranslations("orderGuide");
//   const [isUpdatingQuickOrder, setIsUpdatingQuickOrder] = useState(false);
//   const [isReordering, setIsReordering] = useState(false);
//   const [isDeletingProduct, setIsDeletingProduct] = useState(false);
//   const { items, incrementItem, decrementItem, fetchCustomerCart } =
//     useCart();

//   const { quickOrders } = useQuickOrders();
//   const [productToMove, setProductToMove] = useState(null);
//   const [duplicate, setDuplicate] = useState(false);
//   const [activeProductId, setActiveProductId] = useState(null);
//   const [isMoving, setIsMoving] = useState(false);   // add this
//   const [isSavingPar, setIsSavingPar] = useState(false);
//   const sensors = useSensors(
//     useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
//     useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
//   );
//   const [newGroupName, setNewGroupName] = useState(null);
//   const [selection, setSelection] = useState({ group: null, ids: [] });
//   const selectionKey = `${selectedOrder?.id}:${selectedGroup?.id}`;
//   const selectedIds = selection.group === selectionKey ? selection.ids : [];
//   const [productToDelete, setProductToDelete] = useState(null);
//   const [productToEditPar, setProductToEditPar] = useState(null);
//   const [parDraft, setParDraft] = useState("");
//   const [productSearch, setProductSearch] = useState("");
//   const [groupFilter, setGroupFilter] = useState({ orderId: null, value: "all" });
//   const [sortBy, setSortBy] = useState("custom");
//   const isMobile = useIsMobile();
//   const [preferredLayout, setLayout] = useState(null);
//   const layout = preferredLayout ?? (isMobile ? "list" : "list");

//   const allProducts = selectedGroup?.products ?? [];
//   const isAllView = Boolean(selectedGroup?.isAll);
//   const orderGroups = selectedOrder?.groups ?? [];
//   const totalGuideItems = orderGroups.reduce(
//     (total, group) => total + group.products.length,
//     selectedOrder?.ungroupedItems?.length ?? 0,
//   );
//   const groupsByProductId = isAllView
//     ? new Map(orderGroups.flatMap((group) =>
//       group.products.map((product) => [product.id, group]),
//     ))
//     : null;
//   const fallbackGroupName = isAllView ? t("ungrouped") : undefined;
//   const groupOptions = isAllView
//     ? new Map([
//       ["all", t("allGroups")],
//       ...orderGroups.map((group) => [group.id, group.name]),
//       ["ungrouped", fallbackGroupName],
//     ])
//     : null;
//   const activeGroupFilter = groupFilter.orderId === selectedOrder?.id && groupOptions?.has(groupFilter.value)
//     ? groupFilter.value
//     : "all";
//   const isGroupFiltered = activeGroupFilter !== "all";
//   const groupProducts = isGroupFiltered
//     ? allProducts.filter((product) =>
//       (groupsByProductId.get(product.id)?.id ?? "ungrouped") === activeGroupFilter,
//     )
//     : allProducts;
//   const normalizedSearch = productSearch.trim().toLowerCase();
//   const filteredProducts = normalizedSearch
//     ? groupProducts.filter((product) =>
//       [product.name, product.sku, product.category, product.subcategory].some(
//         (value) =>
//           String(value ?? "")
//             .toLowerCase()
//             .includes(normalizedSearch),
//       ),
//     )
//     : groupProducts;
//   const [sortField, sortDirection] = sortBy.split("-");
//   const products = [...filteredProducts].sort((a, b) => {
//     if (sortBy === "custom") return 0;
//     const field = sortField === "code" ? "sku" : "name";
//     const comparison = String(a[field] ?? "").localeCompare(
//       String(b[field] ?? ""),
//       undefined,
//       {
//         numeric: true,
//         sensitivity: "base",
//       },
//     );
//     return sortDirection === "desc" ? -comparison : comparison;
//   });

//   const activeProduct = products.find((product) => product.id === activeProductId);
//   const cartQuantities = new Map(items.map((item) => [String(item.id).trim(), item.quantity]));

//   const selectedProducts = products.filter((product) => selectedIds.includes(product.id));
//   const selectedCount = selectedProducts.length;
//   const allSelectedInCart = selectedCount > 0 && selectedProducts.every(
//     (product) => cartQuantities.get(getCartProductId(product)) > 0,
//   );
//   const allSelected = products.length > 0 && selectedCount === products.length;
//   const isOnDashboard = selectedOrder?.quickOrder === "Y";
//   const dashboardQuickOrderCount = quickOrders.filter(
//     (order) => order.quickOrder === "Y",
//   ).length;

//      const [role, setRole] = useState(null)
//     useEffect(() => {
//       setRole(localStorage.getItem("roles"))
//     }, [])

//   // function toggleDashboardQuickOrder() {
//   //   if (!selectedOrder) return;

//   //   if (isOnDashboard) {
//   //     setDashboardQuickOrderIds((ids) =>
//   //       ids.filter((id) => id !== selectedOrder.id),
//   //     );
//   //     toast.success("Removed from the Quick Order card.");
//   //     return;
//   //   }

//   //   if (dashboardQuickOrderIds.length >= 4) {
//   //     toast.error("You can show only 4 quick orders on the overview.");
//   //     return;
//   //   }

//   //   setDashboardQuickOrderIds((ids) => [...ids, selectedOrder.id]);
//   //   toast.success("Added to the Quick Order card.");
//   // }
//   async function toggleDashboardQuickOrder() {
//     if (!selectedOrder || isUpdatingQuickOrder) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);
//     const orderGuideID = Number(selectedOrder.id);

//     // Removing
//     if (isOnDashboard) {
//       try {
//         setIsUpdatingQuickOrder(true);
//         await dispatch(
//           PutOrderGuideQuikorders({ orderGuideID, quickOrder: "N", modifyBY }),
//         ).unwrap();

//         setQuickOrders((orders) =>
//           orders.map((order) =>
//             order.id === selectedOrder.id ? { ...order, quickOrder: "N" } : order,
//           ),
//         );
//         toast.success("Removed from the Quick Order card.");
//       } catch (error) {
//         console.error("Remove quick order failed:", error);
//         toast.error(error?.Msg || error?.message || "Failed to remove from Quick Order.");
//       } finally {
//         setIsUpdatingQuickOrder(false);
//       }
//       return;
//     }

//     // Adding
//     if (dashboardQuickOrderCount >= 4) {
//       toast.error("You can show only 4 quick orders on the overview.");
//       return;
//     }

//     try {
//       setIsUpdatingQuickOrder(true);
//       await dispatch(
//         PutOrderGuideQuikorders({ orderGuideID, quickOrder: "Y", modifyBY }),
//       ).unwrap();

//       setQuickOrders((orders) =>
//         orders.map((order) =>
//           order.id === selectedOrder.id ? { ...order, quickOrder: "Y" } : order,
//         ),
//       );
//       toast.success("Added to the Quick Order card.");
//     } catch (error) {
//       console.error("Add quick order failed:", error);
//       toast.error(error?.Msg || error?.message || "Failed to add to Quick Order.");
//     } finally {
//       setIsUpdatingQuickOrder(false);
//     }
//   }

//   function reorderProducts(position, draggedId, targetId) {
//     const visibleIds = products.map((product) => product.id);
//     let reorderedIds;
//     if (draggedId != null) {
//       const from = visibleIds.indexOf(draggedId);
//       const to = visibleIds.indexOf(targetId);
//       if (from < 0 || to < 0) return;
//       reorderedIds = arrayMove(visibleIds, from, to);
//     } else {
//       const moving = visibleIds.filter((id) => selectedIds.includes(id));
//       const remaining = visibleIds.filter((id) => !selectedIds.includes(id));
//       reorderedIds = position === "top" ? [...moving, ...remaining] : [...remaining, ...moving];
//     }
//     // Keep filtered-out products in their existing positions.
//     let visibleIndex = 0;
//     const orderedIds = allProducts.map((product) =>
//       visibleIds.includes(product.id) ? reorderedIds[visibleIndex++] : product.id,
//     );
//     const ranks = new Map(orderedIds.map((id, index) => [id, index]));
//     setSortBy("custom");
//     setQuickOrders((orders) => orders.map((order) =>
//       order.id !== selectedOrder.id ? order : touchOrder({
//         ...order,
//         ...(selectedGroup.isAll ? { productOrderIds: orderedIds } : {}),
//         groups: order.groups.map((group) =>
//           !selectedGroup.isAll && group.id !== selectedGroup.id ? group : {
//             ...group,
//             products: [...group.products].sort((a, b) => ranks.get(a.id) - ranks.get(b.id)),
//           },
//         ),
//       }),
//     ));
//   }

//   // function removeFromGroup(productId) {
//   //   if (!selectedOrder || !selectedGroup) return;

//   //   setQuickOrders((orders) =>
//   //     orders.map((order) =>
//   //       order.id === selectedOrder.id
//   //         ? touchOrder({
//   //             ...order,
//   //             groups: order.groups.map((group) =>
//   //               selectedGroup.isAll || group.id === selectedGroup.id
//   //                 ? {
//   //                     ...group,
//   //                     products: group.products.filter(
//   //                       (product) => product.id !== productId,
//   //                     ),
//   //                   }
//   //                 : group,
//   //             ),
//   //           })
//   //         : order,
//   //     ),
//   //   );
//   // }
//   function removeFromGroup(productToRemove) {
//     if (!selectedOrder || !selectedGroup) return;

//     const keepProduct = (product) => product.id !== productToRemove.id;
//     setQuickOrders((orders) =>
//       orders.map((order) => {
//         if (order.id !== selectedOrder.id) return order;

//         const ungroupedItems = order.ungroupedItems?.filter(keepProduct);
//         return touchOrder({
//           ...order,
//           ungroupedItems,
//           ungroupedCount: ungroupedItems?.length ?? order.ungroupedCount,
//           groups: order.groups.map((group) => ({
//             ...group,
//             products: group.products.filter(keepProduct),
//           })),
//         });
//       }),
//     );
//   }

//   function updateProductInGroup(productId, updates) {
//     if (!selectedOrder || !selectedGroup) return;

//     const updateProduct = (product) =>
//       product.id === productId ? { ...product, ...updates } : product;
//     setQuickOrders((orders) =>
//       orders.map((order) =>
//         order.id === selectedOrder.id
//           ? touchOrder({
//             ...order,
//             ungroupedItems: selectedGroup.isAll
//               ? order.ungroupedItems?.map(updateProduct)
//               : order.ungroupedItems,
//             groups: order.groups.map((group) =>
//               selectedGroup.isAll || group.id === selectedGroup.id
//                 ? {
//                   ...group,
//                   products: group.products.map(updateProduct),
//                 }
//                 : group,
//             ),
//           })
//           : order,
//       ),
//     );
//   }
//   //locally happens 
//   // function moveProductToGroup(targetGroupId) {
//   //   if (!selectedOrder || !selectedGroup || !productToMove) return;
//   //   const movingIds = productToMove.map((product) => product.id);
//   //   setQuickOrders((orders) => orders.map((order) => order.id !== selectedOrder.id ? order : touchOrder({
//   //     ...order,
//   //     groups: order.groups.map((group) => {
//   //       if (group.id === targetGroupId) {
//   //         return { ...group, products: [...group.products, ...productToMove
//   //           .filter((product) => !group.products.some((existing) => existing.id === product.id))
//   //           .map((product) => ({ ...product, par: group.par ?? product.par ?? null }))] };
//   //       }
//   //       if (!duplicate && (selectedGroup.isAll || group.id === selectedGroup.id)) {
//   //         return { ...group, products: group.products.filter((product) => !movingIds.includes(product.id)) };
//   //       }
//   //       return group;
//   //     }),
//   //   })));
//   //   setProductToMove(null);
//   //   setSelection({ group: selectionKey, ids: [] });
//   // }

//   //dynamic api calls Change Group
//   // async function moveProductToGroup(targetGroupId) {
//   //   if (!selectedOrder || !selectedGroup || !productToMove) return;

//   //   const movingIds = productToMove.map((product) => product.id);
//   //   // Duplicate -> POST duplicate-items with targetOrderGuideGroupID
//   //   if (duplicate) {
//   //     await handleDuplicate({ targetGroupId });
//   //     return;
//   //   }
//   //   // Call the API only for "Change Group" (not "Duplicate")
//   //   if (!duplicate) {
//   //     if (!userId) {
//   //       toast.error("Unable to identify the logged-in user.");
//   //       return;
//   //     }

//   //     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//   //     try {
//   //       setIsMoving(true);

//   //       await changeGroupPUT({
//   //         itemIds: productToMove.map((product) =>
//   //           Number(product.orderGroupItemID),   // 91, not the SKU "500141"
//   //         ),
//   //         targetOrderGuideGroupID: Number(targetGroupId), // 113
//   //         modifyBY,
//   //       });
//   //     } catch (error) {
//   //       console.error("Move items failed:", error);
//   //       toast.error(error?.message || "Failed to move items.");
//   //       return;                                // keep dialog open, don't touch UI
//   //     } finally {
//   //       setIsMoving(false);
//   //     }
//   //   }

//   //   // API succeeded (or it's a local duplicate) -> update UI
//   //   setQuickOrders((orders) =>
//   //     orders.map((order) =>
//   //       order.id !== selectedOrder.id
//   //         ? order
//   //         : touchOrder({
//   //           ...order,
//   //           groups: order.groups.map((group) => {
//   //             if (group.id === targetGroupId) {
//   //               return {
//   //                 ...group,
//   //                 products: [
//   //                   ...group.products,
//   //                   ...productToMove
//   //                     .filter(
//   //                       (product) =>
//   //                         !group.products.some((e) => e.id === product.id),
//   //                     )
//   //                     .map((product) => ({
//   //                       ...product,
//   //                       orderGuideGroupID: Number(targetGroupId),
//   //                       par: group.par ?? product.par ?? null,
//   //                     })),
//   //                 ],
//   //               };
//   //             }

//   //             if (
//   //               !duplicate &&
//   //               (selectedGroup.isAll || group.id === selectedGroup.id)
//   //             ) {
//   //               return {
//   //                 ...group,
//   //                 products: group.products.filter(
//   //                   (product) => !movingIds.includes(product.id),
//   //                 ),
//   //               };
//   //             }

//   //             return group;
//   //           }),
//   //         }),
//   //     ),
//   //   );

//   //   toast.success(duplicate ? "Products duplicated." : "Products moved.");
//   //   setProductToMove(null);
//   //   setSelection({ group: selectionKey, ids: [] });
//   // }
//   //chnaged by Radhika 29-09-2026 
//   async function moveProductToGroup(targetGroupId) {
//     if (!selectedOrder || !selectedGroup || !productToMove || isMoving) return;

//     // Duplicate -> POST duplicate-items with targetOrderGuideGroupID
//     if (duplicate) {
//       await handleDuplicate({ targetGroupId });
//       return;
//     }

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       const result = await changeGroupPUT({
//         itemIds: productToMove.map((product) => Number(product.orderGroupItemID)),
//         targetOrderGuideGroupID: Number(targetGroupId),
//         modifyBY,
//       });

//       const moved = result?.movedCount ?? 0;
//       const skipped = Array.isArray(result?.alreadyInGroup) ? result.alreadyInGroup : [];

//       // Nothing moved -> keep the dialog open so the user can pick another group
//       if (moved === 0) {
//         if (skipped.length > 0) {
//           toast.warning(
//             skipped.length === 1
//               ? `${formatNames(skipped)} is already in this group.`
//               : `${formatNames(skipped)} are already in this group.`,
//           );
//         } else {
//           toast.error("No items were moved.");
//         }
//         return;
//       }

//       // At least one item moved
//       toast.success(
//         moved === 1 ? "1 item moved." : `${moved} items moved.`,
//         skipped.length > 0
//           ? { description: `Skipped ${formatNames(skipped)} (already in this group).` }
//           : undefined,
//       );

//       onRefresh?.();   // reload so the source and target groups match the server

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Move items failed:", error);
//       toast.error(error?.message || "Failed to move items.");
//     } finally {
//       setIsMoving(false);   // also runs after the early return
//     }
//   }
//   //API FOR MOVE TO TOP & BOTTOM
//   async function handleMovePosition(position) {
//     // position is "top" or "bottom" (lowercase, used by reorderProducts)
//     if (!selectedCount || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       await moveTotop({
//         itemIds: selectedProducts.map((product) =>
//           Number(product.orderGroupItemID),
//         ),
//         position: position === "top" ? "Top" : "Bottom", // API needs "Top" / "Bottom"
//         modifyBY,
//       });
//     } catch (error) {
//       console.error("Move position failed:", error);
//       toast.error(error?.message || "Failed to move items.");
//       return; // don't touch the UI if the API failed
//     } finally {
//       setIsMoving(false);
//     }

//     // API succeeded -> update the UI with your existing local reorder
//     reorderProducts(position);
//     toast.success(position === "top" ? "Moved to top." : "Moved to bottom.");
//   }

//   //duplicate function
//   // async function handleDuplicate({ targetGroupId, newGroupName }) {
//   //   if (!productToMove?.length || isMoving) return;

//   //   if (!userId) {
//   //     toast.error("Unable to identify the logged-in user.");
//   //     return;
//   //   }

//   //   const createdBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//   //   try {
//   //     setIsMoving(true);

//   //     const result = await itemsDuplicatePost({
//   //       itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//   //       targetOrderGuideGroupID: targetGroupId ? Number(targetGroupId) : undefined,
//   //       newGroupName,
//   //       createdBY,
//   //     });

//   //     if (result.duplicatedCount === 0) {
//   //       toast.info("No items were duplicated (they may already exist there).");
//   //     } else {
//   //       toast.success(
//   //         newGroupName
//   //           ? `Created "${newGroupName}" with ${result.duplicatedCount} item(s).`
//   //           : `${result.duplicatedCount} item(s) duplicated.`,
//   //       );
//   //     }

//   //     // Reload from the API (see note below)
//   //     onRefresh?.();

//   //     setProductToMove(null);
//   //     setNewGroupName(null);
//   //     setSelection({ group: selectionKey, ids: [] });
//   //   } catch (error) {
//   //     console.error("Duplicate failed:", error);
//   //     toast.error(error?.message || "Failed to duplicate items.");
//   //   } finally {
//   //     setIsMoving(false);
//   //   }
//   // }

//   function formatNames(names) {
//     const list = names.map((n) => `"${n}"`);
//     if (list.length <= 2) return list.join(" and ");
//     return `${list.slice(0, 2).join(", ")} and ${list.length - 2} more`;
//   }

//   async function handleDuplicate({ targetGroupId, newGroupName }) {
//     if (!productToMove?.length || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const createdBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       const result = await itemsDuplicatePost({
//         itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//         targetOrderGuideGroupID: targetGroupId ? Number(targetGroupId) : undefined,
//         newGroupName,
//         createdBY,
//       });

//       const duplicated = result?.duplicatedCount ?? 0;
//       const skipped = Array.isArray(result?.alreadyInGroup) ? result.alreadyInGroup : [];

//       // Nothing was duplicated -> keep the dialog open so the user can pick another group
//       if (duplicated === 0) {
//         if (skipped.length > 0) {
//           toast.warning(
//             skipped.length === 1
//               ? `${formatNames(skipped)} is already in this group.`
//               : `${formatNames(skipped)} are already in this group.`,
//           );
//         } else {
//           toast.error("No items were duplicated.");
//         }
//         return;
//       }

//       // At least one item was duplicated
//       toast.success(
//         newGroupName
//           ? `Created "${newGroupName}" with ${duplicated} item(s).`
//           : `${duplicated} item(s) duplicated.`,
//         skipped.length > 0
//           ? { description: `Skipped ${formatNames(skipped)} (already in this group).` }
//           : undefined,
//       );

//       onRefresh?.();

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Duplicate failed:", error);
//       toast.error(error?.message || "Failed to duplicate items.");
//     } finally {
//       setIsMoving(false);   // still runs after the early return above
//     }
//   }
//   //Changegroup-- create group
//   async function handleMoveToNewGroup(name) {
//     if (!productToMove?.length || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       // { itemIds, newGroupName, modifyBY }
//       await changeGroupPUT({
//         itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//         newGroupName: name,
//         modifyBY,
//       });

//       toast.success(`Moved to new group "${name}".`);
//       onRefresh?.(); // reload so the new group and its real IDs appear

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Move to new group failed:", error);
//       toast.error(error?.message || "Failed to create group and move items.");
//     } finally {
//       setIsMoving(false);
//     }
//   }

//   // async function confirmDeleteProduct() {
//   //   if (!productToDelete) return;

//   //   try {
//   //     const response = await deleteOrderGroupItemApiv1_DEL(
//   //       productToDelete.orderGroupItemID,
//   //     );

//   //     console.log("Delete Order Group Item Response:", response);
//   //   } catch (error) {
//   //     console.error("Delete Order Group Item Error:", error);
//   //   }

//   //   removeFromGroup(productToDelete.id);
//   //   setProductToDelete(null);
//   // }
//   async function confirmDeleteProduct() {
//     if (!productToDelete || isDeletingProduct) return;

//     setIsDeletingProduct(true);
//     try {
//       await dispatch(
//         DeleteOrderGroupItem(Number(productToDelete.orderGroupItemID)),
//       ).unwrap();

//       // API succeeded -> update the UI
//       removeFromGroup(productToDelete);
//       toast.success("Product deleted successfully");
//       setProductToDelete(null);
//     } catch (error) {
//       console.error("Delete Order Group Item Error:", error);
//       toast.error(
//         typeof error === "string"
//           ? error
//           : error?.Msg || error?.message || "Failed to delete product",
//       );
//       // dialog stays open so the user can retry
//     } finally {
//       setIsDeletingProduct(false);
//     }
//   }

//   async function persistDragReorder(activeId, overId) {
//     if (isAllView) {
//       toast.error("Select a specific group to reorder items.");
//       return;
//     }
//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const visibleIds = products.map((product) => product.id);
//     const from = visibleIds.indexOf(activeId);
//     const to = visibleIds.indexOf(overId);
//     if (from < 0 || to < 0) return;

//     const reorderedVisible = arrayMove(visibleIds, from, to);

//     let visibleIndex = 0;
//     const orderedIds = allProducts.map((product) =>
//       visibleIds.includes(product.id) ? reorderedVisible[visibleIndex++] : product.id,
//     );

//     const idToProduct = new Map(allProducts.map((product) => [product.id, product]));
//     const orderGroupItemIds = orderedIds.map((id) =>
//       Number(idToProduct.get(id)?.orderGroupItemID),
//     );

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);
//     const ranks = new Map(orderedIds.map((id, index) => [id, index]));

//     // Apply the new order to the UI immediately so the drop feels instant,
//     // and keep a snapshot to roll back to if the API call fails.
//     let previousGroupProducts = null;
//     setSortBy("custom");
//     setQuickOrders((orders) =>
//       orders.map((order) => {
//         if (order.id !== selectedOrder.id) return order;
//         return touchOrder({
//           ...order,
//           groups: order.groups.map((group) => {
//             if (group.id !== selectedGroup.id) return group;
//             previousGroupProducts = group.products;
//             return {
//               ...group,
//               products: [...group.products].sort(
//                 (a, b) => ranks.get(a.id) - ranks.get(b.id),
//               ),
//             };
//           }),
//         });
//       }),
//     );

//     setIsReordering(true);
//     try {
//       await dispatch(
//         PutItemSequence({
//           orderGuideGroupID: Number(selectedGroup.id),
//           orderGroupItemIds,
//           modifyBY,
//         }),
//       ).unwrap();

//       toast.success("Order group items updated");
//     } catch (error) {
//       console.error("Reorder items failed:", error);
//       toast.error(error?.Msg || error?.message || "Failed to save the new order.");

//       // API failed -> roll back to the order before the drag
//       if (previousGroupProducts) {
//         setQuickOrders((orders) =>
//           orders.map((order) =>
//             order.id !== selectedOrder.id
//               ? order
//               : touchOrder({
//                 ...order,
//                 groups: order.groups.map((group) =>
//                   group.id !== selectedGroup.id
//                     ? group
//                     : { ...group, products: previousGroupProducts },
//                 ),
//               }),
//           ),
//         );
//       }
//     } finally {
//       setIsReordering(false);
//     }
//   }


//   // async function persistDragReorder(activeId, overId) {
//   //   if (isAllView) {
//   //     toast.error("Select a specific group to reorder items.");
//   //     return;
//   //   }
//   //   if (!userId) {
//   //     toast.error("Unable to identify the logged-in user.");
//   //     return;
//   //   }

//   //   const visibleIds = products.map((product) => product.id);
//   //   const from = visibleIds.indexOf(activeId);
//   //   const to = visibleIds.indexOf(overId);
//   //   if (from < 0 || to < 0) return;

//   //   const reorderedVisible = arrayMove(visibleIds, from, to);

//   //   // Keep filtered-out products in their existing positions, same as reorderProducts
//   //   let visibleIndex = 0;
//   //   const orderedIds = allProducts.map((product) =>
//   //     visibleIds.includes(product.id) ? reorderedVisible[visibleIndex++] : product.id,
//   //   );

//   //   const idToProduct = new Map(allProducts.map((product) => [product.id, product]));
//   //   const orderGroupItemIds = orderedIds.map((id) =>
//   //     Number(idToProduct.get(id)?.orderGroupItemID),
//   //   );

//   //   const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//   //   try {
//   //     setIsReordering(true);

//   //     await dispatch(
//   //       PutItemSequence({
//   //         orderGuideGroupID: Number(selectedGroup.id),
//   //         orderGroupItemIds,
//   //         modifyBY,
//   //       }),
//   //     )
//   //     .unwrap()
//   //       .then(() => {
//   //         toast.success("Order group items updated");
//   //       });
//   //   } catch (error) {
//   //     console.error("Reorder items failed:", error);
//   //     toast.error(error?.Msg || error?.message || "Failed to save the new order.");
//   //     return; // API failed — don't touch the UI, drag snaps back visually next render
//   //   } finally {
//   //     setIsReordering(false);
//   //   }

//   //   // API succeeded -> update the UI
//   //   const ranks = new Map(orderedIds.map((id, index) => [id, index]));
//   //   setSortBy("custom");
//   //   setQuickOrders((orders) =>
//   //     orders.map((order) =>
//   //       order.id !== selectedOrder.id
//   //         ? order
//   //         : touchOrder({
//   //             ...order,
//   //             groups: order.groups.map((group) =>
//   //               group.id !== selectedGroup.id
//   //                 ? group
//   //                 : {
//   //                     ...group,
//   //                     products: [...group.products].sort(
//   //                       (a, b) => ranks.get(a.id) - ranks.get(b.id),
//   //                     ),
//   //                   },
//   //             ),
//   //           }),
//   //     ),
//   //   );
//   // }
//   async function addGuideProductsToCart(products) {
//     // skip items already in the local cart
//     const pending = products.filter((p) => !cartQuantities.get(getCartProductId(p)))
//     const ids = pending.map((p) => Number(p.orderGroupItemID)).filter(Boolean)
//     if (ids.length === 0) return

//     const custNmbr = localStorage.getItem("custnmbr")
//     if (!custNmbr) {
//       toast.error("Unable to identify the customer.")
//       return
//     }

//     try {
//       const result = await dispatch(
//         PostCart({ data: { custNmbr, orderGroupItemIds: ids } })
//       ).unwrap()

//       // Re-fetch from the server so the header badge and cart sidebar
//       // update immediately, instead of waiting for the sidebar to open.
//       await fetchCustomerCart(custNmbr)

//       const skipped = result.skipped?.length ?? 0
//       const added = result.totalAdded ?? result.added?.length ?? 0
//       if (skipped > 0) toast.warning(`${added} added, ${skipped} skipped`)
//       else toast.success(`${added} item(s) added to cart`)
//     } catch (err) {
//       toast.error(typeof err === "string" ? err : err?.Msg || err?.message || "Failed to add to cart")
//     }
//   }

//   function openEditParDialog(product) {
//     setProductToEditPar(product);
//     setParDraft(
//       product.par === null || product.par === undefined
//         ? ""
//         : String(product.par),
//     );
//   }

//   // function saveProductPar() {
//   //   if (!productToEditPar) return;

//   //   const nextPar = parDraft.trim() === "" ? null : Number(parDraft);
//   //   if (nextPar !== null && (!Number.isFinite(nextPar) || nextPar < 0)) return;

//   //   updateProductInGroup(productToEditPar.id, {
//   //     par: nextPar,
//   //   });

//   //   setProductToEditPar(null);
//   //   setParDraft("");
//   // }

//   async function saveProductPar() {
//     if (!productToEditPar || isSavingPar) return;

//     const nextPar = parDraft.trim() === "" ? null : Number(parDraft);
//     if (nextPar !== null && (!Number.isFinite(nextPar) || nextPar < 0)) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     try {
//       setIsSavingPar(true);

//       await updateParPUT({
//         orderGroupItemID: Number(productToEditPar.orderGroupItemID),
//         parValue: nextPar,
//         modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//       });
//     } catch (error) {
//       console.error("Update PAR failed:", error);
//       toast.error(error?.message || "Failed to update PAR.");
//       return; // keep the dialog open, don't touch the UI
//     } finally {
//       setIsSavingPar(false);
//     }

//     // API succeeded -> update the UI
//     updateProductInGroup(productToEditPar.id, { par: nextPar });
//     toast.success("PAR updated.");
//     setProductToEditPar(null);
//     setParDraft("");
//   }

//   async function toggleEssential(product, nextValue) {
//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return false;
//     }

//     try {
//       await dispatch(
//         Essentialupdate({
//           orderGroupItemID: Number(product.orderGroupItemID),
//           essentialItems: nextValue,
//           modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//         }),
//       ).unwrap();

//       // API succeeded -> update the UI
//       updateProductInGroup(product.id, { essentialItems: nextValue });
//       toast.success(nextValue ? "Marked as essential." : "Removed from essentials.");
//       return true;
//     } catch (error) {
//       console.error("Update essential failed:", error);
//       toast.error(error?.message || error?.Msg || "Failed to update essential item.");
//       return false;
//     }
//   }

//     async function updateNote(product, notes) {
//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return false;
//     }

//     try {
//       await dispatch(
//         Notesupdate({
//           orderGroupItemID: Number(product.orderGroupItemID),
//           notes,
//           modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//         }),
//       ).unwrap();

//       // API succeeded -> update the UI
//       updateProductInGroup(product.id, { notes });
//       toast.success(notes ? "Note saved." : "Note removed.");
//       return true;
//     } catch (error) {
//       console.error("Update note failed:", error);
//       toast.error(error?.message || error?.Msg || "Failed to update note.");
//       return false;
//     }
//   }

//   if (!selectedOrder || !selectedGroup) {
//     return (
//       <section className="grid h-full min-h-[420px] place-items-center rounded-lg border bg-card">
//         <p className="text-sm text-muted-foreground">
//           Select or create a group to begin.
//         </p>
//       </section>
//     );
//   }

//   return (
//     <>
//       <section className="flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-lg border bg-card shadow-sm">
//         <div className="flex shrink-0 flex-col gap-2 p-2 sm:flex-row sm:items-start sm:justify-between lg:p-3">
//           <div className="flex min-w-0 gap-2 lg:gap-3">
//             <Button
//               variant="outline"
//               size="icon-sm"
//               className="mt-0.5 shrink-0 lg:hidden"
//               aria-label="Back to order guides"
//               onClick={onBack}
//             >
//               <ChevronLeft />
//             </Button>

//             <div className="min-w-0">
//               <div className="flex min-w-0 items-center gap-2 text-[0.7rem] font-semibold text-muted-foreground lg:text-xs">
//                 <span className="truncate">{selectedOrder.name}</span>
//                 <span>/</span>
//                 <span className="truncate text-foreground">
//                   {selectedGroup.name}
//                 </span>
//               </div>

//               <div className="mt-1 flex min-w-0 items-center gap-2">
//                 <h2 className="truncate text-lg font-bold lg:text-xl">
//                   {selectedGroup.name}
//                 </h2>
//                 <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
//                   {normalizedSearch || isGroupFiltered
//                     ? `${products.length} of ${allProducts.length} items`
//                     : selectedGroup.isAll
//                       ? `${totalGuideItems} items · ${allProducts.length} unique`
//                       : `${allProducts.length} items`}
//                 </Badge>
//               </div>
//             </div>
//           </div>

//           <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto sm:shrink-0 sm:self-center">
//             {canAddProducts && can(role, "orderGuide.products") ? (
//               <Button asChild size="sm" className="h-9 min-w-max grow whitespace-nowrap sm:h-8 sm:grow-0">
//                 <Link
//                   href={
//                     selectedGroup.isAll
//                       ? "/catalog"
//                       : `/catalog?orderGuideId=${encodeURIComponent(selectedOrder.id)}&groupId=${encodeURIComponent(selectedGroup.id)}`
//                   }
//                 >
//                   <Plus className="size-4" />
//                   Add Items
//                 </Link>
//               </Button>
//             ) : null}

//             {canAddProducts ? (
//               <Button
//                 type="button"
//                 variant={isOnDashboard ? "destructive" : "default"}
//                 size="sm"
//                 className="h-9 min-w-max grow whitespace-nowrap sm:h-8 sm:grow-0"
//                 disabled={isUpdatingQuickOrder}
//                 onClick={toggleDashboardQuickOrder}
//               >
//                 {/* {!isOnDashboard ? <Plus className="size-4" /> : null} */}
//                 {isUpdatingQuickOrder ? (
//                   <Loader2 className="size-4 animate-spin" />
//                 ) : !isOnDashboard ? (
//                   <Plus className="size-4" />
//                 ) : null}
//                 {isOnDashboard
//                   ? "Remove from Quick Order"
//                   : "Add to Quick Order"}
//               </Button>
//             ) : null}
//           </div>
//         </div>

//         <div className="flex shrink-0 flex-col gap-2 border-b px-2 pb-2 sm:flex-row sm:items-center lg:px-3 lg:pb-3">
//           <div className="relative min-w-0 sm:flex-1">
//             <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
//             <Input
//               value={productSearch}
//               onChange={(event) => setProductSearch(event.target.value)}
//               placeholder="Search products..."
//               aria-label="Search order guide products"
//               className="h-9 pl-9 text-sm"
//             />
//           </div>

//           <div className="flex min-w-0 items-center gap-1.5 sm:shrink-0 sm:gap-2">
//             {groupOptions ? (
//               <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                   <Button variant="outline" className="h-9 w-36 shrink justify-between max-sm:gap-1 max-sm:px-2 sm:shrink-0">
//                     <span className="sr-only">{t("filterByGroup")}: </span>
//                     <span className="truncate">{groupOptions.get(activeGroupFilter)}</span>
//                     <ChevronDown className="size-3.5 sm:size-4" />
//                   </Button>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent align="start" className="w-58">
//                   <DropdownMenuRadioGroup
//                     value={activeGroupFilter}
//                     onValueChange={(value) => setGroupFilter({ orderId: selectedOrder.id, value })}
//                   >
//                     {[...groupOptions].map(([value, label]) => (
//                       <DropdownMenuRadioItem key={value} value={value}>
//                         <span className="truncate">{label}</span>
//                       </DropdownMenuRadioItem>
//                     ))}
//                   </DropdownMenuRadioGroup>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             ) : null}

//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="outline" className="h-9 whitespace-nowrap max-sm:px-2">
//                   Sort by <ChevronDown className="size-4" />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end" className="w-58">
//                 <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
//                   <DropdownMenuRadioItem value="custom">Custom order</DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="name-asc">
//                     Item name A-Z
//                   </DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="name-desc">
//                     Item name Z-A
//                   </DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="code-asc">
//                     Item code (Low to high)
//                   </DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="code-desc">
//                     Item code (High to low)
//                   </DropdownMenuRadioItem>
//                 </DropdownMenuRadioGroup>
//               </DropdownMenuContent>
//             </DropdownMenu>

//             <div
//               role="group"
//               aria-label="Product layout"
//               className="ml-auto flex shrink-0 items-center rounded-lg border bg-muted/40 p-1 sm:ml-0"
//             >
//               <Button
//                 variant={layout === "list" ? "default" : "ghost"}
//                 size="icon-sm"
//                 className={
//                   layout === "list" ? "shadow-sm" : "text-muted-foreground"
//                 }
//                 aria-label="List layout"
//                 title="List layout"
//                 aria-pressed={layout === "list"}
//                 onClick={() => setLayout("list")}
//               >
//                 <List className="size-4" />
//               </Button>
//               <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />
//               <Button
//                 variant={layout === "card" ? "default" : "ghost"}
//                 size="icon-sm"
//                 className={
//                   layout === "card" ? "shadow-sm" : "text-muted-foreground"
//                 }
//                 aria-label="Card layout"
//                 title="Card layout"
//                 aria-pressed={layout === "card"}
//                 onClick={() => setLayout("card")}
//               >
//                 <LayoutGrid className="size-4" />
//               </Button>
//             </div>
//           </div>
//         </div>

//         {products.length > 0 && (canEdit || canPlaceOrder) && (
//           <div className="mx-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-blue-50 p-2 lg:mx-3 dark:bg-blue-950/40 mt-2">
//             <label className="flex shrink-0 cursor-pointer items-center gap-2 text-[10px] font-medium sm:text-xs">
//               <input type="checkbox" checked={allSelected}
//                 ref={(node) => { if (node) node.indeterminate = selectedCount > 0 && !allSelected; }}
//                 onChange={() => setSelection({ group: selectionKey, ids: allSelected ? [] : products.map((product) => product.id) })}
//                 aria-label="Select all products" className="size-4 accent-blue-600" />
//               {selectedCount ? `${selectedCount} selected` : "Select all"}
//             </label>
//             <div className="ml-auto flex items-center gap-1.5 lg:flex-wrap lg:gap-2">
//               {canEdit && (
//                 <div className="hidden flex-wrap gap-2 lg:flex">
//                   {can(role, "orderGuide.groupMove") && (
//                     <>
//                   {!isAllView && (
//                     <>
//                       <Button variant="outline" size="sm"
//                         disabled={!selectedCount || isMoving}
//                         title={isAllView ? "Select a group to reorder items" : undefined}
//                         onClick={() => handleMovePosition("top")}>
//                         <ArrowUpToLine />Move to Top
//                       </Button>
//                       <Button variant="outline" size="sm"
//                         disabled={!selectedCount || isMoving}
//                         title={isAllView ? "Select a group to reorder items" : undefined}
//                         onClick={() => handleMovePosition("bottom")}>
//                         <ArrowDownToLine />Move to Bottom
//                       </Button>
//                     </>
//                   )}
//                   </>
//                 )}
//                   {/* <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("top")}><ArrowUpToLine />Move to Top</Button>
//                 <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("bottom")}><ArrowDownToLine />Move to Bottom</Button> */}
//                   <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => { setDuplicate(false); setNewGroupName(null); setProductToMove(selectedProducts); }}><Folder />Change Group</Button>
//                    {can(role, "orderGuide.groupMove") && (
//                   <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => { setDuplicate(true); setNewGroupName(null); setProductToMove(selectedProducts); }}><Copy />Duplicate</Button>
//                    )}
//                 </div>
//               )}
//               {canPlaceOrder && (
//                 <Button size="sm"
//                   variant={allSelectedInCart ? "secondary" : "default"}
//                   className="h-8 gap-1 px-2 text-[10px] sm:gap-2 sm:px-3 sm:text-xs"
//                   disabled={!selectedCount}
//                   onClick={() => addGuideProductsToCart(selectedProducts)}
//                 // onClick={() => {
//                 //   selectedProducts.forEach((product) => { if (!cartQuantities.get(product.id)) addItem(product, 1); });
//                 // }}

//                 ><ShoppingCart /><span className="lg:hidden">{allSelectedInCart ? "Added" : "Add to Cart"}</span><span className="hidden lg:inline">{allSelectedInCart ? "Added" : selectedCount ? `Add ${selectedCount} to Cart` : "Add to Cart"}</span></Button>
//               )}

//               {canEdit && (
//                 <DropdownMenu>
//                   <DropdownMenuTrigger asChild>
//                     <Button size="sm" className="h-8 gap-1 px-2 text-[10px] sm:text-xs lg:hidden" disabled={!selectedCount}>
//                       Actions <ChevronDown className="size-3" />
//                     </Button>
//                   </DropdownMenuTrigger>

//                   <DropdownMenuContent align="end" className="w-44 lg:hidden">
//                     {!isAllView && (
//                       <>
//                         <DropdownMenuItem disabled={isMoving} onSelect={() => handleMovePosition("top")}>
//                           <ArrowUpToLine />Move to Top
//                         </DropdownMenuItem>
//                         <DropdownMenuItem disabled={isMoving} onSelect={() => handleMovePosition("bottom")}>
//                           <ArrowDownToLine />Move to Bottom
//                         </DropdownMenuItem>
//                       </>
//                     )}
//                     {/* <DropdownMenuItem onSelect={() => reorderProducts("top")}>
//                     <ArrowUpToLine />Move to Top
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onSelect={() => reorderProducts("bottom")}>
//                     <ArrowDownToLine />Move to Bottom
//                   </DropdownMenuItem> */}
//                     <DropdownMenuItem onSelect={() => { setDuplicate(false); setNewGroupName(null); setProductToMove(selectedProducts); }}>
//                       <Folder />Change Group
//                     </DropdownMenuItem>
//                     <DropdownMenuItem onSelect={() => { setDuplicate(true); setNewGroupName(null); setProductToMove(selectedProducts); }}>
//                       <Copy />Duplicate
//                     </DropdownMenuItem>
//                   </DropdownMenuContent>
//                 </DropdownMenu>
//               )}
//             </div>
//           </div>
//         )}

//         <div className="min-h-0 flex-1 p-2 lg:p-3">
//           {allProducts.length === 0 ? (
//             <EmptyProductsCard canAddProducts={canAddProducts} />
//           ) : products.length === 0 ? (
//             <div className="grid min-h-[240px] place-items-center text-sm text-muted-foreground">
//               {isGroupFiltered ? "No products match your filters." : "No products match your search."}
//             </div>
//           ) : (
//             <DndContext
//               sensors={sensors}
//               collisionDetection={closestCenter}
//               onDragStart={({ active }) => setActiveProductId(active.id)}
//               // onDragCancel={() => setActiveProductId(null)}
//               // onDragEnd={({ active, over }) => {
//               //   setActiveProductId(null);
//               //   if (canEdit && layout === "list" && over && active.id !== over.id) {
//               //     reorderProducts(null, active.id, over.id);
//               //   }
//               // }}
//               onDragCancel={() => {
//                 setActiveProductId(null);
//                 document.activeElement?.blur();
//               }}
//               onDragEnd={({ active, over }) => {
//                 setActiveProductId(null);
//                 document.activeElement?.blur();
//                 if (canEdit && layout === "list" && !isAllView && over && active.id !== over.id) {
//                   persistDragReorder(active.id, over.id);
//                 }
//               }}
//             >
//               <SortableContext items={products.map((product) => product.id)} strategy={verticalListSortingStrategy}>
//                 <div className="no-scrollbar h-full overflow-y-auto">
//                   <div
//                     className={cn(
//                       "grid gap-2 sm:gap-3",
//                       layout === "list"
//                         ? "grid-cols-1"
//                         : "grid-cols-1 min-[460px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
//                     )}
//                   >
//                     {products.map((product) => (
//                       <SavedProductCard
//                         key={product.id}
//                         product={product}
//                         groupName={groupsByProductId?.get(product.id)?.name ?? fallbackGroupName}
//                         isUngrouped={isAllView && !groupsByProductId.has(product.id)}
//                         layout={layout}
//                         selected={selectedIds.includes(product.id)}
//                         onSelect={() => setSelection({ group: selectionKey, ids: selectedIds.includes(product.id) ? selectedIds.filter((id) => id !== product.id) : [...selectedIds, product.id] })}
//                         cartQuantity={cartQuantities.get(getCartProductId(product)) ?? 0}
//                         // onAddToCart={addItem}
//                         onAddToCart={(product) => addGuideProductsToCart([product])}
//                         onIncrement={() => incrementItem(getCartProductId(product))}
//                         onDecrement={() => decrementItem(getCartProductId(product))}
//                         onChangeGroup={(product) => { setDuplicate(false); setNewGroupName(null); setProductToMove([product]); }}
//                         onEditPar={openEditParDialog}
//                         onToggleEssential={toggleEssential}
//                         onUpdateNote={updateNote}
//                         onRequestDelete={setProductToDelete}
//                         canEdit={canEdit}
//                         canPlaceOrder={canPlaceOrder}
//                         isAllView={isAllView}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </SortableContext>
//               <DragOverlay>
//                 {activeProduct ? (
//                   <div className="flex items-center gap-3 rounded-lg border border-primary/80 bg-background/95 p-3 shadow-2xl">
//                     <GripVertical className="size-4 text-primary" />
//                     <div className="size-12 shrink-0 overflow-hidden rounded">
//                       <ProductImage product={activeProduct} listLayout />
//                     </div>
//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-semibold">{activeProduct.name}</p>
//                       <p className="text-sm text-muted-foreground">{formatPrice(activeProduct.price, activeProduct.unit)}</p>
//                     </div>
//                   </div>
//                 ) : null}
//               </DragOverlay>
//             </DndContext>
//           )}
//         </div>
//       </section>

//       <Dialog
//         open={Boolean(productToMove)}
//         // onOpenChange={(open) => !open && setProductToMove(null)}
//         onOpenChange={(open) => {
//           if (!open) {
//             setProductToMove(null);
//             setNewGroupName(null); // reset the create form when closing
//           }
//         }}

//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>{duplicate ? "Duplicate to Group" : "Change Group"}</DialogTitle>
//             <DialogDescription>
//               {duplicate ? "Copy" : "Move"} the selected products to another group in {selectedOrder.name}.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-2 py-2">
//             {selectedOrder.groups.map((group) => (
//               <Button
//                 key={group.id}
//                 variant={
//                   group.id === selectedGroup.id ? "secondary" : "outline"
//                 }
//                 className="h-11 w-full justify-between"
//                 disabled={group.id === selectedGroup.id || isMoving}
//                 onClick={() => moveProductToGroup(group.id)}
//               >
//                 <span className="truncate">{group.name}</span>
//                 <span className="rounded-full bg-background/70 px-2 py-0.5 text-xs">
//                   {group.products.length}
//                 </span>
//               </Button>
//             ))}
//           </div>
//           {/* {duplicate && ( */}
//           <div className="space-y-3 border-t pt-3">
//             <Button
//               type="button"
//               variant="outline"
//               className="w-full justify-start"
//               aria-expanded={newGroupName !== null}
//               aria-controls="duplicate-create-group"
//               disabled={isMoving}
//               onClick={() => setNewGroupName((name) => name ?? "")}
//             >
//               <Plus className="size-4" />
//               Create group
//             </Button>
//             {newGroupName !== null && (

//               // <form
//               //   id="duplicate-create-group"
//               //   className="space-y-2"
//               //   onSubmit={(event) => {
//               //     event.preventDefault();
//               //     const name = newGroupName.trim();
//               //     if (!name || !productToMove?.length) return;

//               //     const group = {
//               //       id: crypto.randomUUID(),
//               //       name,
//               //       products: productToMove.map((product) => ({ ...product })),
//               //     };
//               //     setQuickOrders((orders) =>
//               //       orders.map((order) =>
//               //         order.id === selectedOrder.id
//               //           ? touchOrder({ ...order, groups: [...order.groups, group] })
//               //           : order,
//               //       ),
//               //     );
//               //     setProductToMove(null);
//               //     setNewGroupName(null);
//               //     setSelection({ group: selectionKey, ids: [] });
//               //     toast.success(`Created "${name}" with the selected products.`);
//               //   }}
//               // >
//               <form
//                 id="dialog-create-group"
//                 className="space-y-2"
//                 onSubmit={(event) => {
//                   event.preventDefault();
//                   const name = newGroupName.trim();
//                   if (!name) return;

//                   if (duplicate) {
//                     handleDuplicate({ newGroupName: name });
//                   } else {
//                     handleMoveToNewGroup(name);
//                   }
//                 }}
//               >
//                 <label htmlFor="duplicate-group-name" className="block text-sm font-medium">
//                   Group name
//                 </label>
//                 <Input
//                   id="duplicate-group-name"
//                   autoFocus
//                   value={newGroupName}
//                   onChange={(event) => setNewGroupName(event.target.value)}
//                   placeholder="Enter group name"
//                   required
//                 />
//                 <div className="flex justify-end pt-2">
//                   <Button type="submit" disabled={!newGroupName.trim() || isMoving}>
//                     Create
//                   </Button>
//                 </div>
//               </form>
//             )}
//           </div>
//           {/* // )} */}
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={Boolean(productToDelete)}
//         onOpenChange={(open) => !open && !isDeletingProduct && setProductToDelete(null)}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>Delete Product</DialogTitle>
//             <DialogDescription>
//               Remove {productToDelete?.name} from {selectedGroup.name}?
//             </DialogDescription>
//           </DialogHeader>

//           <DialogFooter>
//             <Button variant="outline" onClick={() => setProductToDelete(null)}>
//               Cancel
//             </Button>
//             {/* <Button variant="destructive" onClick={confirmDeleteProduct}>
//               Delete
//             </Button> */}
//             <Button
//               variant="destructive"
//               onClick={confirmDeleteProduct}
//               disabled={isDeletingProduct}
//             >
//               {isDeletingProduct && <Loader2 className="size-4 animate-spin" />}
//               {isDeletingProduct ? "Deleting..." : "Delete"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={Boolean(productToEditPar)}
//         onOpenChange={(open) => {
//           if (!open) {
//             setProductToEditPar(null);
//             setParDraft("");
//           }
//         }}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>Edit PAR</DialogTitle>
//             <DialogDescription>
//               Update the PAR value for {productToEditPar?.name}.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-2 py-2">
//             <Input
//               type="number"
//               min="0"
//               value={parDraft}
//               onChange={(event) => setParDraft(event.target.value)}
//               placeholder="Enter PAR"
//               aria-label="PAR value"
//             />
//           </div>

//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => {
//                 setProductToEditPar(null);
//                 setParDraft("");
//               }}
//             >
//               Cancel
//             </Button>
//             <Button onClick={saveProductPar} disabled={isSavingPar}>Save</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }


// Radhika changed 08-12-2026 
// "use client";
// import { useDispatch } from "react-redux";
// import { PutItemSequence, PostCart, DeleteOrderGroupItem, PutOrderGuideQuikorders, Essentialupdate, Notesupdate } from "../../redux/slices/postSlice";
// import { useEffect, useState } from "react";
// import { DndContext, DragOverlay, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
// import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";
// import Link from "next/link";
// import { useTranslations } from "next-intl";
// import { toast } from "sonner";
// import {
//   ArrowUpToLine,
//   ArrowDownToLine,
//   Copy,
//   Folder,
//   GripVertical,
//   ChevronLeft,
//   ChevronDown,
//   LayoutGrid,
//   List,
//   MoveRight,
//   MoreVertical,
//   Package2,
//   Plus,
//   Search,
//   ShoppingBasket,
//   ShoppingCart,
//   StickyNote,
//   Bookmark,
//   Info,
//   Trash2,
//   Loader2,
// } from "lucide-react";

// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuRadioGroup,
//   DropdownMenuRadioItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Input } from "@/components/ui/input";
// import { useCart, useQuickOrders } from "@/app/context/app-context";
// import { ProductDetailsLink } from "@/components/Catalog/ProductDetailsLink";
// import ItemProductImage from "@/components/product-image";
// import { cn } from "@/lib/utils";
// import { useIsMobile } from "@/hooks/use-mobile";
// import { can, canAct, getManageableRoles } from "@/lib/permissions"

// function formatPrice(price, unit) {
//   return `$${Number(price).toFixed(2)} / ${unit}`;
// }

// function touchOrder(order) {
//   return {
//     ...order,
//     updatedAt: new Date().toISOString(),
//   };
// }


// //PRIMARY & SECONDARY GROUP DELETE FUNCTION
// // const deleteOrderGroupItemApiv1_DEL = async (orderGroupItemID) => {
// //   try {
// //     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/${orderGroupItemID}`;

// //     console.log("Delete Order Group items ID:", orderGroupItemID);
// //     console.log("Delete Order Group items URL:", url);

// //     const response = await fetch(url, {
// //       method: "DELETE",
// //       headers: {
// //         Accept: "application/json",
// //         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
// //       },
// //     });

// //     console.log("Delete Order Group items HTTP Status:", response.status);
// //     console.log("Delete Order Group items HTTP OK:", response.ok);

// //     const responseText = await response.text();

// //     console.log("Delete Order Group items Raw Response:", responseText);

// //     let result = null;

// //     try {
// //       result = responseText ? JSON.parse(responseText) : null;
// //     } catch (error) {
// //       console.warn("Response is not JSON:", responseText);
// //     }

// //     console.log("Delete Order Group items Parsed Response:", result);

// //     if (!response.ok) {
// //       throw new Error(
// //         result?.Msg ||
// //           result?.message ||
// //           result?.error ||
// //           `Unable to delete Order Group items. HTTP ${response.status}`,
// //       );
// //     }

// //     if (!result?.success) {
// //       throw new Error(
// //         result?.Msg ||
// //           result?.message ||
// //           result?.error ||
// //           "Failed to delete Order Group items.",
// //       );
// //     }

// //     return result;
// //   } catch (error) {
// //     console.error("Delete Order Group items Error:", error);
// //     throw error;
// //   }
// // };


// //SEONDARY-GROUP_PRODUCT_LIST_CHANGE GROUP

// const changeGroupPUT = async ({
//   itemIds,
//   targetOrderGuideGroupID, // existing group
//   newGroupName,            // OR create a new group
//   modifyBY,
//   toGuideLevel
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/move-items`;

//     const requestBody = { itemIds, modifyBY, toGuideLevel };

//     if (newGroupName) {
//       requestBody.newGroupName = newGroupName;
//     } else {
//       requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID;
//     }

//     console.log("Move Items URL:", url);
//     console.log("Move Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "PUT",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     console.log("Move Items HTTP Status:", response.status);
//     console.log("Move Items HTTP OK:", response.ok);

//     const responseText = await response.text();

//     console.log("Move Items Raw Response:", responseText);

//     let result = null;

//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     console.log("Move Items Parsed Response:", result);

//     // Fail only on an HTTP error or an explicit success:false.
//     // An empty body or a missing "success" field is treated as OK.
//     if (!response.ok || result?.success === false) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to move items. HTTP ${response.status}`,
//       );
//     } // <-- this closing brace was missing

//     return result;
//   } catch (error) {
//     console.error("Move Items Error:", error);
//     throw error;
//   }
// };

// //SECONDARY GROUP_PRODUCT LIST Move to top & Bottom
// const moveTotop = async ({
//   itemIds,
//   position,
//   modifyBY,
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/move-items`;

//     const requestBody = {
//       itemIds,
//       position,
//       modifyBY,
//     };

//     console.log("Move to top Items URL:", url);
//     console.log("Move to top Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "PUT",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     console.log("Move to top Items HTTP Status:", response.status);
//     console.log("Move Items HTTP OK:", response.ok);

//     const responseText = await response.text();

//     console.log("Move to top Items Raw Response:", responseText);

//     let result = null;

//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     console.log("Move to top Items Parsed Response:", result);

//     if (!response.ok) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to Move to top items. HTTP ${response.status}`,
//       );
//     }

//     if (!result?.success) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         "Failed to Move to top items.",
//       );
//     }

//     return result;
//   } catch (error) {
//     console.error("Move to top Items Error:", error);
//     throw error;
//   }
// };

// //Secondary_group_Duplicate items

// const itemsDuplicatePost = async ({
//   itemIds,
//   targetOrderGuideGroupID, // existing group
//   newGroupName,            // OR new group
//   createdBY,
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/duplicate-items`;

//     // Build the body for whichever scenario we're in
//     const requestBody = { itemIds, createdBY };

//     if (newGroupName) {
//       requestBody.newGroupName = newGroupName;                     // create group
//     } else {
//       requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID; // existing group
//     }

//     console.log("Duplicate Items URL:", url);
//     console.log("Duplicate Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "POST",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     const responseText = await response.text();
//     console.log("Duplicate Items Raw Response:", responseText);

//     let result = null;
//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     if (!response.ok) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to duplicate items. HTTP ${response.status}`,
//       );
//     }

//     if (!result?.success) {
//       throw new Error(
//         result?.Msg || result?.message || "Failed to duplicate items.",
//       );
//     }

//     return result; // { success: true, duplicatedCount: 1 }
//   } catch (error) {
//     console.error("Duplicate Items Error:", error);
//     throw error;
//   }
// };


// //SINGLE PAR VALUE UPDATE
// //SECONDARY GROUP_PRODUCT LIST - UPDATE PAR (single item)
// const updateParPUT = async ({ orderGroupItemID, parValue, modifyBY }) => {
//   const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/par/${orderGroupItemID}`;
//   const requestBody = { parValue, modifyBY };

//   console.log("Update PAR URL:", url);
//   console.log("Update PAR Request Body:", requestBody);

//   const response = await fetch(url, {
//     method: "PUT",
//     headers: {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//     },
//     body: JSON.stringify(requestBody),
//   });

//   const responseText = await response.text();
//   console.log("Update PAR Raw Response:", responseText);

//   let result = null;
//   try {
//     result = responseText ? JSON.parse(responseText) : null;
//   } catch (error) {
//     console.warn("Response is not JSON:", responseText);
//   }

//   if (!response.ok) {
//     throw new Error(
//       result?.Msg ||
//       result?.message ||
//       result?.error ||
//       `Unable to update PAR. HTTP ${response.status}`,
//     );
//   }

//   return result; // the updated item
// };




// function ProductImage({ product, listLayout }) {
//   return (
//     <div
//       className={cn(
//         "relative overflow-hidden bg-muted",
//         listLayout
//           ? "size-full"
//           : "aspect-[1.15] sm:aspect-[1.2] xl:aspect-[1.28]",
//       )}
//     >
//       <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,var(--muted),var(--background))] text-primary/70">
//         <Package2 className="size-8 sm:size-10" />
//       </div>
//       <ItemProductImage
//         item={product}
//         className="absolute inset-0 size-full object-cover"
//       />
//     </div>
//   );
// }

// function EmptyProductsCard({ canAddProducts }) {
//   return (
//     <div className="flex min-h-[320px] items-center justify-center">
//       <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
//         <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
//           <ShoppingBasket className="size-8 text-muted-foreground" />
//         </div>

//         <h3 className="text-lg font-semibold">No products yet</h3>

//         <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
//           Add products from the catalog to build this order guide group.
//         </p>

//         {canAddProducts ? (
//           <Button asChild className="mt-5 h-9">
//             <Link href="/catalog">
//               <Plus className="size-4" />
//               Add Products 
//             </Link>
//           </Button>
//         ) : null}
//       </div>
//     </div>
//   );
// }

// function getCartProductId(product) {
//   return String(product.itemNumber || product.sku || product.id).trim();
// }

// function SavedProductCard({
//   product,
//   groupName,
//   isUngrouped,
//   layout,
//   selected,
//   onSelect,
//   cartQuantity,
//   onAddToCart,
//   onIncrement,
//   onDecrement,
//   onChangeGroup,
//   onEditPar,
//   onToggleEssential,
//   onUpdateNote,
//   onRequestDelete,
//   canEdit,
//   canPlaceOrder,
//   isAllView,
// }) {
//   const t = useTranslations("catalog");
//   const [draftQuantity, setDraftQuantity] = useState(1);
//   const isInCart = cartQuantity > 0;
//   const quantity = isInCart ? cartQuantity : draftQuantity;
//   const parValue = product.par;
//   const listLayout = layout === "list";
//   const itemNumber = String(product.itemNumber ?? "").trim() || String(product.sku ?? "").trim();
//   const canDrag = canEdit && listLayout && !isAllView;   // add this
//   const [activeDialog, setActiveDialog] = useState(null);
//   // const [savedNote, setSavedNote] = useState({ text: "", preserve: false });
// const [preserveNote, setPreserveNote] = useState(false); // local only, see note below
// const [isSavingNote, setIsSavingNote] = useState(false);
// const savedNote = { text: product.notes ?? "", preserve: preserveNote };

//   const [noteDraft, setNoteDraft] = useState("");
//   const [preserveNoteDraft, setPreserveNoteDraft] = useState(false);


// // const [isEssential, setIsEssential] = useState(false);
// const isEssential = Boolean(product.essentialItems);
// const [isSavingEssential, setIsSavingEssential] = useState(false);
 
//   const { setNodeRef, setActivatorNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
//     id: product.id,
//     // disabled: !canEdit || !listLayout,
//     disabled: !canDrag,   // CHANGED from: !canEdit || !listLayout
//   });

  


//   const categoryLabel = product.category || product.subcategory;
//   const orderControls = canPlaceOrder ? (
//     <div className="grid w-full grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
//       <div className="grid h-8 grid-cols-3 overflow-hidden rounded-md border bg-background">
//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label={`Decrease ${product.name} quantity`}
//           className="h-full w-full min-w-0 rounded-none"
//           onClick={() => {
//             if (isInCart) {
//               onDecrement(product.id);
//               return;
//             }

//             setDraftQuantity((current) => Math.max(1, current - 1));
//           }}
//         >
//           <span className="grid size-full place-items-center">-</span>
//         </Button>

//         <Input
//           value={quantity}
//           readOnly
//           aria-label={`${product.name} quantity`}
//           className="h-full rounded-none border-0 px-0 text-center text-xs font-normal shadow-none focus-visible:ring-0"
//         />

//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label={`Increase ${product.name} quantity`}
//           className="h-full w-full min-w-0 rounded-none"
//           onClick={() => {
//             if (isInCart) {
//               onIncrement(product.id);
//               return;
//             }

//             setDraftQuantity((current) => current + 1);
//           }}
//         >
//           <span className="grid size-full place-items-center">+</span>
//         </Button>
//       </div>

//       <Button
//         variant={isInCart ? "secondary" : "default"}
//         aria-label={t(isInCart ? "addedToCart" : "addToCart")}
//         className="h-8 min-w-0 rounded-md px-2 text-[0.65rem] font-bold leading-tight lg:text-xs"
//         onClick={() => {
//           if (!isInCart) {
//             onAddToCart(product, draftQuantity);
//           }
//         }}
//       >
//         <ShoppingCart />
//         <span className={cn("min-w-0", !listLayout && "sm:hidden")}>
//           {t(isInCart ? "addedShort" : listLayout ? "addToCart" : "addShort")}
//         </span>
//         {!listLayout && <span className="hidden min-w-0 sm:inline">{t(isInCart ? "addedShort" : "addToCart")}</span>}
//       </Button>
//     </div>
//   ) : null;

//    const [role, setRole] = useState(null)
//     useEffect(() => {
//       setRole(localStorage.getItem("roles"))
//     }, [])

//   const groupBadge = groupName ? (
//     <Badge
//       variant="secondary"
//       title={groupName}
//       className={cn(
//         "max-w-[60%] text-[0.65rem] font-semibold sm:max-w-[45%]",
//         listLayout && isUngrouped
//           ? "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-100"
//           : "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100",
//       )}
//     >
//       <Folder className="shrink-0" data-icon="inline-start" aria-hidden="true" />
//       <span className="truncate">{groupName}</span>
//     </Badge>
//   ) : null;

//   return (
//     <article
//       ref={setNodeRef}
//       style={{ transform: CSS.Transform.toString(transform), transition }}
//       className={cn(
//         "relative min-w-0 overflow-hidden rounded-lg border bg-card text-card-foreground",
//         listLayout && "grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-2 p-2.5 sm:flex sm:gap-3",
//         listLayout && canEdit && "sm:pr-11",
//         isDragging && "opacity-40",
//         listLayout && selected && "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/40",
//       )}
//     >
//       {listLayout && (canEdit || canPlaceOrder) && (
//         <div className="contents sm:flex sm:w-6 sm:shrink-0 sm:flex-col sm:items-center sm:gap-3 sm:py-1">
//           <input
//             type="checkbox"
//             checked={selected}
//             onChange={onSelect}
//             aria-label={`Select ${product.name}`}
//             className="hidden size-4 shrink-0 cursor-pointer accent-blue-600 sm:block"
//           />
//           {/* {listLayout && canEdit && ( */}
//           {canDrag && (
//             <button
//               ref={setActivatorNodeRef}
//               type="button"
//               aria-label={`Drag ${product.name}`}
//               className="grid size-6 shrink-0 touch-none cursor-grab place-items-center rounded text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing max-sm:absolute max-sm:left-3.5 max-sm:top-16 max-sm:z-10 max-sm:bg-background/90"
//               {...attributes}
//               {...listeners}
//             >
//               <GripVertical className="size-4" />
//             </button>
//           )}
//         </div>
//       )}
//       {canEdit ? (
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button
//               variant="outline"
//               size="icon-sm"
//               aria-label={`${product.name} options`}
//               className={cn("absolute right-2 top-2 z-10 text-muted-foreground", listLayout ? "border-0 bg-transparent shadow-none" : "bg-background/95 shadow-sm")}
//             >
//               <MoreVertical />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end" className="w-44">
//             <DropdownMenuItem onSelect={() => onChangeGroup(product)}>
//               <MoveRight className="size-4" />
//               Change Group
//             </DropdownMenuItem>
//             {can(role, "orderGuide.groups") && (
//               <>
//             <DropdownMenuItem onSelect={() => onEditPar(product)}>
//               <Package2 className="size-4" />
//               Edit PAR 
//             </DropdownMenuItem>
//             <DropdownMenuItem
//               variant="destructive"
//               onSelect={() => onRequestDelete(product)}
//             >
//               <Trash2 className="size-4" />
//               Delete
//             </DropdownMenuItem>
//             </>
//             )}
//           </DropdownMenuContent>
//         </DropdownMenu>
//       ) : null}
//       <div
//         className={cn(
//           "relative",
//           listLayout && "w-20 shrink-0 sm:w-12",
//         )}
//       >
//         <ProductDetailsLink
//           productId={itemNumber}
//           aria-label={`View details for ${product.name}`}
//           className={cn(
//             "block overflow-hidden rounded-sm",
//             listLayout ? "h-20 sm:h-12" : "h-full",
//           )}
//         >
//           <ProductImage product={product} listLayout={listLayout} />
//         </ProductDetailsLink>
//         {(canEdit || canPlaceOrder) && (
//           <input
//             type="checkbox"
//             checked={selected}
//             onChange={onSelect}
//             aria-label={`Select ${product.name}`}
//             className={cn("absolute left-1.5 top-1.5 z-10 size-4 cursor-pointer accent-blue-600", listLayout && "sm:hidden")}
//           />
//         )}

//         {!listLayout ? (
//           <div className="pointer-events-none absolute inset-x-2 bottom-2 flex items-end justify-end gap-2">
//             {parValue != null && parValue !== "" ? (
//               <div className="mr-auto truncate rounded-md bg-blue-500/90 px-2 py-1 text-xs font-semibold text-white shadow-sm">
//                 PAR {parValue}
//               </div>
//             ) : null}
//             {groupBadge}
//           </div>
//         ) : null}

//         {parValue != null && parValue !== "" && listLayout ? (
//           <div className="mt-1 rounded-md bg-blue-500/90 px-1 py-0.5 text-center text-[0.6rem] font-semibold text-white shadow-sm">
//             PAR {parValue}
//           </div>
//         ) : null}
//       </div>

//       <div
//         className={cn(
//           "relative space-y-1.5 p-2 lg:space-y-2 ",
//           listLayout && "contents min-w-0 flex-1 self-stretch space-y-0 p-0 sm:grid sm:grid-cols-[minmax(0,1fr)_13rem] sm:items-center sm:gap-4",
//         )}
//       >
//         <div className={cn("min-w-0 space-y-1", listLayout && "flex-1", listLayout && canEdit && "max-sm:pr-8")}>
//           <div className={cn("min-w-0 items-center gap-1.5 sm:flex sm:gap-2", listLayout && "flex")}>
//             <ProductDetailsLink
//               productId={itemNumber}
//               className="block min-w-0 truncate text-xs font-bold hover:text-primary lg:text-sm"
//             >
//               {product.name}
//             </ProductDetailsLink>
//             {listLayout ? groupBadge : null}
//             {listLayout && categoryLabel ? (
//               <Badge
//                 variant="secondary"
//                 className="hidden h-5 max-w-[35%] px-1.5 text-[0.6rem] font-semibold sm:inline-flex"
//               >
//                 <span className="truncate">{categoryLabel}</span>
//               </Badge>
//             ) : null}
//           </div>
//           {listLayout ? (
//             <>
//               {categoryLabel ? (
//                 <Badge
//                   variant="secondary"
//                   className="h-5 max-w-full px-1.5 text-[0.6rem] font-semibold sm:hidden"
//                 >
//                   <span className="truncate">{categoryLabel}</span>
//                 </Badge>
//               ) : null}
//               <p className="flex min-w-0 flex-wrap items-center gap-x-1 text-[0.7rem] font-medium text-muted-foreground lg:text-xs">
//                 <span className="break-all">
//                   {product.sku ? `Item code: ${product.sku}` : "Item code: —"}
//                 </span>
//                 <span className="hidden px-0.5 text-border min-[480px]:inline">|</span>
//                 <span className="whitespace-nowrap">Pack Size: 1 {product.unit}</span>
//               </p>
//             </>
//           ) : (
//             <>
//               <div className="flex items-start justify-between gap-2 text-[0.64rem] font-semibold text-muted-foreground lg:text-xs">
//                 <p className="min-w-0 truncate leading-tight">
//                   {product.subcategory || product.category || product.sku}
//                 </p>
//               </div>
//               <div className="grid gap-0.5 text-[0.6rem] font-medium text-muted-foreground lg:text-[0.7rem]">
//                 <span className="truncate">Pack Size: 1 {product.unit}</span>
//               </div>
//             </>
//           )}

//           <p
//             className={cn(
//               "pt-2 text-[0.95rem] font-bold lg:text-base",
//               listLayout && "text-sm lg:text-sm",
//             )}
//           >
//             {formatPrice(product.price, product.unit)}
//           </p>
//         </div>

//         {canPlaceOrder && (
//           <div className={cn("min-w-0 space-y-4", listLayout && "max-sm:col-span-2")}>
//             {orderControls}
//             <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2">
//               <button
//                 type="button"
//                 className="inline-flex items-center gap-1.5 bg-transparent p-0 text-xs font-normal text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
//                 aria-label={`Note for ${product.name}`}
//                 aria-haspopup="dialog"
//                 onClick={() => {
//                   setNoteDraft(savedNote.text);
//                   setPreserveNoteDraft(savedNote.preserve);
//                   setActiveDialog("note");
//                 }}
//               >
//                 <StickyNote className={cn("size-3.5", savedNote.text && "fill-primary text-primary")} />
//                 Note
//               </button>
//               <button
//                 type="button"
//                 className="inline-flex items-center gap-1.5 bg-transparent p-0 text-xs font-normal text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
//                 aria-label={`Mark ${product.name} as essential`}
//                 aria-haspopup="dialog"
//                 aria-pressed={isEssential}
//                 onClick={() => setActiveDialog("essential")}
//               >
//                 <Bookmark className={cn("size-3.5", isEssential && "fill-primary text-primary")} />
//                 Essential
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//       <Dialog open={activeDialog === "note"} onOpenChange={(open) => !open && setActiveDialog(null)}>
//         <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
//           <DialogHeader className="pr-5">
//             <DialogTitle>Note</DialogTitle>
//             <DialogDescription>This note is for internal reference only.</DialogDescription>
//           </DialogHeader>
//           <form
//             className="space-y-4"
//            onSubmit={async (event) => {
//   event.preventDefault();
//   if (isSavingNote) return;
//   setIsSavingNote(true);
//   const ok = await onUpdateNote?.(product, noteDraft.trim());
//   setIsSavingNote(false);
//   if (ok) {
//     setPreserveNote(preserveNoteDraft);
//     setActiveDialog(null);
//   }
// }}
//           >
//             <div className="space-y-1.5 mb-2">
//               <textarea
//                 aria-label={`Note for ${product.name}`}
//                 aria-describedby={`note-count-${product.id}`}
//                 value={noteDraft}
//                 onChange={(event) => setNoteDraft(event.target.value)}
//                 maxLength={1000}
//                 placeholder="Add a note for this item..."
//                 className="min-h-28 w-full resize-y rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
//               />
//             </div>
//             <div className="flex items-center justify-between gap-2">
//               <label className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[10px] sm:gap-2 sm:text-sm">
//                 <input
//                   type="checkbox"
//                   checked={preserveNoteDraft}
//                   onChange={(event) => setPreserveNoteDraft(event.target.checked)}
//                   className="size-4 shrink-0 accent-primary"
//                 />
//                 Preserve note after order placement
//               </label>
//               <p id={`note-count-${product.id}`} className="shrink-0 whitespace-nowrap text-right text-[10px] tabular-nums text-muted-foreground sm:text-xs">
//                 {noteDraft.length}/1000
//               </p>
//             </div>
//             <DialogFooter className="grid grid-cols-2 sm:flex">
//              {savedNote.text ? (
//   <Button
//     type="button"
//     variant="destructive"
//     disabled={isSavingNote}
//     onClick={async () => {
//       setIsSavingNote(true);
//       const ok = await onUpdateNote?.(product, "");
//       setIsSavingNote(false);
//       if (ok) {
//         setNoteDraft("");
//         setPreserveNoteDraft(false);
//         setPreserveNote(false);
//         setActiveDialog(null);
//       }
//     }}
//   >
//     Remove Note
//   </Button>
// ) : (
//   <Button type="button" variant="outline" onClick={() => setActiveDialog(null)}>
//     Cancel
//   </Button>
// )}
// <Button type="submit" disabled={isSavingNote}>
//   {isSavingNote ? "Saving..." : "Save"}
// </Button>
//             </DialogFooter>
//           </form>
//         </DialogContent>
//       </Dialog>
//       <Dialog open={activeDialog === "essential"} onOpenChange={(open) => !open && setActiveDialog(null)}>
//         <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
//           <div className="grid size-10 place-items-center rounded-full bg-primary/10">
//             <Info className="size-5 text-primary" aria-hidden="true" />
//           </div>
//           <DialogHeader>
//             <DialogTitle>Essential item</DialogTitle>
//             <DialogDescription className="leading-relaxed">
//               We&apos;ll alert you if this item is not in your order at the time of order placement for each fulfillment date.
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter className="grid grid-cols-2 sm:flex">
//             <Button type="button" variant="outline" onClick={() => setActiveDialog(null)}>
//               Cancel
//             </Button>
//             {/* <Button
//               type="button"
//               variant={isEssential ? "destructive" : "default"}
//               onClick={() => {
//                 setIsEssential((current) => !current);
//                 setActiveDialog(null);
//               }}
//             >
//               {isEssential ? "Remove" : "Save"}
//             </Button> */}
//             <Button
//   type="button"
//   variant={isEssential ? "destructive" : "default"}
//   disabled={isSavingEssential}
//   onClick={async () => {
//     setIsSavingEssential(true);
//     const ok = await onToggleEssential?.(product, !isEssential);
//     setIsSavingEssential(false);
//     if (ok) setActiveDialog(null);
//   }}
// >
//   {isEssential ? "Remove" : "Save"}
// </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </article>
//   );
// }

// export function OrderGuideProductsList({
//   selectedOrder,
//   selectedGroup,
//   setQuickOrders,
//   userId,                    // add this
//   onRefresh,
//   onBack,
//   canEdit,
//   canAddProducts,
//   canPlaceOrder,

// }) {

//   const dispatch = useDispatch();
//   const t = useTranslations("orderGuide");
//   const [isUpdatingQuickOrder, setIsUpdatingQuickOrder] = useState(false);
//   const [isReordering, setIsReordering] = useState(false);
//   const [isDeletingProduct, setIsDeletingProduct] = useState(false);
//   const { items, incrementItem, decrementItem, fetchCustomerCart } =
//     useCart();

//   const { quickOrders } = useQuickOrders();
//   const [productToMove, setProductToMove] = useState(null);
//   const [duplicate, setDuplicate] = useState(false);
//   const [activeProductId, setActiveProductId] = useState(null);
//   const [isMoving, setIsMoving] = useState(false);   // add this
//   const [isSavingPar, setIsSavingPar] = useState(false);
//   const sensors = useSensors(
//     useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
//     useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
//   );
//   const [newGroupName, setNewGroupName] = useState(null);
//   const [selection, setSelection] = useState({ group: null, ids: [] });
//   const selectionKey = `${selectedOrder?.id}:${selectedGroup?.id}`;
//   const selectedIds = selection.group === selectionKey ? selection.ids : [];
//   const [productToDelete, setProductToDelete] = useState(null);
//   const [productToEditPar, setProductToEditPar] = useState(null);
//   const [parDraft, setParDraft] = useState("");
//   const [productSearch, setProductSearch] = useState("");
//   const [groupFilter, setGroupFilter] = useState({ orderId: null, value: "all" });
//   const [sortBy, setSortBy] = useState("custom");
//   const isMobile = useIsMobile();
//   const [preferredLayout, setLayout] = useState(null);
//   const layout = preferredLayout ?? (isMobile ? "list" : "list");

//   const allProducts = selectedGroup?.products ?? [];
//   const isAllView = Boolean(selectedGroup?.isAll);
//   const isDefaultView = Boolean(selectedGroup?.isDefault); // local "Default" (ungrouped) group
//   const orderGroups = selectedOrder?.groups ?? [];
//   const totalGuideItems = orderGroups.reduce(
//     (total, group) => total + group.products.length,
//     selectedOrder?.ungroupedItems?.length ?? 0,
//   );
//   const groupsByProductId = isAllView
//     ? new Map(orderGroups.flatMap((group) =>
//       group.products.map((product) => [product.id, group]),
//     ))
//     : null;
//   const fallbackGroupName = isAllView ? "Default" : undefined;
//   const groupOptions = isAllView
//     ? new Map([
//       ["all", t("allGroups")],
//       ...orderGroups.map((group) => [group.id, group.name]),
//       ["ungrouped", fallbackGroupName],
//     ])
//     : null;
//   const activeGroupFilter = groupFilter.orderId === selectedOrder?.id && groupOptions?.has(groupFilter.value)
//     ? groupFilter.value
//     : "all";
//   const isGroupFiltered = activeGroupFilter !== "all";
//   const groupProducts = isGroupFiltered
//     ? allProducts.filter((product) =>
//       (groupsByProductId.get(product.id)?.id ?? "ungrouped") === activeGroupFilter,
//     )
//     : allProducts;
//   const normalizedSearch = productSearch.trim().toLowerCase();
//   const filteredProducts = normalizedSearch
//     ? groupProducts.filter((product) =>
//       [product.name, product.sku, product.category, product.subcategory].some(
//         (value) =>
//           String(value ?? "")
//             .toLowerCase()
//             .includes(normalizedSearch),
//       ),
//     )
//     : groupProducts;
//   const [sortField, sortDirection] = sortBy.split("-");
//   const products = [...filteredProducts].sort((a, b) => {
//     if (sortBy === "custom") return 0;
//     const field = sortField === "code" ? "sku" : "name";
//     const comparison = String(a[field] ?? "").localeCompare(
//       String(b[field] ?? ""),
//       undefined,
//       {
//         numeric: true,
//         sensitivity: "base",
//       },
//     );
//     return sortDirection === "desc" ? -comparison : comparison;
//   });

//   const activeProduct = products.find((product) => product.id === activeProductId);
//   const cartQuantities = new Map(items.map((item) => [String(item.id).trim(), item.quantity]));

//   const selectedProducts = products.filter((product) => selectedIds.includes(product.id));
//   const selectedCount = selectedProducts.length;
//   const allSelectedInCart = selectedCount > 0 && selectedProducts.every(
//     (product) => cartQuantities.get(getCartProductId(product)) > 0,
//   );
//   const allSelected = products.length > 0 && selectedCount === products.length;
//   const isOnDashboard = selectedOrder?.quickOrder === "Y";
//   const dashboardQuickOrderCount = quickOrders.filter(
//     (order) => order.quickOrder === "Y",
//   ).length;

//      const [role, setRole] = useState(null)
//     useEffect(() => {
//       setRole(localStorage.getItem("roles"))
//     }, [])

//   // function toggleDashboardQuickOrder() {
//   //   if (!selectedOrder) return;

//   //   if (isOnDashboard) {
//   //     setDashboardQuickOrderIds((ids) =>
//   //       ids.filter((id) => id !== selectedOrder.id),
//   //     );
//   //     toast.success("Removed from the Quick Order card.");
//   //     return;
//   //   }

//   //   if (dashboardQuickOrderIds.length >= 4) {
//   //     toast.error("You can show only 4 quick orders on the overview.");
//   //     return;
//   //   }

//   //   setDashboardQuickOrderIds((ids) => [...ids, selectedOrder.id]);
//   //   toast.success("Added to the Quick Order card.");
//   // }
//   async function toggleDashboardQuickOrder() {
//     if (!selectedOrder || isUpdatingQuickOrder) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);
//     const orderGuideID = Number(selectedOrder.id);

//     // Removing
//     if (isOnDashboard) {
//       try {
//         setIsUpdatingQuickOrder(true);
//         await dispatch(
//           PutOrderGuideQuikorders({ orderGuideID, quickOrder: "N", modifyBY }),
//         ).unwrap();

//         setQuickOrders((orders) =>
//           orders.map((order) =>
//             order.id === selectedOrder.id ? { ...order, quickOrder: "N" } : order,
//           ),
//         );
//         toast.success("Removed from the Quick Order card.");
//       } catch (error) {
//         console.error("Remove quick order failed:", error);
//         toast.error(error?.Msg || error?.message || "Failed to remove from Quick Order.");
//       } finally {
//         setIsUpdatingQuickOrder(false);
//       }
//       return;
//     }

//     // Adding
//     if (dashboardQuickOrderCount >= 4) {
//       toast.error("You can show only 4 quick orders on the overview.");
//       return;
//     }

//     try {
//       setIsUpdatingQuickOrder(true);
//       await dispatch(
//         PutOrderGuideQuikorders({ orderGuideID, quickOrder: "Y", modifyBY }),
//       ).unwrap();

//       setQuickOrders((orders) =>
//         orders.map((order) =>
//           order.id === selectedOrder.id ? { ...order, quickOrder: "Y" } : order,
//         ),
//       );
//       toast.success("Added to the Quick Order card.");
//     } catch (error) {
//       console.error("Add quick order failed:", error);
//       toast.error(error?.Msg || error?.message || "Failed to add to Quick Order.");
//     } finally {
//       setIsUpdatingQuickOrder(false);
//     }
//   }

//   function reorderProducts(position, draggedId, targetId) {
//     const visibleIds = products.map((product) => product.id);
//     let reorderedIds;
//     if (draggedId != null) {
//       const from = visibleIds.indexOf(draggedId);
//       const to = visibleIds.indexOf(targetId);
//       if (from < 0 || to < 0) return;
//       reorderedIds = arrayMove(visibleIds, from, to);
//     } else {
//       const moving = visibleIds.filter((id) => selectedIds.includes(id));
//       const remaining = visibleIds.filter((id) => !selectedIds.includes(id));
//       reorderedIds = position === "top" ? [...moving, ...remaining] : [...remaining, ...moving];
//     }
//     // Keep filtered-out products in their existing positions.
//     let visibleIndex = 0;
//     const orderedIds = allProducts.map((product) =>
//       visibleIds.includes(product.id) ? reorderedIds[visibleIndex++] : product.id,
//     );
//     const ranks = new Map(orderedIds.map((id, index) => [id, index]));
//     setSortBy("custom");
//     setQuickOrders((orders) => orders.map((order) =>
//       order.id !== selectedOrder.id ? order : touchOrder({
//         ...order,
//         ...(selectedGroup.isAll ? { productOrderIds: orderedIds } : {}),
//         ...(isDefaultView
//           ? {
//             ungroupedItems: [...(order.ungroupedItems ?? [])].sort(
//               (a, b) => ranks.get(a.id) - ranks.get(b.id),
//             ),
//           }
//           : {}),
//         groups: order.groups.map((group) =>
//           !selectedGroup.isAll && group.id !== selectedGroup.id ? group : {
//             ...group,
//             products: [...group.products].sort((a, b) => ranks.get(a.id) - ranks.get(b.id)),
//           },
//         ),
//       }),
//     ));
//   }

//   // function removeFromGroup(productId) {
//   //   if (!selectedOrder || !selectedGroup) return;

//   //   setQuickOrders((orders) =>
//   //     orders.map((order) =>
//   //       order.id === selectedOrder.id
//   //         ? touchOrder({
//   //             ...order,
//   //             groups: order.groups.map((group) =>
//   //               selectedGroup.isAll || group.id === selectedGroup.id
//   //                 ? {
//   //                     ...group,
//   //                     products: group.products.filter(
//   //                       (product) => product.id !== productId,
//   //                     ),
//   //                   }
//   //                 : group,
//   //             ),
//   //           })
//   //         : order,
//   //     ),
//   //   );
//   // }
//   function removeFromGroup(productToRemove) {
//     if (!selectedOrder || !selectedGroup) return;

//     const keepProduct = (product) => product.id !== productToRemove.id;
//     setQuickOrders((orders) =>
//       orders.map((order) => {
//         if (order.id !== selectedOrder.id) return order;

//         const ungroupedItems = order.ungroupedItems?.filter(keepProduct);
//         return touchOrder({
//           ...order,
//           ungroupedItems,
//           ungroupedCount: ungroupedItems?.length ?? order.ungroupedCount,
//           groups: order.groups.map((group) => ({
//             ...group,
//             products: group.products.filter(keepProduct),
//           })),
//         });
//       }),
//     );
//   }

//   function updateProductInGroup(productId, updates) {
//     if (!selectedOrder || !selectedGroup) return;

//     const updateProduct = (product) =>
//       product.id === productId ? { ...product, ...updates } : product;
//     setQuickOrders((orders) =>
//       orders.map((order) =>
//         order.id === selectedOrder.id
//           ? touchOrder({
//             ...order,
//             ungroupedItems: selectedGroup.isAll || selectedGroup.isDefault
//               ? order.ungroupedItems?.map(updateProduct)
//               : order.ungroupedItems,
//             groups: order.groups.map((group) =>
//               selectedGroup.isAll || group.id === selectedGroup.id
//                 ? {
//                   ...group,
//                   products: group.products.map(updateProduct),
//                 }
//                 : group,
//             ),
//           })
//           : order,
//       ),
//     );
//   }
//   //locally happens 
//   // function moveProductToGroup(targetGroupId) {
//   //   if (!selectedOrder || !selectedGroup || !productToMove) return;
//   //   const movingIds = productToMove.map((product) => product.id);
//   //   setQuickOrders((orders) => orders.map((order) => order.id !== selectedOrder.id ? order : touchOrder({
//   //     ...order,
//   //     groups: order.groups.map((group) => {
//   //       if (group.id === targetGroupId) {
//   //         return { ...group, products: [...group.products, ...productToMove
//   //           .filter((product) => !group.products.some((existing) => existing.id === product.id))
//   //           .map((product) => ({ ...product, par: group.par ?? product.par ?? null }))] };
//   //       }
//   //       if (!duplicate && (selectedGroup.isAll || group.id === selectedGroup.id)) {
//   //         return { ...group, products: group.products.filter((product) => !movingIds.includes(product.id)) };
//   //       }
//   //       return group;
//   //     }),
//   //   })));
//   //   setProductToMove(null);
//   //   setSelection({ group: selectionKey, ids: [] });
//   // }

//   //dynamic api calls Change Group
//   // async function moveProductToGroup(targetGroupId) {
//   //   if (!selectedOrder || !selectedGroup || !productToMove) return;

//   //   const movingIds = productToMove.map((product) => product.id);
//   //   // Duplicate -> POST duplicate-items with targetOrderGuideGroupID
//   //   if (duplicate) {
//   //     await handleDuplicate({ targetGroupId });
//   //     return;
//   //   }
//   //   // Call the API only for "Change Group" (not "Duplicate")
//   //   if (!duplicate) {
//   //     if (!userId) {
//   //       toast.error("Unable to identify the logged-in user.");
//   //       return;
//   //     }

//   //     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//   //     try {
//   //       setIsMoving(true);

//   //       await changeGroupPUT({
//   //         itemIds: productToMove.map((product) =>
//   //           Number(product.orderGroupItemID),   // 91, not the SKU "500141"
//   //         ),
//   //         targetOrderGuideGroupID: Number(targetGroupId), // 113
//   //         modifyBY,
//   //       });
//   //     } catch (error) {
//   //       console.error("Move items failed:", error);
//   //       toast.error(error?.message || "Failed to move items.");
//   //       return;                                // keep dialog open, don't touch UI
//   //     } finally {
//   //       setIsMoving(false);
//   //     }
//   //   }

//   //   // API succeeded (or it's a local duplicate) -> update UI
//   //   setQuickOrders((orders) =>
//   //     orders.map((order) =>
//   //       order.id !== selectedOrder.id
//   //         ? order
//   //         : touchOrder({
//   //           ...order,
//   //           groups: order.groups.map((group) => {
//   //             if (group.id === targetGroupId) {
//   //               return {
//   //                 ...group,
//   //                 products: [
//   //                   ...group.products,
//   //                   ...productToMove
//   //                     .filter(
//   //                       (product) =>
//   //                         !group.products.some((e) => e.id === product.id),
//   //                     )
//   //                     .map((product) => ({
//   //                       ...product,
//   //                       orderGuideGroupID: Number(targetGroupId),
//   //                       par: group.par ?? product.par ?? null,
//   //                     })),
//   //                 ],
//   //               };
//   //             }

//   //             if (
//   //               !duplicate &&
//   //               (selectedGroup.isAll || group.id === selectedGroup.id)
//   //             ) {
//   //               return {
//   //                 ...group,
//   //                 products: group.products.filter(
//   //                   (product) => !movingIds.includes(product.id),
//   //                 ),
//   //               };
//   //             }

//   //             return group;
//   //           }),
//   //         }),
//   //     ),
//   //   );

//   //   toast.success(duplicate ? "Products duplicated." : "Products moved.");
//   //   setProductToMove(null);
//   //   setSelection({ group: selectionKey, ids: [] });
//   // }
//   //chnaged by Radhika 29-09-2026 
//   async function moveProductToGroup(targetGroupId) {
//     if (!selectedOrder || !selectedGroup || !productToMove || isMoving) return;

//     // Duplicate -> POST duplicate-items with targetOrderGuideGroupID
//     if (duplicate) {
//       await handleDuplicate({ targetGroupId });
//       return;
//     }

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       const result = await changeGroupPUT({
//         itemIds: productToMove.map((product) => Number(product.orderGroupItemID)),
//         targetOrderGuideGroupID: Number(targetGroupId),
//         modifyBY,
//         toGuideLevel: "true",  // Pass the toGuideLevel parameter based on the default value
//       });

//       const moved = result?.movedCount ?? 0;
//       const skipped = Array.isArray(result?.alreadyInGroup) ? result.alreadyInGroup : [];

//       // Nothing moved -> keep the dialog open so the user can pick another group
//       if (moved === 0) {
//         if (skipped.length > 0) {
//           toast.warning(
//             skipped.length === 1
//               ? `${formatNames(skipped)} is already in this group.`
//               : `${formatNames(skipped)} are already in this group.`,
//           );
//         } else {
//           toast.error("No items were moved.");
//         }
//         return;
//       }

//       // At least one item moved
//       toast.success(
//         moved === 1 ? "1 item moved." : `${moved} items moved.`,
//         skipped.length > 0
//           ? { description: `Skipped ${formatNames(skipped)} (already in this group).` }
//           : undefined,
//       );

//       onRefresh?.();   // reload so the source and target groups match the server

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Move items failed:", error);
//       toast.error(error?.message || "Failed to move items.");
//     } finally {
//       setIsMoving(false);   // also runs after the early return
//     }
//   }
//   //API FOR MOVE TO TOP & BOTTOM
//   async function handleMovePosition(position) {
//     // position is "top" or "bottom" (lowercase, used by reorderProducts)
//     if (!selectedCount || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       await moveTotop({
//         itemIds: selectedProducts.map((product) =>
//           Number(product.orderGroupItemID),
//         ),
//         position: position === "top" ? "Top" : "Bottom", // API needs "Top" / "Bottom"
//         modifyBY,
//       });
//     } catch (error) {
//       console.error("Move position failed:", error);
//       toast.error(error?.message || "Failed to move items.");
//       return; // don't touch the UI if the API failed
//     } finally {
//       setIsMoving(false);
//     }

//     // API succeeded -> update the UI with your existing local reorder
//     reorderProducts(position);
//     toast.success(position === "top" ? "Moved to top." : "Moved to bottom.");
//   }

//   //duplicate function
//   // async function handleDuplicate({ targetGroupId, newGroupName }) {
//   //   if (!productToMove?.length || isMoving) return;

//   //   if (!userId) {
//   //     toast.error("Unable to identify the logged-in user.");
//   //     return;
//   //   }

//   //   const createdBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//   //   try {
//   //     setIsMoving(true);

//   //     const result = await itemsDuplicatePost({
//   //       itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//   //       targetOrderGuideGroupID: targetGroupId ? Number(targetGroupId) : undefined,
//   //       newGroupName,
//   //       createdBY,
//   //     });

//   //     if (result.duplicatedCount === 0) {
//   //       toast.info("No items were duplicated (they may already exist there).");
//   //     } else {
//   //       toast.success(
//   //         newGroupName
//   //           ? `Created "${newGroupName}" with ${result.duplicatedCount} item(s).`
//   //           : `${result.duplicatedCount} item(s) duplicated.`,
//   //       );
//   //     }

//   //     // Reload from the API (see note below)
//   //     onRefresh?.();

//   //     setProductToMove(null);
//   //     setNewGroupName(null);
//   //     setSelection({ group: selectionKey, ids: [] });
//   //   } catch (error) {
//   //     console.error("Duplicate failed:", error);
//   //     toast.error(error?.message || "Failed to duplicate items.");
//   //   } finally {
//   //     setIsMoving(false);
//   //   }
//   // }

//   function formatNames(names) {
//     const list = names.map((n) => `"${n}"`);
//     if (list.length <= 2) return list.join(" and ");
//     return `${list.slice(0, 2).join(", ")} and ${list.length - 2} more`;
//   }

//   async function handleDuplicate({ targetGroupId, newGroupName }) {
//     if (!productToMove?.length || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const createdBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       const result = await itemsDuplicatePost({
//         itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//         targetOrderGuideGroupID: targetGroupId ? Number(targetGroupId) : undefined,
//         newGroupName,
//         createdBY,
//       });

//       const duplicated = result?.duplicatedCount ?? 0;
//       const skipped = Array.isArray(result?.alreadyInGroup) ? result.alreadyInGroup : [];

//       // Nothing was duplicated -> keep the dialog open so the user can pick another group
//       if (duplicated === 0) {
//         if (skipped.length > 0) {
//           toast.warning(
//             skipped.length === 1
//               ? `${formatNames(skipped)} is already in this group.`
//               : `${formatNames(skipped)} are already in this group.`,
//           );
//         } else {
//           toast.error("No items were duplicated.");
//         }
//         return;
//       }

//       // At least one item was duplicated
//       toast.success(
//         newGroupName
//           ? `Created "${newGroupName}" with ${duplicated} item(s).`
//           : `${duplicated} item(s) duplicated.`,
//         skipped.length > 0
//           ? { description: `Skipped ${formatNames(skipped)} (already in this group).` }
//           : undefined,
//       );

//       onRefresh?.();

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Duplicate failed:", error);
//       toast.error(error?.message || "Failed to duplicate items.");
//     } finally {
//       setIsMoving(false);   // still runs after the early return above
//     }
//   }
//   //Changegroup-- create group
//   async function handleMoveToNewGroup(name) {
//     if (!productToMove?.length || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       // { itemIds, newGroupName, modifyBY }
//       await changeGroupPUT({
//         itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//         newGroupName: name,
//         modifyBY,
//       });

//       toast.success(`Moved to new group "${name}".`);
//       onRefresh?.(); // reload so the new group and its real IDs appear

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Move to new group failed:", error);
//       toast.error(error?.message || "Failed to create group and move items.");
//     } finally {
//       setIsMoving(false);
//     }
//   }

//   // async function confirmDeleteProduct() {
//   //   if (!productToDelete) return;

//   //   try {
//   //     const response = await deleteOrderGroupItemApiv1_DEL(
//   //       productToDelete.orderGroupItemID,
//   //     );

//   //     console.log("Delete Order Group Item Response:", response);
//   //   } catch (error) {
//   //     console.error("Delete Order Group Item Error:", error);
//   //   }

//   //   removeFromGroup(productToDelete.id);
//   //   setProductToDelete(null);
//   // }
//   async function confirmDeleteProduct() {
//     if (!productToDelete || isDeletingProduct) return;

//     setIsDeletingProduct(true);
//     try {
//       await dispatch(
//         DeleteOrderGroupItem(Number(productToDelete.orderGroupItemID)),
//       ).unwrap();

//       // API succeeded -> update the UI
//       removeFromGroup(productToDelete);
//       toast.success("Product deleted successfully");
//       setProductToDelete(null);
//     } catch (error) {
//       console.error("Delete Order Group Item Error:", error);
//       toast.error(
//         typeof error === "string"
//           ? error
//           : error?.Msg || error?.message || "Failed to delete product",
//       );
//       // dialog stays open so the user can retry
//     } finally {
//       setIsDeletingProduct(false);
//     }
//   }

//   async function persistDragReorder(activeId, overId) {
//     if (isAllView) {
//       toast.error("Select a specific group to reorder items.");
//       return;
//     }
//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const visibleIds = products.map((product) => product.id);
//     const from = visibleIds.indexOf(activeId);
//     const to = visibleIds.indexOf(overId);
//     if (from < 0 || to < 0) return;

//     const reorderedVisible = arrayMove(visibleIds, from, to);

//     let visibleIndex = 0;
//     const orderedIds = allProducts.map((product) =>
//       visibleIds.includes(product.id) ? reorderedVisible[visibleIndex++] : product.id,
//     );

//     const idToProduct = new Map(allProducts.map((product) => [product.id, product]));
//     const orderGroupItemIds = orderedIds.map((id) =>
//       Number(idToProduct.get(id)?.orderGroupItemID),
//     );

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);
//     const ranks = new Map(orderedIds.map((id, index) => [id, index]));

//     // Apply the new order to the UI immediately so the drop feels instant,
//     // and keep a snapshot to roll back to if the API call fails.
//     let previousGroupProducts = null;
//     let previousUngrouped = null;
//     setSortBy("custom");
//     setQuickOrders((orders) =>
//       orders.map((order) => {
//         if (order.id !== selectedOrder.id) return order;
//         if (isDefaultView) {
//           previousUngrouped = order.ungroupedItems ?? [];
//           return touchOrder({
//             ...order,
//             ungroupedItems: [...previousUngrouped].sort(
//               (a, b) => ranks.get(a.id) - ranks.get(b.id),
//             ),
//           });
//         }
//         return touchOrder({
//           ...order,
//           groups: order.groups.map((group) => {
//             if (group.id !== selectedGroup.id) return group;
//             previousGroupProducts = group.products;
//             return {
//               ...group,
//               products: [...group.products].sort(
//                 (a, b) => ranks.get(a.id) - ranks.get(b.id),
//               ),
//             };
//           }),
//         });
//       }),
//     );

//     setIsReordering(true);
//     try {
//       // await dispatch(
//       //   PutItemSequence({
//       //     // Default (ungrouped) has no real group id -> confirm with backend what it expects (null / 0)
//       //     orderGuideGroupID: isDefaultView ? null : Number(selectedGroup.id),
//       //     orderGroupItemIds,
//       //     modifyBY,
//       //   }),
//       // ).unwrap();

//       await dispatch(
//   PutItemSequence(
//     isDefaultView
//       ? { orderGuideID: Number(selectedOrder.id), orderGroupItemIds, modifyBY }
//       : { orderGuideGroupID: Number(selectedGroup.id), orderGroupItemIds, modifyBY },
//   ),
// ).unwrap();

//       toast.success("Order group items updated");
//     } catch (error) {
//       console.error("Reorder items failed:", error);
//       toast.error(error?.Msg || error?.message || "Failed to save the new order.");

//       // API failed -> roll back to the order before the drag
//       if (isDefaultView && previousUngrouped) {
//         setQuickOrders((orders) =>
//           orders.map((order) =>
//             order.id !== selectedOrder.id
//               ? order
//               : touchOrder({ ...order, ungroupedItems: previousUngrouped }),
//           ),
//         );
//       } else if (previousGroupProducts) {
//         setQuickOrders((orders) =>
//           orders.map((order) =>
//             order.id !== selectedOrder.id
//               ? order
//               : touchOrder({
//                 ...order,
//                 groups: order.groups.map((group) =>
//                   group.id !== selectedGroup.id
//                     ? group
//                     : { ...group, products: previousGroupProducts },
//                 ),
//               }),
//           ),
//         );
//       }
//     } finally {
//       setIsReordering(false);
//     }
//   }


//   // async function persistDragReorder(activeId, overId) {
//   //   if (isAllView) {
//   //     toast.error("Select a specific group to reorder items.");
//   //     return;
//   //   }
//   //   if (!userId) {
//   //     toast.error("Unable to identify the logged-in user.");
//   //     return;
//   //   }

//   //   const visibleIds = products.map((product) => product.id);
//   //   const from = visibleIds.indexOf(activeId);
//   //   const to = visibleIds.indexOf(overId);
//   //   if (from < 0 || to < 0) return;

//   //   const reorderedVisible = arrayMove(visibleIds, from, to);

//   //   // Keep filtered-out products in their existing positions, same as reorderProducts
//   //   let visibleIndex = 0;
//   //   const orderedIds = allProducts.map((product) =>
//   //     visibleIds.includes(product.id) ? reorderedVisible[visibleIndex++] : product.id,
//   //   );

//   //   const idToProduct = new Map(allProducts.map((product) => [product.id, product]));
//   //   const orderGroupItemIds = orderedIds.map((id) =>
//   //     Number(idToProduct.get(id)?.orderGroupItemID),
//   //   );

//   //   const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//   //   try {
//   //     setIsReordering(true);

//   //     await dispatch(
//   //       PutItemSequence({
//   //         orderGuideGroupID: Number(selectedGroup.id),
//   //         orderGroupItemIds,
//   //         modifyBY,
//   //       }),
//   //     )
//   //     .unwrap()
//   //       .then(() => {
//   //         toast.success("Order group items updated");
//   //       });
//   //   } catch (error) {
//   //     console.error("Reorder items failed:", error);
//   //     toast.error(error?.Msg || error?.message || "Failed to save the new order.");
//   //     return; // API failed — don't touch the UI, drag snaps back visually next render
//   //   } finally {
//   //     setIsReordering(false);
//   //   }

//   //   // API succeeded -> update the UI
//   //   const ranks = new Map(orderedIds.map((id, index) => [id, index]));
//   //   setSortBy("custom");
//   //   setQuickOrders((orders) =>
//   //     orders.map((order) =>
//   //       order.id !== selectedOrder.id
//   //         ? order
//   //         : touchOrder({
//   //             ...order,
//   //             groups: order.groups.map((group) =>
//   //               group.id !== selectedGroup.id
//   //                 ? group
//   //                 : {
//   //                     ...group,
//   //                     products: [...group.products].sort(
//   //                       (a, b) => ranks.get(a.id) - ranks.get(b.id),
//   //                     ),
//   //                   },
//   //             ),
//   //           }),
//   //     ),
//   //   );
//   // }
//   async function addGuideProductsToCart(products) {
//     // skip items already in the local cart
//     const pending = products.filter((p) => !cartQuantities.get(getCartProductId(p)))
//     const ids = pending.map((p) => Number(p.orderGroupItemID)).filter(Boolean)
//     if (ids.length === 0) return

//     const custNmbr = localStorage.getItem("custnmbr")
//     if (!custNmbr) {
//       toast.error("Unable to identify the customer.")
//       return
//     }

//     try {
//       const result = await dispatch(
//         PostCart({ data: { custNmbr, orderGroupItemIds: ids } })
//       ).unwrap()

//       // Re-fetch from the server so the header badge and cart sidebar
//       // update immediately, instead of waiting for the sidebar to open.
//       await fetchCustomerCart(custNmbr)

//       const skipped = result.skipped?.length ?? 0
//       const added = result.totalAdded ?? result.added?.length ?? 0
//       if (skipped > 0) toast.warning(`${added} added, ${skipped} skipped`)
//       else toast.success(`${added} item(s) added to cart`)
//     } catch (err) {
//       toast.error(typeof err === "string" ? err : err?.Msg || err?.message || "Failed to add to cart")
//     }
//   }

//   function openEditParDialog(product) {
//     setProductToEditPar(product);
//     setParDraft(
//       product.par === null || product.par === undefined
//         ? ""
//         : String(product.par),
//     );
//   }

//   // function saveProductPar() {
//   //   if (!productToEditPar) return;

//   //   const nextPar = parDraft.trim() === "" ? null : Number(parDraft);
//   //   if (nextPar !== null && (!Number.isFinite(nextPar) || nextPar < 0)) return;

//   //   updateProductInGroup(productToEditPar.id, {
//   //     par: nextPar,
//   //   });

//   //   setProductToEditPar(null);
//   //   setParDraft("");
//   // }

//   async function saveProductPar() {
//     if (!productToEditPar || isSavingPar) return;

//     const nextPar = parDraft.trim() === "" ? null : Number(parDraft);
//     if (nextPar !== null && (!Number.isFinite(nextPar) || nextPar < 0)) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     try {
//       setIsSavingPar(true);

//       await updateParPUT({
//         orderGroupItemID: Number(productToEditPar.orderGroupItemID),
//         parValue: nextPar,
//         modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//       });
//     } catch (error) {
//       console.error("Update PAR failed:", error);
//       toast.error(error?.message || "Failed to update PAR.");
//       return; // keep the dialog open, don't touch the UI
//     } finally {
//       setIsSavingPar(false);
//     }

//     // API succeeded -> update the UI
//     updateProductInGroup(productToEditPar.id, { par: nextPar });
//     toast.success("PAR updated.");
//     setProductToEditPar(null);
//     setParDraft("");
//   }

//   async function toggleEssential(product, nextValue) {
//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return false;
//     }

//     try {
//       await dispatch(
//         Essentialupdate({
//           orderGroupItemID: Number(product.orderGroupItemID),
//           essentialItems: nextValue,
//           modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//         }),
//       ).unwrap();

//       // API succeeded -> update the UI
//       updateProductInGroup(product.id, { essentialItems: nextValue });
//       toast.success(nextValue ? "Marked as essential." : "Removed from essentials.");
//       return true;
//     } catch (error) {
//       console.error("Update essential failed:", error);
//       toast.error(error?.message || error?.Msg || "Failed to update essential item.");
//       return false;
//     }
//   }

//     async function updateNote(product, notes) {
//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return false;
//     }

//     try {
//       await dispatch(
//         Notesupdate({
//           orderGroupItemID: Number(product.orderGroupItemID),
//           notes,
//           modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//         }),
//       ).unwrap();

//       // API succeeded -> update the UI
//       updateProductInGroup(product.id, { notes });
//       toast.success(notes ? "Note saved." : "Note removed.");
//       return true;
//     } catch (error) {
//       console.error("Update note failed:", error);
//       toast.error(error?.message || error?.Msg || "Failed to update note.");
//       return false;
//     }
//   }

//   if (!selectedOrder || !selectedGroup) {
//     return (
//       <section className="grid h-full min-h-[420px] place-items-center rounded-lg border bg-card">
//         <p className="text-sm text-muted-foreground">
//           Select or create a group to begin.
//         </p>
//       </section>
//     );
//   }

//   return (
//     <>
//       <section className="flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-lg border bg-card shadow-sm">
//         <div className="flex shrink-0 flex-col gap-2 p-2 sm:flex-row sm:items-start sm:justify-between lg:p-3">
//           <div className="flex min-w-0 gap-2 lg:gap-3">
//             <Button
//               variant="outline"
//               size="icon-sm"
//               className="mt-0.5 shrink-0 lg:hidden"
//               aria-label="Back to order guides"
//               onClick={onBack}
//             >
//               <ChevronLeft />
//             </Button>

//             <div className="min-w-0">
//               <div className="flex min-w-0 items-center gap-2 text-[0.7rem] font-semibold text-muted-foreground lg:text-xs">
//                 <span className="truncate">{selectedOrder.name}</span>
//                 <span>/</span>
//                 <span className="truncate text-foreground">
//                   {selectedGroup.name}
//                 </span>
//               </div>

//               <div className="mt-1 flex min-w-0 items-center gap-2">
//                 <h2 className="truncate text-lg font-bold lg:text-xl">
//                   {selectedGroup.name}
//                 </h2>
//                 <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
//                   {normalizedSearch || isGroupFiltered
//                     ? `${products.length} of ${allProducts.length} items`
//                     : selectedGroup.isAll
//                       ? `${totalGuideItems} items · ${allProducts.length} unique`
//                       : `${allProducts.length} items`}
//                 </Badge>
//               </div>
//             </div>
//           </div>

//           <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto sm:shrink-0 sm:self-center">
//             {canAddProducts && can(role, "orderGuide.products") ? (
//               <Button asChild size="sm" className="h-9 min-w-max grow whitespace-nowrap sm:h-8 sm:grow-0">
//                 <Link
//                   href={
//                     selectedGroup.isAll || selectedGroup.isDefault
//                       ? "/catalog"
//                       : `/catalog?orderGuideId=${encodeURIComponent(selectedOrder.id)}&groupId=${encodeURIComponent(selectedGroup.id)}`
//                   }
//                 >
//                   <Plus className="size-4" />
//                   Add Items
//                 </Link>
//               </Button>
//             ) : null}

//             {canAddProducts ? (
//               <Button
//                 type="button"
//                 variant={isOnDashboard ? "destructive" : "default"}
//                 size="sm"
//                 className="h-9 min-w-max grow whitespace-nowrap sm:h-8 sm:grow-0"
//                 disabled={isUpdatingQuickOrder}
//                 onClick={toggleDashboardQuickOrder}
//               >
//                 {/* {!isOnDashboard ? <Plus className="size-4" /> : null} */}
//                 {isUpdatingQuickOrder ? (
//                   <Loader2 className="size-4 animate-spin" />
//                 ) : !isOnDashboard ? (
//                   <Plus className="size-4" />
//                 ) : null}
//                 {isOnDashboard
//                   ? "Remove from Quick Order"
//                   : "Add to Quick Order"}
//               </Button>
//             ) : null}
//           </div>
//         </div>

//         <div className="flex shrink-0 flex-col gap-2 border-b px-2 pb-2 sm:flex-row sm:items-center lg:px-3 lg:pb-3">
//           <div className="relative min-w-0 sm:flex-1">
//             <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
//             <Input
//               value={productSearch}
//               onChange={(event) => setProductSearch(event.target.value)}
//               placeholder="Search products..."
//               aria-label="Search order guide products"
//               className="h-9 pl-9 text-sm"
//             />
//           </div>

//           <div className="flex min-w-0 items-center gap-1.5 sm:shrink-0 sm:gap-2">
//             {groupOptions ? (
//               <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                   <Button variant="outline" className="h-9 w-36 shrink justify-between max-sm:gap-1 max-sm:px-2 sm:shrink-0">
//                     <span className="sr-only">{t("filterByGroup")}: </span>
//                     <span className="truncate">{groupOptions.get(activeGroupFilter)}</span>
//                     <ChevronDown className="size-3.5 sm:size-4" />
//                   </Button>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent align="start" className="w-58">
//                   <DropdownMenuRadioGroup
//                     value={activeGroupFilter}
//                     onValueChange={(value) => setGroupFilter({ orderId: selectedOrder.id, value })}
//                   >
//                     {[...groupOptions].map(([value, label]) => (
//                       <DropdownMenuRadioItem key={value} value={value}>
//                         <span className="truncate">{label}</span>
//                       </DropdownMenuRadioItem>
//                     ))}
//                   </DropdownMenuRadioGroup>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             ) : null}

//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="outline" className="h-9 whitespace-nowrap max-sm:px-2">
//                   Sort by <ChevronDown className="size-4" />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end" className="w-58">
//                 <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
//                   <DropdownMenuRadioItem value="custom">Custom order</DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="name-asc">
//                     Item name A-Z
//                   </DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="name-desc">
//                     Item name Z-A
//                   </DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="code-asc">
//                     Item code (Low to high)
//                   </DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="code-desc">
//                     Item code (High to low)
//                   </DropdownMenuRadioItem>
//                 </DropdownMenuRadioGroup>
//               </DropdownMenuContent>
//             </DropdownMenu>

//             <div
//               role="group"
//               aria-label="Product layout"
//               className="ml-auto flex shrink-0 items-center rounded-lg border bg-muted/40 p-1 sm:ml-0"
//             >
//               <Button
//                 variant={layout === "list" ? "default" : "ghost"}
//                 size="icon-sm"
//                 className={
//                   layout === "list" ? "shadow-sm" : "text-muted-foreground"
//                 }
//                 aria-label="List layout"
//                 title="List layout"
//                 aria-pressed={layout === "list"}
//                 onClick={() => setLayout("list")}
//               >
//                 <List className="size-4" />
//               </Button>
//               <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />
//               <Button
//                 variant={layout === "card" ? "default" : "ghost"}
//                 size="icon-sm"
//                 className={
//                   layout === "card" ? "shadow-sm" : "text-muted-foreground"
//                 }
//                 aria-label="Card layout"
//                 title="Card layout"
//                 aria-pressed={layout === "card"}
//                 onClick={() => setLayout("card")}
//               >
//                 <LayoutGrid className="size-4" />
//               </Button>
//             </div>
//           </div>
//         </div>

//         {products.length > 0 && (canEdit || canPlaceOrder) && (
//           <div className="mx-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-blue-50 p-2 lg:mx-3 dark:bg-blue-950/40 mt-2">
//             <label className="flex shrink-0 cursor-pointer items-center gap-2 text-[10px] font-medium sm:text-xs">
//               <input type="checkbox" checked={allSelected}
//                 ref={(node) => { if (node) node.indeterminate = selectedCount > 0 && !allSelected; }}
//                 onChange={() => setSelection({ group: selectionKey, ids: allSelected ? [] : products.map((product) => product.id) })}
//                 aria-label="Select all products" className="size-4 accent-blue-600" />
//               {selectedCount ? `${selectedCount} selected` : "Select all"}
//             </label>
//             <div className="ml-auto flex items-center gap-1.5 lg:flex-wrap lg:gap-2">
//               {canEdit && (
//                 <div className="hidden flex-wrap gap-2 lg:flex">
//                   {can(role, "orderGuide.groupMove") && (
//                     <>
//                   {!isAllView && (
//                     <>
//                       <Button variant="outline" size="sm"
//                         disabled={!selectedCount || isMoving}
//                         title={isAllView ? "Select a group to reorder items" : undefined}
//                         onClick={() => handleMovePosition("top")}>
//                         <ArrowUpToLine />Move to Top
//                       </Button>
//                       <Button variant="outline" size="sm"
//                         disabled={!selectedCount || isMoving}
//                         title={isAllView ? "Select a group to reorder items" : undefined}
//                         onClick={() => handleMovePosition("bottom")}>
//                         <ArrowDownToLine />Move to Bottom
//                       </Button>
//                     </>
//                   )}
//                   </>
//                 )}
//                   {/* <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("top")}><ArrowUpToLine />Move to Top</Button>
//                 <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("bottom")}><ArrowDownToLine />Move to Bottom</Button> */}
//                   <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => { setDuplicate(false); setNewGroupName(null); setProductToMove(selectedProducts); }}><Folder />Change Group</Button>
//                    {can(role, "orderGuide.groupMove") && (
//                   <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => { setDuplicate(true); setNewGroupName(null); setProductToMove(selectedProducts); }}><Copy />Duplicate</Button>
//                    )}
//                 </div>
//               )}
//               {canPlaceOrder && (
//                 <Button size="sm"
//                   variant={allSelectedInCart ? "secondary" : "default"}
//                   className="h-8 gap-1 px-2 text-[10px] sm:gap-2 sm:px-3 sm:text-xs"
//                   disabled={!selectedCount}
//                   onClick={() => addGuideProductsToCart(selectedProducts)}
//                 // onClick={() => {
//                 //   selectedProducts.forEach((product) => { if (!cartQuantities.get(product.id)) addItem(product, 1); });
//                 // }}

//                 ><ShoppingCart /><span className="lg:hidden">{allSelectedInCart ? "Added" : "Add to Cart"}</span><span className="hidden lg:inline">{allSelectedInCart ? "Added" : selectedCount ? `Add ${selectedCount} to Cart` : "Add to Cart"}</span></Button>
//               )}

//               {canEdit && (
//                 <DropdownMenu>
//                   <DropdownMenuTrigger asChild>
//                     <Button size="sm" className="h-8 gap-1 px-2 text-[10px] sm:text-xs lg:hidden" disabled={!selectedCount}>
//                       Actions <ChevronDown className="size-3" />
//                     </Button>
//                   </DropdownMenuTrigger>

//                   <DropdownMenuContent align="end" className="w-44 lg:hidden">
//                     {!isAllView && (
//                       <>
//                         <DropdownMenuItem disabled={isMoving} onSelect={() => handleMovePosition("top")}>
//                           <ArrowUpToLine />Move to Top
//                         </DropdownMenuItem>
//                         <DropdownMenuItem disabled={isMoving} onSelect={() => handleMovePosition("bottom")}>
//                           <ArrowDownToLine />Move to Bottom
//                         </DropdownMenuItem>
//                       </>
//                     )}
//                     {/* <DropdownMenuItem onSelect={() => reorderProducts("top")}>
//                     <ArrowUpToLine />Move to Top
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onSelect={() => reorderProducts("bottom")}>
//                     <ArrowDownToLine />Move to Bottom
//                   </DropdownMenuItem> */}
//                     <DropdownMenuItem onSelect={() => { setDuplicate(false); setNewGroupName(null); setProductToMove(selectedProducts); }}>
//                       <Folder />Change Group
//                     </DropdownMenuItem>
//                     <DropdownMenuItem onSelect={() => { setDuplicate(true); setNewGroupName(null); setProductToMove(selectedProducts); }}>
//                       <Copy />Duplicate
//                     </DropdownMenuItem>
//                   </DropdownMenuContent>
//                 </DropdownMenu>
//               )}
//             </div>
//           </div>
//         )}

//         <div className="min-h-0 flex-1 p-2 lg:p-3">
//           {allProducts.length === 0 ? (
//             <EmptyProductsCard canAddProducts={canAddProducts} />
//           ) : products.length === 0 ? (
//             <div className="grid min-h-[240px] place-items-center text-sm text-muted-foreground">
//               {isGroupFiltered ? "No products match your filters." : "No products match your search."}
//             </div>
//           ) : (
//             <DndContext
//               sensors={sensors}
//               collisionDetection={closestCenter}
//               onDragStart={({ active }) => setActiveProductId(active.id)}
//               // onDragCancel={() => setActiveProductId(null)}
//               // onDragEnd={({ active, over }) => {
//               //   setActiveProductId(null);
//               //   if (canEdit && layout === "list" && over && active.id !== over.id) {
//               //     reorderProducts(null, active.id, over.id);
//               //   }
//               // }}
//               onDragCancel={() => {
//                 setActiveProductId(null);
//                 document.activeElement?.blur();
//               }}
//               onDragEnd={({ active, over }) => {
//                 setActiveProductId(null);
//                 document.activeElement?.blur();
//                 if (canEdit && layout === "list" && !isAllView && over && active.id !== over.id) {
//                   persistDragReorder(active.id, over.id);
//                 }
//               }}
//             >
//               <SortableContext items={products.map((product) => product.id)} strategy={verticalListSortingStrategy}>
//                 <div className="no-scrollbar h-full overflow-y-auto">
//                   <div
//                     className={cn(
//                       "grid gap-2 sm:gap-3",
//                       layout === "list"
//                         ? "grid-cols-1"
//                         : "grid-cols-1 min-[460px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
//                     )}
//                   >
//                     {products.map((product) => (
//                       <SavedProductCard
//                         key={product.id}
//                         product={product}
//                         groupName={groupsByProductId?.get(product.id)?.name ?? fallbackGroupName}
//                         isUngrouped={isAllView && !groupsByProductId.has(product.id)}
//                         layout={layout}
//                         selected={selectedIds.includes(product.id)}
//                         onSelect={() => setSelection({ group: selectionKey, ids: selectedIds.includes(product.id) ? selectedIds.filter((id) => id !== product.id) : [...selectedIds, product.id] })}
//                         cartQuantity={cartQuantities.get(getCartProductId(product)) ?? 0}
//                         // onAddToCart={addItem}
//                         onAddToCart={(product) => addGuideProductsToCart([product])}
//                         onIncrement={() => incrementItem(getCartProductId(product))}
//                         onDecrement={() => decrementItem(getCartProductId(product))}
//                         onChangeGroup={(product) => { setDuplicate(false); setNewGroupName(null); setProductToMove([product]); }}
//                         onEditPar={openEditParDialog}
//                         onToggleEssential={toggleEssential}
//                         onUpdateNote={updateNote}
//                         onRequestDelete={setProductToDelete}
//                         canEdit={canEdit}
//                         canPlaceOrder={canPlaceOrder}
//                         isAllView={isAllView}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </SortableContext>
//               <DragOverlay>
//                 {activeProduct ? (
//                   <div className="flex items-center gap-3 rounded-lg border border-primary/80 bg-background/95 p-3 shadow-2xl">
//                     <GripVertical className="size-4 text-primary" />
//                     <div className="size-12 shrink-0 overflow-hidden rounded">
//                       <ProductImage product={activeProduct} listLayout />
//                     </div>
//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-semibold">{activeProduct.name}</p>
//                       <p className="text-sm text-muted-foreground">{formatPrice(activeProduct.price, activeProduct.unit)}</p>
//                     </div>
//                   </div>
//                 ) : null}
//               </DragOverlay>
//             </DndContext>
//           )}
//         </div>
//       </section>

//       <Dialog
//         open={Boolean(productToMove)}
//         // onOpenChange={(open) => !open && setProductToMove(null)}
//         onOpenChange={(open) => {
//           if (!open) {
//             setProductToMove(null);
//             setNewGroupName(null); // reset the create form when closing
//           }
//         }}

//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>{duplicate ? "Duplicate to Group" : "Change Group"}</DialogTitle>
//             <DialogDescription>
//               {duplicate ? "Copy" : "Move"} the selected products to another group in {selectedOrder.name}.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-2 py-2">
//             {selectedOrder.groups.map((group) => (
//               <Button
//                 key={group.id}
//                 variant={
//                   group.id === selectedGroup.id ? "secondary" : "outline"
//                 }
//                 className="h-11 w-full justify-between"
//                 disabled={group.id === selectedGroup.id || isMoving}
//                 onClick={() => moveProductToGroup(group.id)}
//               >
//                 <span className="truncate">{group.name}</span>
//                 <span className="rounded-full bg-background/70 px-2 py-0.5 text-xs">
//                   {group.products.length}
//                 </span>
//               </Button>
//             ))}
//           </div>
//           {/* {duplicate && ( */}
//           <div className="space-y-3 border-t pt-3">
//             <Button
//               type="button"
//               variant="outline"
//               className="w-full justify-start"
//               aria-expanded={newGroupName !== null}
//               aria-controls="duplicate-create-group"
//               disabled={isMoving}
//               onClick={() => setNewGroupName((name) => name ?? "")}
//             >
//               <Plus className="size-4" />
//               Create group
//             </Button>
//             {newGroupName !== null && (

//               // <form
//               //   id="duplicate-create-group"
//               //   className="space-y-2"
//               //   onSubmit={(event) => {
//               //     event.preventDefault();
//               //     const name = newGroupName.trim();
//               //     if (!name || !productToMove?.length) return;

//               //     const group = {
//               //       id: crypto.randomUUID(),
//               //       name,
//               //       products: productToMove.map((product) => ({ ...product })),
//               //     };
//               //     setQuickOrders((orders) =>
//               //       orders.map((order) =>
//               //         order.id === selectedOrder.id
//               //           ? touchOrder({ ...order, groups: [...order.groups, group] })
//               //           : order,
//               //       ),
//               //     );
//               //     setProductToMove(null);
//               //     setNewGroupName(null);
//               //     setSelection({ group: selectionKey, ids: [] });
//               //     toast.success(`Created "${name}" with the selected products.`);
//               //   }}
//               // >
//               <form
//                 id="dialog-create-group"
//                 className="space-y-2"
//                 onSubmit={(event) => {
//                   event.preventDefault();
//                   const name = newGroupName.trim();
//                   if (!name) return;

//                   if (duplicate) {
//                     handleDuplicate({ newGroupName: name });
//                   } else {
//                     handleMoveToNewGroup(name);
//                   }
//                 }}
//               >
//                 <label htmlFor="duplicate-group-name" className="block text-sm font-medium">
//                   Group name
//                 </label>
//                 <Input
//                   id="duplicate-group-name"
//                   autoFocus
//                   value={newGroupName}
//                   onChange={(event) => setNewGroupName(event.target.value)}
//                   placeholder="Enter group name"
//                   required
//                 />
//                 <div className="flex justify-end pt-2">
//                   <Button type="submit" disabled={!newGroupName.trim() || isMoving}>
//                     Create
//                   </Button>
//                 </div>
//               </form>
//             )}
//           </div>
//           {/* // )} */}
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={Boolean(productToDelete)}
//         onOpenChange={(open) => !open && !isDeletingProduct && setProductToDelete(null)}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>Delete Product</DialogTitle>
//             <DialogDescription>
//               Remove {productToDelete?.name} from {selectedGroup.name}?
//             </DialogDescription>
//           </DialogHeader>

//           <DialogFooter>
//             <Button variant="outline" onClick={() => setProductToDelete(null)}>
//               Cancel
//             </Button>
//             {/* <Button variant="destructive" onClick={confirmDeleteProduct}>
//               Delete
//             </Button> */}
//             <Button
//               variant="destructive"
//               onClick={confirmDeleteProduct}
//               disabled={isDeletingProduct}
//             >
//               {isDeletingProduct && <Loader2 className="size-4 animate-spin" />}
//               {isDeletingProduct ? "Deleting..." : "Delete"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={Boolean(productToEditPar)}
//         onOpenChange={(open) => {
//           if (!open) {
//             setProductToEditPar(null);
//             setParDraft("");
//           }
//         }}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>Edit PAR</DialogTitle>
//             <DialogDescription>
//               Update the PAR value for {productToEditPar?.name}.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-2 py-2">
//             <Input
//               type="number"
//               min="0"
//               value={parDraft}
//               onChange={(event) => setParDraft(event.target.value)}
//               placeholder="Enter PAR"
//               aria-label="PAR value"
//             />
//           </div>

//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => {
//                 setProductToEditPar(null);
//                 setParDraft("");
//               }}
//             >
//               Cancel
//             </Button>
//             <Button onClick={saveProductPar} disabled={isSavingPar}>Save</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }


// Radhika changed after 6: 15 PM
// "use client";

// import { useState } from "react";
// import { DndContext, DragOverlay, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
// import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";
// import Link from "next/link";
// import { toast } from "sonner";
// import {
//   ArrowUpToLine,
//   ArrowDownToLine,
//   Copy,
//   Folder,
//   GripVertical,
//   ChevronLeft,
//   ChevronDown,
//   LayoutGrid,
//   List,
//   MoveRight,
//   MoreVertical,
//   Package2,
//   Plus,
//   Search,
//   ShoppingBasket,
//   ShoppingCart,
//   Trash2,
// } from "lucide-react";

// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuRadioGroup,
//   DropdownMenuRadioItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Input } from "@/components/ui/input";
// import { useCart, useQuickOrders } from "@/app/context/app-context";
// import { getCategoryPlaceholderImage } from "@/lib/category-placeholder-images";
// import { resolveItemImageUrl } from "@/lib/api/itemsApi";
// import { cn } from "@/lib/utils";
// import { useIsMobile } from "@/hooks/use-mobile";

// function formatPrice(price, unit) {
//   return `$${Number(price).toFixed(2)} / ${unit}`;
// }

// function touchOrder(order) {
//   return {
//     ...order,
//     updatedAt: new Date().toISOString(),
//   };
// }

// function ProductImage({ product, listLayout }) {
//   const resolvedImg = resolveItemImageUrl(product.image) || product.image;
//   const categoryFallback = getCategoryPlaceholderImage(product.category);
//   const initialImage = resolvedImg || categoryFallback;

//   const [imgSrc, setImgSrc] = useState(initialImage);
//   const [prevInitial, setPrevInitial] = useState(initialImage);

//   if (prevInitial !== initialImage) {
//     setPrevInitial(initialImage);
//     setImgSrc(initialImage);
//   }

//   return (
//     <div
//       className={cn(
//         "relative overflow-hidden bg-muted",
//         listLayout
//           ? "size-full"
//           : "aspect-[1.15] sm:aspect-[1.2] xl:aspect-[1.28]",
//       )}
//     >
//       <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,var(--muted),var(--background))] text-primary/70">
//         <Package2 className="size-8 sm:size-10" />
//       </div>
//       {/* eslint-disable-next-line @next/next/no-img-element */}
//       <img
//         src={imgSrc}
//         alt={product.name}
//         className="absolute inset-0 size-full object-cover"
//         onError={() => {
//           if (imgSrc !== categoryFallback) {
//             setImgSrc(categoryFallback);
//           }
//         }}
//       />
//     </div>
//   );
// }

// function EmptyProductsCard({ canAddProducts }) {
//   return (
//     <div className="flex min-h-[320px] items-center justify-center">
//       <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
//         <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
//           <ShoppingBasket className="size-8 text-muted-foreground" />
//         </div>

//         <h3 className="text-lg font-semibold">No products yet</h3>

//         <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
//           Add products from the catalog to build this order guide group.
//         </p>

//         {canAddProducts ? (
//           <Button asChild className="mt-5 h-9">
//             <Link href="/catalog">
//               <Plus className="size-4" />
//               Add Products
//             </Link>
//           </Button>
//         ) : null}
//       </div>
//     </div>
//   );
// }

// function SavedProductCard({
//   product,
//   layout,
//   selected,
//   onSelect,
//   cartQuantity,
//   onAddToCart,
//   onIncrement,
//   onDecrement,
//   onChangeGroup,
//   onEditPar,
//   onRequestDelete,
//   canEdit,
//   canPlaceOrder,
// }) {
//   const [draftQuantity, setDraftQuantity] = useState(1);
//   const isInCart = cartQuantity > 0;
//   const quantity = isInCart ? cartQuantity : draftQuantity;
//   const parValue = product.par;
//   const listLayout = layout === "list";
//   const { setNodeRef, setActivatorNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
//     id: product.id,
//     disabled: !canEdit || !listLayout,
//   });
//   const categoryLabel = product.category || product.subcategory;
//   const orderControls = canPlaceOrder ? (
//     <div className="grid w-full grid-cols-[1fr_2fr] gap-2">
//       <div className="grid h-8 grid-cols-3 overflow-hidden rounded-md border bg-background">
//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label={`Decrease ${product.name} quantity`}
//           className="h-full w-full min-w-0 rounded-none"
//           onClick={() => {
//             if (isInCart) {
//               onDecrement(product.id);
//               return;
//             }

//             setDraftQuantity((current) => Math.max(1, current - 1));
//           }}
//         >
//           <span className="grid size-full place-items-center">-</span>
//         </Button>

//         <Input
//           value={quantity}
//           readOnly
//           aria-label={`${product.name} quantity`}
//           className="h-full rounded-none border-0 px-0 text-center text-xs font-normal shadow-none focus-visible:ring-0"
//         />

//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label={`Increase ${product.name} quantity`}
//           className="h-full w-full min-w-0 rounded-none"
//           onClick={() => {
//             if (isInCart) {
//               onIncrement(product.id);
//               return;
//             }

//             setDraftQuantity((current) => current + 1);
//           }}
//         >
//           <span className="grid size-full place-items-center">+</span>
//         </Button>
//       </div>

//       <Button
//         variant={isInCart ? "secondary" : "default"}
//         className="h-8 min-w-0 rounded-md px-2 text-[0.65rem] font-bold lg:text-xs"
//         onClick={() => {
//           if (!isInCart) {
//             onAddToCart(product, draftQuantity);
//           }
//         }}
//       >
//         <ShoppingCart />
//         <span className="truncate">
//           {isInCart ? "Added" : "Add to Cart"}
//         </span>
//       </Button>
//     </div>
//   ) : null;

//   return (
//     <article
//       ref={setNodeRef}
//       style={{ transform: CSS.Transform.toString(transform), transition }}
//       className={cn(
//         "relative min-w-0 overflow-hidden rounded-lg border bg-card text-card-foreground",
//         listLayout && "flex items-start gap-2 p-2.5 sm:gap-3",
//         listLayout && canEdit && "pr-11",
//         isDragging && "opacity-40",
//         listLayout && selected && "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/40",
//       )}
//     >
//       {(canEdit || canPlaceOrder) && (
//         <div className={cn(
//           "flex shrink-0 flex-col items-center",
//           listLayout ? "w-6 self-stretch justify-between gap-3 py-1" : "absolute left-2 top-2 z-10",
//         )}>
//           <input
//             type="checkbox"
//             checked={selected}
//             onChange={onSelect}
//             aria-label={`Select ${product.name}`}
//             className="size-4 shrink-0 cursor-pointer accent-blue-600"
//           />
//         {listLayout && canEdit && (
//           <button
//             ref={setActivatorNodeRef}
//             type="button"
//             aria-label={`Drag ${product.name}`}
//             className="grid size-6 shrink-0 touch-none cursor-grab place-items-center rounded text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing"
//             {...attributes}
//             {...listeners}
//           >
//             <GripVertical className="size-4" />
//           </button>
//         )}
//         </div>
//       )}
//       {canEdit ? (
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button
//               variant="outline"
//               size="icon-sm"
//               aria-label={`${product.name} options`}
//               className={cn("absolute right-2 top-2 z-10 text-muted-foreground", listLayout ? "border-0 bg-transparent shadow-none" : "bg-background/95 shadow-sm")}
//             >
//               <MoreVertical />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end" className="w-44">
//             <DropdownMenuItem onSelect={() => onChangeGroup(product)}>
//               <MoveRight className="size-4" />
//               Change Group
//             </DropdownMenuItem>
//             <DropdownMenuItem onSelect={() => onEditPar(product)}>
//               <Package2 className="size-4" />
//               Edit PAR
//             </DropdownMenuItem>
//             <DropdownMenuItem
//               variant="destructive"
//               onSelect={() => onRequestDelete(product)}
//             >
//               <Trash2 className="size-4" />
//               Delete
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       ) : null}
//       <div
//         className={cn(
//           "relative",
//           listLayout && "w-12 shrink-0",
//         )}
//       >
//         <Link
//           href={`/catalog/details/?id=${encodeURIComponent(product.id)}`}
//           aria-label={`View details for ${product.name}`}
//           className={cn(
//             "block overflow-hidden rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
//             listLayout ? "h-12" : "h-full",
//           )}
//         >
//           <ProductImage product={product} listLayout={listLayout} />
//         </Link>

//         {parValue != null && parValue !== "" && !listLayout ? (
//           <div className="absolute bottom-2 right-2 rounded-md bg-blue-500/90 px-2 py-1 text-xs font-semibold text-white shadow-sm">
//             PAR {parValue}
//           </div>
//         ) : null}

//         {parValue != null && parValue !== "" && listLayout ? (
//           <div className="mt-1 rounded-md bg-blue-500/90 px-1 py-0.5 text-center text-[0.6rem] font-semibold text-white shadow-sm">
//             PAR {parValue}
//           </div>
//         ) : null}
//       </div>

//       <div
//         className={cn(
//           "relative space-y-1.5 p-2 lg:space-y-2 ",
//           listLayout && "grid min-w-0 flex-1 grid-cols-1 gap-2 self-stretch space-y-0 p-0 sm:grid-cols-[minmax(0,1fr)_18rem] sm:items-center sm:gap-4",
//         )}
//       >
//         <div className={cn("min-w-0 space-y-1", listLayout && "flex-1")}>
//           <div className="min-w-0 sm:flex sm:items-center sm:gap-2">
//             <Link
//               href={`/catalog/details/?id=${encodeURIComponent(product.id)}`}
//               className="block min-w-0 truncate text-[0.72rem] font-bold outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring lg:text-sm"
//             >
//               {product.name}
//             </Link>
//             {listLayout && categoryLabel ? (
//               <Badge
//                 variant="secondary"
//                 className="hidden h-5 shrink-0 px-1.5 text-[0.6rem] font-semibold sm:inline-flex"
//               >
//                 <span className="truncate">{categoryLabel}</span>
//               </Badge>
//             ) : null}
//           </div>
//           {listLayout ? (
//             <>
//               {categoryLabel ? (
//                 <Badge
//                   variant="secondary"
//                   className="h-5 max-w-full px-1.5 text-[0.6rem] font-semibold sm:hidden"
//                 >
//                   <span className="truncate">{categoryLabel}</span>
//                 </Badge>
//               ) : null}
//               <p className="truncate text-[0.7rem] font-medium text-muted-foreground lg:text-xs">
//                 {product.sku ? `Item code: ${product.sku}` : "Item code: —"}
//                 <span className="px-1.5 text-border">|</span>
//                 Pack Size: 1 {product.unit}
//               </p>
//             </>
//           ) : (
//             <>
//               <div className="flex items-start justify-between gap-2 text-[0.64rem] font-semibold text-muted-foreground lg:text-xs">
//                 <p className="min-w-0 truncate leading-tight">
//                   {product.subcategory || product.category || product.sku}
//                 </p>
//               </div>
//               <div className="grid gap-0.5 text-[0.6rem] font-medium text-muted-foreground lg:text-[0.7rem]">
//                 <span className="truncate">Pack Size: 1 {product.unit}</span>
//               </div>
//             </>
//           )}

//           <p
//             className={cn(
//               "text-[0.95rem] font-bold lg:text-base",
//               listLayout && "text-sm lg:text-sm",
//             )}
//           >
//             {formatPrice(product.price, product.unit)}
//           </p>
//         </div>

//         {orderControls}
//       </div>
//     </article>
//   );
// }

// export function OrderGuideProductsList({
//   selectedOrder,
//   selectedGroup,
//   setQuickOrders,
//   onBack,
//   canEdit,
//   canAddProducts,
//   canPlaceOrder,
// }) {
//   const { items, addItem, incrementItem, decrementItem } =
//     useCart();
//   const { dashboardQuickOrderIds, setDashboardQuickOrderIds } =
//     useQuickOrders();
//   const [productToMove, setProductToMove] = useState(null);
//   const [duplicate, setDuplicate] = useState(false);
//   const [activeProductId, setActiveProductId] = useState(null);
//   const sensors = useSensors(
//     useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
//     useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
//   );
//   const [newGroupName, setNewGroupName] = useState(null);
//   const [selection, setSelection] = useState({ group: null, ids: [] });
//   const selectionKey = `${selectedOrder?.id}:${selectedGroup?.id}`;
//   const selectedIds = selection.group === selectionKey ? selection.ids : [];
//   const [productToDelete, setProductToDelete] = useState(null);
//   const [productToEditPar, setProductToEditPar] = useState(null);
//   const [parDraft, setParDraft] = useState("");
//   const [productSearch, setProductSearch] = useState("");
//   const [sortBy, setSortBy] = useState("custom");
//   const isMobile = useIsMobile();
//   const [preferredLayout, setLayout] = useState(null);
//   const layout = preferredLayout ?? (isMobile ? "list" : "card");

//   const allProducts = selectedGroup?.products ?? [];
//   const normalizedSearch = productSearch.trim().toLowerCase();
//   const filteredProducts = normalizedSearch
//     ? allProducts.filter((product) =>
//         [product.name, product.sku, product.category, product.subcategory].some(
//           (value) =>
//             String(value ?? "")
//               .toLowerCase()
//               .includes(normalizedSearch),
//         ),
//       )
//     : allProducts;
//   const [sortField, sortDirection] = sortBy.split("-");
//   const products = [...filteredProducts].sort((a, b) => {
//     if (sortBy === "custom") return 0;
//     const field = sortField === "code" ? "sku" : "name";
//     const comparison = String(a[field] ?? "").localeCompare(
//       String(b[field] ?? ""),
//       undefined,
//       {
//         numeric: true,
//         sensitivity: "base",
//       },
//     );
//     return sortDirection === "desc" ? -comparison : comparison;
//   });

//   const activeProduct = products.find((product) => product.id === activeProductId);
//   const cartQuantities = new Map(items.map((item) => [item.id, item.quantity]));

//   const selectedProducts = products.filter((product) => selectedIds.includes(product.id));
//   const selectedCount = selectedProducts.length;
//   const allSelected = products.length > 0 && selectedCount === products.length;
//   const isOnDashboard =
//     Boolean(selectedOrder) && dashboardQuickOrderIds.includes(selectedOrder.id);

//   function toggleDashboardQuickOrder() {
//     if (!selectedOrder) return;

//     if (isOnDashboard) {
//       setDashboardQuickOrderIds((ids) =>
//         ids.filter((id) => id !== selectedOrder.id),
//       );
//       toast.success("Removed from the Quick Order card.");
//       return;
//     }

//     if (dashboardQuickOrderIds.length >= 4) {
//       toast.error("You can show only 4 quick orders on the overview.");
//       return;
//     }

//     setDashboardQuickOrderIds((ids) => [...ids, selectedOrder.id]);
//     toast.success("Added to the Quick Order card.");
//   }

//   function reorderProducts(position, draggedId, targetId) {
//     const visibleIds = products.map((product) => product.id);
//     let reorderedIds;
//     if (draggedId != null) {
//       const from = visibleIds.indexOf(draggedId);
//       const to = visibleIds.indexOf(targetId);
//       if (from < 0 || to < 0) return;
//       reorderedIds = arrayMove(visibleIds, from, to);
//     } else {
//       const moving = visibleIds.filter((id) => selectedIds.includes(id));
//       const remaining = visibleIds.filter((id) => !selectedIds.includes(id));
//       reorderedIds = position === "top" ? [...moving, ...remaining] : [...remaining, ...moving];
//     }
//     // Keep filtered-out products in their existing positions.
//     let visibleIndex = 0;
//     const orderedIds = allProducts.map((product) =>
//       visibleIds.includes(product.id) ? reorderedIds[visibleIndex++] : product.id,
//     );
//     const ranks = new Map(orderedIds.map((id, index) => [id, index]));
//     setSortBy("custom");
//     setQuickOrders((orders) => orders.map((order) =>
//       order.id !== selectedOrder.id ? order : touchOrder({
//         ...order,
//         ...(selectedGroup.isAll ? { productOrderIds: orderedIds } : {}),
//         groups: order.groups.map((group) =>
//           !selectedGroup.isAll && group.id !== selectedGroup.id ? group : {
//             ...group,
//             products: [...group.products].sort((a, b) => ranks.get(a.id) - ranks.get(b.id)),
//           },
//         ),
//       }),
//     ));
//   }

//   function removeFromGroup(productId) {
//     if (!selectedOrder || !selectedGroup) return;

//     setQuickOrders((orders) =>
//       orders.map((order) =>
//         order.id === selectedOrder.id
//           ? touchOrder({
//               ...order,
//               groups: order.groups.map((group) =>
//                 selectedGroup.isAll || group.id === selectedGroup.id
//                   ? {
//                       ...group,
//                       products: group.products.filter(
//                         (product) => product.id !== productId,
//                       ),
//                     }
//                   : group,
//               ),
//             })
//           : order,
//       ),
//     );
//   }

//   function updateProductInGroup(productId, updates) {
//     if (!selectedOrder || !selectedGroup) return;

//     setQuickOrders((orders) =>
//       orders.map((order) =>
//         order.id === selectedOrder.id
//           ? touchOrder({
//               ...order,
//               groups: order.groups.map((group) =>
//                 selectedGroup.isAll || group.id === selectedGroup.id
//                   ? {
//                       ...group,
//                       products: group.products.map((product) =>
//                         product.id === productId
//                           ? {
//                               ...product,
//                               ...updates,
//                             }
//                           : product,
//                       ),
//                     }
//                   : group,
//               ),
//             })
//           : order,
//       ),
//     );
//   }

//   function moveProductToGroup(targetGroupId) {
//     if (!selectedOrder || !selectedGroup || !productToMove) return;
//     const movingIds = productToMove.map((product) => product.id);
//     setQuickOrders((orders) => orders.map((order) => order.id !== selectedOrder.id ? order : touchOrder({
//       ...order,
//       groups: order.groups.map((group) => {
//         if (group.id === targetGroupId) {
//           return { ...group, products: [...group.products, ...productToMove
//             .filter((product) => !group.products.some((existing) => existing.id === product.id))
//             .map((product) => ({ ...product, par: group.par ?? product.par ?? null }))] };
//         }
//         if (!duplicate && (selectedGroup.isAll || group.id === selectedGroup.id)) {
//           return { ...group, products: group.products.filter((product) => !movingIds.includes(product.id)) };
//         }
//         return group;
//       }),
//     })));
//     setProductToMove(null);
//     setSelection({ group: selectionKey, ids: [] });
//   }

//   function confirmDeleteProduct() {
//     if (!productToDelete) return;

//     removeFromGroup(productToDelete.id);
//     setProductToDelete(null);
//   }

//   function openEditParDialog(product) {
//     setProductToEditPar(product);
//     setParDraft(
//       product.par === null || product.par === undefined
//         ? ""
//         : String(product.par),
//     );
//   }

//   function saveProductPar() {
//     if (!productToEditPar) return;

//     const nextPar = parDraft.trim() === "" ? null : Number(parDraft);
//     if (nextPar !== null && (!Number.isFinite(nextPar) || nextPar < 0)) return;

//     updateProductInGroup(productToEditPar.id, {
//       par: nextPar,
//     });

//     setProductToEditPar(null);
//     setParDraft("");
//   }

//   if (!selectedOrder || !selectedGroup) {
//     return (
//       <section className="grid h-full min-h-[420px] place-items-center rounded-lg border bg-card">
//         <p className="text-sm text-muted-foreground">
//           Select or create a group to begin.
//         </p>
//       </section>
//     );
//   }

//   return (
//     <>
//       <section className="flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-lg border bg-card shadow-sm">
//         <div className="flex shrink-0 flex-col gap-2 p-2 sm:flex-row sm:items-start sm:justify-between lg:p-3">
//           <div className="flex min-w-0 gap-2 lg:gap-3">
//             <Button
//               variant="outline"
//               size="icon-sm"
//               className="mt-0.5 shrink-0 lg:hidden"
//               aria-label="Back to order guides"
//               onClick={onBack}
//             >
//               <ChevronLeft />
//             </Button>

//             <div className="min-w-0">
//               <div className="flex min-w-0 items-center gap-2 text-[0.7rem] font-semibold text-muted-foreground lg:text-xs">
//                 <span className="truncate">{selectedOrder.name}</span>
//                 <span>/</span>
//                 <span className="truncate text-foreground">
//                   {selectedGroup.name}
//                 </span>
//               </div>

//               <div className="mt-1 flex min-w-0 items-center gap-2">
//                 <h2 className="truncate text-lg font-bold lg:text-xl">
//                   {selectedGroup.name}
//                 </h2>
//                 <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
//                   {normalizedSearch
//                     ? `${products.length} of ${allProducts.length} items`
//                     : selectedGroup.isAll
//                       ? `${selectedOrder.groups.reduce((total, group) => total + group.products.length, 0)} items · ${allProducts.length} unique`
//                       : `${allProducts.length} items`}
//                 </Badge>
//               </div>
//             </div>
//           </div>

//           <div className="flex w-full min-w-0 flex-wrap items-center gap-2 [&>a]:flex-1 [&>button]:flex-1 sm:w-auto sm:self-center sm:[&>a]:flex-none sm:[&>button]:flex-none">
//             {canAddProducts ? (
//               <Button asChild variant="outline" size="sm" className="h-8">
//                 <Link href="/catalog">
//                   <Plus className="size-4" />
//                   Add Products
//                 </Link>
//               </Button>
//             ) : null}

//             {canAddProducts ? (
//               <Button
//                 type="button"
//                 variant={isOnDashboard ? "destructive" : "outline"}
//                 size="sm"
//                 className="h-8"
//                 onClick={toggleDashboardQuickOrder}
//               >
//                 {!isOnDashboard ? <Plus className="size-4" /> : null}
//                 {isOnDashboard
//                   ? "Remove from Quick Order"
//                   : "Add to Quick Order"}
//               </Button>
//             ) : null}
//           </div>
//         </div>

//         <div className="flex shrink-0 flex-wrap items-center gap-2 border-b px-2 pb-2 pt-0 lg:px-3 lg:pb-3">
//           <div className="relative min-w-0 basis-full sm:basis-auto sm:flex-1">
//             <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
//             <Input
//               value={productSearch}
//               onChange={(event) => setProductSearch(event.target.value)}
//               placeholder="Search products..."
//               aria-label="Search order guide products"
//               className="h-9 pl-9 text-sm"
//             />
//           </div>

//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="outline" className="h-9">
//                 Sort by <ChevronDown className="size-4" />
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className="w-48">
//               <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
//                 <DropdownMenuRadioItem value="custom">Custom order</DropdownMenuRadioItem>
//                 <DropdownMenuRadioItem value="name-asc">
//                   Item name A-Z
//                 </DropdownMenuRadioItem>
//                 <DropdownMenuRadioItem value="name-desc">
//                   Item name Z-A
//                 </DropdownMenuRadioItem>
//                 <DropdownMenuRadioItem value="code-asc">
//                   Item code A-Z
//                 </DropdownMenuRadioItem>
//                 <DropdownMenuRadioItem value="code-desc">
//                   Item code Z-A
//                 </DropdownMenuRadioItem>
//               </DropdownMenuRadioGroup>
//             </DropdownMenuContent>
//           </DropdownMenu>
//           <div
//             role="group"
//             aria-label="Product layout"
//             className="flex items-center rounded-lg border bg-muted/40 p-1"
//           >
//             <Button
//               variant={layout === "list" ? "secondary" : "ghost"}
//               size="icon-sm"
//               className={
//                 layout === "list" ? "shadow-sm" : "text-muted-foreground"
//               }
//               aria-label="List layout"
//               title="List layout"
//               aria-pressed={layout === "list"}
//               onClick={() => setLayout("list")}
//             >
//               <List className="size-4" />
//             </Button>
//             <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />
//             <Button
//               variant={layout === "card" ? "secondary" : "ghost"}
//               size="icon-sm"
//               className={
//                 layout === "card" ? "shadow-sm" : "text-muted-foreground"
//               }
//               aria-label="Card layout"
//               title="Card layout"
//               aria-pressed={layout === "card"}
//               onClick={() => setLayout("card")}
//             >
//               <LayoutGrid className="size-4" />
//             </Button>
//           </div>

//         </div>

//         {products.length > 0 && (canEdit || canPlaceOrder) && (
//           <div className="mx-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-blue-50 p-2 lg:mx-3 dark:bg-blue-950/40 mt-2">
//             <label className="flex shrink-0 cursor-pointer items-center gap-2 text-[10px] font-medium sm:text-xs">
//               <input type="checkbox" checked={allSelected}
//                 ref={(node) => { if (node) node.indeterminate = selectedCount > 0 && !allSelected; }}
//                 onChange={() => setSelection({ group: selectionKey, ids: allSelected ? [] : products.map((product) => product.id) })}
//                 aria-label="Select all products" className="size-4 accent-blue-600" />
//               {selectedCount ? `${selectedCount} selected` : "Select all"}
//             </label>
//             <div className="ml-auto flex items-center gap-1.5 lg:flex-wrap lg:gap-2">
//             {canEdit  && (
//               <div className="hidden flex-wrap gap-2 lg:flex">
//                 <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("top")}><ArrowUpToLine />Move to Top</Button>
//                 <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("bottom")}><ArrowDownToLine />Move to Bottom</Button>
//                 <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => { setDuplicate(false); setProductToMove(selectedProducts); }}><Folder />Change Group</Button>
//                 <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => { setDuplicate(true); setNewGroupName(null); setProductToMove(selectedProducts); }}><Copy />Duplicate</Button>
//               </div>
//             )}
//             {canPlaceOrder && (
//               <Button size="sm" className="h-8 gap-1 px-2 text-[10px] sm:gap-2 sm:px-3 sm:text-xs" disabled={!selectedCount} onClick={() => {
//                 selectedProducts.forEach((product) => { if (!cartQuantities.get(product.id)) addItem(product, 1); });
//               }}><ShoppingCart /><span className="lg:hidden">Add to Cart</span><span className="hidden lg:inline">{selectedCount ? `Add ${selectedCount} to Cart` : "Add to Cart"}</span></Button>
//             )}
//             {canEdit && (
//               <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                   <Button size="sm" className="h-8 gap-1 px-2 text-[10px] sm:text-xs lg:hidden" disabled={!selectedCount}>
//                     Actions <ChevronDown className="size-3" />
//                   </Button>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent align="end" className="w-44 lg:hidden">
//                   <DropdownMenuItem onSelect={() => reorderProducts("top")}>
//                     <ArrowUpToLine />Move to Top
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onSelect={() => reorderProducts("bottom")}>
//                     <ArrowDownToLine />Move to Bottom
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onSelect={() => { setDuplicate(false); setProductToMove(selectedProducts); }}>
//                     <Folder />Change Group
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onSelect={() => { setDuplicate(true); setNewGroupName(null); setProductToMove(selectedProducts); }}>
//                     <Copy />Duplicate
//                   </DropdownMenuItem>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             )}
//             </div>
//           </div>
//         )}

//         <div className="min-h-0 flex-1 p-2 lg:p-3">
//           {allProducts.length === 0 ? (
//             <EmptyProductsCard canAddProducts={canAddProducts} />
//           ) : products.length === 0 ? (
//             <div className="grid min-h-[240px] place-items-center text-sm text-muted-foreground">
//               No products match your search.
//             </div>
//           ) : (
//             <DndContext
//               sensors={sensors}
//               collisionDetection={closestCenter}
//               onDragStart={({ active }) => setActiveProductId(active.id)}
//               onDragCancel={() => setActiveProductId(null)}
//               onDragEnd={({ active, over }) => {
//                 setActiveProductId(null);
//                 if (canEdit && layout === "list" && over && active.id !== over.id) {
//                   reorderProducts(null, active.id, over.id);
//                 }
//               }}
//             >
//               <SortableContext items={products.map((product) => product.id)} strategy={verticalListSortingStrategy}>
//             <div className="no-scrollbar h-full overflow-y-auto">
//               <div
//                 className={cn(
//                   "grid gap-2 sm:gap-3",
//                   layout === "list"
//                     ? "grid-cols-1"
//                     : "grid-cols-1 min-[460px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
//                 )}
//               >
//                 {products.map((product) => (
//                   <SavedProductCard
//                     key={product.id}
//                     product={product}
//                     layout={layout}
//                     selected={selectedIds.includes(product.id)}
//                     onSelect={() => setSelection({ group: selectionKey, ids: selectedIds.includes(product.id) ? selectedIds.filter((id) => id !== product.id) : [...selectedIds, product.id] })}
//                     cartQuantity={cartQuantities.get(product.id) ?? 0}
//                     onAddToCart={addItem}
//                     onIncrement={incrementItem}
//                     onDecrement={decrementItem}
//                     onChangeGroup={(product) => { setDuplicate(false); setProductToMove([product]); }}
//                     onEditPar={openEditParDialog}
//                     onRequestDelete={setProductToDelete}
//                     canEdit={canEdit}
//                     canPlaceOrder={canPlaceOrder}
//                   />
//                 ))}
//               </div>
//             </div>
//               </SortableContext>
//               <DragOverlay>
//                 {activeProduct ? (
//                   <div className="flex items-center gap-3 rounded-lg border border-primary/80 bg-background/95 p-3 shadow-2xl">
//                     <GripVertical className="size-4 text-primary" />
//                     <div className="size-12 shrink-0 overflow-hidden rounded">
//                       <ProductImage product={activeProduct} listLayout />
//                     </div>
//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-semibold">{activeProduct.name}</p>
//                       <p className="text-sm text-muted-foreground">{formatPrice(activeProduct.price, activeProduct.unit)}</p>
//                     </div>
//                   </div>
//                 ) : null}
//               </DragOverlay>
//             </DndContext>
//           )}
//         </div>
//       </section>

//       <Dialog
//         open={Boolean(productToMove)}
//         onOpenChange={(open) => !open && setProductToMove(null)}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>{duplicate ? "Duplicate to Group" : "Change Group"}</DialogTitle>
//             <DialogDescription>
//               {duplicate ? "Copy" : "Move"} the selected products to another group in {selectedOrder.name}.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-2 py-2">
//             {selectedOrder.groups.map((group) => (
//               <Button
//                 key={group.id}
//                 variant={
//                   group.id === selectedGroup.id ? "secondary" : "outline"
//                 }
//                 className="h-11 w-full justify-between"
//                 disabled={group.id === selectedGroup.id}
//                 onClick={() => moveProductToGroup(group.id)}
//               >
//                 <span className="truncate">{group.name}</span>
//                 <span className="rounded-full bg-background/70 px-2 py-0.5 text-xs">
//                   {group.products.length}
//                 </span>
//               </Button>
//             ))}
//           </div>
//           {duplicate && (
//             <div className="space-y-3 border-t pt-3">
//               <Button
//                 type="button"
//                 variant="outline"
//                 className="w-full justify-start"
//                 aria-expanded={newGroupName !== null}
//                 aria-controls="duplicate-create-group"
//                 onClick={() => setNewGroupName((name) => name ?? "")}
//               >
//                 <Plus className="size-4" />
//                 Create group
//               </Button>
//               {newGroupName !== null && (
//                 <form
//                   id="duplicate-create-group"
//                   className="space-y-2"
//                   onSubmit={(event) => {
//                     event.preventDefault();
//                     const name = newGroupName.trim();
//                     if (!name || !productToMove?.length) return;

//                     const group = {
//                       id: crypto.randomUUID(),
//                       name,
//                       products: productToMove.map((product) => ({ ...product })),
//                     };
//                     setQuickOrders((orders) =>
//                       orders.map((order) =>
//                         order.id === selectedOrder.id
//                           ? touchOrder({ ...order, groups: [...order.groups, group] })
//                           : order,
//                       ),
//                     );
//                     setProductToMove(null);
//                     setNewGroupName(null);
//                     setSelection({ group: selectionKey, ids: [] });
//                     toast.success(`Created "${name}" with the selected products.`);
//                   }}
//                 >
//                   <label htmlFor="duplicate-group-name" className="block text-sm font-medium">
//                     Group name
//                   </label>
//                   <Input
//                     id="duplicate-group-name"
//                     autoFocus
//                     value={newGroupName}
//                     onChange={(event) => setNewGroupName(event.target.value)}
//                     placeholder="Enter group name"
//                     required
//                   />
//                   <div className="flex justify-end pt-2">
//                     <Button type="submit" disabled={!newGroupName.trim()}>
//                       Create
//                     </Button>
//                   </div>
//                 </form>
//               )}
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={Boolean(productToDelete)}
//         onOpenChange={(open) => !open && setProductToDelete(null)}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>Delete Product</DialogTitle>
//             <DialogDescription>
//               Remove {productToDelete?.name} from {selectedGroup.name}?
//             </DialogDescription>
//           </DialogHeader>

//           <DialogFooter>
//             <Button variant="outline" onClick={() => setProductToDelete(null)}>
//               Cancel
//             </Button>
//             <Button variant="destructive" onClick={confirmDeleteProduct}>
//               Delete
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={Boolean(productToEditPar)}
//         onOpenChange={(open) => {
//           if (!open) {
//             setProductToEditPar(null);
//             setParDraft("");
//           }
//         }}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>Edit PAR</DialogTitle>
//             <DialogDescription>
//               Update the PAR value for {productToEditPar?.name}.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-2 py-2">
//             <Input
//               type="number"
//               min="0"
//               value={parDraft}
//               onChange={(event) => setParDraft(event.target.value)}
//               placeholder="Enter PAR"
//               aria-label="PAR value"
//             />
//           </div>

//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => {
//                 setProductToEditPar(null);
//                 setParDraft("");
//               }}
//             >
//               Cancel
//             </Button>
//             <Button onClick={saveProductPar}>Save</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }



//changed by Radhika 23/09/2026 --12:02 PM =================================================================================>
// "use client";
// import { useDispatch } from "react-redux";
// import { PutItemSequence, PostCart, DeleteOrderGroupItem, PutOrderGuideQuikorders, Essentialupdate, Notesupdate } from "../../redux/slices/postSlice";
// import { useEffect, useState } from "react";
// import { DndContext, DragOverlay, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
// import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";
// import Link from "next/link";
// import { useTranslations } from "next-intl";
// import { toast } from "sonner";
// import {
//   ArrowUpToLine,
//   ArrowDownToLine,
//   Copy,
//   Folder,
//   GripVertical,
//   ChevronLeft,
//   ChevronDown,
//   LayoutGrid,
//   List,
//   MoveRight,
//   MoreVertical,
//   Package2,
//   Plus,
//   Search,
//   ShoppingBasket,
//   ShoppingCart,
//   StickyNote,
//   Bookmark,
//   Info,
//   Trash2,
//   Loader2,
// } from "lucide-react";

// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuRadioGroup,
//   DropdownMenuRadioItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Input } from "@/components/ui/input";
// import { useCart, useQuickOrders } from "@/app/context/app-context";
// import { ProductDetailsLink } from "@/components/Catalog/ProductDetailsLink";
// import ItemProductImage from "@/components/product-image";
// import { cn } from "@/lib/utils";
// import { useIsMobile } from "@/hooks/use-mobile";
// import { can, canAct, getManageableRoles } from "@/lib/permissions"

// function formatPrice(price, unit) {
//   return `$${Number(price).toFixed(2)} / ${unit}`;
// }

// function touchOrder(order) {
//   return {
//     ...order,
//     updatedAt: new Date().toISOString(),
//   };
// }


// //PRIMARY & SECONDARY GROUP DELETE FUNCTION
// // const deleteOrderGroupItemApiv1_DEL = async (orderGroupItemID) => {
// //   try {
// //     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/${orderGroupItemID}`;

// //     console.log("Delete Order Group items ID:", orderGroupItemID);
// //     console.log("Delete Order Group items URL:", url);

// //     const response = await fetch(url, {
// //       method: "DELETE",
// //       headers: {
// //         Accept: "application/json",
// //         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
// //       },
// //     });

// //     console.log("Delete Order Group items HTTP Status:", response.status);
// //     console.log("Delete Order Group items HTTP OK:", response.ok);

// //     const responseText = await response.text();

// //     console.log("Delete Order Group items Raw Response:", responseText);

// //     let result = null;

// //     try {
// //       result = responseText ? JSON.parse(responseText) : null;
// //     } catch (error) {
// //       console.warn("Response is not JSON:", responseText);
// //     }

// //     console.log("Delete Order Group items Parsed Response:", result);

// //     if (!response.ok) {
// //       throw new Error(
// //         result?.Msg ||
// //           result?.message ||
// //           result?.error ||
// //           `Unable to delete Order Group items. HTTP ${response.status}`,
// //       );
// //     }

// //     if (!result?.success) {
// //       throw new Error(
// //         result?.Msg ||
// //           result?.message ||
// //           result?.error ||
// //           "Failed to delete Order Group items.",
// //       );
// //     }

// //     return result;
// //   } catch (error) {
// //     console.error("Delete Order Group items Error:", error);
// //     throw error;
// //   }
// // };


// //SEONDARY-GROUP_PRODUCT_LIST_CHANGE GROUP

// const changeGroupPUT = async ({
//   itemIds,
//   targetOrderGuideGroupID, // existing group
//   newGroupName,            // OR create a new group
//   modifyBY,
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/move-items`;

//     const requestBody = { itemIds, modifyBY };

//     if (newGroupName) {
//       requestBody.newGroupName = newGroupName;
//     } else {
//       requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID;
//     }

//     console.log("Move Items URL:", url);
//     console.log("Move Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "PUT",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     console.log("Move Items HTTP Status:", response.status);
//     console.log("Move Items HTTP OK:", response.ok);

//     const responseText = await response.text();

//     console.log("Move Items Raw Response:", responseText);

//     let result = null;

//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     console.log("Move Items Parsed Response:", result);

//     // Fail only on an HTTP error or an explicit success:false.
//     // An empty body or a missing "success" field is treated as OK.
//     if (!response.ok || result?.success === false) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to move items. HTTP ${response.status}`,
//       );
//     } // <-- this closing brace was missing

//     return result;
//   } catch (error) {
//     console.error("Move Items Error:", error);
//     throw error;
//   }
// };

// //SECONDARY GROUP_PRODUCT LIST Move to top & Bottom
// const moveTotop = async ({
//   itemIds,
//   position,
//   modifyBY,
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/move-items`;

//     const requestBody = {
//       itemIds,
//       position,
//       modifyBY,
//     };

//     console.log("Move to top Items URL:", url);
//     console.log("Move to top Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "PUT",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     console.log("Move to top Items HTTP Status:", response.status);
//     console.log("Move Items HTTP OK:", response.ok);

//     const responseText = await response.text();

//     console.log("Move to top Items Raw Response:", responseText);

//     let result = null;

//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     console.log("Move to top Items Parsed Response:", result);

//     if (!response.ok) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to Move to top items. HTTP ${response.status}`,
//       );
//     }

//     if (!result?.success) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         "Failed to Move to top items.",
//       );
//     }

//     return result;
//   } catch (error) {
//     console.error("Move to top Items Error:", error);
//     throw error;
//   }
// };

// //Secondary_group_Duplicate items

// const itemsDuplicatePost = async ({
//   itemIds,
//   targetOrderGuideGroupID, // existing group
//   newGroupName,            // OR new group
//   createdBY,
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/duplicate-items`;

//     // Build the body for whichever scenario we're in
//     const requestBody = { itemIds, createdBY };

//     if (newGroupName) {
//       requestBody.newGroupName = newGroupName;                     // create group
//     } else {
//       requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID; // existing group
//     }

//     console.log("Duplicate Items URL:", url);
//     console.log("Duplicate Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "POST",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     const responseText = await response.text();
//     console.log("Duplicate Items Raw Response:", responseText);

//     let result = null;
//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     if (!response.ok) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to duplicate items. HTTP ${response.status}`,
//       );
//     }

//     if (!result?.success) {
//       throw new Error(
//         result?.Msg || result?.message || "Failed to duplicate items.",
//       );
//     }

//     return result; // { success: true, duplicatedCount: 1 }
//   } catch (error) {
//     console.error("Duplicate Items Error:", error);
//     throw error;
//   }
// };


// //SINGLE PAR VALUE UPDATE
// //SECONDARY GROUP_PRODUCT LIST - UPDATE PAR (single item)
// const updateParPUT = async ({ orderGroupItemID, parValue, modifyBY }) => {
//   const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/par/${orderGroupItemID}`;
//   const requestBody = { parValue, modifyBY };

//   console.log("Update PAR URL:", url);
//   console.log("Update PAR Request Body:", requestBody);

//   const response = await fetch(url, {
//     method: "PUT",
//     headers: {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//     },
//     body: JSON.stringify(requestBody),
//   });

//   const responseText = await response.text();
//   console.log("Update PAR Raw Response:", responseText);

//   let result = null;
//   try {
//     result = responseText ? JSON.parse(responseText) : null;
//   } catch (error) {
//     console.warn("Response is not JSON:", responseText);
//   }

//   if (!response.ok) {
//     throw new Error(
//       result?.Msg ||
//       result?.message ||
//       result?.error ||
//       `Unable to update PAR. HTTP ${response.status}`,
//     );
//   }

//   return result; // the updated item
// };




// function ProductImage({ product, listLayout }) {
//   return (
//     <div
//       className={cn(
//         "relative overflow-hidden bg-muted",
//         listLayout
//           ? "size-full"
//           : "aspect-[1.15] sm:aspect-[1.2] xl:aspect-[1.28]",
//       )}
//     >
//       <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,var(--muted),var(--background))] text-primary/70">
//         <Package2 className="size-8 sm:size-10" />
//       </div>
//       <ItemProductImage
//         item={product}
//         className="absolute inset-0 size-full object-cover"
//       />
//     </div>
//   );
// }

// function EmptyProductsCard({ canAddProducts }) {
//   return (
//     <div className="flex min-h-[320px] items-center justify-center">
//       <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
//         <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
//           <ShoppingBasket className="size-8 text-muted-foreground" />
//         </div>

//         <h3 className="text-lg font-semibold">No products yet</h3>

//         <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
//           Add products from the catalog to build this order guide group.
//         </p>

//         {canAddProducts ? (
//           <Button asChild className="mt-5 h-9">
//             <Link href="/catalog">
//               <Plus className="size-4" />
//               Add Products 
//             </Link>
//           </Button>
//         ) : null}
//       </div>
//     </div>
//   );
// }

// function getCartProductId(product) {
//   return String(product.itemNumber || product.sku || product.id).trim();
// }

// function SavedProductCard({
//   product,
//   groupName,
//   isUngrouped,
//   layout,
//   selected,
//   onSelect,
//   cartQuantity,
//   onAddToCart,
//   onIncrement,
//   onDecrement,
//   onChangeGroup,
//   onEditPar,
//   onToggleEssential,
//   onUpdateNote,
//   onRequestDelete,
//   canEdit,
//   canPlaceOrder,
//   isAllView,
// }) {
//   const t = useTranslations("catalog");
//   const [draftQuantity, setDraftQuantity] = useState(1);
//   const isInCart = cartQuantity > 0;
//   const quantity = isInCart ? cartQuantity : draftQuantity;
//   const parValue = product.par;
//   const listLayout = layout === "list";
//   const itemNumber = String(product.itemNumber ?? "").trim() || String(product.sku ?? "").trim();
//   const canDrag = canEdit && listLayout && !isAllView;   // add this
//   const [activeDialog, setActiveDialog] = useState(null);
//   // const [savedNote, setSavedNote] = useState({ text: "", preserve: false });
// const [preserveNote, setPreserveNote] = useState(false); // local only, see note below
// const [isSavingNote, setIsSavingNote] = useState(false);
// const savedNote = { text: product.notes ?? "", preserve: preserveNote };

//   const [noteDraft, setNoteDraft] = useState("");
//   const [preserveNoteDraft, setPreserveNoteDraft] = useState(false);


// // const [isEssential, setIsEssential] = useState(false);
// const isEssential = Boolean(product.essentialItems);
// const [isSavingEssential, setIsSavingEssential] = useState(false);
 
//   const { setNodeRef, setActivatorNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
//     id: product.id,
//     // disabled: !canEdit || !listLayout,
//     disabled: !canDrag,   // CHANGED from: !canEdit || !listLayout
//   });

  


//   const categoryLabel = product.category || product.subcategory;
//   const orderControls = canPlaceOrder ? (
//     <div className="grid w-full grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
//       <div className="grid h-8 grid-cols-3 overflow-hidden rounded-md border bg-background">
//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label={`Decrease ${product.name} quantity`}
//           className="h-full w-full min-w-0 rounded-none"
//           onClick={() => {
//             if (isInCart) {
//               onDecrement(product.id);
//               return;
//             }

//             setDraftQuantity((current) => Math.max(1, current - 1));
//           }}
//         >
//           <span className="grid size-full place-items-center">-</span>
//         </Button>

//         <Input
//           value={quantity}
//           readOnly
//           aria-label={`${product.name} quantity`}
//           className="h-full rounded-none border-0 px-0 text-center text-xs font-normal shadow-none focus-visible:ring-0"
//         />

//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label={`Increase ${product.name} quantity`}
//           className="h-full w-full min-w-0 rounded-none"
//           onClick={() => {
//             if (isInCart) {
//               onIncrement(product.id);
//               return;
//             }

//             setDraftQuantity((current) => current + 1);
//           }}
//         >
//           <span className="grid size-full place-items-center">+</span>
//         </Button>
//       </div>

//       <Button
//         variant={isInCart ? "secondary" : "default"}
//         aria-label={t(isInCart ? "addedToCart" : "addToCart")}
//         className="h-8 min-w-0 rounded-md px-2 text-[0.65rem] font-bold leading-tight lg:text-xs"
//         onClick={() => {
//           if (!isInCart) {
//             onAddToCart(product, draftQuantity);
//           }
//         }}
//       >
//         <ShoppingCart />
//         <span className={cn("min-w-0", !listLayout && "sm:hidden")}>
//           {t(isInCart ? "addedShort" : listLayout ? "addToCart" : "addShort")}
//         </span>
//         {!listLayout && <span className="hidden min-w-0 sm:inline">{t(isInCart ? "addedShort" : "addToCart")}</span>}
//       </Button>
//     </div>
//   ) : null;

//    const [role, setRole] = useState(null)
//     useEffect(() => {
//       setRole(localStorage.getItem("roles"))
//     }, [])

//   const groupBadge = groupName ? (
//     <Badge
//       variant="secondary"
//       title={groupName}
//       className={cn(
//         "max-w-[60%] text-[0.65rem] font-semibold sm:max-w-[45%]",
//         listLayout && isUngrouped
//           ? "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-100"
//           : "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100",
//       )}
//     >
//       <Folder className="shrink-0" data-icon="inline-start" aria-hidden="true" />
//       <span className="truncate">{groupName}</span>
//     </Badge>
//   ) : null;

//   return (
//     <article
//       ref={setNodeRef}
//       style={{ transform: CSS.Transform.toString(transform), transition }}
//       className={cn(
//         "relative min-w-0 overflow-hidden rounded-lg border bg-card text-card-foreground",
//         listLayout && "grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-2 p-2.5 sm:flex sm:gap-3",
//         listLayout && canEdit && "sm:pr-11",
//         isDragging && "opacity-40",
//         listLayout && selected && "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/40",
//       )}
//     >
//       {listLayout && (canEdit || canPlaceOrder) && (
//         <div className="contents sm:flex sm:w-6 sm:shrink-0 sm:flex-col sm:items-center sm:gap-3 sm:py-1">
//           <input
//             type="checkbox"
//             checked={selected}
//             onChange={onSelect}
//             aria-label={`Select ${product.name}`}
//             className="hidden size-4 shrink-0 cursor-pointer accent-blue-600 sm:block"
//           />
//           {/* {listLayout && canEdit && ( */}
//           {canDrag && (
//             <button
//               ref={setActivatorNodeRef}
//               type="button"
//               aria-label={`Drag ${product.name}`}
//               className="grid size-6 shrink-0 touch-none cursor-grab place-items-center rounded text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing max-sm:absolute max-sm:left-3.5 max-sm:top-16 max-sm:z-10 max-sm:bg-background/90"
//               {...attributes}
//               {...listeners}
//             >
//               <GripVertical className="size-4" />
//             </button>
//           )}
//         </div>
//       )}
//       {canEdit ? (
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button
//               variant="outline"
//               size="icon-sm"
//               aria-label={`${product.name} options`}
//               className={cn("absolute right-2 top-2 z-10 text-muted-foreground", listLayout ? "border-0 bg-transparent shadow-none" : "bg-background/95 shadow-sm")}
//             >
//               <MoreVertical />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end" className="w-44">
//             <DropdownMenuItem onSelect={() => onChangeGroup(product)}>
//               <MoveRight className="size-4" />
//               Change Group
//             </DropdownMenuItem>
//             {can(role, "orderGuide.groups") && (
//               <>
//             <DropdownMenuItem onSelect={() => onEditPar(product)}>
//               <Package2 className="size-4" />
//               Edit PAR 
//             </DropdownMenuItem>
//             <DropdownMenuItem
//               variant="destructive"
//               onSelect={() => onRequestDelete(product)}
//             >
//               <Trash2 className="size-4" />
//               Delete
//             </DropdownMenuItem>
//             </>
//             )}
//           </DropdownMenuContent>
//         </DropdownMenu>
//       ) : null}
//       <div
//         className={cn(
//           "relative",
//           listLayout && "w-20 shrink-0 sm:w-12",
//         )}
//       >
//         <ProductDetailsLink
//           productId={itemNumber}
//           aria-label={`View details for ${product.name}`}
//           className={cn(
//             "block overflow-hidden rounded-sm",
//             listLayout ? "h-20 sm:h-12" : "h-full",
//           )}
//         >
//           <ProductImage product={product} listLayout={listLayout} />
//         </ProductDetailsLink>
//         {(canEdit || canPlaceOrder) && (
//           <input
//             type="checkbox"
//             checked={selected}
//             onChange={onSelect}
//             aria-label={`Select ${product.name}`}
//             className={cn("absolute left-1.5 top-1.5 z-10 size-4 cursor-pointer accent-blue-600", listLayout && "sm:hidden")}
//           />
//         )}

//         {!listLayout ? (
//           <div className="pointer-events-none absolute inset-x-2 bottom-2 flex items-end justify-end gap-2">
//             {parValue != null && parValue !== "" ? (
//               <div className="mr-auto truncate rounded-md bg-blue-500/90 px-2 py-1 text-xs font-semibold text-white shadow-sm">
//                 PAR {parValue}
//               </div>
//             ) : null}
//             {groupBadge}
//           </div>
//         ) : null}

//         {parValue != null && parValue !== "" && listLayout ? (
//           <div className="mt-1 rounded-md bg-blue-500/90 px-1 py-0.5 text-center text-[0.6rem] font-semibold text-white shadow-sm">
//             PAR {parValue}
//           </div>
//         ) : null}
//       </div>

//       <div
//         className={cn(
//           "relative space-y-1.5 p-2 lg:space-y-2 ",
//           listLayout && "contents min-w-0 flex-1 self-stretch space-y-0 p-0 sm:grid sm:grid-cols-[minmax(0,1fr)_13rem] sm:items-center sm:gap-4",
//         )}
//       >
//         <div className={cn("min-w-0 space-y-1", listLayout && "flex-1", listLayout && canEdit && "max-sm:pr-8")}>
//           <div className={cn("min-w-0 items-center gap-1.5 sm:flex sm:gap-2", listLayout && "flex")}>
//             <ProductDetailsLink
//               productId={itemNumber}
//               className="block min-w-0 truncate text-xs font-bold hover:text-primary lg:text-sm"
//             >
//               {product.name}
//             </ProductDetailsLink>
//             {listLayout ? groupBadge : null}
//             {listLayout && categoryLabel ? (
//               <Badge
//                 variant="secondary"
//                 className="hidden h-5 max-w-[35%] px-1.5 text-[0.6rem] font-semibold sm:inline-flex"
//               >
//                 <span className="truncate">{categoryLabel}</span>
//               </Badge>
//             ) : null}
//           </div>
//           {listLayout ? (
//             <>
//               {categoryLabel ? (
//                 <Badge
//                   variant="secondary"
//                   className="h-5 max-w-full px-1.5 text-[0.6rem] font-semibold sm:hidden"
//                 >
//                   <span className="truncate">{categoryLabel}</span>
//                 </Badge>
//               ) : null}
//               <p className="flex min-w-0 flex-wrap items-center gap-x-1 text-[0.7rem] font-medium text-muted-foreground lg:text-xs">
//                 <span className="break-all">
//                   {product.sku ? `Item code: ${product.sku}` : "Item code: —"}
//                 </span>
//                 <span className="hidden px-0.5 text-border min-[480px]:inline">|</span>
//                 <span className="whitespace-nowrap">Pack Size: 1 {product.unit}</span>
//               </p>
//             </>
//           ) : (
//             <>
//               <div className="flex items-start justify-between gap-2 text-[0.64rem] font-semibold text-muted-foreground lg:text-xs">
//                 <p className="min-w-0 truncate leading-tight">
//                   {product.subcategory || product.category || product.sku}
//                 </p>
//               </div>
//               <div className="grid gap-0.5 text-[0.6rem] font-medium text-muted-foreground lg:text-[0.7rem]">
//                 <span className="truncate">Pack Size: 1 {product.unit}</span>
//               </div>
//             </>
//           )}

//           <p
//             className={cn(
//               "pt-2 text-[0.95rem] font-bold lg:text-base",
//               listLayout && "text-sm lg:text-sm",
//             )}
//           >
//             {formatPrice(product.price, product.unit)}
//           </p>
//         </div>

//         {canPlaceOrder && (
//           <div className={cn("min-w-0 space-y-4", listLayout && "max-sm:col-span-2")}>
//             {orderControls}
//             <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2">
//               <button
//                 type="button"
//                 className="inline-flex items-center gap-1.5 bg-transparent p-0 text-xs font-normal text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
//                 aria-label={`Note for ${product.name}`}
//                 aria-haspopup="dialog"
//                 onClick={() => {
//                   setNoteDraft(savedNote.text);
//                   setPreserveNoteDraft(savedNote.preserve);
//                   setActiveDialog("note");
//                 }}
//               >
//                 <StickyNote className={cn("size-3.5", savedNote.text && "fill-primary text-primary")} />
//                 Note
//               </button>
//               <button
//                 type="button"
//                 className="inline-flex items-center gap-1.5 bg-transparent p-0 text-xs font-normal text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
//                 aria-label={`Mark ${product.name} as essential`}
//                 aria-haspopup="dialog"
//                 aria-pressed={isEssential}
//                 onClick={() => setActiveDialog("essential")}
//               >
//                 <Bookmark className={cn("size-3.5", isEssential && "fill-primary text-primary")} />
//                 Essential
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//       <Dialog open={activeDialog === "note"} onOpenChange={(open) => !open && setActiveDialog(null)}>
//         <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
//           <DialogHeader className="pr-5">
//             <DialogTitle>Note</DialogTitle>
//             <DialogDescription>This note is for internal reference only.</DialogDescription>
//           </DialogHeader>
//           <form
//             className="space-y-4"
//            onSubmit={async (event) => {
//   event.preventDefault();
//   if (isSavingNote) return;
//   setIsSavingNote(true);
//   const ok = await onUpdateNote?.(product, noteDraft.trim());
//   setIsSavingNote(false);
//   if (ok) {
//     setPreserveNote(preserveNoteDraft);
//     setActiveDialog(null);
//   }
// }}
//           >
//             <div className="space-y-1.5 mb-2">
//               <textarea
//                 aria-label={`Note for ${product.name}`}
//                 aria-describedby={`note-count-${product.id}`}
//                 value={noteDraft}
//                 onChange={(event) => setNoteDraft(event.target.value)}
//                 maxLength={1000}
//                 placeholder="Add a note for this item..."
//                 className="min-h-28 w-full resize-y rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
//               />
//             </div>
//             <div className="flex items-center justify-between gap-2">
//               <label className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[10px] sm:gap-2 sm:text-sm">
//                 <input
//                   type="checkbox"
//                   checked={preserveNoteDraft}
//                   onChange={(event) => setPreserveNoteDraft(event.target.checked)}
//                   className="size-4 shrink-0 accent-primary"
//                 />
//                 Preserve note after order placement
//               </label>
//               <p id={`note-count-${product.id}`} className="shrink-0 whitespace-nowrap text-right text-[10px] tabular-nums text-muted-foreground sm:text-xs">
//                 {noteDraft.length}/1000
//               </p>
//             </div>
//             <DialogFooter className="grid grid-cols-2 sm:flex">
//              {savedNote.text ? (
//   <Button
//     type="button"
//     variant="destructive"
//     disabled={isSavingNote}
//     onClick={async () => {
//       setIsSavingNote(true);
//       const ok = await onUpdateNote?.(product, "");
//       setIsSavingNote(false);
//       if (ok) {
//         setNoteDraft("");
//         setPreserveNoteDraft(false);
//         setPreserveNote(false);
//         setActiveDialog(null);
//       }
//     }}
//   >
//     Remove Note
//   </Button>
// ) : (
//   <Button type="button" variant="outline" onClick={() => setActiveDialog(null)}>
//     Cancel
//   </Button>
// )}
// <Button type="submit" disabled={isSavingNote}>
//   {isSavingNote ? "Saving..." : "Save"}
// </Button>
//             </DialogFooter>
//           </form>
//         </DialogContent>
//       </Dialog>
//       <Dialog open={activeDialog === "essential"} onOpenChange={(open) => !open && setActiveDialog(null)}>
//         <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
//           <div className="grid size-10 place-items-center rounded-full bg-primary/10">
//             <Info className="size-5 text-primary" aria-hidden="true" />
//           </div>
//           <DialogHeader>
//             <DialogTitle>Essential item</DialogTitle>
//             <DialogDescription className="leading-relaxed">
//               We&apos;ll alert you if this item is not in your order at the time of order placement for each fulfillment date.
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter className="grid grid-cols-2 sm:flex">
//             <Button type="button" variant="outline" onClick={() => setActiveDialog(null)}>
//               Cancel
//             </Button>
//             {/* <Button
//               type="button"
//               variant={isEssential ? "destructive" : "default"}
//               onClick={() => {
//                 setIsEssential((current) => !current);
//                 setActiveDialog(null);
//               }}
//             >
//               {isEssential ? "Remove" : "Save"}
//             </Button> */}
//             <Button
//   type="button"
//   variant={isEssential ? "destructive" : "default"}
//   disabled={isSavingEssential}
//   onClick={async () => {
//     setIsSavingEssential(true);
//     const ok = await onToggleEssential?.(product, !isEssential);
//     setIsSavingEssential(false);
//     if (ok) setActiveDialog(null);
//   }}
// >
//   {isEssential ? "Remove" : "Save"}
// </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </article>
//   );
// }

// export function OrderGuideProductsList({
//   selectedOrder,
//   selectedGroup,
//   setQuickOrders,
//   userId,                    // add this
//   onRefresh,
//   onBack,
//   canEdit,
//   canAddProducts,
//   canPlaceOrder,

// }) {

//   const dispatch = useDispatch();
//   const t = useTranslations("orderGuide");
//   const [isUpdatingQuickOrder, setIsUpdatingQuickOrder] = useState(false);
//   const [isReordering, setIsReordering] = useState(false);
//   const [isDeletingProduct, setIsDeletingProduct] = useState(false);
//   const { items, incrementItem, decrementItem, fetchCustomerCart } =
//     useCart();

//   const { quickOrders } = useQuickOrders();
//   const [productToMove, setProductToMove] = useState(null);
//   const [duplicate, setDuplicate] = useState(false);
//   const [activeProductId, setActiveProductId] = useState(null);
//   const [isMoving, setIsMoving] = useState(false);   // add this
//   const [isSavingPar, setIsSavingPar] = useState(false);
//   const sensors = useSensors(
//     useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
//     useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
//   );
//   const [newGroupName, setNewGroupName] = useState(null);
//   const [selection, setSelection] = useState({ group: null, ids: [] });
//   const selectionKey = `${selectedOrder?.id}:${selectedGroup?.id}`;
//   const selectedIds = selection.group === selectionKey ? selection.ids : [];
//   const [productToDelete, setProductToDelete] = useState(null);
//   const [productToEditPar, setProductToEditPar] = useState(null);
//   const [parDraft, setParDraft] = useState("");
//   const [productSearch, setProductSearch] = useState("");
//   const [groupFilter, setGroupFilter] = useState({ orderId: null, value: "all" });
//   const [sortBy, setSortBy] = useState("custom");
//   const isMobile = useIsMobile();
//   const [preferredLayout, setLayout] = useState(null);
//   const layout = preferredLayout ?? (isMobile ? "list" : "list");

//   const allProducts = selectedGroup?.products ?? [];
//   const isAllView = Boolean(selectedGroup?.isAll);
//   const orderGroups = selectedOrder?.groups ?? [];
//   const totalGuideItems = orderGroups.reduce(
//     (total, group) => total + group.products.length,
//     selectedOrder?.ungroupedItems?.length ?? 0,
//   );
//   const groupsByProductId = isAllView
//     ? new Map(orderGroups.flatMap((group) =>
//       group.products.map((product) => [product.id, group]),
//     ))
//     : null;
//   const fallbackGroupName = isAllView ? t("ungrouped") : undefined;
//   const groupOptions = isAllView
//     ? new Map([
//       ["all", t("allGroups")],
//       ...orderGroups.map((group) => [group.id, group.name]),
//       ["ungrouped", fallbackGroupName],
//     ])
//     : null;
//   const activeGroupFilter = groupFilter.orderId === selectedOrder?.id && groupOptions?.has(groupFilter.value)
//     ? groupFilter.value
//     : "all";
//   const isGroupFiltered = activeGroupFilter !== "all";
//   const groupProducts = isGroupFiltered
//     ? allProducts.filter((product) =>
//       (groupsByProductId.get(product.id)?.id ?? "ungrouped") === activeGroupFilter,
//     )
//     : allProducts;
//   const normalizedSearch = productSearch.trim().toLowerCase();
//   const filteredProducts = normalizedSearch
//     ? groupProducts.filter((product) =>
//       [product.name, product.sku, product.category, product.subcategory].some(
//         (value) =>
//           String(value ?? "")
//             .toLowerCase()
//             .includes(normalizedSearch),
//       ),
//     )
//     : groupProducts;
//   const [sortField, sortDirection] = sortBy.split("-");
//   const products = [...filteredProducts].sort((a, b) => {
//     if (sortBy === "custom") return 0;
//     const field = sortField === "code" ? "sku" : "name";
//     const comparison = String(a[field] ?? "").localeCompare(
//       String(b[field] ?? ""),
//       undefined,
//       {
//         numeric: true,
//         sensitivity: "base",
//       },
//     );
//     return sortDirection === "desc" ? -comparison : comparison;
//   });

//   const activeProduct = products.find((product) => product.id === activeProductId);
//   const cartQuantities = new Map(items.map((item) => [String(item.id).trim(), item.quantity]));

//   const selectedProducts = products.filter((product) => selectedIds.includes(product.id));
//   const selectedCount = selectedProducts.length;
//   const allSelectedInCart = selectedCount > 0 && selectedProducts.every(
//     (product) => cartQuantities.get(getCartProductId(product)) > 0,
//   );
//   const allSelected = products.length > 0 && selectedCount === products.length;
//   const isOnDashboard = selectedOrder?.quickOrder === "Y";
//   const dashboardQuickOrderCount = quickOrders.filter(
//     (order) => order.quickOrder === "Y",
//   ).length;

//      const [role, setRole] = useState(null)
//     useEffect(() => {
//       setRole(localStorage.getItem("roles"))
//     }, [])

//   // function toggleDashboardQuickOrder() {
//   //   if (!selectedOrder) return;

//   //   if (isOnDashboard) {
//   //     setDashboardQuickOrderIds((ids) =>
//   //       ids.filter((id) => id !== selectedOrder.id),
//   //     );
//   //     toast.success("Removed from the Quick Order card.");
//   //     return;
//   //   }

//   //   if (dashboardQuickOrderIds.length >= 4) {
//   //     toast.error("You can show only 4 quick orders on the overview.");
//   //     return;
//   //   }

//   //   setDashboardQuickOrderIds((ids) => [...ids, selectedOrder.id]);
//   //   toast.success("Added to the Quick Order card.");
//   // }
//   async function toggleDashboardQuickOrder() {
//     if (!selectedOrder || isUpdatingQuickOrder) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);
//     const orderGuideID = Number(selectedOrder.id);

//     // Removing
//     if (isOnDashboard) {
//       try {
//         setIsUpdatingQuickOrder(true);
//         await dispatch(
//           PutOrderGuideQuikorders({ orderGuideID, quickOrder: "N", modifyBY }),
//         ).unwrap();

//         setQuickOrders((orders) =>
//           orders.map((order) =>
//             order.id === selectedOrder.id ? { ...order, quickOrder: "N" } : order,
//           ),
//         );
//         toast.success("Removed from the Quick Order card.");
//       } catch (error) {
//         console.error("Remove quick order failed:", error);
//         toast.error(error?.Msg || error?.message || "Failed to remove from Quick Order.");
//       } finally {
//         setIsUpdatingQuickOrder(false);
//       }
//       return;
//     }

//     // Adding
//     if (dashboardQuickOrderCount >= 4) {
//       toast.error("You can show only 4 quick orders on the overview.");
//       return;
//     }

//     try {
//       setIsUpdatingQuickOrder(true);
//       await dispatch(
//         PutOrderGuideQuikorders({ orderGuideID, quickOrder: "Y", modifyBY }),
//       ).unwrap();

//       setQuickOrders((orders) =>
//         orders.map((order) =>
//           order.id === selectedOrder.id ? { ...order, quickOrder: "Y" } : order,
//         ),
//       );
//       toast.success("Added to the Quick Order card.");
//     } catch (error) {
//       console.error("Add quick order failed:", error);
//       toast.error(error?.Msg || error?.message || "Failed to add to Quick Order.");
//     } finally {
//       setIsUpdatingQuickOrder(false);
//     }
//   }

//   function reorderProducts(position, draggedId, targetId) {
//     const visibleIds = products.map((product) => product.id);
//     let reorderedIds;
//     if (draggedId != null) {
//       const from = visibleIds.indexOf(draggedId);
//       const to = visibleIds.indexOf(targetId);
//       if (from < 0 || to < 0) return;
//       reorderedIds = arrayMove(visibleIds, from, to);
//     } else {
//       const moving = visibleIds.filter((id) => selectedIds.includes(id));
//       const remaining = visibleIds.filter((id) => !selectedIds.includes(id));
//       reorderedIds = position === "top" ? [...moving, ...remaining] : [...remaining, ...moving];
//     }
//     // Keep filtered-out products in their existing positions.
//     let visibleIndex = 0;
//     const orderedIds = allProducts.map((product) =>
//       visibleIds.includes(product.id) ? reorderedIds[visibleIndex++] : product.id,
//     );
//     const ranks = new Map(orderedIds.map((id, index) => [id, index]));
//     setSortBy("custom");
//     setQuickOrders((orders) => orders.map((order) =>
//       order.id !== selectedOrder.id ? order : touchOrder({
//         ...order,
//         ...(selectedGroup.isAll ? { productOrderIds: orderedIds } : {}),
//         groups: order.groups.map((group) =>
//           !selectedGroup.isAll && group.id !== selectedGroup.id ? group : {
//             ...group,
//             products: [...group.products].sort((a, b) => ranks.get(a.id) - ranks.get(b.id)),
//           },
//         ),
//       }),
//     ));
//   }

//   // function removeFromGroup(productId) {
//   //   if (!selectedOrder || !selectedGroup) return;

//   //   setQuickOrders((orders) =>
//   //     orders.map((order) =>
//   //       order.id === selectedOrder.id
//   //         ? touchOrder({
//   //             ...order,
//   //             groups: order.groups.map((group) =>
//   //               selectedGroup.isAll || group.id === selectedGroup.id
//   //                 ? {
//   //                     ...group,
//   //                     products: group.products.filter(
//   //                       (product) => product.id !== productId,
//   //                     ),
//   //                   }
//   //                 : group,
//   //             ),
//   //           })
//   //         : order,
//   //     ),
//   //   );
//   // }
//   function removeFromGroup(productToRemove) {
//     if (!selectedOrder || !selectedGroup) return;

//     const keepProduct = (product) => product.id !== productToRemove.id;
//     setQuickOrders((orders) =>
//       orders.map((order) => {
//         if (order.id !== selectedOrder.id) return order;

//         const ungroupedItems = order.ungroupedItems?.filter(keepProduct);
//         return touchOrder({
//           ...order,
//           ungroupedItems,
//           ungroupedCount: ungroupedItems?.length ?? order.ungroupedCount,
//           groups: order.groups.map((group) => ({
//             ...group,
//             products: group.products.filter(keepProduct),
//           })),
//         });
//       }),
//     );
//   }

//   function updateProductInGroup(productId, updates) {
//     if (!selectedOrder || !selectedGroup) return;

//     const updateProduct = (product) =>
//       product.id === productId ? { ...product, ...updates } : product;
//     setQuickOrders((orders) =>
//       orders.map((order) =>
//         order.id === selectedOrder.id
//           ? touchOrder({
//             ...order,
//             ungroupedItems: selectedGroup.isAll
//               ? order.ungroupedItems?.map(updateProduct)
//               : order.ungroupedItems,
//             groups: order.groups.map((group) =>
//               selectedGroup.isAll || group.id === selectedGroup.id
//                 ? {
//                   ...group,
//                   products: group.products.map(updateProduct),
//                 }
//                 : group,
//             ),
//           })
//           : order,
//       ),
//     );
//   }
//   //locally happens 
//   // function moveProductToGroup(targetGroupId) {
//   //   if (!selectedOrder || !selectedGroup || !productToMove) return;
//   //   const movingIds = productToMove.map((product) => product.id);
//   //   setQuickOrders((orders) => orders.map((order) => order.id !== selectedOrder.id ? order : touchOrder({
//   //     ...order,
//   //     groups: order.groups.map((group) => {
//   //       if (group.id === targetGroupId) {
//   //         return { ...group, products: [...group.products, ...productToMove
//   //           .filter((product) => !group.products.some((existing) => existing.id === product.id))
//   //           .map((product) => ({ ...product, par: group.par ?? product.par ?? null }))] };
//   //       }
//   //       if (!duplicate && (selectedGroup.isAll || group.id === selectedGroup.id)) {
//   //         return { ...group, products: group.products.filter((product) => !movingIds.includes(product.id)) };
//   //       }
//   //       return group;
//   //     }),
//   //   })));
//   //   setProductToMove(null);
//   //   setSelection({ group: selectionKey, ids: [] });
//   // }

//   //dynamic api calls Change Group
//   // async function moveProductToGroup(targetGroupId) {
//   //   if (!selectedOrder || !selectedGroup || !productToMove) return;

//   //   const movingIds = productToMove.map((product) => product.id);
//   //   // Duplicate -> POST duplicate-items with targetOrderGuideGroupID
//   //   if (duplicate) {
//   //     await handleDuplicate({ targetGroupId });
//   //     return;
//   //   }
//   //   // Call the API only for "Change Group" (not "Duplicate")
//   //   if (!duplicate) {
//   //     if (!userId) {
//   //       toast.error("Unable to identify the logged-in user.");
//   //       return;
//   //     }

//   //     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//   //     try {
//   //       setIsMoving(true);

//   //       await changeGroupPUT({
//   //         itemIds: productToMove.map((product) =>
//   //           Number(product.orderGroupItemID),   // 91, not the SKU "500141"
//   //         ),
//   //         targetOrderGuideGroupID: Number(targetGroupId), // 113
//   //         modifyBY,
//   //       });
//   //     } catch (error) {
//   //       console.error("Move items failed:", error);
//   //       toast.error(error?.message || "Failed to move items.");
//   //       return;                                // keep dialog open, don't touch UI
//   //     } finally {
//   //       setIsMoving(false);
//   //     }
//   //   }

//   //   // API succeeded (or it's a local duplicate) -> update UI
//   //   setQuickOrders((orders) =>
//   //     orders.map((order) =>
//   //       order.id !== selectedOrder.id
//   //         ? order
//   //         : touchOrder({
//   //           ...order,
//   //           groups: order.groups.map((group) => {
//   //             if (group.id === targetGroupId) {
//   //               return {
//   //                 ...group,
//   //                 products: [
//   //                   ...group.products,
//   //                   ...productToMove
//   //                     .filter(
//   //                       (product) =>
//   //                         !group.products.some((e) => e.id === product.id),
//   //                     )
//   //                     .map((product) => ({
//   //                       ...product,
//   //                       orderGuideGroupID: Number(targetGroupId),
//   //                       par: group.par ?? product.par ?? null,
//   //                     })),
//   //                 ],
//   //               };
//   //             }

//   //             if (
//   //               !duplicate &&
//   //               (selectedGroup.isAll || group.id === selectedGroup.id)
//   //             ) {
//   //               return {
//   //                 ...group,
//   //                 products: group.products.filter(
//   //                   (product) => !movingIds.includes(product.id),
//   //                 ),
//   //               };
//   //             }

//   //             return group;
//   //           }),
//   //         }),
//   //     ),
//   //   );

//   //   toast.success(duplicate ? "Products duplicated." : "Products moved.");
//   //   setProductToMove(null);
//   //   setSelection({ group: selectionKey, ids: [] });
//   // }
//   //chnaged by Radhika 29-09-2026 
//   async function moveProductToGroup(targetGroupId) {
//     if (!selectedOrder || !selectedGroup || !productToMove || isMoving) return;

//     // Duplicate -> POST duplicate-items with targetOrderGuideGroupID
//     if (duplicate) {
//       await handleDuplicate({ targetGroupId });
//       return;
//     }

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       const result = await changeGroupPUT({
//         itemIds: productToMove.map((product) => Number(product.orderGroupItemID)),
//         targetOrderGuideGroupID: Number(targetGroupId),
//         modifyBY,
//       });

//       const moved = result?.movedCount ?? 0;
//       const skipped = Array.isArray(result?.alreadyInGroup) ? result.alreadyInGroup : [];

//       // Nothing moved -> keep the dialog open so the user can pick another group
//       if (moved === 0) {
//         if (skipped.length > 0) {
//           toast.warning(
//             skipped.length === 1
//               ? `${formatNames(skipped)} is already in this group.`
//               : `${formatNames(skipped)} are already in this group.`,
//           );
//         } else {
//           toast.error("No items were moved.");
//         }
//         return;
//       }

//       // At least one item moved
//       toast.success(
//         moved === 1 ? "1 item moved." : `${moved} items moved.`,
//         skipped.length > 0
//           ? { description: `Skipped ${formatNames(skipped)} (already in this group).` }
//           : undefined,
//       );

//       onRefresh?.();   // reload so the source and target groups match the server

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Move items failed:", error);
//       toast.error(error?.message || "Failed to move items.");
//     } finally {
//       setIsMoving(false);   // also runs after the early return
//     }
//   }
//   //API FOR MOVE TO TOP & BOTTOM
//   async function handleMovePosition(position) {
//     // position is "top" or "bottom" (lowercase, used by reorderProducts)
//     if (!selectedCount || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       await moveTotop({
//         itemIds: selectedProducts.map((product) =>
//           Number(product.orderGroupItemID),
//         ),
//         position: position === "top" ? "Top" : "Bottom", // API needs "Top" / "Bottom"
//         modifyBY,
//       });
//     } catch (error) {
//       console.error("Move position failed:", error);
//       toast.error(error?.message || "Failed to move items.");
//       return; // don't touch the UI if the API failed
//     } finally {
//       setIsMoving(false);
//     }

//     // API succeeded -> update the UI with your existing local reorder
//     reorderProducts(position);
//     toast.success(position === "top" ? "Moved to top." : "Moved to bottom.");
//   }

//   //duplicate function
//   // async function handleDuplicate({ targetGroupId, newGroupName }) {
//   //   if (!productToMove?.length || isMoving) return;

//   //   if (!userId) {
//   //     toast.error("Unable to identify the logged-in user.");
//   //     return;
//   //   }

//   //   const createdBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//   //   try {
//   //     setIsMoving(true);

//   //     const result = await itemsDuplicatePost({
//   //       itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//   //       targetOrderGuideGroupID: targetGroupId ? Number(targetGroupId) : undefined,
//   //       newGroupName,
//   //       createdBY,
//   //     });

//   //     if (result.duplicatedCount === 0) {
//   //       toast.info("No items were duplicated (they may already exist there).");
//   //     } else {
//   //       toast.success(
//   //         newGroupName
//   //           ? `Created "${newGroupName}" with ${result.duplicatedCount} item(s).`
//   //           : `${result.duplicatedCount} item(s) duplicated.`,
//   //       );
//   //     }

//   //     // Reload from the API (see note below)
//   //     onRefresh?.();

//   //     setProductToMove(null);
//   //     setNewGroupName(null);
//   //     setSelection({ group: selectionKey, ids: [] });
//   //   } catch (error) {
//   //     console.error("Duplicate failed:", error);
//   //     toast.error(error?.message || "Failed to duplicate items.");
//   //   } finally {
//   //     setIsMoving(false);
//   //   }
//   // }

//   function formatNames(names) {
//     const list = names.map((n) => `"${n}"`);
//     if (list.length <= 2) return list.join(" and ");
//     return `${list.slice(0, 2).join(", ")} and ${list.length - 2} more`;
//   }

//   async function handleDuplicate({ targetGroupId, newGroupName }) {
//     if (!productToMove?.length || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const createdBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       const result = await itemsDuplicatePost({
//         itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//         targetOrderGuideGroupID: targetGroupId ? Number(targetGroupId) : undefined,
//         newGroupName,
//         createdBY,
//       });

//       const duplicated = result?.duplicatedCount ?? 0;
//       const skipped = Array.isArray(result?.alreadyInGroup) ? result.alreadyInGroup : [];

//       // Nothing was duplicated -> keep the dialog open so the user can pick another group
//       if (duplicated === 0) {
//         if (skipped.length > 0) {
//           toast.warning(
//             skipped.length === 1
//               ? `${formatNames(skipped)} is already in this group.`
//               : `${formatNames(skipped)} are already in this group.`,
//           );
//         } else {
//           toast.error("No items were duplicated.");
//         }
//         return;
//       }

//       // At least one item was duplicated
//       toast.success(
//         newGroupName
//           ? `Created "${newGroupName}" with ${duplicated} item(s).`
//           : `${duplicated} item(s) duplicated.`,
//         skipped.length > 0
//           ? { description: `Skipped ${formatNames(skipped)} (already in this group).` }
//           : undefined,
//       );

//       onRefresh?.();

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Duplicate failed:", error);
//       toast.error(error?.message || "Failed to duplicate items.");
//     } finally {
//       setIsMoving(false);   // still runs after the early return above
//     }
//   }
//   //Changegroup-- create group
//   async function handleMoveToNewGroup(name) {
//     if (!productToMove?.length || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       // { itemIds, newGroupName, modifyBY }
//       await changeGroupPUT({
//         itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//         newGroupName: name,
//         modifyBY,
//       });

//       toast.success(`Moved to new group "${name}".`);
//       onRefresh?.(); // reload so the new group and its real IDs appear

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Move to new group failed:", error);
//       toast.error(error?.message || "Failed to create group and move items.");
//     } finally {
//       setIsMoving(false);
//     }
//   }

//   // async function confirmDeleteProduct() {
//   //   if (!productToDelete) return;

//   //   try {
//   //     const response = await deleteOrderGroupItemApiv1_DEL(
//   //       productToDelete.orderGroupItemID,
//   //     );

//   //     console.log("Delete Order Group Item Response:", response);
//   //   } catch (error) {
//   //     console.error("Delete Order Group Item Error:", error);
//   //   }

//   //   removeFromGroup(productToDelete.id);
//   //   setProductToDelete(null);
//   // }
//   async function confirmDeleteProduct() {
//     if (!productToDelete || isDeletingProduct) return;

//     setIsDeletingProduct(true);
//     try {
//       await dispatch(
//         DeleteOrderGroupItem(Number(productToDelete.orderGroupItemID)),
//       ).unwrap();

//       // API succeeded -> update the UI
//       removeFromGroup(productToDelete);
//       toast.success("Product deleted successfully");
//       setProductToDelete(null);
//     } catch (error) {
//       console.error("Delete Order Group Item Error:", error);
//       toast.error(
//         typeof error === "string"
//           ? error
//           : error?.Msg || error?.message || "Failed to delete product",
//       );
//       // dialog stays open so the user can retry
//     } finally {
//       setIsDeletingProduct(false);
//     }
//   }

//   async function persistDragReorder(activeId, overId) {
//     if (isAllView) {
//       toast.error("Select a specific group to reorder items.");
//       return;
//     }
//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const visibleIds = products.map((product) => product.id);
//     const from = visibleIds.indexOf(activeId);
//     const to = visibleIds.indexOf(overId);
//     if (from < 0 || to < 0) return;

//     const reorderedVisible = arrayMove(visibleIds, from, to);

//     let visibleIndex = 0;
//     const orderedIds = allProducts.map((product) =>
//       visibleIds.includes(product.id) ? reorderedVisible[visibleIndex++] : product.id,
//     );

//     const idToProduct = new Map(allProducts.map((product) => [product.id, product]));
//     const orderGroupItemIds = orderedIds.map((id) =>
//       Number(idToProduct.get(id)?.orderGroupItemID),
//     );

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);
//     const ranks = new Map(orderedIds.map((id, index) => [id, index]));

//     // Apply the new order to the UI immediately so the drop feels instant,
//     // and keep a snapshot to roll back to if the API call fails.
//     let previousGroupProducts = null;
//     setSortBy("custom");
//     setQuickOrders((orders) =>
//       orders.map((order) => {
//         if (order.id !== selectedOrder.id) return order;
//         return touchOrder({
//           ...order,
//           groups: order.groups.map((group) => {
//             if (group.id !== selectedGroup.id) return group;
//             previousGroupProducts = group.products;
//             return {
//               ...group,
//               products: [...group.products].sort(
//                 (a, b) => ranks.get(a.id) - ranks.get(b.id),
//               ),
//             };
//           }),
//         });
//       }),
//     );

//     setIsReordering(true);
//     try {
//       await dispatch(
//         PutItemSequence({
//           orderGuideGroupID: Number(selectedGroup.id),
//           orderGroupItemIds,
//           modifyBY,
//         }),
//       ).unwrap();

//       toast.success("Order group items updated");
//     } catch (error) {
//       console.error("Reorder items failed:", error);
//       toast.error(error?.Msg || error?.message || "Failed to save the new order.");

//       // API failed -> roll back to the order before the drag
//       if (previousGroupProducts) {
//         setQuickOrders((orders) =>
//           orders.map((order) =>
//             order.id !== selectedOrder.id
//               ? order
//               : touchOrder({
//                 ...order,
//                 groups: order.groups.map((group) =>
//                   group.id !== selectedGroup.id
//                     ? group
//                     : { ...group, products: previousGroupProducts },
//                 ),
//               }),
//           ),
//         );
//       }
//     } finally {
//       setIsReordering(false);
//     }
//   }


//   // async function persistDragReorder(activeId, overId) {
//   //   if (isAllView) {
//   //     toast.error("Select a specific group to reorder items.");
//   //     return;
//   //   }
//   //   if (!userId) {
//   //     toast.error("Unable to identify the logged-in user.");
//   //     return;
//   //   }

//   //   const visibleIds = products.map((product) => product.id);
//   //   const from = visibleIds.indexOf(activeId);
//   //   const to = visibleIds.indexOf(overId);
//   //   if (from < 0 || to < 0) return;

//   //   const reorderedVisible = arrayMove(visibleIds, from, to);

//   //   // Keep filtered-out products in their existing positions, same as reorderProducts
//   //   let visibleIndex = 0;
//   //   const orderedIds = allProducts.map((product) =>
//   //     visibleIds.includes(product.id) ? reorderedVisible[visibleIndex++] : product.id,
//   //   );

//   //   const idToProduct = new Map(allProducts.map((product) => [product.id, product]));
//   //   const orderGroupItemIds = orderedIds.map((id) =>
//   //     Number(idToProduct.get(id)?.orderGroupItemID),
//   //   );

//   //   const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//   //   try {
//   //     setIsReordering(true);

//   //     await dispatch(
//   //       PutItemSequence({
//   //         orderGuideGroupID: Number(selectedGroup.id),
//   //         orderGroupItemIds,
//   //         modifyBY,
//   //       }),
//   //     )
//   //     .unwrap()
//   //       .then(() => {
//   //         toast.success("Order group items updated");
//   //       });
//   //   } catch (error) {
//   //     console.error("Reorder items failed:", error);
//   //     toast.error(error?.Msg || error?.message || "Failed to save the new order.");
//   //     return; // API failed — don't touch the UI, drag snaps back visually next render
//   //   } finally {
//   //     setIsReordering(false);
//   //   }

//   //   // API succeeded -> update the UI
//   //   const ranks = new Map(orderedIds.map((id, index) => [id, index]));
//   //   setSortBy("custom");
//   //   setQuickOrders((orders) =>
//   //     orders.map((order) =>
//   //       order.id !== selectedOrder.id
//   //         ? order
//   //         : touchOrder({
//   //             ...order,
//   //             groups: order.groups.map((group) =>
//   //               group.id !== selectedGroup.id
//   //                 ? group
//   //                 : {
//   //                     ...group,
//   //                     products: [...group.products].sort(
//   //                       (a, b) => ranks.get(a.id) - ranks.get(b.id),
//   //                     ),
//   //                   },
//   //             ),
//   //           }),
//   //     ),
//   //   );
//   // }
//   async function addGuideProductsToCart(products) {
//     // skip items already in the local cart
//     const pending = products.filter((p) => !cartQuantities.get(getCartProductId(p)))
//     const ids = pending.map((p) => Number(p.orderGroupItemID)).filter(Boolean)
//     if (ids.length === 0) return

//     const custNmbr = localStorage.getItem("custnmbr")
//     if (!custNmbr) {
//       toast.error("Unable to identify the customer.")
//       return
//     }

//     try {
//       const result = await dispatch(
//         PostCart({ data: { custNmbr, orderGroupItemIds: ids } })
//       ).unwrap()

//       // Re-fetch from the server so the header badge and cart sidebar
//       // update immediately, instead of waiting for the sidebar to open.
//       await fetchCustomerCart(custNmbr)

//       const skipped = result.skipped?.length ?? 0
//       const added = result.totalAdded ?? result.added?.length ?? 0
//       if (skipped > 0) toast.warning(`${added} added, ${skipped} skipped`)
//       else toast.success(`${added} item(s) added to cart`)
//     } catch (err) {
//       toast.error(typeof err === "string" ? err : err?.Msg || err?.message || "Failed to add to cart")
//     }
//   }

//   function openEditParDialog(product) {
//     setProductToEditPar(product);
//     setParDraft(
//       product.par === null || product.par === undefined
//         ? ""
//         : String(product.par),
//     );
//   }

//   // function saveProductPar() {
//   //   if (!productToEditPar) return;

//   //   const nextPar = parDraft.trim() === "" ? null : Number(parDraft);
//   //   if (nextPar !== null && (!Number.isFinite(nextPar) || nextPar < 0)) return;

//   //   updateProductInGroup(productToEditPar.id, {
//   //     par: nextPar,
//   //   });

//   //   setProductToEditPar(null);
//   //   setParDraft("");
//   // }

//   async function saveProductPar() {
//     if (!productToEditPar || isSavingPar) return;

//     const nextPar = parDraft.trim() === "" ? null : Number(parDraft);
//     if (nextPar !== null && (!Number.isFinite(nextPar) || nextPar < 0)) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     try {
//       setIsSavingPar(true);

//       await updateParPUT({
//         orderGroupItemID: Number(productToEditPar.orderGroupItemID),
//         parValue: nextPar,
//         modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//       });
//     } catch (error) {
//       console.error("Update PAR failed:", error);
//       toast.error(error?.message || "Failed to update PAR.");
//       return; // keep the dialog open, don't touch the UI
//     } finally {
//       setIsSavingPar(false);
//     }

//     // API succeeded -> update the UI
//     updateProductInGroup(productToEditPar.id, { par: nextPar });
//     toast.success("PAR updated.");
//     setProductToEditPar(null);
//     setParDraft("");
//   }

//   async function toggleEssential(product, nextValue) {
//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return false;
//     }

//     try {
//       await dispatch(
//         Essentialupdate({
//           orderGroupItemID: Number(product.orderGroupItemID),
//           essentialItems: nextValue,
//           modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//         }),
//       ).unwrap();

//       // API succeeded -> update the UI
//       updateProductInGroup(product.id, { essentialItems: nextValue });
//       toast.success(nextValue ? "Marked as essential." : "Removed from essentials.");
//       return true;
//     } catch (error) {
//       console.error("Update essential failed:", error);
//       toast.error(error?.message || error?.Msg || "Failed to update essential item.");
//       return false;
//     }
//   }

//     async function updateNote(product, notes) {
//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return false;
//     }

//     try {
//       await dispatch(
//         Notesupdate({
//           orderGroupItemID: Number(product.orderGroupItemID),
//           notes,
//           modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//         }),
//       ).unwrap();

//       // API succeeded -> update the UI
//       updateProductInGroup(product.id, { notes });
//       toast.success(notes ? "Note saved." : "Note removed.");
//       return true;
//     } catch (error) {
//       console.error("Update note failed:", error);
//       toast.error(error?.message || error?.Msg || "Failed to update note.");
//       return false;
//     }
//   }

//   if (!selectedOrder || !selectedGroup) {
//     return (
//       <section className="grid h-full min-h-[420px] place-items-center rounded-lg border bg-card">
//         <p className="text-sm text-muted-foreground">
//           Select or create a group to begin.
//         </p>
//       </section>
//     );
//   }

//   return (
//     <>
//       <section className="flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-lg border bg-card shadow-sm">
//         <div className="flex shrink-0 flex-col gap-2 p-2 sm:flex-row sm:items-start sm:justify-between lg:p-3">
//           <div className="flex min-w-0 gap-2 lg:gap-3">
//             <Button
//               variant="outline"
//               size="icon-sm"
//               className="mt-0.5 shrink-0 lg:hidden"
//               aria-label="Back to order guides"
//               onClick={onBack}
//             >
//               <ChevronLeft />
//             </Button>

//             <div className="min-w-0">
//               <div className="flex min-w-0 items-center gap-2 text-[0.7rem] font-semibold text-muted-foreground lg:text-xs">
//                 <span className="truncate">{selectedOrder.name}</span>
//                 <span>/</span>
//                 <span className="truncate text-foreground">
//                   {selectedGroup.name}
//                 </span>
//               </div>

//               <div className="mt-1 flex min-w-0 items-center gap-2">
//                 <h2 className="truncate text-lg font-bold lg:text-xl">
//                   {selectedGroup.name}
//                 </h2>
//                 <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
//                   {normalizedSearch || isGroupFiltered
//                     ? `${products.length} of ${allProducts.length} items`
//                     : selectedGroup.isAll
//                       ? `${totalGuideItems} items · ${allProducts.length} unique`
//                       : `${allProducts.length} items`}
//                 </Badge>
//               </div>
//             </div>
//           </div>

//           <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto sm:shrink-0 sm:self-center">
//             {canAddProducts && can(role, "orderGuide.products") ? (
//               <Button asChild size="sm" className="h-9 min-w-max grow whitespace-nowrap sm:h-8 sm:grow-0">
//                 <Link
//                   href={
//                     selectedGroup.isAll
//                       ? "/catalog"
//                       : `/catalog?orderGuideId=${encodeURIComponent(selectedOrder.id)}&groupId=${encodeURIComponent(selectedGroup.id)}`
//                   }
//                 >
//                   <Plus className="size-4" />
//                   Add Items
//                 </Link>
//               </Button>
//             ) : null}

//             {canAddProducts ? (
//               <Button
//                 type="button"
//                 variant={isOnDashboard ? "destructive" : "default"}
//                 size="sm"
//                 className="h-9 min-w-max grow whitespace-nowrap sm:h-8 sm:grow-0"
//                 disabled={isUpdatingQuickOrder}
//                 onClick={toggleDashboardQuickOrder}
//               >
//                 {/* {!isOnDashboard ? <Plus className="size-4" /> : null} */}
//                 {isUpdatingQuickOrder ? (
//                   <Loader2 className="size-4 animate-spin" />
//                 ) : !isOnDashboard ? (
//                   <Plus className="size-4" />
//                 ) : null}
//                 {isOnDashboard
//                   ? "Remove from Quick Order"
//                   : "Add to Quick Order"}
//               </Button>
//             ) : null}
//           </div>
//         </div>

//         <div className="flex shrink-0 flex-col gap-2 border-b px-2 pb-2 sm:flex-row sm:items-center lg:px-3 lg:pb-3">
//           <div className="relative min-w-0 sm:flex-1">
//             <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
//             <Input
//               value={productSearch}
//               onChange={(event) => setProductSearch(event.target.value)}
//               placeholder="Search products..."
//               aria-label="Search order guide products"
//               className="h-9 pl-9 text-sm"
//             />
//           </div>

//           <div className="flex min-w-0 items-center gap-1.5 sm:shrink-0 sm:gap-2">
//             {groupOptions ? (
//               <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                   <Button variant="outline" className="h-9 w-36 shrink justify-between max-sm:gap-1 max-sm:px-2 sm:shrink-0">
//                     <span className="sr-only">{t("filterByGroup")}: </span>
//                     <span className="truncate">{groupOptions.get(activeGroupFilter)}</span>
//                     <ChevronDown className="size-3.5 sm:size-4" />
//                   </Button>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent align="start" className="w-58">
//                   <DropdownMenuRadioGroup
//                     value={activeGroupFilter}
//                     onValueChange={(value) => setGroupFilter({ orderId: selectedOrder.id, value })}
//                   >
//                     {[...groupOptions].map(([value, label]) => (
//                       <DropdownMenuRadioItem key={value} value={value}>
//                         <span className="truncate">{label}</span>
//                       </DropdownMenuRadioItem>
//                     ))}
//                   </DropdownMenuRadioGroup>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             ) : null}

//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="outline" className="h-9 whitespace-nowrap max-sm:px-2">
//                   Sort by <ChevronDown className="size-4" />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end" className="w-58">
//                 <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
//                   <DropdownMenuRadioItem value="custom">Custom order</DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="name-asc">
//                     Item name A-Z
//                   </DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="name-desc">
//                     Item name Z-A
//                   </DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="code-asc">
//                     Item code (Low to high)
//                   </DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="code-desc">
//                     Item code (High to low)
//                   </DropdownMenuRadioItem>
//                 </DropdownMenuRadioGroup>
//               </DropdownMenuContent>
//             </DropdownMenu>

//             <div
//               role="group"
//               aria-label="Product layout"
//               className="ml-auto flex shrink-0 items-center rounded-lg border bg-muted/40 p-1 sm:ml-0"
//             >
//               <Button
//                 variant={layout === "list" ? "default" : "ghost"}
//                 size="icon-sm"
//                 className={
//                   layout === "list" ? "shadow-sm" : "text-muted-foreground"
//                 }
//                 aria-label="List layout"
//                 title="List layout"
//                 aria-pressed={layout === "list"}
//                 onClick={() => setLayout("list")}
//               >
//                 <List className="size-4" />
//               </Button>
//               <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />
//               <Button
//                 variant={layout === "card" ? "default" : "ghost"}
//                 size="icon-sm"
//                 className={
//                   layout === "card" ? "shadow-sm" : "text-muted-foreground"
//                 }
//                 aria-label="Card layout"
//                 title="Card layout"
//                 aria-pressed={layout === "card"}
//                 onClick={() => setLayout("card")}
//               >
//                 <LayoutGrid className="size-4" />
//               </Button>
//             </div>
//           </div>
//         </div>

//         {products.length > 0 && (canEdit || canPlaceOrder) && (
//           <div className="mx-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-blue-50 p-2 lg:mx-3 dark:bg-blue-950/40 mt-2">
//             <label className="flex shrink-0 cursor-pointer items-center gap-2 text-[10px] font-medium sm:text-xs">
//               <input type="checkbox" checked={allSelected}
//                 ref={(node) => { if (node) node.indeterminate = selectedCount > 0 && !allSelected; }}
//                 onChange={() => setSelection({ group: selectionKey, ids: allSelected ? [] : products.map((product) => product.id) })}
//                 aria-label="Select all products" className="size-4 accent-blue-600" />
//               {selectedCount ? `${selectedCount} selected` : "Select all"}
//             </label>
//             <div className="ml-auto flex items-center gap-1.5 lg:flex-wrap lg:gap-2">
//               {canEdit && (
//                 <div className="hidden flex-wrap gap-2 lg:flex">
//                   {can(role, "orderGuide.groupMove") && (
//                     <>
//                   {!isAllView && (
//                     <>
//                       <Button variant="outline" size="sm"
//                         disabled={!selectedCount || isMoving}
//                         title={isAllView ? "Select a group to reorder items" : undefined}
//                         onClick={() => handleMovePosition("top")}>
//                         <ArrowUpToLine />Move to Top
//                       </Button>
//                       <Button variant="outline" size="sm"
//                         disabled={!selectedCount || isMoving}
//                         title={isAllView ? "Select a group to reorder items" : undefined}
//                         onClick={() => handleMovePosition("bottom")}>
//                         <ArrowDownToLine />Move to Bottom
//                       </Button>
//                     </>
//                   )}
//                   </>
//                 )}
//                   {/* <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("top")}><ArrowUpToLine />Move to Top</Button>
//                 <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("bottom")}><ArrowDownToLine />Move to Bottom</Button> */}
//                   <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => { setDuplicate(false); setNewGroupName(null); setProductToMove(selectedProducts); }}><Folder />Change Group</Button>
//                    {can(role, "orderGuide.groupMove") && (
//                   <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => { setDuplicate(true); setNewGroupName(null); setProductToMove(selectedProducts); }}><Copy />Duplicate</Button>
//                    )}
//                 </div>
//               )}
//               {canPlaceOrder && (
//                 <Button size="sm"
//                   variant={allSelectedInCart ? "secondary" : "default"}
//                   className="h-8 gap-1 px-2 text-[10px] sm:gap-2 sm:px-3 sm:text-xs"
//                   disabled={!selectedCount}
//                   onClick={() => addGuideProductsToCart(selectedProducts)}
//                 // onClick={() => {
//                 //   selectedProducts.forEach((product) => { if (!cartQuantities.get(product.id)) addItem(product, 1); });
//                 // }}

//                 ><ShoppingCart /><span className="lg:hidden">{allSelectedInCart ? "Added" : "Add to Cart"}</span><span className="hidden lg:inline">{allSelectedInCart ? "Added" : selectedCount ? `Add ${selectedCount} to Cart` : "Add to Cart"}</span></Button>
//               )}

//               {canEdit && (
//                 <DropdownMenu>
//                   <DropdownMenuTrigger asChild>
//                     <Button size="sm" className="h-8 gap-1 px-2 text-[10px] sm:text-xs lg:hidden" disabled={!selectedCount}>
//                       Actions <ChevronDown className="size-3" />
//                     </Button>
//                   </DropdownMenuTrigger>

//                   <DropdownMenuContent align="end" className="w-44 lg:hidden">
//                     {!isAllView && (
//                       <>
//                         <DropdownMenuItem disabled={isMoving} onSelect={() => handleMovePosition("top")}>
//                           <ArrowUpToLine />Move to Top
//                         </DropdownMenuItem>
//                         <DropdownMenuItem disabled={isMoving} onSelect={() => handleMovePosition("bottom")}>
//                           <ArrowDownToLine />Move to Bottom
//                         </DropdownMenuItem>
//                       </>
//                     )}
//                     {/* <DropdownMenuItem onSelect={() => reorderProducts("top")}>
//                     <ArrowUpToLine />Move to Top
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onSelect={() => reorderProducts("bottom")}>
//                     <ArrowDownToLine />Move to Bottom
//                   </DropdownMenuItem> */}
//                     <DropdownMenuItem onSelect={() => { setDuplicate(false); setNewGroupName(null); setProductToMove(selectedProducts); }}>
//                       <Folder />Change Group
//                     </DropdownMenuItem>
//                     <DropdownMenuItem onSelect={() => { setDuplicate(true); setNewGroupName(null); setProductToMove(selectedProducts); }}>
//                       <Copy />Duplicate
//                     </DropdownMenuItem>
//                   </DropdownMenuContent>
//                 </DropdownMenu>
//               )}
//             </div>
//           </div>
//         )}

//         <div className="min-h-0 flex-1 p-2 lg:p-3">
//           {allProducts.length === 0 ? (
//             <EmptyProductsCard canAddProducts={canAddProducts} />
//           ) : products.length === 0 ? (
//             <div className="grid min-h-[240px] place-items-center text-sm text-muted-foreground">
//               {isGroupFiltered ? "No products match your filters." : "No products match your search."}
//             </div>
//           ) : (
//             <DndContext
//               sensors={sensors}
//               collisionDetection={closestCenter}
//               onDragStart={({ active }) => setActiveProductId(active.id)}
//               // onDragCancel={() => setActiveProductId(null)}
//               // onDragEnd={({ active, over }) => {
//               //   setActiveProductId(null);
//               //   if (canEdit && layout === "list" && over && active.id !== over.id) {
//               //     reorderProducts(null, active.id, over.id);
//               //   }
//               // }}
//               onDragCancel={() => {
//                 setActiveProductId(null);
//                 document.activeElement?.blur();
//               }}
//               onDragEnd={({ active, over }) => {
//                 setActiveProductId(null);
//                 document.activeElement?.blur();
//                 if (canEdit && layout === "list" && !isAllView && over && active.id !== over.id) {
//                   persistDragReorder(active.id, over.id);
//                 }
//               }}
//             >
//               <SortableContext items={products.map((product) => product.id)} strategy={verticalListSortingStrategy}>
//                 <div className="no-scrollbar h-full overflow-y-auto">
//                   <div
//                     className={cn(
//                       "grid gap-2 sm:gap-3",
//                       layout === "list"
//                         ? "grid-cols-1"
//                         : "grid-cols-1 min-[460px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
//                     )}
//                   >
//                     {products.map((product) => (
//                       <SavedProductCard
//                         key={product.id}
//                         product={product}
//                         groupName={groupsByProductId?.get(product.id)?.name ?? fallbackGroupName}
//                         isUngrouped={isAllView && !groupsByProductId.has(product.id)}
//                         layout={layout}
//                         selected={selectedIds.includes(product.id)}
//                         onSelect={() => setSelection({ group: selectionKey, ids: selectedIds.includes(product.id) ? selectedIds.filter((id) => id !== product.id) : [...selectedIds, product.id] })}
//                         cartQuantity={cartQuantities.get(getCartProductId(product)) ?? 0}
//                         // onAddToCart={addItem}
//                         onAddToCart={(product) => addGuideProductsToCart([product])}
//                         onIncrement={() => incrementItem(getCartProductId(product))}
//                         onDecrement={() => decrementItem(getCartProductId(product))}
//                         onChangeGroup={(product) => { setDuplicate(false); setNewGroupName(null); setProductToMove([product]); }}
//                         onEditPar={openEditParDialog}
//                         onToggleEssential={toggleEssential}
//                         onUpdateNote={updateNote}
//                         onRequestDelete={setProductToDelete}
//                         canEdit={canEdit}
//                         canPlaceOrder={canPlaceOrder}
//                         isAllView={isAllView}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </SortableContext>
//               <DragOverlay>
//                 {activeProduct ? (
//                   <div className="flex items-center gap-3 rounded-lg border border-primary/80 bg-background/95 p-3 shadow-2xl">
//                     <GripVertical className="size-4 text-primary" />
//                     <div className="size-12 shrink-0 overflow-hidden rounded">
//                       <ProductImage product={activeProduct} listLayout />
//                     </div>
//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-semibold">{activeProduct.name}</p>
//                       <p className="text-sm text-muted-foreground">{formatPrice(activeProduct.price, activeProduct.unit)}</p>
//                     </div>
//                   </div>
//                 ) : null}
//               </DragOverlay>
//             </DndContext>
//           )}
//         </div>
//       </section>

//       <Dialog
//         open={Boolean(productToMove)}
//         // onOpenChange={(open) => !open && setProductToMove(null)}
//         onOpenChange={(open) => {
//           if (!open) {
//             setProductToMove(null);
//             setNewGroupName(null); // reset the create form when closing
//           }
//         }}

//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>{duplicate ? "Duplicate to Group" : "Change Group"}</DialogTitle>
//             <DialogDescription>
//               {duplicate ? "Copy" : "Move"} the selected products to another group in {selectedOrder.name}.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-2 py-2">
//             {selectedOrder.groups.map((group) => (
//               <Button
//                 key={group.id}
//                 variant={
//                   group.id === selectedGroup.id ? "secondary" : "outline"
//                 }
//                 className="h-11 w-full justify-between"
//                 disabled={group.id === selectedGroup.id || isMoving}
//                 onClick={() => moveProductToGroup(group.id)}
//               >
//                 <span className="truncate">{group.name}</span>
//                 <span className="rounded-full bg-background/70 px-2 py-0.5 text-xs">
//                   {group.products.length}
//                 </span>
//               </Button>
//             ))}
//           </div>
//           {/* {duplicate && ( */}
//           <div className="space-y-3 border-t pt-3">
//             <Button
//               type="button"
//               variant="outline"
//               className="w-full justify-start"
//               aria-expanded={newGroupName !== null}
//               aria-controls="duplicate-create-group"
//               disabled={isMoving}
//               onClick={() => setNewGroupName((name) => name ?? "")}
//             >
//               <Plus className="size-4" />
//               Create group
//             </Button>
//             {newGroupName !== null && (

//               // <form
//               //   id="duplicate-create-group"
//               //   className="space-y-2"
//               //   onSubmit={(event) => {
//               //     event.preventDefault();
//               //     const name = newGroupName.trim();
//               //     if (!name || !productToMove?.length) return;

//               //     const group = {
//               //       id: crypto.randomUUID(),
//               //       name,
//               //       products: productToMove.map((product) => ({ ...product })),
//               //     };
//               //     setQuickOrders((orders) =>
//               //       orders.map((order) =>
//               //         order.id === selectedOrder.id
//               //           ? touchOrder({ ...order, groups: [...order.groups, group] })
//               //           : order,
//               //       ),
//               //     );
//               //     setProductToMove(null);
//               //     setNewGroupName(null);
//               //     setSelection({ group: selectionKey, ids: [] });
//               //     toast.success(`Created "${name}" with the selected products.`);
//               //   }}
//               // >
//               <form
//                 id="dialog-create-group"
//                 className="space-y-2"
//                 onSubmit={(event) => {
//                   event.preventDefault();
//                   const name = newGroupName.trim();
//                   if (!name) return;

//                   if (duplicate) {
//                     handleDuplicate({ newGroupName: name });
//                   } else {
//                     handleMoveToNewGroup(name);
//                   }
//                 }}
//               >
//                 <label htmlFor="duplicate-group-name" className="block text-sm font-medium">
//                   Group name
//                 </label>
//                 <Input
//                   id="duplicate-group-name"
//                   autoFocus
//                   value={newGroupName}
//                   onChange={(event) => setNewGroupName(event.target.value)}
//                   placeholder="Enter group name"
//                   required
//                 />
//                 <div className="flex justify-end pt-2">
//                   <Button type="submit" disabled={!newGroupName.trim() || isMoving}>
//                     Create
//                   </Button>
//                 </div>
//               </form>
//             )}
//           </div>
//           {/* // )} */}
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={Boolean(productToDelete)}
//         onOpenChange={(open) => !open && !isDeletingProduct && setProductToDelete(null)}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>Delete Product</DialogTitle>
//             <DialogDescription>
//               Remove {productToDelete?.name} from {selectedGroup.name}?
//             </DialogDescription>
//           </DialogHeader>

//           <DialogFooter>
//             <Button variant="outline" onClick={() => setProductToDelete(null)}>
//               Cancel
//             </Button>
//             {/* <Button variant="destructive" onClick={confirmDeleteProduct}>
//               Delete
//             </Button> */}
//             <Button
//               variant="destructive"
//               onClick={confirmDeleteProduct}
//               disabled={isDeletingProduct}
//             >
//               {isDeletingProduct && <Loader2 className="size-4 animate-spin" />}
//               {isDeletingProduct ? "Deleting..." : "Delete"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={Boolean(productToEditPar)}
//         onOpenChange={(open) => {
//           if (!open) {
//             setProductToEditPar(null);
//             setParDraft("");
//           }
//         }}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>Edit PAR</DialogTitle>
//             <DialogDescription>
//               Update the PAR value for {productToEditPar?.name}.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-2 py-2">
//             <Input
//               type="number"
//               min="0"
//               value={parDraft}
//               onChange={(event) => setParDraft(event.target.value)}
//               placeholder="Enter PAR"
//               aria-label="PAR value"
//             />
//           </div>

//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => {
//                 setProductToEditPar(null);
//                 setParDraft("");
//               }}
//             >
//               Cancel
//             </Button>
//             <Button onClick={saveProductPar} disabled={isSavingPar}>Save</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }


// Radhika changed 08-12-2026  within group  changes for change group
// "use client";
// import { useDispatch } from "react-redux";
// import { PutItemSequence, PostCart, DeleteOrderGroupItem, PutOrderGuideQuikorders, Essentialupdate, Notesupdate } from "../../redux/slices/postSlice";
// import { useEffect, useState } from "react";
// import { DndContext, DragOverlay, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
// import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";
// import Link from "next/link";
// import { useTranslations } from "next-intl";
// import { toast } from "sonner";
// import {
//   ArrowUpToLine,
//   ArrowDownToLine,
//   Copy,
//   Folder,
//   GripVertical,
//   ChevronLeft,
//   ChevronDown,
//   LayoutGrid,
//   List,
//   MoveRight,
//   MoreVertical,
//   Package2,
//   Plus,
//   Search,
//   ShoppingBasket,
//   ShoppingCart,
//   StickyNote,
//   Bookmark,
//   Info,
//   Trash2,
//   Loader2,
// } from "lucide-react";

// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuRadioGroup,
//   DropdownMenuRadioItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Input } from "@/components/ui/input";
// import { useCart, useQuickOrders } from "@/app/context/app-context";
// import { ProductDetailsLink } from "@/components/Catalog/ProductDetailsLink";
// import ItemProductImage from "@/components/product-image";
// import { cn } from "@/lib/utils";
// import { useIsMobile } from "@/hooks/use-mobile";
// import { can, canAct, getManageableRoles } from "@/lib/permissions"

// function formatPrice(price, unit) {
//   return `$${Number(price).toFixed(2)} / ${unit}`;
// }

// function touchOrder(order) {
//   return {
//     ...order,
//     updatedAt: new Date().toISOString(),
//   };
// }


// //PRIMARY & SECONDARY GROUP DELETE FUNCTION
// // const deleteOrderGroupItemApiv1_DEL = async (orderGroupItemID) => {
// //   try {
// //     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/${orderGroupItemID}`;

// //     console.log("Delete Order Group items ID:", orderGroupItemID);
// //     console.log("Delete Order Group items URL:", url);

// //     const response = await fetch(url, {
// //       method: "DELETE",
// //       headers: {
// //         Accept: "application/json",
// //         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
// //       },
// //     });

// //     console.log("Delete Order Group items HTTP Status:", response.status);
// //     console.log("Delete Order Group items HTTP OK:", response.ok);

// //     const responseText = await response.text();

// //     console.log("Delete Order Group items Raw Response:", responseText);

// //     let result = null;

// //     try {
// //       result = responseText ? JSON.parse(responseText) : null;
// //     } catch (error) {
// //       console.warn("Response is not JSON:", responseText);
// //     }

// //     console.log("Delete Order Group items Parsed Response:", result);

// //     if (!response.ok) {
// //       throw new Error(
// //         result?.Msg ||
// //           result?.message ||
// //           result?.error ||
// //           `Unable to delete Order Group items. HTTP ${response.status}`,
// //       );
// //     }

// //     if (!result?.success) {
// //       throw new Error(
// //         result?.Msg ||
// //           result?.message ||
// //           result?.error ||
// //           "Failed to delete Order Group items.",
// //       );
// //     }

// //     return result;
// //   } catch (error) {
// //     console.error("Delete Order Group items Error:", error);
// //     throw error;
// //   }
// // };


// //SEONDARY-GROUP_PRODUCT_LIST_CHANGE GROUP

// const changeGroupPUT = async ({
//   itemIds,
//   targetOrderGuideGroupID, // existing group
//   targetOrderGuideID,      // OR the Default (ungrouped) bucket of this order guide
//   newGroupName,            // OR create a new group
//   modifyBY,
//   toGuideLevel
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/move-items`;

//     const requestBody = { itemIds, modifyBY, toGuideLevel };

//     // if (newGroupName) {
//     //   requestBody.newGroupName = newGroupName;
//     // } else if (targetOrderGuideID) {
//     //   // Default group has no group id -> send the order guide id (same as PutItemSequence)
//     //   requestBody.orderGuideID = targetOrderGuideID;
//     // } else {
//     //   requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID;
//     // }

//      if (newGroupName) {
//       requestBody.newGroupName = newGroupName;
//     } else {
//       if (targetOrderGuideGroupID !== undefined) {
//         requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID;
//       }
//       if (toGuideLevel !== undefined) requestBody.toGuideLevel = toGuideLevel;
//     }

//     console.log("Move Items URL:", url);
//     console.log("Move Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "PUT",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     console.log("Move Items HTTP Status:", response.status);
//     console.log("Move Items HTTP OK:", response.ok);

//     const responseText = await response.text();

//     console.log("Move Items Raw Response:", responseText);

//     let result = null;

//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     console.log("Move Items Parsed Response:", result);

//     // Fail only on an HTTP error or an explicit success:false.
//     // An empty body or a missing "success" field is treated as OK.
//     if (!response.ok || result?.success === false) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to move items. HTTP ${response.status}`,
//       );
//     } // <-- this closing brace was missing

//     return result;
//   } catch (error) {
//     console.error("Move Items Error:", error);
//     throw error;
//   }
// };

// //SECONDARY GROUP_PRODUCT LIST Move to top & Bottom
// const moveTotop = async ({
//   itemIds,
//   position,
//   modifyBY,
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/move-items`;

//     const requestBody = {
//       itemIds,
//       position,
//       modifyBY,
//     };

//     console.log("Move to top Items URL:", url);
//     console.log("Move to top Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "PUT",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     console.log("Move to top Items HTTP Status:", response.status);
//     console.log("Move Items HTTP OK:", response.ok);

//     const responseText = await response.text();

//     console.log("Move to top Items Raw Response:", responseText);

//     let result = null;

//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     console.log("Move to top Items Parsed Response:", result);

//     if (!response.ok) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to Move to top items. HTTP ${response.status}`,
//       );
//     }

//     if (!result?.success) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         "Failed to Move to top items.",
//       );
//     }

//     return result;
//   } catch (error) {
//     console.error("Move to top Items Error:", error);
//     throw error;
//   }
// };

// //Secondary_group_Duplicate items

// const itemsDuplicatePost = async ({
//   itemIds,
//   targetOrderGuideGroupID, // existing group
//   targetOrderGuideID,      // OR the Default (ungrouped) bucket of this order guide
//   newGroupName,            // OR new group
//   createdBY,
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/duplicate-items`;

//     // Build the body for whichever scenario we're in
//     const requestBody = { itemIds, createdBY };

//     if (newGroupName) {
//       requestBody.newGroupName = newGroupName;                     // create group
//     } else if (targetOrderGuideID) {
//       requestBody.orderGuideID = targetOrderGuideID;               // Default (ungrouped)
//     } else {
//       requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID; // existing group
//     }

//     console.log("Duplicate Items URL:", url);
//     console.log("Duplicate Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "POST",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     const responseText = await response.text();
//     console.log("Duplicate Items Raw Response:", responseText);

//     let result = null;
//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     if (!response.ok) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to duplicate items. HTTP ${response.status}`,
//       );
//     }

//     if (!result?.success) {
//       throw new Error(
//         result?.Msg || result?.message || "Failed to duplicate items.",
//       );
//     }

//     return result; // { success: true, duplicatedCount: 1 }
//   } catch (error) {
//     console.error("Duplicate Items Error:", error);
//     throw error;
//   }
// };


// //SINGLE PAR VALUE UPDATE
// //SECONDARY GROUP_PRODUCT LIST - UPDATE PAR (single item)
// const updateParPUT = async ({ orderGroupItemID, parValue, modifyBY }) => {
//   const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/par/${orderGroupItemID}`;
//   const requestBody = { parValue, modifyBY };

//   console.log("Update PAR URL:", url);
//   console.log("Update PAR Request Body:", requestBody);

//   const response = await fetch(url, {
//     method: "PUT",
//     headers: {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//     },
//     body: JSON.stringify(requestBody),
//   });

//   const responseText = await response.text();
//   console.log("Update PAR Raw Response:", responseText);

//   let result = null;
//   try {
//     result = responseText ? JSON.parse(responseText) : null;
//   } catch (error) {
//     console.warn("Response is not JSON:", responseText);
//   }

//   if (!response.ok) {
//     throw new Error(
//       result?.Msg ||
//       result?.message ||
//       result?.error ||
//       `Unable to update PAR. HTTP ${response.status}`,
//     );
//   }

//   return result; // the updated item
// };




// function ProductImage({ product, listLayout }) {
//   return (
//     <div
//       className={cn(
//         "relative overflow-hidden bg-muted",
//         listLayout
//           ? "size-full"
//           : "aspect-[1.15] sm:aspect-[1.2] xl:aspect-[1.28]",
//       )}
//     >
//       <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,var(--muted),var(--background))] text-primary/70">
//         <Package2 className="size-8 sm:size-10" />
//       </div>
//       <ItemProductImage
//         item={product}
//         className="absolute inset-0 size-full object-cover"
//       />
//     </div>
//   );
// }

// function EmptyProductsCard({ canAddProducts }) {
//   return (
//     <div className="flex min-h-[320px] items-center justify-center">
//       <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
//         <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
//           <ShoppingBasket className="size-8 text-muted-foreground" />
//         </div>

//         <h3 className="text-lg font-semibold">No products yet</h3>

//         <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
//           Add products from the catalog to build this order guide group.
//         </p>

//         {canAddProducts ? (
//           <Button asChild className="mt-5 h-9">
//             <Link href="/catalog">
//               <Plus className="size-4" />
//               Add Products 
//             </Link>
//           </Button>
//         ) : null}
//       </div>
//     </div>
//   );
// }

// function getCartProductId(product) {
//   return String(product.itemNumber || product.sku || product.id).trim();
// }

// function SavedProductCard({
//   product,
//   groupName,
//   isUngrouped,
//   layout,
//   selected,
//   onSelect,
//   cartQuantity,
//   onAddToCart,
//   onIncrement,
//   onDecrement,
//   onChangeGroup,
//   onEditPar,
//   onToggleEssential,
//   onUpdateNote,
//   onRequestDelete,
//   canEdit,
//   canPlaceOrder,
//   isAllView,
// }) {
//   const t = useTranslations("catalog");
//   const [draftQuantity, setDraftQuantity] = useState(1);
//   const isInCart = cartQuantity > 0;
//   const quantity = isInCart ? cartQuantity : draftQuantity;
//   const parValue = product.par;
//   const listLayout = layout === "list";
//   const itemNumber = String(product.itemNumber ?? "").trim() || String(product.sku ?? "").trim();
//   const canDrag = canEdit && listLayout && !isAllView;   // add this
//   const [activeDialog, setActiveDialog] = useState(null);
//   // const [savedNote, setSavedNote] = useState({ text: "", preserve: false });
// const [preserveNote, setPreserveNote] = useState(false); // local only, see note below
// const [isSavingNote, setIsSavingNote] = useState(false);
// const savedNote = { text: product.notes ?? "", preserve: preserveNote };

//   const [noteDraft, setNoteDraft] = useState("");
//   const [preserveNoteDraft, setPreserveNoteDraft] = useState(false);


// // const [isEssential, setIsEssential] = useState(false);
// const isEssential = Boolean(product.essentialItems);
// const [isSavingEssential, setIsSavingEssential] = useState(false);
 
//   const { setNodeRef, setActivatorNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
//     id: product.id,
//     // disabled: !canEdit || !listLayout,
//     disabled: !canDrag,   // CHANGED from: !canEdit || !listLayout
//   });

  


//   const categoryLabel = product.category || product.subcategory;
//   const orderControls = canPlaceOrder ? (
//     <div className="grid w-full grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
//       <div className="grid h-8 grid-cols-3 overflow-hidden rounded-md border bg-background">
//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label={`Decrease ${product.name} quantity`}
//           className="h-full w-full min-w-0 rounded-none"
//           onClick={() => {
//             if (isInCart) {
//               onDecrement(product.id);
//               return;
//             }

//             setDraftQuantity((current) => Math.max(1, current - 1));
//           }}
//         >
//           <span className="grid size-full place-items-center">-</span>
//         </Button>

//         <Input
//           value={quantity}
//           readOnly
//           aria-label={`${product.name} quantity`}
//           className="h-full rounded-none border-0 px-0 text-center text-xs font-normal shadow-none focus-visible:ring-0"
//         />

//         <Button
//           variant="ghost"
//           size="icon-sm"
//           aria-label={`Increase ${product.name} quantity`}
//           className="h-full w-full min-w-0 rounded-none"
//           onClick={() => {
//             if (isInCart) {
//               onIncrement(product.id);
//               return;
//             }

//             setDraftQuantity((current) => current + 1);
//           }}
//         >
//           <span className="grid size-full place-items-center">+</span>
//         </Button>
//       </div>

//       <Button
//         variant={isInCart ? "secondary" : "default"}
//         aria-label={t(isInCart ? "addedToCart" : "addToCart")}
//         className="h-8 min-w-0 rounded-md px-2 text-[0.65rem] font-bold leading-tight lg:text-xs"
//         onClick={() => {
//           if (!isInCart) {
//             onAddToCart(product, draftQuantity);
//           }
//         }}
//       >
//         <ShoppingCart />
//         <span className={cn("min-w-0", !listLayout && "sm:hidden")}>
//           {t(isInCart ? "addedShort" : listLayout ? "addToCart" : "addShort")}
//         </span>
//         {!listLayout && <span className="hidden min-w-0 sm:inline">{t(isInCart ? "addedShort" : "addToCart")}</span>}
//       </Button>
//     </div>
//   ) : null;

//    const [role, setRole] = useState(null)
//     useEffect(() => {
//       setRole(localStorage.getItem("roles"))
//     }, [])

//   const groupBadge = groupName ? (
//     <Badge
//       variant="secondary"
//       title={groupName}
//       className={cn(
//         "max-w-[60%] text-[0.65rem] font-semibold sm:max-w-[45%]",
//         listLayout && isUngrouped
//           ? "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-100"
//           : "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100",
//       )}
//     >
//       <Folder className="shrink-0" data-icon="inline-start" aria-hidden="true" />
//       <span className="truncate">{groupName}</span>
//     </Badge>
//   ) : null;

//   return (
//     <article
//       ref={setNodeRef}
//       style={{ transform: CSS.Transform.toString(transform), transition }}
//       className={cn(
//         "relative min-w-0 overflow-hidden rounded-lg border bg-card text-card-foreground",
//         listLayout && "grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-2 p-2.5 sm:flex sm:gap-3",
//         listLayout && canEdit && "sm:pr-11",
//         isDragging && "opacity-40",
//         listLayout && selected && "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/40",
//       )}
//     >
//       {listLayout && (canEdit || canPlaceOrder) && (
//         <div className="contents sm:flex sm:w-6 sm:shrink-0 sm:flex-col sm:items-center sm:gap-3 sm:py-1">
//           <input
//             type="checkbox"
//             checked={selected}
//             onChange={onSelect}
//             aria-label={`Select ${product.name}`}
//             className="hidden size-4 shrink-0 cursor-pointer accent-blue-600 sm:block"
//           />
//           {/* {listLayout && canEdit && ( */}
//           {canDrag && (
//             <button
//               ref={setActivatorNodeRef}
//               type="button"
//               aria-label={`Drag ${product.name}`}
//               className="grid size-6 shrink-0 touch-none cursor-grab place-items-center rounded text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing max-sm:absolute max-sm:left-3.5 max-sm:top-16 max-sm:z-10 max-sm:bg-background/90"
//               {...attributes}
//               {...listeners}
//             >
//               <GripVertical className="size-4" />
//             </button>
//           )}
//         </div>
//       )}
//       {canEdit ? (
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button
//               variant="outline"
//               size="icon-sm"
//               aria-label={`${product.name} options`}
//               className={cn("absolute right-2 top-2 z-10 text-muted-foreground", listLayout ? "border-0 bg-transparent shadow-none" : "bg-background/95 shadow-sm")}
//             >
//               <MoreVertical />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end" className="w-44">
//             <DropdownMenuItem onSelect={() => onChangeGroup(product)}>
//               <MoveRight className="size-4" />
//               Change Group
//             </DropdownMenuItem>
//             {can(role, "orderGuide.groups") && (
//               <>
//             <DropdownMenuItem onSelect={() => onEditPar(product)}>
//               <Package2 className="size-4" />
//               Edit PAR 
//             </DropdownMenuItem>
//             <DropdownMenuItem
//               variant="destructive"
//               onSelect={() => onRequestDelete(product)}
//             >
//               <Trash2 className="size-4" />
//               Delete
//             </DropdownMenuItem>
//             </>
//             )}
//           </DropdownMenuContent>
//         </DropdownMenu>
//       ) : null}
//       <div
//         className={cn(
//           "relative",
//           listLayout && "w-20 shrink-0 sm:w-12",
//         )}
//       >
//         <ProductDetailsLink
//           productId={itemNumber}
//           aria-label={`View details for ${product.name}`}
//           className={cn(
//             "block overflow-hidden rounded-sm",
//             listLayout ? "h-20 sm:h-12" : "h-full",
//           )}
//         >
//           <ProductImage product={product} listLayout={listLayout} />
//         </ProductDetailsLink>
//         {(canEdit || canPlaceOrder) && (
//           <input
//             type="checkbox"
//             checked={selected}
//             onChange={onSelect}
//             aria-label={`Select ${product.name}`}
//             className={cn("absolute left-1.5 top-1.5 z-10 size-4 cursor-pointer accent-blue-600", listLayout && "sm:hidden")}
//           />
//         )}

//         {!listLayout ? (
//           <div className="pointer-events-none absolute inset-x-2 bottom-2 flex items-end justify-end gap-2">
//             {parValue != null && parValue !== "" ? (
//               <div className="mr-auto truncate rounded-md bg-blue-500/90 px-2 py-1 text-xs font-semibold text-white shadow-sm">
//                 PAR {parValue}
//               </div>
//             ) : null}
//             {groupBadge}
//           </div>
//         ) : null}

//         {parValue != null && parValue !== "" && listLayout ? (
//           <div className="mt-1 rounded-md bg-blue-500/90 px-1 py-0.5 text-center text-[0.6rem] font-semibold text-white shadow-sm">
//             PAR {parValue}
//           </div>
//         ) : null}
//       </div>

//       <div
//         className={cn(
//           "relative space-y-1.5 p-2 lg:space-y-2 ",
//           listLayout && "contents min-w-0 flex-1 self-stretch space-y-0 p-0 sm:grid sm:grid-cols-[minmax(0,1fr)_13rem] sm:items-center sm:gap-4",
//         )}
//       >
//         <div className={cn("min-w-0 space-y-1", listLayout && "flex-1", listLayout && canEdit && "max-sm:pr-8")}>
//           <div className={cn("min-w-0 items-center gap-1.5 sm:flex sm:gap-2", listLayout && "flex")}>
//             <ProductDetailsLink
//               productId={itemNumber}
//               className="block min-w-0 truncate text-xs font-bold hover:text-primary lg:text-sm"
//             >
//               {product.name}
//             </ProductDetailsLink>
//             {listLayout ? groupBadge : null}
//             {listLayout && categoryLabel ? (
//               <Badge
//                 variant="secondary"
//                 className="hidden h-5 max-w-[35%] px-1.5 text-[0.6rem] font-semibold sm:inline-flex"
//               >
//                 <span className="truncate">{categoryLabel}</span>
//               </Badge>
//             ) : null}
//           </div>
//           {listLayout ? (
//             <>
//               {categoryLabel ? (
//                 <Badge
//                   variant="secondary"
//                   className="h-5 max-w-full px-1.5 text-[0.6rem] font-semibold sm:hidden"
//                 >
//                   <span className="truncate">{categoryLabel}</span>
//                 </Badge>
//               ) : null}
//               <p className="flex min-w-0 flex-wrap items-center gap-x-1 text-[0.7rem] font-medium text-muted-foreground lg:text-xs">
//                 <span className="break-all">
//                   {product.sku ? `Item code: ${product.sku}` : "Item code: —"}
//                 </span>
//                 <span className="hidden px-0.5 text-border min-[480px]:inline">|</span>
//                 <span className="whitespace-nowrap">Pack Size: 1 {product.unit}</span>
//               </p>
//             </>
//           ) : (
//             <>
//               <div className="flex items-start justify-between gap-2 text-[0.64rem] font-semibold text-muted-foreground lg:text-xs">
//                 <p className="min-w-0 truncate leading-tight">
//                   {product.subcategory || product.category || product.sku}
//                 </p>
//               </div>
//               <div className="grid gap-0.5 text-[0.6rem] font-medium text-muted-foreground lg:text-[0.7rem]">
//                 <span className="truncate">Pack Size: 1 {product.unit}</span>
//               </div>
//             </>
//           )}

//           <p
//             className={cn(
//               "pt-2 text-[0.95rem] font-bold lg:text-base",
//               listLayout && "text-sm lg:text-sm",
//             )}
//           >
//             {formatPrice(product.price, product.unit)}
//           </p>
//         </div>

//         {canPlaceOrder && (
//           <div className={cn("min-w-0 space-y-4", listLayout && "max-sm:col-span-2")}>
//             {orderControls}
//             <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2">
//               <button
//                 type="button"
//                 className="inline-flex items-center gap-1.5 bg-transparent p-0 text-xs font-normal text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
//                 aria-label={`Note for ${product.name}`}
//                 aria-haspopup="dialog"
//                 onClick={() => {
//                   setNoteDraft(savedNote.text);
//                   setPreserveNoteDraft(savedNote.preserve);
//                   setActiveDialog("note");
//                 }}
//               >
//                 <StickyNote className={cn("size-3.5", savedNote.text && "fill-primary text-primary")} />
//                 Note
//               </button>
//               <button
//                 type="button"
//                 className="inline-flex items-center gap-1.5 bg-transparent p-0 text-xs font-normal text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
//                 aria-label={`Mark ${product.name} as essential`}
//                 aria-haspopup="dialog"
//                 aria-pressed={isEssential}
//                 onClick={() => setActiveDialog("essential")}
//               >
//                 <Bookmark className={cn("size-3.5", isEssential && "fill-primary text-primary")} />
//                 Essential
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//       <Dialog open={activeDialog === "note"} onOpenChange={(open) => !open && setActiveDialog(null)}>
//         <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
//           <DialogHeader className="pr-5">
//             <DialogTitle>Note</DialogTitle>
//             <DialogDescription>This note is for internal reference only.</DialogDescription>
//           </DialogHeader>
//           <form
//             className="space-y-4"
//            onSubmit={async (event) => {
//   event.preventDefault();
//   if (isSavingNote) return;
//   setIsSavingNote(true);
//   const ok = await onUpdateNote?.(product, noteDraft.trim());
//   setIsSavingNote(false);
//   if (ok) {
//     setPreserveNote(preserveNoteDraft);
//     setActiveDialog(null);
//   }
// }}
//           >
//             <div className="space-y-1.5 mb-2">
//               <textarea
//                 aria-label={`Note for ${product.name}`}
//                 aria-describedby={`note-count-${product.id}`}
//                 value={noteDraft}
//                 onChange={(event) => setNoteDraft(event.target.value)}
//                 maxLength={1000}
//                 placeholder="Add a note for this item..."
//                 className="min-h-28 w-full resize-y rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
//               />
//             </div>
//             <div className="flex items-center justify-between gap-2">
//               <label className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[10px] sm:gap-2 sm:text-sm">
//                 <input
//                   type="checkbox"
//                   checked={preserveNoteDraft}
//                   onChange={(event) => setPreserveNoteDraft(event.target.checked)}
//                   className="size-4 shrink-0 accent-primary"
//                 />
//                 Preserve note after order placement
//               </label>
//               <p id={`note-count-${product.id}`} className="shrink-0 whitespace-nowrap text-right text-[10px] tabular-nums text-muted-foreground sm:text-xs">
//                 {noteDraft.length}/1000
//               </p>
//             </div>
//             <DialogFooter className="grid grid-cols-2 sm:flex">
//              {savedNote.text ? (
//   <Button
//     type="button"
//     variant="destructive"
//     disabled={isSavingNote}
//     onClick={async () => {
//       setIsSavingNote(true);
//       const ok = await onUpdateNote?.(product, "");
//       setIsSavingNote(false);
//       if (ok) {
//         setNoteDraft("");
//         setPreserveNoteDraft(false);
//         setPreserveNote(false);
//         setActiveDialog(null);
//       }
//     }}
//   >
//     Remove Note
//   </Button>
// ) : (
//   <Button type="button" variant="outline" onClick={() => setActiveDialog(null)}>
//     Cancel
//   </Button>
// )}
// <Button type="submit" disabled={isSavingNote}>
//   {isSavingNote ? "Saving..." : "Save"}
// </Button>
//             </DialogFooter>
//           </form>
//         </DialogContent>
//       </Dialog>
//       <Dialog open={activeDialog === "essential"} onOpenChange={(open) => !open && setActiveDialog(null)}>
//         <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
//           <div className="grid size-10 place-items-center rounded-full bg-primary/10">
//             <Info className="size-5 text-primary" aria-hidden="true" />
//           </div>
//           <DialogHeader>
//             <DialogTitle>Essential item</DialogTitle>
//             <DialogDescription className="leading-relaxed">
//               We&apos;ll alert you if this item is not in your order at the time of order placement for each fulfillment date.
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter className="grid grid-cols-2 sm:flex">
//             <Button type="button" variant="outline" onClick={() => setActiveDialog(null)}>
//               Cancel
//             </Button>
//             {/* <Button
//               type="button"
//               variant={isEssential ? "destructive" : "default"}
//               onClick={() => {
//                 setIsEssential((current) => !current);
//                 setActiveDialog(null);
//               }}
//             >
//               {isEssential ? "Remove" : "Save"}
//             </Button> */}
//             <Button
//   type="button"
//   variant={isEssential ? "destructive" : "default"}
//   disabled={isSavingEssential}
//   onClick={async () => {
//     setIsSavingEssential(true);
//     const ok = await onToggleEssential?.(product, !isEssential);
//     setIsSavingEssential(false);
//     if (ok) setActiveDialog(null);
//   }}
// >
//   {isEssential ? "Remove" : "Save"}
// </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </article>
//   );
// }

// export function OrderGuideProductsList({
//   selectedOrder,
//   selectedGroup,
//   setQuickOrders,
//   userId,                    // add this
//   onRefresh,
//   onBack,
//   canEdit,
//   canAddProducts,
//   canPlaceOrder,

// }) {

//   const dispatch = useDispatch();
//   const t = useTranslations("orderGuide");
//   const [isUpdatingQuickOrder, setIsUpdatingQuickOrder] = useState(false);
//   const [isReordering, setIsReordering] = useState(false);
//   const [isDeletingProduct, setIsDeletingProduct] = useState(false);
//   const { items, incrementItem, decrementItem, fetchCustomerCart } =
//     useCart();

//   const { quickOrders } = useQuickOrders();
//   const [productToMove, setProductToMove] = useState(null);
//   const [duplicate, setDuplicate] = useState(false);
//   const [activeProductId, setActiveProductId] = useState(null);
//   const [isMoving, setIsMoving] = useState(false);   // add this
//   const [isSavingPar, setIsSavingPar] = useState(false);
//   const sensors = useSensors(
//     useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
//     useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
//   );
//   const [newGroupName, setNewGroupName] = useState(null);
//   const [selection, setSelection] = useState({ group: null, ids: [] });
//   const selectionKey = `${selectedOrder?.id}:${selectedGroup?.id}`;
//   const selectedIds = selection.group === selectionKey ? selection.ids : [];
//   const [productToDelete, setProductToDelete] = useState(null);
//   const [productToEditPar, setProductToEditPar] = useState(null);
//   const [parDraft, setParDraft] = useState("");
//   const [productSearch, setProductSearch] = useState("");
//   const [groupFilter, setGroupFilter] = useState({ orderId: null, value: "all" });
//   const [sortBy, setSortBy] = useState("custom");
//   const isMobile = useIsMobile();
//   const [preferredLayout, setLayout] = useState(null);
//   const layout = preferredLayout ?? (isMobile ? "list" : "list");

//   const allProducts = selectedGroup?.products ?? [];
//   const isAllView = Boolean(selectedGroup?.isAll);
//   const isDefaultView = Boolean(selectedGroup?.isDefault); // local "Default" (ungrouped) group
//   const orderGroups = selectedOrder?.groups ?? [];
//   const totalGuideItems = orderGroups.reduce(
//     (total, group) => total + group.products.length,
//     selectedOrder?.ungroupedItems?.length ?? 0,
//   );
//   const groupsByProductId = isAllView
//     ? new Map(orderGroups.flatMap((group) =>
//       group.products.map((product) => [product.id, group]),
//     ))
//     : null;
//   const fallbackGroupName = isAllView ? "Default" : undefined;
//   const groupOptions = isAllView
//     ? new Map([
//       ["all", t("allGroups")],
//       ...orderGroups.map((group) => [group.id, group.name]),
//       ["ungrouped", fallbackGroupName],
//     ])
//     : null;
//   const activeGroupFilter = groupFilter.orderId === selectedOrder?.id && groupOptions?.has(groupFilter.value)
//     ? groupFilter.value
//     : "all";
//   const isGroupFiltered = activeGroupFilter !== "all";
//   const groupProducts = isGroupFiltered
//     ? allProducts.filter((product) =>
//       (groupsByProductId.get(product.id)?.id ?? "ungrouped") === activeGroupFilter,
//     )
//     : allProducts;
//   const normalizedSearch = productSearch.trim().toLowerCase();
//   const filteredProducts = normalizedSearch
//     ? groupProducts.filter((product) =>
//       [product.name, product.sku, product.category, product.subcategory].some(
//         (value) =>
//           String(value ?? "")
//             .toLowerCase()
//             .includes(normalizedSearch),
//       ),
//     )
//     : groupProducts;
//   const [sortField, sortDirection] = sortBy.split("-");
//   const products = [...filteredProducts].sort((a, b) => {
//     if (sortBy === "custom") return 0;
//     const field = sortField === "code" ? "sku" : "name";
//     const comparison = String(a[field] ?? "").localeCompare(
//       String(b[field] ?? ""),
//       undefined,
//       {
//         numeric: true,
//         sensitivity: "base",
//       },
//     );
//     return sortDirection === "desc" ? -comparison : comparison;
//   });

//   const activeProduct = products.find((product) => product.id === activeProductId);
//   const cartQuantities = new Map(items.map((item) => [String(item.id).trim(), item.quantity]));

//   const selectedProducts = products.filter((product) => selectedIds.includes(product.id));
//   const selectedCount = selectedProducts.length;
//   const allSelectedInCart = selectedCount > 0 && selectedProducts.every(
//     (product) => cartQuantities.get(getCartProductId(product)) > 0,
//   );
//   const allSelected = products.length > 0 && selectedCount === products.length;
//   const isOnDashboard = selectedOrder?.quickOrder === "Y";
//   const dashboardQuickOrderCount = quickOrders.filter(
//     (order) => order.quickOrder === "Y",
//   ).length;

//      const [role, setRole] = useState(null)
//     useEffect(() => {
//       setRole(localStorage.getItem("roles"))
//     }, [])

//   // function toggleDashboardQuickOrder() {
//   //   if (!selectedOrder) return;

//   //   if (isOnDashboard) {
//   //     setDashboardQuickOrderIds((ids) =>
//   //       ids.filter((id) => id !== selectedOrder.id),
//   //     );
//   //     toast.success("Removed from the Quick Order card.");
//   //     return;
//   //   }

//   //   if (dashboardQuickOrderIds.length >= 4) {
//   //     toast.error("You can show only 4 quick orders on the overview.");
//   //     return;
//   //   }

//   //   setDashboardQuickOrderIds((ids) => [...ids, selectedOrder.id]);
//   //   toast.success("Added to the Quick Order card.");
//   // }
//   async function toggleDashboardQuickOrder() {
//     if (!selectedOrder || isUpdatingQuickOrder) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);
//     const orderGuideID = Number(selectedOrder.id);

//     // Removing
//     if (isOnDashboard) {
//       try {
//         setIsUpdatingQuickOrder(true);
//         await dispatch(
//           PutOrderGuideQuikorders({ orderGuideID, quickOrder: "N", modifyBY }),
//         ).unwrap();

//         setQuickOrders((orders) =>
//           orders.map((order) =>
//             order.id === selectedOrder.id ? { ...order, quickOrder: "N" } : order,
//           ),
//         );
//         toast.success("Removed from the Quick Order card.");
//       } catch (error) {
//         console.error("Remove quick order failed:", error);
//         toast.error(error?.Msg || error?.message || "Failed to remove from Quick Order.");
//       } finally {
//         setIsUpdatingQuickOrder(false);
//       }
//       return;
//     }

//     // Adding
//     if (dashboardQuickOrderCount >= 4) {
//       toast.error("You can show only 4 quick orders on the overview.");
//       return;
//     }

//     try {
//       setIsUpdatingQuickOrder(true);
//       await dispatch(
//         PutOrderGuideQuikorders({ orderGuideID, quickOrder: "Y", modifyBY }),
//       ).unwrap();

//       setQuickOrders((orders) =>
//         orders.map((order) =>
//           order.id === selectedOrder.id ? { ...order, quickOrder: "Y" } : order,
//         ),
//       );
//       toast.success("Added to the Quick Order card.");
//     } catch (error) {
//       console.error("Add quick order failed:", error);
//       toast.error(error?.Msg || error?.message || "Failed to add to Quick Order.");
//     } finally {
//       setIsUpdatingQuickOrder(false);
//     }
//   }

//   function reorderProducts(position, draggedId, targetId) {
//     const visibleIds = products.map((product) => product.id);
//     let reorderedIds;
//     if (draggedId != null) {
//       const from = visibleIds.indexOf(draggedId);
//       const to = visibleIds.indexOf(targetId);
//       if (from < 0 || to < 0) return;
//       reorderedIds = arrayMove(visibleIds, from, to);
//     } else {
//       const moving = visibleIds.filter((id) => selectedIds.includes(id));
//       const remaining = visibleIds.filter((id) => !selectedIds.includes(id));
//       reorderedIds = position === "top" ? [...moving, ...remaining] : [...remaining, ...moving];
//     }
//     // Keep filtered-out products in their existing positions.
//     let visibleIndex = 0;
//     const orderedIds = allProducts.map((product) =>
//       visibleIds.includes(product.id) ? reorderedIds[visibleIndex++] : product.id,
//     );
//     const ranks = new Map(orderedIds.map((id, index) => [id, index]));
//     setSortBy("custom");
//     setQuickOrders((orders) => orders.map((order) =>
//       order.id !== selectedOrder.id ? order : touchOrder({
//         ...order,
//         ...(selectedGroup.isAll ? { productOrderIds: orderedIds } : {}),
//         ...(isDefaultView
//           ? {
//             ungroupedItems: [...(order.ungroupedItems ?? [])].sort(
//               (a, b) => ranks.get(a.id) - ranks.get(b.id),
//             ),
//           }
//           : {}),
//         groups: order.groups.map((group) =>
//           !selectedGroup.isAll && group.id !== selectedGroup.id ? group : {
//             ...group,
//             products: [...group.products].sort((a, b) => ranks.get(a.id) - ranks.get(b.id)),
//           },
//         ),
//       }),
//     ));
//   }

//   // function removeFromGroup(productId) {
//   //   if (!selectedOrder || !selectedGroup) return;

//   //   setQuickOrders((orders) =>
//   //     orders.map((order) =>
//   //       order.id === selectedOrder.id
//   //         ? touchOrder({
//   //             ...order,
//   //             groups: order.groups.map((group) =>
//   //               selectedGroup.isAll || group.id === selectedGroup.id
//   //                 ? {
//   //                     ...group,
//   //                     products: group.products.filter(
//   //                       (product) => product.id !== productId,
//   //                     ),
//   //                   }
//   //                 : group,
//   //             ),
//   //           })
//   //         : order,
//   //     ),
//   //   );
//   // }
//   function removeFromGroup(productToRemove) {
//     if (!selectedOrder || !selectedGroup) return;

//     const keepProduct = (product) => product.id !== productToRemove.id;
//     setQuickOrders((orders) =>
//       orders.map((order) => {
//         if (order.id !== selectedOrder.id) return order;

//         const ungroupedItems = order.ungroupedItems?.filter(keepProduct);
//         return touchOrder({
//           ...order,
//           ungroupedItems,
//           ungroupedCount: ungroupedItems?.length ?? order.ungroupedCount,
//           groups: order.groups.map((group) => ({
//             ...group,
//             products: group.products.filter(keepProduct),
//           })),
//         });
//       }),
//     );
//   }

//   function updateProductInGroup(productId, updates) {
//     if (!selectedOrder || !selectedGroup) return;

//     const updateProduct = (product) =>
//       product.id === productId ? { ...product, ...updates } : product;
//     setQuickOrders((orders) =>
//       orders.map((order) =>
//         order.id === selectedOrder.id
//           ? touchOrder({
//             ...order,
//             ungroupedItems: selectedGroup.isAll || selectedGroup.isDefault
//               ? order.ungroupedItems?.map(updateProduct)
//               : order.ungroupedItems,
//             groups: order.groups.map((group) =>
//               selectedGroup.isAll || group.id === selectedGroup.id
//                 ? {
//                   ...group,
//                   products: group.products.map(updateProduct),
//                 }
//                 : group,
//             ),
//           })
//           : order,
//       ),
//     );
//   }
//   //locally happens 
//   // function moveProductToGroup(targetGroupId) {
//   //   if (!selectedOrder || !selectedGroup || !productToMove) return;
//   //   const movingIds = productToMove.map((product) => product.id);
//   //   setQuickOrders((orders) => orders.map((order) => order.id !== selectedOrder.id ? order : touchOrder({
//   //     ...order,
//   //     groups: order.groups.map((group) => {
//   //       if (group.id === targetGroupId) {
//   //         return { ...group, products: [...group.products, ...productToMove
//   //           .filter((product) => !group.products.some((existing) => existing.id === product.id))
//   //           .map((product) => ({ ...product, par: group.par ?? product.par ?? null }))] };
//   //       }
//   //       if (!duplicate && (selectedGroup.isAll || group.id === selectedGroup.id)) {
//   //         return { ...group, products: group.products.filter((product) => !movingIds.includes(product.id)) };
//   //       }
//   //       return group;
//   //     }),
//   //   })));
//   //   setProductToMove(null);
//   //   setSelection({ group: selectionKey, ids: [] });
//   // }

//   //dynamic api calls Change Group
//   // async function moveProductToGroup(targetGroupId) {
//   //   if (!selectedOrder || !selectedGroup || !productToMove) return;

//   //   const movingIds = productToMove.map((product) => product.id);
//   //   // Duplicate -> POST duplicate-items with targetOrderGuideGroupID
//   //   if (duplicate) {
//   //     await handleDuplicate({ targetGroupId });
//   //     return;
//   //   }
//   //   // Call the API only for "Change Group" (not "Duplicate")
//   //   if (!duplicate) {
//   //     if (!userId) {
//   //       toast.error("Unable to identify the logged-in user.");
//   //       return;
//   //     }

//   //     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//   //     try {
//   //       setIsMoving(true);

//   //       await changeGroupPUT({
//   //         itemIds: productToMove.map((product) =>
//   //           Number(product.orderGroupItemID),   // 91, not the SKU "500141"
//   //         ),
//   //         targetOrderGuideGroupID: Number(targetGroupId), // 113
//   //         modifyBY,
//   //       });
//   //     } catch (error) {
//   //       console.error("Move items failed:", error);
//   //       toast.error(error?.message || "Failed to move items.");
//   //       return;                                // keep dialog open, don't touch UI
//   //     } finally {
//   //       setIsMoving(false);
//   //     }
//   //   }

//   //   // API succeeded (or it's a local duplicate) -> update UI
//   //   setQuickOrders((orders) =>
//   //     orders.map((order) =>
//   //       order.id !== selectedOrder.id
//   //         ? order
//   //         : touchOrder({
//   //           ...order,
//   //           groups: order.groups.map((group) => {
//   //             if (group.id === targetGroupId) {
//   //               return {
//   //                 ...group,
//   //                 products: [
//   //                   ...group.products,
//   //                   ...productToMove
//   //                     .filter(
//   //                       (product) =>
//   //                         !group.products.some((e) => e.id === product.id),
//   //                     )
//   //                     .map((product) => ({
//   //                       ...product,
//   //                       orderGuideGroupID: Number(targetGroupId),
//   //                       par: group.par ?? product.par ?? null,
//   //                     })),
//   //                 ],
//   //               };
//   //             }

//   //             if (
//   //               !duplicate &&
//   //               (selectedGroup.isAll || group.id === selectedGroup.id)
//   //             ) {
//   //               return {
//   //                 ...group,
//   //                 products: group.products.filter(
//   //                   (product) => !movingIds.includes(product.id),
//   //                 ),
//   //               };
//   //             }

//   //             return group;
//   //           }),
//   //         }),
//   //     ),
//   //   );

//   //   toast.success(duplicate ? "Products duplicated." : "Products moved.");
//   //   setProductToMove(null);
//   //   setSelection({ group: selectionKey, ids: [] });
//   // }
//   //chnaged by Radhika 29-09-2026 
//   async function moveProductToGroup(targetGroupId) {
//     if (!selectedOrder || !selectedGroup || !productToMove || isMoving) return;

//     // Duplicate -> POST duplicate-items with targetOrderGuideGroupID
//     if (duplicate) {
//       await handleDuplicate({ targetGroupId });
//       return;
//     }

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       const toDefault = targetGroupId === "default";
//       const result = await changeGroupPUT({
//         itemIds: productToMove.map((product) => Number(product.orderGroupItemID)),
//         targetOrderGuideGroupID: toDefault ? undefined : Number(targetGroupId),
//         targetOrderGuideID: toDefault ? Number(selectedOrder.id) : undefined,
//         modifyBY,
//         toGuideLevel: toDefault ? true : false, // true if moving to "Default" (ungrouped) group
//       });

//       const moved = result?.movedCount ?? 0;
//       const skipped = Array.isArray(result?.alreadyInGroup) ? result.alreadyInGroup : [];

//       // Nothing moved -> keep the dialog open so the user can pick another group
//       if (moved === 0) {
//         if (skipped.length > 0) {
//           toast.warning(
//             skipped.length === 1
//               ? `${formatNames(skipped)} is already in this group.`
//               : `${formatNames(skipped)} are already in this group.`,
//           );
//         } else {
//           toast.error("No items were moved.");
//         }
//         return;
//       }

//       // At least one item moved
//       toast.success(
//         moved === 1 ? "1 item moved." : `${moved} items moved.`,
//         skipped.length > 0
//           ? { description: `Skipped ${formatNames(skipped)} (already in this group).` }
//           : undefined,
//       );

//       onRefresh?.();   // reload so the source and target groups match the server

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Move items failed:", error);
//       toast.error(error?.message || "Failed to move items.");
//     } finally {
//       setIsMoving(false);   // also runs after the early return
//     }
//   }
//   //API FOR MOVE TO TOP & BOTTOM
//   async function handleMovePosition(position) {
//     // position is "top" or "bottom" (lowercase, used by reorderProducts)
//     if (!selectedCount || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       await moveTotop({
//         itemIds: selectedProducts.map((product) =>
//           Number(product.orderGroupItemID),
//         ),
//         position: position === "top" ? "Top" : "Bottom", // API needs "Top" / "Bottom"
//         modifyBY,
//       });
//     } catch (error) {
//       console.error("Move position failed:", error);
//       toast.error(error?.message || "Failed to move items.");
//       return; // don't touch the UI if the API failed
//     } finally {
//       setIsMoving(false);
//     }

//     // API succeeded -> update the UI with your existing local reorder
//     reorderProducts(position);
//     toast.success(position === "top" ? "Moved to top." : "Moved to bottom.");
//   }

//   //duplicate function
//   // async function handleDuplicate({ targetGroupId, newGroupName }) {
//   //   if (!productToMove?.length || isMoving) return;

//   //   if (!userId) {
//   //     toast.error("Unable to identify the logged-in user.");
//   //     return;
//   //   }

//   //   const createdBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//   //   try {
//   //     setIsMoving(true);

//   //     const result = await itemsDuplicatePost({
//   //       itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//   //       targetOrderGuideGroupID: targetGroupId ? Number(targetGroupId) : undefined,
//   //       newGroupName,
//   //       createdBY,
//   //     });

//   //     if (result.duplicatedCount === 0) {
//   //       toast.info("No items were duplicated (they may already exist there).");
//   //     } else {
//   //       toast.success(
//   //         newGroupName
//   //           ? `Created "${newGroupName}" with ${result.duplicatedCount} item(s).`
//   //           : `${result.duplicatedCount} item(s) duplicated.`,
//   //       );
//   //     }

//   //     // Reload from the API (see note below)
//   //     onRefresh?.();

//   //     setProductToMove(null);
//   //     setNewGroupName(null);
//   //     setSelection({ group: selectionKey, ids: [] });
//   //   } catch (error) {
//   //     console.error("Duplicate failed:", error);
//   //     toast.error(error?.message || "Failed to duplicate items.");
//   //   } finally {
//   //     setIsMoving(false);
//   //   }
//   // }

//   function formatNames(names) {
//     const list = names.map((n) => `"${n}"`);
//     if (list.length <= 2) return list.join(" and ");
//     return `${list.slice(0, 2).join(", ")} and ${list.length - 2} more`;
//   }

//   async function handleDuplicate({ targetGroupId, newGroupName }) {
//     if (!productToMove?.length || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const createdBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       const toDefault = targetGroupId === "default";
//       const result = await itemsDuplicatePost({
//         itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//         targetOrderGuideGroupID: targetGroupId && !toDefault ? Number(targetGroupId) : undefined,
//         targetOrderGuideID: toDefault ? Number(selectedOrder.id) : undefined,
//         newGroupName,
//         createdBY,
//       });

//       const duplicated = result?.duplicatedCount ?? 0;
//       const skipped = Array.isArray(result?.alreadyInGroup) ? result.alreadyInGroup : [];

//       // Nothing was duplicated -> keep the dialog open so the user can pick another group
//       if (duplicated === 0) {
//         if (skipped.length > 0) {
//           toast.warning(
//             skipped.length === 1
//               ? `${formatNames(skipped)} is already in this group.`
//               : `${formatNames(skipped)} are already in this group.`,
//           );
//         } else {
//           toast.error("No items were duplicated.");
//         }
//         return;
//       }

//       // At least one item was duplicated
//       toast.success(
//         newGroupName
//           ? `Created "${newGroupName}" with ${duplicated} item(s).`
//           : `${duplicated} item(s) duplicated.`,
//         skipped.length > 0
//           ? { description: `Skipped ${formatNames(skipped)} (already in this group).` }
//           : undefined,
//       );

//       onRefresh?.();

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Duplicate failed:", error);
//       toast.error(error?.message || "Failed to duplicate items.");
//     } finally {
//       setIsMoving(false);   // still runs after the early return above
//     }
//   }
//   //Changegroup-- create group
//   async function handleMoveToNewGroup(name) {
//     if (!productToMove?.length || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       // { itemIds, newGroupName, modifyBY }
//       await changeGroupPUT({
//         itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//         newGroupName: name,
//         modifyBY,
//       });

//       toast.success(`Moved to new group "${name}".`);
//       onRefresh?.(); // reload so the new group and its real IDs appear

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Move to new group failed:", error);
//       toast.error(error?.message || "Failed to create group and move items.");
//     } finally {
//       setIsMoving(false);
//     }
//   }

//   // async function confirmDeleteProduct() {
//   //   if (!productToDelete) return;

//   //   try {
//   //     const response = await deleteOrderGroupItemApiv1_DEL(
//   //       productToDelete.orderGroupItemID,
//   //     );

//   //     console.log("Delete Order Group Item Response:", response);
//   //   } catch (error) {
//   //     console.error("Delete Order Group Item Error:", error);
//   //   }

//   //   removeFromGroup(productToDelete.id);
//   //   setProductToDelete(null);
//   // }
//   async function confirmDeleteProduct() {
//     if (!productToDelete || isDeletingProduct) return;

//     setIsDeletingProduct(true);
//     try {
//       await dispatch(
//         DeleteOrderGroupItem(Number(productToDelete.orderGroupItemID)),
//       ).unwrap();

//       // API succeeded -> update the UI
//       removeFromGroup(productToDelete);
//       toast.success("Product deleted successfully");
//       setProductToDelete(null);
//     } catch (error) {
//       console.error("Delete Order Group Item Error:", error);
//       toast.error(
//         typeof error === "string"
//           ? error
//           : error?.Msg || error?.message || "Failed to delete product",
//       );
//       // dialog stays open so the user can retry
//     } finally {
//       setIsDeletingProduct(false);
//     }
//   }

//   async function persistDragReorder(activeId, overId) {
//     if (isAllView) {
//       toast.error("Select a specific group to reorder items.");
//       return;
//     }
//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const visibleIds = products.map((product) => product.id);
//     const from = visibleIds.indexOf(activeId);
//     const to = visibleIds.indexOf(overId);
//     if (from < 0 || to < 0) return;

//     const reorderedVisible = arrayMove(visibleIds, from, to);

//     let visibleIndex = 0;
//     const orderedIds = allProducts.map((product) =>
//       visibleIds.includes(product.id) ? reorderedVisible[visibleIndex++] : product.id,
//     );

//     const idToProduct = new Map(allProducts.map((product) => [product.id, product]));
//     const orderGroupItemIds = orderedIds.map((id) =>
//       Number(idToProduct.get(id)?.orderGroupItemID),
//     );

//     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);
//     const ranks = new Map(orderedIds.map((id, index) => [id, index]));

//     // Apply the new order to the UI immediately so the drop feels instant,
//     // and keep a snapshot to roll back to if the API call fails.
//     let previousGroupProducts = null;
//     let previousUngrouped = null;
//     setSortBy("custom");
//     setQuickOrders((orders) =>
//       orders.map((order) => {
//         if (order.id !== selectedOrder.id) return order;
//         if (isDefaultView) {
//           previousUngrouped = order.ungroupedItems ?? [];
//           return touchOrder({
//             ...order,
//             ungroupedItems: [...previousUngrouped].sort(
//               (a, b) => ranks.get(a.id) - ranks.get(b.id),
//             ),
//           });
//         }
//         return touchOrder({
//           ...order,
//           groups: order.groups.map((group) => {
//             if (group.id !== selectedGroup.id) return group;
//             previousGroupProducts = group.products;
//             return {
//               ...group,
//               products: [...group.products].sort(
//                 (a, b) => ranks.get(a.id) - ranks.get(b.id),
//               ),
//             };
//           }),
//         });
//       }),
//     );

//     setIsReordering(true);
//     try {
//       // await dispatch(
//       //   PutItemSequence({
//       //     // Default (ungrouped) has no real group id -> confirm with backend what it expects (null / 0)
//       //     orderGuideGroupID: isDefaultView ? null : Number(selectedGroup.id),
//       //     orderGroupItemIds,
//       //     modifyBY,
//       //   }),
//       // ).unwrap();

//       await dispatch(
//   PutItemSequence(
//     isDefaultView
//       ? { orderGuideID: Number(selectedOrder.id), orderGroupItemIds, modifyBY }
//       : { orderGuideGroupID: Number(selectedGroup.id), orderGroupItemIds, modifyBY },
//   ),
// ).unwrap();

//       toast.success("Order group items updated");
//     } catch (error) {
//       console.error("Reorder items failed:", error);
//       toast.error(error?.Msg || error?.message || "Failed to save the new order.");

//       // API failed -> roll back to the order before the drag
//       if (isDefaultView && previousUngrouped) {
//         setQuickOrders((orders) =>
//           orders.map((order) =>
//             order.id !== selectedOrder.id
//               ? order
//               : touchOrder({ ...order, ungroupedItems: previousUngrouped }),
//           ),
//         );
//       } else if (previousGroupProducts) {
//         setQuickOrders((orders) =>
//           orders.map((order) =>
//             order.id !== selectedOrder.id
//               ? order
//               : touchOrder({
//                 ...order,
//                 groups: order.groups.map((group) =>
//                   group.id !== selectedGroup.id
//                     ? group
//                     : { ...group, products: previousGroupProducts },
//                 ),
//               }),
//           ),
//         );
//       }
//     } finally {
//       setIsReordering(false);
//     }
//   }


//   // async function persistDragReorder(activeId, overId) {
//   //   if (isAllView) {
//   //     toast.error("Select a specific group to reorder items.");
//   //     return;
//   //   }
//   //   if (!userId) {
//   //     toast.error("Unable to identify the logged-in user.");
//   //     return;
//   //   }

//   //   const visibleIds = products.map((product) => product.id);
//   //   const from = visibleIds.indexOf(activeId);
//   //   const to = visibleIds.indexOf(overId);
//   //   if (from < 0 || to < 0) return;

//   //   const reorderedVisible = arrayMove(visibleIds, from, to);

//   //   // Keep filtered-out products in their existing positions, same as reorderProducts
//   //   let visibleIndex = 0;
//   //   const orderedIds = allProducts.map((product) =>
//   //     visibleIds.includes(product.id) ? reorderedVisible[visibleIndex++] : product.id,
//   //   );

//   //   const idToProduct = new Map(allProducts.map((product) => [product.id, product]));
//   //   const orderGroupItemIds = orderedIds.map((id) =>
//   //     Number(idToProduct.get(id)?.orderGroupItemID),
//   //   );

//   //   const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//   //   try {
//   //     setIsReordering(true);

//   //     await dispatch(
//   //       PutItemSequence({
//   //         orderGuideGroupID: Number(selectedGroup.id),
//   //         orderGroupItemIds,
//   //         modifyBY,
//   //       }),
//   //     )
//   //     .unwrap()
//   //       .then(() => {
//   //         toast.success("Order group items updated");
//   //       });
//   //   } catch (error) {
//   //     console.error("Reorder items failed:", error);
//   //     toast.error(error?.Msg || error?.message || "Failed to save the new order.");
//   //     return; // API failed — don't touch the UI, drag snaps back visually next render
//   //   } finally {
//   //     setIsReordering(false);
//   //   }

//   //   // API succeeded -> update the UI
//   //   const ranks = new Map(orderedIds.map((id, index) => [id, index]));
//   //   setSortBy("custom");
//   //   setQuickOrders((orders) =>
//   //     orders.map((order) =>
//   //       order.id !== selectedOrder.id
//   //         ? order
//   //         : touchOrder({
//   //             ...order,
//   //             groups: order.groups.map((group) =>
//   //               group.id !== selectedGroup.id
//   //                 ? group
//   //                 : {
//   //                     ...group,
//   //                     products: [...group.products].sort(
//   //                       (a, b) => ranks.get(a.id) - ranks.get(b.id),
//   //                     ),
//   //                   },
//   //             ),
//   //           }),
//   //     ),
//   //   );
//   // }
//   async function addGuideProductsToCart(products) {
//     // skip items already in the local cart
//     const pending = products.filter((p) => !cartQuantities.get(getCartProductId(p)))
//     const ids = pending.map((p) => Number(p.orderGroupItemID)).filter(Boolean)
//     if (ids.length === 0) return

//     const custNmbr = localStorage.getItem("custnmbr")
//     if (!custNmbr) {
//       toast.error("Unable to identify the customer.")
//       return
//     }

//     try {
//       const result = await dispatch(
//         PostCart({ data: { custNmbr, orderGroupItemIds: ids } })
//       ).unwrap()

//       // Re-fetch from the server so the header badge and cart sidebar
//       // update immediately, instead of waiting for the sidebar to open.
//       await fetchCustomerCart(custNmbr)

//       const skipped = result.skipped?.length ?? 0
//       const added = result.totalAdded ?? result.added?.length ?? 0
//       if (skipped > 0) toast.warning(`${added} added, ${skipped} skipped`)
//       else toast.success(`${added} item(s) added to cart`)
//     } catch (err) {
//       toast.error(typeof err === "string" ? err : err?.Msg || err?.message || "Failed to add to cart")
//     }
//   }

//   function openEditParDialog(product) {
//     setProductToEditPar(product);
//     setParDraft(
//       product.par === null || product.par === undefined
//         ? ""
//         : String(product.par),
//     );
//   }

//   // function saveProductPar() {
//   //   if (!productToEditPar) return;

//   //   const nextPar = parDraft.trim() === "" ? null : Number(parDraft);
//   //   if (nextPar !== null && (!Number.isFinite(nextPar) || nextPar < 0)) return;

//   //   updateProductInGroup(productToEditPar.id, {
//   //     par: nextPar,
//   //   });

//   //   setProductToEditPar(null);
//   //   setParDraft("");
//   // }

//   async function saveProductPar() {
//     if (!productToEditPar || isSavingPar) return;

//     const nextPar = parDraft.trim() === "" ? null : Number(parDraft);
//     if (nextPar !== null && (!Number.isFinite(nextPar) || nextPar < 0)) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     try {
//       setIsSavingPar(true);

//       await updateParPUT({
//         orderGroupItemID: Number(productToEditPar.orderGroupItemID),
//         parValue: nextPar,
//         modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//       });
//     } catch (error) {
//       console.error("Update PAR failed:", error);
//       toast.error(error?.message || "Failed to update PAR.");
//       return; // keep the dialog open, don't touch the UI
//     } finally {
//       setIsSavingPar(false);
//     }

//     // API succeeded -> update the UI
//     updateProductInGroup(productToEditPar.id, { par: nextPar });
//     toast.success("PAR updated.");
//     setProductToEditPar(null);
//     setParDraft("");
//   }

//   async function toggleEssential(product, nextValue) {
//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return false;
//     }

//     try {
//       await dispatch(
//         Essentialupdate({
//           orderGroupItemID: Number(product.orderGroupItemID),
//           essentialItems: nextValue,
//           modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//         }),
//       ).unwrap();

//       // API succeeded -> update the UI
//       updateProductInGroup(product.id, { essentialItems: nextValue });
//       toast.success(nextValue ? "Marked as essential." : "Removed from essentials.");
//       return true;
//     } catch (error) {
//       console.error("Update essential failed:", error);
//       toast.error(error?.message || error?.Msg || "Failed to update essential item.");
//       return false;
//     }
//   }

//     async function updateNote(product, notes) {
//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return false;
//     }

//     try {
//       await dispatch(
//         Notesupdate({
//           orderGroupItemID: Number(product.orderGroupItemID),
//           notes,
//           modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
//         }),
//       ).unwrap();

//       // API succeeded -> update the UI
//       updateProductInGroup(product.id, { notes });
//       toast.success(notes ? "Note saved." : "Note removed.");
//       return true;
//     } catch (error) {
//       console.error("Update note failed:", error);
//       toast.error(error?.message || error?.Msg || "Failed to update note.");
//       return false;
//     }
//   }

//   if (!selectedOrder || !selectedGroup) {
//     return (
//       <section className="grid h-full min-h-[420px] place-items-center rounded-lg border bg-card">
//         <p className="text-sm text-muted-foreground">
//           Select or create a group to begin.
//         </p>
//       </section>
//     );
//   }

//   return (
//     <>
//       <section className="flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-lg border bg-card shadow-sm">
//         <div className="flex shrink-0 flex-col gap-2 p-2 sm:flex-row sm:items-start sm:justify-between lg:p-3">
//           <div className="flex min-w-0 gap-2 lg:gap-3">
//             <Button
//               variant="outline"
//               size="icon-sm"
//               className="mt-0.5 shrink-0 lg:hidden"
//               aria-label="Back to order guides"
//               onClick={onBack}
//             >
//               <ChevronLeft />
//             </Button>

//             <div className="min-w-0">
//               <div className="flex min-w-0 items-center gap-2 text-[0.7rem] font-semibold text-muted-foreground lg:text-xs">
//                 <span className="truncate">{selectedOrder.name}</span>
//                 <span>/</span>
//                 <span className="truncate text-foreground">
//                   {selectedGroup.name}
//                 </span>
//               </div>

//               <div className="mt-1 flex min-w-0 items-center gap-2">
//                 <h2 className="truncate text-lg font-bold lg:text-xl">
//                   {selectedGroup.name}
//                 </h2>
//                 <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
//                   {normalizedSearch || isGroupFiltered
//                     ? `${products.length} of ${allProducts.length} items`
//                     : selectedGroup.isAll
//                       ? `${totalGuideItems} items · ${allProducts.length} unique`
//                       : `${allProducts.length} items`}
//                 </Badge>
//               </div>
//             </div>
//           </div>

//           <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto sm:shrink-0 sm:self-center">
//             {canAddProducts && can(role, "orderGuide.products") ? (
//               <Button asChild size="sm" className="h-9 min-w-max grow whitespace-nowrap sm:h-8 sm:grow-0">
//                 <Link
//                   href={
//                     selectedGroup.isAll || selectedGroup.isDefault
//                       ? "/catalog"
//                       : `/catalog?orderGuideId=${encodeURIComponent(selectedOrder.id)}&groupId=${encodeURIComponent(selectedGroup.id)}`
//                   }
//                 >
//                   <Plus className="size-4" />
//                   Add Items
//                 </Link>
//               </Button>
//             ) : null}

//             {canAddProducts ? (
//               <Button
//                 type="button"
//                 variant={isOnDashboard ? "destructive" : "default"}
//                 size="sm"
//                 className="h-9 min-w-max grow whitespace-nowrap sm:h-8 sm:grow-0"
//                 disabled={isUpdatingQuickOrder}
//                 onClick={toggleDashboardQuickOrder}
//               >
//                 {/* {!isOnDashboard ? <Plus className="size-4" /> : null} */}
//                 {isUpdatingQuickOrder ? (
//                   <Loader2 className="size-4 animate-spin" />
//                 ) : !isOnDashboard ? (
//                   <Plus className="size-4" />
//                 ) : null}
//                 {isOnDashboard
//                   ? "Remove from Quick Order"
//                   : "Add to Quick Order"}
//               </Button>
//             ) : null}
//           </div>
//         </div>

//         <div className="flex shrink-0 flex-col gap-2 border-b px-2 pb-2 sm:flex-row sm:items-center lg:px-3 lg:pb-3">
//           <div className="relative min-w-0 sm:flex-1">
//             <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
//             <Input
//               value={productSearch}
//               onChange={(event) => setProductSearch(event.target.value)}
//               placeholder="Search products..."
//               aria-label="Search order guide products"
//               className="h-9 pl-9 text-sm"
//             />
//           </div>

//           <div className="flex min-w-0 items-center gap-1.5 sm:shrink-0 sm:gap-2">
//             {groupOptions ? (
//               <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                   <Button variant="outline" className="h-9 w-36 shrink justify-between max-sm:gap-1 max-sm:px-2 sm:shrink-0">
//                     <span className="sr-only">{t("filterByGroup")}: </span>
//                     <span className="truncate">{groupOptions.get(activeGroupFilter)}</span>
//                     <ChevronDown className="size-3.5 sm:size-4" />
//                   </Button>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent align="start" className="w-58">
//                   <DropdownMenuRadioGroup
//                     value={activeGroupFilter}
//                     onValueChange={(value) => setGroupFilter({ orderId: selectedOrder.id, value })}
//                   >
//                     {[...groupOptions].map(([value, label]) => (
//                       <DropdownMenuRadioItem key={value} value={value}>
//                         <span className="truncate">{label}</span>
//                       </DropdownMenuRadioItem>
//                     ))}
//                   </DropdownMenuRadioGroup>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             ) : null}

//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="outline" className="h-9 whitespace-nowrap max-sm:px-2">
//                   Sort by <ChevronDown className="size-4" />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end" className="w-58">
//                 <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
//                   <DropdownMenuRadioItem value="custom">Custom order</DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="name-asc">
//                     Item name A-Z
//                   </DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="name-desc">
//                     Item name Z-A
//                   </DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="code-asc">
//                     Item code (Low to high)
//                   </DropdownMenuRadioItem>
//                   <DropdownMenuRadioItem value="code-desc">
//                     Item code (High to low)
//                   </DropdownMenuRadioItem>
//                 </DropdownMenuRadioGroup>
//               </DropdownMenuContent>
//             </DropdownMenu>

//             <div
//               role="group"
//               aria-label="Product layout"
//               className="ml-auto flex shrink-0 items-center rounded-lg border bg-muted/40 p-1 sm:ml-0"
//             >
//               <Button
//                 variant={layout === "list" ? "default" : "ghost"}
//                 size="icon-sm"
//                 className={
//                   layout === "list" ? "shadow-sm" : "text-muted-foreground"
//                 }
//                 aria-label="List layout"
//                 title="List layout"
//                 aria-pressed={layout === "list"}
//                 onClick={() => setLayout("list")}
//               >
//                 <List className="size-4" />
//               </Button>
//               <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />
//               <Button
//                 variant={layout === "card" ? "default" : "ghost"}
//                 size="icon-sm"
//                 className={
//                   layout === "card" ? "shadow-sm" : "text-muted-foreground"
//                 }
//                 aria-label="Card layout"
//                 title="Card layout"
//                 aria-pressed={layout === "card"}
//                 onClick={() => setLayout("card")}
//               >
//                 <LayoutGrid className="size-4" />
//               </Button>
//             </div>
//           </div>
//         </div>

//         {products.length > 0 && (canEdit || canPlaceOrder) && (
//           <div className="mx-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-blue-50 p-2 lg:mx-3 dark:bg-blue-950/40 mt-2">
//             <label className="flex shrink-0 cursor-pointer items-center gap-2 text-[10px] font-medium sm:text-xs">
//               <input type="checkbox" checked={allSelected}
//                 ref={(node) => { if (node) node.indeterminate = selectedCount > 0 && !allSelected; }}
//                 onChange={() => setSelection({ group: selectionKey, ids: allSelected ? [] : products.map((product) => product.id) })}
//                 aria-label="Select all products" className="size-4 accent-blue-600" />
//               {selectedCount ? `${selectedCount} selected` : "Select all"}
//             </label>
//             <div className="ml-auto flex items-center gap-1.5 lg:flex-wrap lg:gap-2">
//               {canEdit && (
//                 <div className="hidden flex-wrap gap-2 lg:flex">
//                   {can(role, "orderGuide.groupMove") && (
//                     <>
//                   {!isAllView && (
//                     <>
//                       <Button variant="outline" size="sm"
//                         disabled={!selectedCount || isMoving}
//                         title={isAllView ? "Select a group to reorder items" : undefined}
//                         onClick={() => handleMovePosition("top")}>
//                         <ArrowUpToLine />Move to Top
//                       </Button>
//                       <Button variant="outline" size="sm"
//                         disabled={!selectedCount || isMoving}
//                         title={isAllView ? "Select a group to reorder items" : undefined}
//                         onClick={() => handleMovePosition("bottom")}>
//                         <ArrowDownToLine />Move to Bottom
//                       </Button>
//                     </>
//                   )}
//                   </>
//                 )}
//                   {/* <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("top")}><ArrowUpToLine />Move to Top</Button>
//                 <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("bottom")}><ArrowDownToLine />Move to Bottom</Button> */}
//                   <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => { setDuplicate(false); setNewGroupName(null); setProductToMove(selectedProducts); }}><Folder />Change Group</Button>
//                    {can(role, "orderGuide.groupMove") && (
//                   <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => { setDuplicate(true); setNewGroupName(null); setProductToMove(selectedProducts); }}><Copy />Duplicate</Button>
//                    )}
//                 </div>
//               )}
//               {canPlaceOrder && (
//                 <Button size="sm"
//                   variant={allSelectedInCart ? "secondary" : "default"}
//                   className="h-8 gap-1 px-2 text-[10px] sm:gap-2 sm:px-3 sm:text-xs"
//                   disabled={!selectedCount}
//                   onClick={() => addGuideProductsToCart(selectedProducts)}
//                 // onClick={() => {
//                 //   selectedProducts.forEach((product) => { if (!cartQuantities.get(product.id)) addItem(product, 1); });
//                 // }}

//                 ><ShoppingCart /><span className="lg:hidden">{allSelectedInCart ? "Added" : "Add to Cart"}</span><span className="hidden lg:inline">{allSelectedInCart ? "Added" : selectedCount ? `Add ${selectedCount} to Cart` : "Add to Cart"}</span></Button>
//               )}

//               {canEdit && (
//                 <DropdownMenu>
//                   <DropdownMenuTrigger asChild>
//                     <Button size="sm" className="h-8 gap-1 px-2 text-[10px] sm:text-xs lg:hidden" disabled={!selectedCount}>
//                       Actions <ChevronDown className="size-3" />
//                     </Button>
//                   </DropdownMenuTrigger>

//                   <DropdownMenuContent align="end" className="w-44 lg:hidden">
//                     {!isAllView && (
//                       <>
//                         <DropdownMenuItem disabled={isMoving} onSelect={() => handleMovePosition("top")}>
//                           <ArrowUpToLine />Move to Top
//                         </DropdownMenuItem>
//                         <DropdownMenuItem disabled={isMoving} onSelect={() => handleMovePosition("bottom")}>
//                           <ArrowDownToLine />Move to Bottom
//                         </DropdownMenuItem>
//                       </>
//                     )}
//                     {/* <DropdownMenuItem onSelect={() => reorderProducts("top")}>
//                     <ArrowUpToLine />Move to Top
//                   </DropdownMenuItem>
//                   <DropdownMenuItem onSelect={() => reorderProducts("bottom")}>
//                     <ArrowDownToLine />Move to Bottom
//                   </DropdownMenuItem> */}
//                     <DropdownMenuItem onSelect={() => { setDuplicate(false); setNewGroupName(null); setProductToMove(selectedProducts); }}>
//                       <Folder />Change Group
//                     </DropdownMenuItem>
//                     <DropdownMenuItem onSelect={() => { setDuplicate(true); setNewGroupName(null); setProductToMove(selectedProducts); }}>
//                       <Copy />Duplicate
//                     </DropdownMenuItem>
//                   </DropdownMenuContent>
//                 </DropdownMenu>
//               )}
//             </div>
//           </div>
//         )}

//         <div className="min-h-0 flex-1 p-2 lg:p-3">
//           {allProducts.length === 0 ? (
//             <EmptyProductsCard canAddProducts={canAddProducts} />
//           ) : products.length === 0 ? (
//             <div className="grid min-h-[240px] place-items-center text-sm text-muted-foreground">
//               {isGroupFiltered ? "No products match your filters." : "No products match your search."}
//             </div>
//           ) : (
//             <DndContext
//               sensors={sensors}
//               collisionDetection={closestCenter}
//               onDragStart={({ active }) => setActiveProductId(active.id)}
//               // onDragCancel={() => setActiveProductId(null)}
//               // onDragEnd={({ active, over }) => {
//               //   setActiveProductId(null);
//               //   if (canEdit && layout === "list" && over && active.id !== over.id) {
//               //     reorderProducts(null, active.id, over.id);
//               //   }
//               // }}
//               onDragCancel={() => {
//                 setActiveProductId(null);
//                 document.activeElement?.blur();
//               }}
//               onDragEnd={({ active, over }) => {
//                 setActiveProductId(null);
//                 document.activeElement?.blur();
//                 if (canEdit && layout === "list" && !isAllView && over && active.id !== over.id) {
//                   persistDragReorder(active.id, over.id);
//                 }
//               }}
//             >
//               <SortableContext items={products.map((product) => product.id)} strategy={verticalListSortingStrategy}>
//                 <div className="no-scrollbar h-full overflow-y-auto">
//                   <div
//                     className={cn(
//                       "grid gap-2 sm:gap-3",
//                       layout === "list"
//                         ? "grid-cols-1"
//                         : "grid-cols-1 min-[460px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
//                     )}
//                   >
//                     {products.map((product) => (
//                       <SavedProductCard
//                         key={product.id}
//                         product={product}
//                         groupName={groupsByProductId?.get(product.id)?.name ?? fallbackGroupName}
//                         isUngrouped={isAllView && !groupsByProductId.has(product.id)}
//                         layout={layout}
//                         selected={selectedIds.includes(product.id)}
//                         onSelect={() => setSelection({ group: selectionKey, ids: selectedIds.includes(product.id) ? selectedIds.filter((id) => id !== product.id) : [...selectedIds, product.id] })}
//                         cartQuantity={cartQuantities.get(getCartProductId(product)) ?? 0}
//                         // onAddToCart={addItem}
//                         onAddToCart={(product) => addGuideProductsToCart([product])}
//                         onIncrement={() => incrementItem(getCartProductId(product))}
//                         onDecrement={() => decrementItem(getCartProductId(product))}
//                         onChangeGroup={(product) => { setDuplicate(false); setNewGroupName(null); setProductToMove([product]); }}
//                         onEditPar={openEditParDialog}
//                         onToggleEssential={toggleEssential}
//                         onUpdateNote={updateNote}
//                         onRequestDelete={setProductToDelete}
//                         canEdit={canEdit}
//                         canPlaceOrder={canPlaceOrder}
//                         isAllView={isAllView}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </SortableContext>
//               <DragOverlay>
//                 {activeProduct ? (
//                   <div className="flex items-center gap-3 rounded-lg border border-primary/80 bg-background/95 p-3 shadow-2xl">
//                     <GripVertical className="size-4 text-primary" />
//                     <div className="size-12 shrink-0 overflow-hidden rounded">
//                       <ProductImage product={activeProduct} listLayout />
//                     </div>
//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-semibold">{activeProduct.name}</p>
//                       <p className="text-sm text-muted-foreground">{formatPrice(activeProduct.price, activeProduct.unit)}</p>
//                     </div>
//                   </div>
//                 ) : null}
//               </DragOverlay>
//             </DndContext>
//           )}
//         </div>
//       </section>

//       <Dialog
//         open={Boolean(productToMove)}
//         // onOpenChange={(open) => !open && setProductToMove(null)}
//         onOpenChange={(open) => {
//           if (!open) {
//             setProductToMove(null);
//             setNewGroupName(null); // reset the create form when closing
//           }
//         }}

//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>{duplicate ? "Duplicate to Group" : "Change Group"}</DialogTitle>
//             <DialogDescription>
//               {duplicate ? "Copy" : "Move"} the selected products to another group in {selectedOrder.name}.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-2 py-2">
//             {[
//               {
//                 id: "default",
//                 name: "Default",
//                 isDefault: true,
//                 products: selectedOrder.ungroupedItems ?? [],
//               },
//               ...selectedOrder.groups,
//             ].map((group) => {
//               const isCurrent = group.isDefault ? isDefaultView : group.id === selectedGroup.id;
//               return (
//                 <Button
//                   key={group.id}
//                   variant={isCurrent ? "secondary" : "outline"}
//                   className="h-11 w-full justify-between"
//                   disabled={isCurrent || isMoving}
//                   onClick={() => moveProductToGroup(group.id)}
//                 >
//                   <span className="truncate">{group.name}</span>
//                   <span className="rounded-full bg-background/70 px-2 py-0.5 text-xs">
//                     {group.products.length}
//                   </span>
//                 </Button>
//               );
//             })}
//           </div>
//           {/* {duplicate && ( */}
//           <div className="space-y-3 border-t pt-3">
//             <Button
//               type="button"
//               variant="outline"
//               className="w-full justify-start"
//               aria-expanded={newGroupName !== null}
//               aria-controls="duplicate-create-group"
//               disabled={isMoving}
//               onClick={() => setNewGroupName((name) => name ?? "")}
//             >
//               <Plus className="size-4" />
//               Create group
//             </Button>
//             {newGroupName !== null && (

//               // <form
//               //   id="duplicate-create-group"
//               //   className="space-y-2"
//               //   onSubmit={(event) => {
//               //     event.preventDefault();
//               //     const name = newGroupName.trim();
//               //     if (!name || !productToMove?.length) return;

//               //     const group = {
//               //       id: crypto.randomUUID(),
//               //       name,
//               //       products: productToMove.map((product) => ({ ...product })),
//               //     };
//               //     setQuickOrders((orders) =>
//               //       orders.map((order) =>
//               //         order.id === selectedOrder.id
//               //           ? touchOrder({ ...order, groups: [...order.groups, group] })
//               //           : order,
//               //       ),
//               //     );
//               //     setProductToMove(null);
//               //     setNewGroupName(null);
//               //     setSelection({ group: selectionKey, ids: [] });
//               //     toast.success(`Created "${name}" with the selected products.`);
//               //   }}
//               // >
//               <form
//                 id="dialog-create-group"
//                 className="space-y-2"
//                 onSubmit={(event) => {
//                   event.preventDefault();
//                   const name = newGroupName.trim();
//                   if (!name) return;

//                   if (duplicate) {
//                     handleDuplicate({ newGroupName: name });
//                   } else {
//                     handleMoveToNewGroup(name);
//                   }
//                 }}
//               >
//                 <label htmlFor="duplicate-group-name" className="block text-sm font-medium">
//                   Group name
//                 </label>
//                 <Input
//                   id="duplicate-group-name"
//                   autoFocus
//                   value={newGroupName}
//                   onChange={(event) => setNewGroupName(event.target.value)}
//                   placeholder="Enter group name"
//                   required
//                 />
//                 <div className="flex justify-end pt-2">
//                   <Button type="submit" disabled={!newGroupName.trim() || isMoving}>
//                     Create
//                   </Button>
//                 </div>
//               </form>
//             )}
//           </div>
//           {/* // )} */}
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={Boolean(productToDelete)}
//         onOpenChange={(open) => !open && !isDeletingProduct && setProductToDelete(null)}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>Delete Product</DialogTitle>
//             <DialogDescription>
//               Remove {productToDelete?.name} from {selectedGroup.name}?
//             </DialogDescription>
//           </DialogHeader>

//           <DialogFooter>
//             <Button variant="outline" onClick={() => setProductToDelete(null)}>
//               Cancel
//             </Button>
//             {/* <Button variant="destructive" onClick={confirmDeleteProduct}>
//               Delete
//             </Button> */}
//             <Button
//               variant="destructive"
//               onClick={confirmDeleteProduct}
//               disabled={isDeletingProduct}
//             >
//               {isDeletingProduct && <Loader2 className="size-4 animate-spin" />}
//               {isDeletingProduct ? "Deleting..." : "Delete"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       <Dialog
//         open={Boolean(productToEditPar)}
//         onOpenChange={(open) => {
//           if (!open) {
//             setProductToEditPar(null);
//             setParDraft("");
//           }
//         }}
//       >
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle>Edit PAR</DialogTitle>
//             <DialogDescription>
//               Update the PAR value for {productToEditPar?.name}.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-2 py-2">
//             <Input
//               type="number"
//               min="0"
//               value={parDraft}
//               onChange={(event) => setParDraft(event.target.value)}
//               placeholder="Enter PAR"
//               aria-label="PAR value"
//             />
//           </div>

//           <DialogFooter>
//             <Button
//               variant="outline"
//               onClick={() => {
//                 setProductToEditPar(null);
//                 setParDraft("");
//               }}
//             >
//               Cancel
//             </Button>
//             <Button onClick={saveProductPar} disabled={isSavingPar}>Save</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }

//without group like all orderguidegroups displaying list 

"use client";
import { useDispatch } from "react-redux";
import { PutItemSequence, PostCart, DeleteOrderGroupItem, PutOrderGuideQuikorders, Essentialupdate, Notesupdate } from "../../redux/slices/postSlice";
import { useEffect, useState } from "react";
import { DndContext, DragOverlay, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  ArrowUpToLine,
  ArrowDownToLine,
  Copy,
  Folder,
  GripVertical,
  ChevronLeft,
  ChevronDown,
  LayoutGrid,
  List,
  MoveRight,
  MoreVertical,
  Package2,
  Plus,
  Search,
  ShoppingBasket,
  ShoppingCart,
  StickyNote,
  Bookmark,
  Info,
  Trash2,
  Loader2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { OrderGuideAccordionItem, orderGuideOptionClassName } from "./OrderGuideAccordionItem";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useCart, useQuickOrders } from "@/app/context/app-context";
import { ProductDetailsLink } from "@/components/Catalog/ProductDetailsLink";
import ItemProductImage from "@/components/product-image";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { can, canAct, getManageableRoles } from "@/lib/permissions"

function formatPrice(price, unit) {
  return `$${Number(price).toFixed(2)} / ${unit}`;
}

function touchOrder(order) {
  return {
    ...order,
    updatedAt: new Date().toISOString(),
  };
}


//PRIMARY & SECONDARY GROUP DELETE FUNCTION
// const deleteOrderGroupItemApiv1_DEL = async (orderGroupItemID) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/${orderGroupItemID}`;

//     console.log("Delete Order Group items ID:", orderGroupItemID);
//     console.log("Delete Order Group items URL:", url);

//     const response = await fetch(url, {
//       method: "DELETE",
//       headers: {
//         Accept: "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//     });

//     console.log("Delete Order Group items HTTP Status:", response.status);
//     console.log("Delete Order Group items HTTP OK:", response.ok);

//     const responseText = await response.text();

//     console.log("Delete Order Group items Raw Response:", responseText);

//     let result = null;

//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     console.log("Delete Order Group items Parsed Response:", result);

//     if (!response.ok) {
//       throw new Error(
//         result?.Msg ||
//           result?.message ||
//           result?.error ||
//           `Unable to delete Order Group items. HTTP ${response.status}`,
//       );
//     }

//     if (!result?.success) {
//       throw new Error(
//         result?.Msg ||
//           result?.message ||
//           result?.error ||
//           "Failed to delete Order Group items.",
//       );
//     }

//     return result;
//   } catch (error) {
//     console.error("Delete Order Group items Error:", error);
//     throw error;
//   }
// };


//SEONDARY-GROUP_PRODUCT_LIST_CHANGE GROUP

// const changeGroupPUT = async ({
//   itemIds,
//   targetOrderGuideGroupID, // existing group
//   targetOrderGuideID,      // OR the Default (ungrouped) bucket of this order guide
//   newGroupName,            // OR create a new group
//   modifyBY,
//   toGuideLevel
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/move-items`;

//     const requestBody = { itemIds, modifyBY, toGuideLevel };

//     // if (newGroupName) {
//     //   requestBody.newGroupName = newGroupName;
//     // } else if (targetOrderGuideID) {
//     //   // Default group has no group id -> send the order guide id (same as PutItemSequence)
//     //   requestBody.orderGuideID = targetOrderGuideID;
//     // } else {
//     //   requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID;
//     // }

//      if (newGroupName) {
//       requestBody.newGroupName = newGroupName;
//     } else {
//       if (targetOrderGuideGroupID !== undefined) {
//         requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID;
//       }
//       if (toGuideLevel !== undefined) requestBody.toGuideLevel = toGuideLevel;
//       // only set for the Default of ANOTHER order guide (same-guide Default needs no id)
//       if (targetOrderGuideID !== undefined) requestBody.orderGuideID = targetOrderGuideID;
//     }

//     console.log("Move Items URL:", url);
//     console.log("Move Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "PUT",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     console.log("Move Items HTTP Status:", response.status);
//     console.log("Move Items HTTP OK:", response.ok);

//     const responseText = await response.text();

//     console.log("Move Items Raw Response:", responseText);

//     let result = null;

//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     console.log("Move Items Parsed Response:", result);

//     // Fail only on an HTTP error or an explicit success:false.
//     // An empty body or a missing "success" field is treated as OK.
//     if (!response.ok || result?.success === false) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to move items. HTTP ${response.status}`,
//       );
//     } // <-- this closing brace was missing

//     return result;
//   } catch (error) {
//     console.error("Move Items Error:", error);
//     throw error;
//   }
// };

const changeGroupPUT = async ({
   itemIds,
  targetOrderGuideGroupID, // target group (omit for Default)
  targetOrderGuideID,      // only when moving to ANOTHER order guide
  newGroupName,            // OR create a new group
  modifyBY,
  toGuideLevel,
}) => {
  try {
    const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/move-items`;

    const requestBody = { itemIds, modifyBY, toGuideLevel: !!toGuideLevel };

    if (newGroupName) {
      requestBody.newGroupName = newGroupName;
    }
    if (targetOrderGuideGroupID !== undefined) {
      requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID;
    }
   if (targetOrderGuideID !== undefined) {
  requestBody.targetOrderGuideID = targetOrderGuideID;
}
    console.log("Move Items URL:", url);
    console.log("Move Items Request Body:", requestBody);

    const response = await fetch(url, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
      },
      body: JSON.stringify(requestBody),
    });

    console.log("Move Items HTTP Status:", response.status);
    console.log("Move Items HTTP OK:", response.ok);

    const responseText = await response.text();

    console.log("Move Items Raw Response:", responseText);

    let result = null;

    try {
      result = responseText ? JSON.parse(responseText) : null;
    } catch (error) {
      console.warn("Response is not JSON:", responseText);
    }

    console.log("Move Items Parsed Response:", result);

    // Fail only on an HTTP error or an explicit success:false.
    // An empty body or a missing "success" field is treated as OK.
    if (!response.ok || result?.success === false) {
      throw new Error(
        result?.Msg ||
        result?.message ||
        result?.error ||
        `Unable to move items. HTTP ${response.status}`,
      );
    } // <-- this closing brace was missing

    return result;
  } catch (error) {
    console.error("Move Items Error:", error);
    throw error;
  }
};

//SECONDARY GROUP_PRODUCT LIST Move to top & Bottom
const moveTotop = async ({
  itemIds,
  position,
  modifyBY,
}) => {
  try {
    const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/move-items`;

    const requestBody = {
      itemIds,
      position,
      modifyBY,
    };

    console.log("Move to top Items URL:", url);
    console.log("Move to top Items Request Body:", requestBody);

    const response = await fetch(url, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
      },
      body: JSON.stringify(requestBody),
    });

    console.log("Move to top Items HTTP Status:", response.status);
    console.log("Move Items HTTP OK:", response.ok);

    const responseText = await response.text();

    console.log("Move to top Items Raw Response:", responseText);

    let result = null;

    try {
      result = responseText ? JSON.parse(responseText) : null;
    } catch (error) {
      console.warn("Response is not JSON:", responseText);
    }

    console.log("Move to top Items Parsed Response:", result);

    if (!response.ok) {
      throw new Error(
        result?.Msg ||
        result?.message ||
        result?.error ||
        `Unable to Move to top items. HTTP ${response.status}`,
      );
    }

    if (!result?.success) {
      throw new Error(
        result?.Msg ||
        result?.message ||
        result?.error ||
        "Failed to Move to top items.",
      );
    }

    return result;
  } catch (error) {
    console.error("Move to top Items Error:", error);
    throw error;
  }
};

//Secondary_group_Duplicate items

// const itemsDuplicatePost = async ({
//   itemIds,
//   targetOrderGuideGroupID, // existing group
//   targetOrderGuideID,      // OR the Default (ungrouped) bucket of this order guide
//   newGroupName,            // OR new group
//   createdBY,
  
// }) => {
//   try {
//     const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/duplicate-items`;

//     // Build the body for whichever scenario we're in
//     const requestBody = { itemIds, createdBY };

//     if (newGroupName) {
//       requestBody.newGroupName = newGroupName;                     // create group
//     } else if (targetOrderGuideID) {
//       requestBody.orderGuideID = targetOrderGuideID;               // Default (ungrouped)
//     } else {
//       requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID; // existing group
//     }

//     console.log("Duplicate Items URL:", url);
//     console.log("Duplicate Items Request Body:", requestBody);

//     const response = await fetch(url, {
//       method: "POST",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       },
//       body: JSON.stringify(requestBody),
//     });

//     const responseText = await response.text();
//     console.log("Duplicate Items Raw Response:", responseText);

//     let result = null;
//     try {
//       result = responseText ? JSON.parse(responseText) : null;
//     } catch (error) {
//       console.warn("Response is not JSON:", responseText);
//     }

//     if (!response.ok) {
//       throw new Error(
//         result?.Msg ||
//         result?.message ||
//         result?.error ||
//         `Unable to duplicate items. HTTP ${response.status}`,
//       );
//     }

//     if (!result?.success) {
//       throw new Error(
//         result?.Msg || result?.message || "Failed to duplicate items.",
//       );
//     }

//     return result; // { success: true, duplicatedCount: 1 }
//   } catch (error) {
//     console.error("Duplicate Items Error:", error);
//     throw error;
//   }
// };


const itemsDuplicatePost = async ({
  itemIds,
  modifyBY,
  toGuideLevel = false,        // true => Default bucket of the SAME guide
  targetOrderGuideGroupID,     // existing group (0 => Default of another guide)
  targetOrderGuideID,          // only when duplicating into ANOTHER guide
  newGroupName,                // optional: create a new group
}) => {
  try {
    const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/duplicate-items`;

    const requestBody = {
      itemIds,
      modifyBY,
      toGuideLevel: Boolean(toGuideLevel),
    };

    if (newGroupName) {
      requestBody.newGroupName = newGroupName;
    } else if (!toGuideLevel && targetOrderGuideGroupID !== undefined && targetOrderGuideGroupID !== null) {
      requestBody.targetOrderGuideGroupID = targetOrderGuideGroupID;
    }

    if (targetOrderGuideID) {
      requestBody.targetOrderGuideID = targetOrderGuideID;
    }

    console.log("Duplicate Items URL:", url);
    console.log("Duplicate Items Request Body:", requestBody);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
      },
      body: JSON.stringify(requestBody),
    });

    const responseText = await response.text();
    console.log("Duplicate Items Raw Response:", responseText);

    let result = null;
    try {
      result = responseText ? JSON.parse(responseText) : null;
    } catch (error) {
      console.warn("Response is not JSON:", responseText);
    }

    if (!response.ok) {
      throw new Error(
        result?.Msg ||
          result?.message ||
          result?.error ||
          `Unable to duplicate items. HTTP ${response.status}`,
      );
    }

    if (!result?.success) {
      throw new Error(result?.Msg || result?.message || "Failed to duplicate items.");
    }

    return result; // { success: true, duplicatedCount: 1, alreadyInGroup?: [] }
  } catch (error) {
    console.error("Duplicate Items Error:", error);
    throw error;
  }
};

//SINGLE PAR VALUE UPDATE
//SECONDARY GROUP_PRODUCT LIST - UPDATE PAR (single item)
const updateParPUT = async ({ orderGroupItemID, parValue, modifyBY }) => {
  const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/par/${orderGroupItemID}`;
  const requestBody = { parValue, modifyBY };

  console.log("Update PAR URL:", url);
  console.log("Update PAR Request Body:", requestBody);

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
    },
    body: JSON.stringify(requestBody),
  });

  const responseText = await response.text();
  console.log("Update PAR Raw Response:", responseText);

  let result = null;
  try {
    result = responseText ? JSON.parse(responseText) : null;
  } catch (error) {
    console.warn("Response is not JSON:", responseText);
  }

  if (!response.ok) {
    throw new Error(
      result?.Msg ||
      result?.message ||
      result?.error ||
      `Unable to update PAR. HTTP ${response.status}`,
    );
  }

  return result; // the updated item
};




function ProductImage({ product, listLayout }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-muted",
        listLayout
          ? "size-full"
          : "aspect-[1.15] sm:aspect-[1.2] xl:aspect-[1.28]",
      )}
    >
      <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,var(--muted),var(--background))] text-primary/70">
        <Package2 className="size-8 sm:size-10" />
      </div>
      <ItemProductImage
        item={product}
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  );
}

function EmptyProductsCard({ canAddProducts }) {
  return (
    <div className="flex min-h-[320px] items-center justify-center">
      <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
          <ShoppingBasket className="size-8 text-muted-foreground" />
        </div>

        <h3 className="text-lg font-semibold">No products yet</h3>

        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          Add products from the catalog to build this order guide group.
        </p>

        {canAddProducts ? (
          <Button asChild className="mt-5 h-9">
            <Link href="/catalog">
              <Plus className="size-4" />
              Add Products 
            </Link>
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function getCartProductId(product) {
  return String(product.itemNumber || product.sku || product.id).trim();
}

function SavedProductCard({
  product,
  groupName,
  isUngrouped,
  layout,
  selected,
  onSelect,
  cartQuantity,
  onAddToCart,
  onIncrement,
  onDecrement,
  onChangeGroup,
  onEditPar,
  onToggleEssential,
  onUpdateNote,
  onRequestDelete,
  canEdit,
  canPlaceOrder,
  isAllView,
}) {
  const t = useTranslations("catalog");
  const [draftQuantity, setDraftQuantity] = useState(1);
  const isInCart = cartQuantity > 0;
  const quantity = isInCart ? cartQuantity : draftQuantity;
  const parValue = product.par;
  const listLayout = layout === "list";
  const itemNumber = String(product.itemNumber ?? "").trim() || String(product.sku ?? "").trim();
  const canDrag = canEdit && listLayout && !isAllView;   // add this
  const [activeDialog, setActiveDialog] = useState(null);
  // const [savedNote, setSavedNote] = useState({ text: "", preserve: false });
const [preserveNote, setPreserveNote] = useState(false); // local only, see note below
const [isSavingNote, setIsSavingNote] = useState(false);
const savedNote = { text: product.notes ?? "", preserve: preserveNote };

  const [noteDraft, setNoteDraft] = useState("");
  const [preserveNoteDraft, setPreserveNoteDraft] = useState(false);


// const [isEssential, setIsEssential] = useState(false);
const isEssential = Boolean(product.essentialItems);
const [isSavingEssential, setIsSavingEssential] = useState(false);
 
  const { setNodeRef, setActivatorNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: product.id,
    // disabled: !canEdit || !listLayout,
    disabled: !canDrag,   // CHANGED from: !canEdit || !listLayout
  });

  


  const categoryLabel = product.category || product.subcategory;
  const orderControls = canPlaceOrder ? (
    <div className="grid w-full grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
      <div className="grid h-8 grid-cols-3 overflow-hidden rounded-md border bg-background">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Decrease ${product.name} quantity`}
          className="h-full w-full min-w-0 rounded-none"
          onClick={() => {
            if (isInCart) {
              onDecrement(product.id);
              return;
            }

            setDraftQuantity((current) => Math.max(1, current - 1));
          }}
        >
          <span className="grid size-full place-items-center">-</span>
        </Button>

        <Input
          value={quantity}
          readOnly
          aria-label={`${product.name} quantity`}
          className="h-full rounded-none border-0 px-0 text-center text-xs font-normal shadow-none focus-visible:ring-0"
        />

        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Increase ${product.name} quantity`}
          className="h-full w-full min-w-0 rounded-none"
          onClick={() => {
            if (isInCart) {
              onIncrement(product.id);
              return;
            }

            setDraftQuantity((current) => current + 1);
          }}
        >
          <span className="grid size-full place-items-center">+</span>
        </Button>
      </div>

      <Button
        variant={isInCart ? "secondary" : "default"}
        aria-label={t(isInCart ? "addedToCart" : "addToCart")}
        className="h-8 min-w-0 rounded-md px-2 text-[0.65rem] font-bold leading-tight lg:text-xs"
        onClick={() => {
          if (!isInCart) {
            onAddToCart(product, draftQuantity);
          }
        }}
      >
        <ShoppingCart />
        <span className={cn("min-w-0", !listLayout && "sm:hidden")}>
          {t(isInCart ? "addedShort" : listLayout ? "addToCart" : "addShort")}
        </span>
        {!listLayout && <span className="hidden min-w-0 sm:inline">{t(isInCart ? "addedShort" : "addToCart")}</span>}
      </Button>
    </div>
  ) : null;

   const [role, setRole] = useState(null)
    useEffect(() => {
      setRole(localStorage.getItem("roles"))
    }, [])

  const groupBadge = groupName ? (
    <Badge
      variant="secondary"
      title={groupName}
      className={cn(
        "max-w-[60%] text-[0.65rem] font-semibold sm:max-w-[45%]",
        listLayout && isUngrouped
          ? "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-100"
          : "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100",
      )}
    >
      <Folder className="shrink-0" data-icon="inline-start" aria-hidden="true" />
      <span className="truncate">{groupName}</span>
    </Badge>
  ) : null;

  return (
    <article
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "relative min-w-0 overflow-hidden rounded-lg border bg-card text-card-foreground",
        listLayout && "grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-2 p-2.5 sm:flex sm:gap-3",
        listLayout && canEdit && "sm:pr-11",
        isDragging && "opacity-40",
        listLayout && selected && "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/40",
      )}
    >
      {listLayout && (canEdit || canPlaceOrder) && (
        <div className="contents sm:flex sm:w-6 sm:shrink-0 sm:flex-col sm:items-center sm:gap-3 sm:py-1">
          <input
            type="checkbox"
            checked={selected}
            onChange={onSelect}
            aria-label={`Select ${product.name}`}
            className="hidden size-4 shrink-0 cursor-pointer accent-blue-600 sm:block"
          />
          {/* {listLayout && canEdit && ( */}
          {canDrag && (
            <button
              ref={setActivatorNodeRef}
              type="button"
              aria-label={`Drag ${product.name}`}
              className="grid size-6 shrink-0 touch-none cursor-grab place-items-center rounded text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing max-sm:absolute max-sm:left-3.5 max-sm:top-16 max-sm:z-10 max-sm:bg-background/90"
              {...attributes}
              {...listeners}
            >
              <GripVertical className="size-4" />
            </button>
          )}
        </div>
      )}
      {canEdit ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label={`${product.name} options`}
              className={cn("absolute right-2 top-2 z-10 text-muted-foreground", listLayout ? "border-0 bg-transparent shadow-none" : "bg-background/95 shadow-sm")}
            >
              <MoreVertical />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem onSelect={() => onChangeGroup(product)}>
              <MoveRight className="size-4" />
              Change Group
            </DropdownMenuItem>
            {can(role, "orderGuide.groups") && (
              <>
            <DropdownMenuItem onSelect={() => onEditPar(product)}>
              <Package2 className="size-4" />
              Edit PAR 
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              onSelect={() => onRequestDelete(product)}
            >
              <Trash2 className="size-4" />
              Delete
            </DropdownMenuItem>
            </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : null}
      <div
        className={cn(
          "relative",
          listLayout && "w-20 shrink-0 sm:w-12",
        )}
      >
        <ProductDetailsLink
          productId={itemNumber}
          aria-label={`View details for ${product.name}`}
          className={cn(
            "block overflow-hidden rounded-sm",
            listLayout ? "h-20 sm:h-12" : "h-full",
          )}
        >
          <ProductImage product={product} listLayout={listLayout} />
        </ProductDetailsLink>
        {(canEdit || canPlaceOrder) && (
          <input
            type="checkbox"
            checked={selected}
            onChange={onSelect}
            aria-label={`Select ${product.name}`}
            className={cn("absolute left-1.5 top-1.5 z-10 size-4 cursor-pointer accent-blue-600", listLayout && "sm:hidden")}
          />
        )}

        {!listLayout ? (
          <div className="pointer-events-none absolute inset-x-2 bottom-2 flex items-end justify-end gap-2">
            {parValue != null && parValue !== "" ? (
              <div className="mr-auto truncate rounded-md bg-blue-500/90 px-2 py-1 text-xs font-semibold text-white shadow-sm">
                PAR {parValue}
              </div>
            ) : null}
            {groupBadge}
          </div>
        ) : null}

        {parValue != null && parValue !== "" && listLayout ? (
          <div className="mt-1 rounded-md bg-blue-500/90 px-1 py-0.5 text-center text-[0.6rem] font-semibold text-white shadow-sm">
            PAR {parValue}
          </div>
        ) : null}
      </div>

      <div
        className={cn(
          "relative space-y-1.5 p-2 lg:space-y-2 ",
          listLayout && "contents min-w-0 flex-1 self-stretch space-y-0 p-0 sm:grid sm:grid-cols-[minmax(0,1fr)_13rem] sm:items-center sm:gap-4",
        )}
      >
        <div className={cn("min-w-0 space-y-1", listLayout && "flex-1", listLayout && canEdit && "max-sm:pr-8")}>
          <div className={cn("min-w-0 items-center gap-1.5 sm:flex sm:gap-2", listLayout && "flex")}>
            <ProductDetailsLink
              productId={itemNumber}
              className="block min-w-0 truncate text-xs font-bold hover:text-primary lg:text-sm"
            >
              {product.name}
            </ProductDetailsLink>
            {listLayout ? groupBadge : null}
            {listLayout && categoryLabel ? (
              <Badge
                variant="secondary"
                className="hidden h-5 max-w-[35%] px-1.5 text-[0.6rem] font-semibold sm:inline-flex"
              >
                <span className="truncate">{categoryLabel}</span>
              </Badge>
            ) : null}
          </div>
          {listLayout ? (
            <>
              {categoryLabel ? (
                <Badge
                  variant="secondary"
                  className="h-5 max-w-full px-1.5 text-[0.6rem] font-semibold sm:hidden"
                >
                  <span className="truncate">{categoryLabel}</span>
                </Badge>
              ) : null}
              <p className="flex min-w-0 flex-wrap items-center gap-x-1 text-[0.7rem] font-medium text-muted-foreground lg:text-xs">
                <span className="break-all">
                  {product.sku ? `Item code: ${product.sku}` : "Item code: —"}
                </span>
                <span className="hidden px-0.5 text-border min-[480px]:inline">|</span>
                <span className="whitespace-nowrap">Pack Size: 1 {product.unit}</span>
              </p>
            </>
          ) : (
            <>
              <div className="flex items-start justify-between gap-2 text-[0.64rem] font-semibold text-muted-foreground lg:text-xs">
                <p className="min-w-0 truncate leading-tight">
                  {product.subcategory || product.category || product.sku}
                </p>
              </div>
              <div className="grid gap-0.5 text-[0.6rem] font-medium text-muted-foreground lg:text-[0.7rem]">
                <span className="truncate">Pack Size: 1 {product.unit}</span>
              </div>
            </>
          )}

          <p
            className={cn(
              "pt-2 text-[0.95rem] font-bold lg:text-base",
              listLayout && "text-sm lg:text-sm",
            )}
          >
            {formatPrice(product.price, product.unit)}
          </p>
        </div>

        {canPlaceOrder && (
          <div className={cn("min-w-0 space-y-4", listLayout && "max-sm:col-span-2")}>
            {orderControls}
            <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 bg-transparent p-0 text-xs font-normal text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={`Note for ${product.name}`}
                aria-haspopup="dialog"
                onClick={() => {
                  setNoteDraft(savedNote.text);
                  setPreserveNoteDraft(savedNote.preserve);
                  setActiveDialog("note");
                }}
              >
                <StickyNote className={cn("size-3.5", savedNote.text && "fill-primary text-primary")} />
                Note
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 bg-transparent p-0 text-xs font-normal text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={`Mark ${product.name} as essential`}
                aria-haspopup="dialog"
                aria-pressed={isEssential}
                onClick={() => setActiveDialog("essential")}
              >
                <Bookmark className={cn("size-3.5", isEssential && "fill-primary text-primary")} />
                Essential
              </button>
            </div>
          </div>
        )}
      </div>
      <Dialog open={activeDialog === "note"} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
          <DialogHeader className="pr-5">
            <DialogTitle>Note</DialogTitle>
            <DialogDescription>This note is for internal reference only.</DialogDescription>
          </DialogHeader>
          <form
            className="space-y-4"
           onSubmit={async (event) => {
  event.preventDefault();
  if (isSavingNote) return;
  setIsSavingNote(true);
  const ok = await onUpdateNote?.(product, noteDraft.trim());
  setIsSavingNote(false);
  if (ok) {
    setPreserveNote(preserveNoteDraft);
    setActiveDialog(null);
  }
}}
          >
            <div className="space-y-1.5 mb-2">
              <textarea
                aria-label={`Note for ${product.name}`}
                aria-describedby={`note-count-${product.id}`}
                value={noteDraft}
                onChange={(event) => setNoteDraft(event.target.value)}
                maxLength={1000}
                placeholder="Add a note for this item..."
                className="min-h-28 w-full resize-y rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              <label className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[10px] sm:gap-2 sm:text-sm">
                <input
                  type="checkbox"
                  checked={preserveNoteDraft}
                  onChange={(event) => setPreserveNoteDraft(event.target.checked)}
                  className="size-4 shrink-0 accent-primary"
                />
                Preserve note after order placement
              </label>
              <p id={`note-count-${product.id}`} className="shrink-0 whitespace-nowrap text-right text-[10px] tabular-nums text-muted-foreground sm:text-xs">
                {noteDraft.length}/1000
              </p>
            </div>
            <DialogFooter className="grid grid-cols-2 sm:flex">
             {savedNote.text ? (
  <Button
    type="button"
    variant="destructive"
    disabled={isSavingNote}
    onClick={async () => {
      setIsSavingNote(true);
      const ok = await onUpdateNote?.(product, "");
      setIsSavingNote(false);
      if (ok) {
        setNoteDraft("");
        setPreserveNoteDraft(false);
        setPreserveNote(false);
        setActiveDialog(null);
      }
    }}
  >
    Remove Note
  </Button>
) : (
  <Button type="button" variant="outline" onClick={() => setActiveDialog(null)}>
    Cancel
  </Button>
)}
<Button type="submit" disabled={isSavingNote}>
  {isSavingNote ? "Saving..." : "Save"}
</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={activeDialog === "essential"} onOpenChange={(open) => !open && setActiveDialog(null)}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
          <div className="grid size-10 place-items-center rounded-full bg-primary/10">
            <Info className="size-5 text-primary" aria-hidden="true" />
          </div>
          <DialogHeader>
            <DialogTitle>Essential item</DialogTitle>
            <DialogDescription className="leading-relaxed">
              We&apos;ll alert you if this item is not in your order at the time of order placement for each fulfillment date.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="grid grid-cols-2 sm:flex">
            <Button type="button" variant="outline" onClick={() => setActiveDialog(null)}>
              Cancel
            </Button>
            {/* <Button
              type="button"
              variant={isEssential ? "destructive" : "default"}
              onClick={() => {
                setIsEssential((current) => !current);
                setActiveDialog(null);
              }}
            >
              {isEssential ? "Remove" : "Save"}
            </Button> */}
            <Button
  type="button"
  variant={isEssential ? "destructive" : "default"}
  disabled={isSavingEssential}
  onClick={async () => {
    setIsSavingEssential(true);
    const ok = await onToggleEssential?.(product, !isEssential);
    setIsSavingEssential(false);
    if (ok) setActiveDialog(null);
  }}
>
  {isEssential ? "Remove" : "Save"}
</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>
  );
}

export function OrderGuideProductsList({
  selectedOrder,
  selectedGroup,
  setQuickOrders,
  userId,                    // add this
  onRefresh,
  onBack,
  canEdit,
  canAddProducts,
  canPlaceOrder,

}) {

  const dispatch = useDispatch();
  const t = useTranslations("orderGuide");
  const tCatalog = useTranslations("catalog");
  const tCart = useTranslations("cart");
  const [isUpdatingQuickOrder, setIsUpdatingQuickOrder] = useState(false);
  const [isReordering, setIsReordering] = useState(false);
  const [isDeletingProduct, setIsDeletingProduct] = useState(false);
  const { items, incrementItem, decrementItem, fetchCustomerCart } =
    useCart();

  const { quickOrders } = useQuickOrders();
  const [productToMove, setProductToMove] = useState(null);
  const [duplicate, setDuplicate] = useState(false);
  const [selectedDestinations, setSelectedDestinations] = useState([]);
  const allowMultipleDestinations = duplicate && (productToMove?.length ?? 0) > 1;
  const [activeProductId, setActiveProductId] = useState(null);
  const [isMoving, setIsMoving] = useState(false);   // add this
  const [isSavingPar, setIsSavingPar] = useState(false);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const [newGroupName, setNewGroupName] = useState(null);
  const [selection, setSelection] = useState({ group: null, ids: [] });
  const selectionKey = `${selectedOrder?.id}:${selectedGroup?.id}`;
  const selectedIds = selection.group === selectionKey ? selection.ids : [];
  const [productToDelete, setProductToDelete] = useState(null);
  const [productToEditPar, setProductToEditPar] = useState(null);
  const [parDraft, setParDraft] = useState("");
  const [productSearch, setProductSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState({ orderId: null, value: "all" });
  const [sortBy, setSortBy] = useState("custom");
  const isMobile = useIsMobile();
  const [preferredLayout, setLayout] = useState(null);
  const layout = preferredLayout ?? (isMobile ? "list" : "list");

  const allProducts = selectedGroup?.products ?? [];
  const isAllView = Boolean(selectedGroup?.isAll);
  const isDefaultView = Boolean(selectedGroup?.isDefault); // local "Default" (ungrouped) group
  const orderGroups = selectedOrder?.groups ?? [];
  const totalGuideItems = orderGroups.reduce(
    (total, group) => total + group.products.length,
    selectedOrder?.ungroupedItems?.length ?? 0,
  );
  const groupsByProductId = isAllView
    ? new Map(orderGroups.flatMap((group) =>
      group.products.map((product) => [product.id, group]),
    ))
    : null;
  const fallbackGroupName = isAllView ? "Default" : undefined;
  const groupOptions = isAllView
    ? new Map([
      ["all", t("allGroups")],
      ...orderGroups.map((group) => [group.id, group.name]),
      ["ungrouped", fallbackGroupName],
    ])
    : null;
  const activeGroupFilter = groupFilter.orderId === selectedOrder?.id && groupOptions?.has(groupFilter.value)
    ? groupFilter.value
    : "all";
  const isGroupFiltered = activeGroupFilter !== "all";
  const groupProducts = isGroupFiltered
    ? allProducts.filter((product) =>
      (groupsByProductId.get(product.id)?.id ?? "ungrouped") === activeGroupFilter,
    )
    : allProducts;
  const normalizedSearch = productSearch.trim().toLowerCase();
  const filteredProducts = normalizedSearch
    ? groupProducts.filter((product) =>
      [product.name, product.sku, product.category, product.subcategory].some(
        (value) =>
          String(value ?? "")
            .toLowerCase()
            .includes(normalizedSearch),
      ),
    )
    : groupProducts;
  const [sortField, sortDirection] = sortBy.split("-");
  const products = [...filteredProducts].sort((a, b) => {
    if (sortBy === "custom") return 0;
    const field = sortField === "code" ? "sku" : "name";
    const comparison = String(a[field] ?? "").localeCompare(
      String(b[field] ?? ""),
      undefined,
      {
        numeric: true,
        sensitivity: "base",
      },
    );
    return sortDirection === "desc" ? -comparison : comparison;
  });

  const activeProduct = products.find((product) => product.id === activeProductId);
  const cartQuantities = new Map(items.map((item) => [String(item.id).trim(), item.quantity]));

  const selectedProducts = products.filter((product) => selectedIds.includes(product.id));
  const selectedCount = selectedProducts.length;
  const allSelectedInCart = selectedCount > 0 && selectedProducts.every(
    (product) => cartQuantities.get(getCartProductId(product)) > 0,
  );
  const allSelected = products.length > 0 && selectedCount === products.length;
  const isOnDashboard = selectedOrder?.quickOrder === "Y";
  const dashboardQuickOrderCount = quickOrders.filter(
    (order) => order.quickOrder === "Y",
  ).length;

     const [role, setRole] = useState(null)
    useEffect(() => {
      setRole(localStorage.getItem("roles"))
    }, [])

  // function toggleDashboardQuickOrder() {
  //   if (!selectedOrder) return;

  //   if (isOnDashboard) {
  //     setDashboardQuickOrderIds((ids) =>
  //       ids.filter((id) => id !== selectedOrder.id),
  //     );
  //     toast.success("Removed from the Quick Order card.");
  //     return;
  //   }

  //   if (dashboardQuickOrderIds.length >= 4) {
  //     toast.error("You can show only 4 quick orders on the overview.");
  //     return;
  //   }

  //   setDashboardQuickOrderIds((ids) => [...ids, selectedOrder.id]);
  //   toast.success("Added to the Quick Order card.");
  // }
  async function toggleDashboardQuickOrder() {
    if (!selectedOrder || isUpdatingQuickOrder) return;

    if (!userId) {
      toast.error("Unable to identify the logged-in user.");
      return;
    }

    const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);
    const orderGuideID = Number(selectedOrder.id);

    // Removing
    if (isOnDashboard) {
      try {
        setIsUpdatingQuickOrder(true);
        await dispatch(
          PutOrderGuideQuikorders({ orderGuideID, quickOrder: "N", modifyBY }),
        ).unwrap();

        setQuickOrders((orders) =>
          orders.map((order) =>
            order.id === selectedOrder.id ? { ...order, quickOrder: "N" } : order,
          ),
        );
        toast.success("Removed from the Quick Order card.");
      } catch (error) {
        console.error("Remove quick order failed:", error);
        toast.error(error?.Msg || error?.message || "Failed to remove from Quick Order.");
      } finally {
        setIsUpdatingQuickOrder(false);
      }
      return;
    }

    // Adding
    if (dashboardQuickOrderCount >= 4) {
      toast.error("You can show only 4 quick orders on the overview.");
      return;
    }

    try {
      setIsUpdatingQuickOrder(true);
      await dispatch(
        PutOrderGuideQuikorders({ orderGuideID, quickOrder: "Y", modifyBY }),
      ).unwrap();

      setQuickOrders((orders) =>
        orders.map((order) =>
          order.id === selectedOrder.id ? { ...order, quickOrder: "Y" } : order,
        ),
      );
      toast.success("Added to the Quick Order card.");
    } catch (error) {
      console.error("Add quick order failed:", error);
      toast.error(error?.Msg || error?.message || "Failed to add to Quick Order.");
    } finally {
      setIsUpdatingQuickOrder(false);
    }
  }

  function reorderProducts(position, draggedId, targetId) {
    const visibleIds = products.map((product) => product.id);
    let reorderedIds;
    if (draggedId != null) {
      const from = visibleIds.indexOf(draggedId);
      const to = visibleIds.indexOf(targetId);
      if (from < 0 || to < 0) return;
      reorderedIds = arrayMove(visibleIds, from, to);
    } else {
      const moving = visibleIds.filter((id) => selectedIds.includes(id));
      const remaining = visibleIds.filter((id) => !selectedIds.includes(id));
      reorderedIds = position === "top" ? [...moving, ...remaining] : [...remaining, ...moving];
    }
    // Keep filtered-out products in their existing positions.
    let visibleIndex = 0;
    const orderedIds = allProducts.map((product) =>
      visibleIds.includes(product.id) ? reorderedIds[visibleIndex++] : product.id,
    );
    const ranks = new Map(orderedIds.map((id, index) => [id, index]));
    setSortBy("custom");
    setQuickOrders((orders) => orders.map((order) =>
      order.id !== selectedOrder.id ? order : touchOrder({
        ...order,
        ...(selectedGroup.isAll ? { productOrderIds: orderedIds } : {}),
        ...(isDefaultView
          ? {
            ungroupedItems: [...(order.ungroupedItems ?? [])].sort(
              (a, b) => ranks.get(a.id) - ranks.get(b.id),
            ),
          }
          : {}),
        groups: order.groups.map((group) =>
          !selectedGroup.isAll && group.id !== selectedGroup.id ? group : {
            ...group,
            products: [...group.products].sort((a, b) => ranks.get(a.id) - ranks.get(b.id)),
          },
        ),
      }),
    ));
  }

  // function removeFromGroup(productId) {
  //   if (!selectedOrder || !selectedGroup) return;

  //   setQuickOrders((orders) =>
  //     orders.map((order) =>
  //       order.id === selectedOrder.id
  //         ? touchOrder({
  //             ...order,
  //             groups: order.groups.map((group) =>
  //               selectedGroup.isAll || group.id === selectedGroup.id
  //                 ? {
  //                     ...group,
  //                     products: group.products.filter(
  //                       (product) => product.id !== productId,
  //                     ),
  //                   }
  //                 : group,
  //             ),
  //           })
  //         : order,
  //     ),
  //   );
  // }
  function removeFromGroup(productToRemove) {
    if (!selectedOrder || !selectedGroup) return;

    const keepProduct = (product) => product.id !== productToRemove.id;
    setQuickOrders((orders) =>
      orders.map((order) => {
        if (order.id !== selectedOrder.id) return order;

        const ungroupedItems = order.ungroupedItems?.filter(keepProduct);
        return touchOrder({
          ...order,
          ungroupedItems,
          ungroupedCount: ungroupedItems?.length ?? order.ungroupedCount,
          groups: order.groups.map((group) => ({
            ...group,
            products: group.products.filter(keepProduct),
          })),
        });
      }),
    );
  }

  function updateProductInGroup(productId, updates) {
    if (!selectedOrder || !selectedGroup) return;

    const updateProduct = (product) =>
      product.id === productId ? { ...product, ...updates } : product;
    setQuickOrders((orders) =>
      orders.map((order) =>
        order.id === selectedOrder.id
          ? touchOrder({
            ...order,
            ungroupedItems: selectedGroup.isAll || selectedGroup.isDefault
              ? order.ungroupedItems?.map(updateProduct)
              : order.ungroupedItems,
            groups: order.groups.map((group) =>
              selectedGroup.isAll || group.id === selectedGroup.id
                ? {
                  ...group,
                  products: group.products.map(updateProduct),
                }
                : group,
            ),
          })
          : order,
      ),
    );
  }
  //locally happens 
  // function moveProductToGroup(targetGroupId) {
  //   if (!selectedOrder || !selectedGroup || !productToMove) return;
  //   const movingIds = productToMove.map((product) => product.id);
  //   setQuickOrders((orders) => orders.map((order) => order.id !== selectedOrder.id ? order : touchOrder({
  //     ...order,
  //     groups: order.groups.map((group) => {
  //       if (group.id === targetGroupId) {
  //         return { ...group, products: [...group.products, ...productToMove
  //           .filter((product) => !group.products.some((existing) => existing.id === product.id))
  //           .map((product) => ({ ...product, par: group.par ?? product.par ?? null }))] };
  //       }
  //       if (!duplicate && (selectedGroup.isAll || group.id === selectedGroup.id)) {
  //         return { ...group, products: group.products.filter((product) => !movingIds.includes(product.id)) };
  //       }
  //       return group;
  //     }),
  //   })));
  //   setProductToMove(null);
  //   setSelection({ group: selectionKey, ids: [] });
  // }

  //dynamic api calls Change Group
  // async function moveProductToGroup(targetGroupId) {
  //   if (!selectedOrder || !selectedGroup || !productToMove) return;

  //   const movingIds = productToMove.map((product) => product.id);
  //   // Duplicate -> POST duplicate-items with targetOrderGuideGroupID
  //   if (duplicate) {
  //     await handleDuplicate({ targetGroupId });
  //     return;
  //   }
  //   // Call the API only for "Change Group" (not "Duplicate")
  //   if (!duplicate) {
  //     if (!userId) {
  //       toast.error("Unable to identify the logged-in user.");
  //       return;
  //     }

  //     const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

  //     try {
  //       setIsMoving(true);

  //       await changeGroupPUT({
  //         itemIds: productToMove.map((product) =>
  //           Number(product.orderGroupItemID),   // 91, not the SKU "500141"
  //         ),
  //         targetOrderGuideGroupID: Number(targetGroupId), // 113
  //         modifyBY,
  //       });
  //     } catch (error) {
  //       console.error("Move items failed:", error);
  //       toast.error(error?.message || "Failed to move items.");
  //       return;                                // keep dialog open, don't touch UI
  //     } finally {
  //       setIsMoving(false);
  //     }
  //   }

  //   // API succeeded (or it's a local duplicate) -> update UI
  //   setQuickOrders((orders) =>
  //     orders.map((order) =>
  //       order.id !== selectedOrder.id
  //         ? order
  //         : touchOrder({
  //           ...order,
  //           groups: order.groups.map((group) => {
  //             if (group.id === targetGroupId) {
  //               return {
  //                 ...group,
  //                 products: [
  //                   ...group.products,
  //                   ...productToMove
  //                     .filter(
  //                       (product) =>
  //                         !group.products.some((e) => e.id === product.id),
  //                     )
  //                     .map((product) => ({
  //                       ...product,
  //                       orderGuideGroupID: Number(targetGroupId),
  //                       par: group.par ?? product.par ?? null,
  //                     })),
  //                 ],
  //               };
  //             }

  //             if (
  //               !duplicate &&
  //               (selectedGroup.isAll || group.id === selectedGroup.id)
  //             ) {
  //               return {
  //                 ...group,
  //                 products: group.products.filter(
  //                   (product) => !movingIds.includes(product.id),
  //                 ),
  //               };
  //             }

  //             return group;
  //           }),
  //         }),
  //     ),
  //   );

  //   toast.success(duplicate ? "Products duplicated." : "Products moved.");
  //   setProductToMove(null);
  //   setSelection({ group: selectionKey, ids: [] });
  // }
  //chnaged by Radhika 29-09-2026 
  function openGroupDialog(products, isDuplicate) {
    setDuplicate(isDuplicate);
    setSelectedDestinations([]);
    setNewGroupName(null);
    setProductToMove(products);
  }

  function closeGroupDialog() {
    setProductToMove(null);
    setNewGroupName(null);
    setSelectedDestinations([]);
  }

  function toggleDestination(destination, checked) {
    setSelectedDestinations((current) => {
      if (!checked) return current.filter((target) => target.key !== destination.key);
      if (!allowMultipleDestinations) return [destination];
      return [...current, destination];
    });
  }

  function confirmDestinations() {
    const [destination] = selectedDestinations;
    if (!destination) return;

    if (duplicate) {
      void handleDuplicate();
    } else {
      void moveProductToGroup(destination.targetGroupId, destination.targetOrderId);
    }
  }

  async function moveProductToGroup(targetGroupId, targetOrderId = selectedOrder?.id) {
    if (!selectedOrder || !selectedGroup || !productToMove || isMoving) return;

    if (!userId) {
      toast.error("Unable to identify the logged-in user.");
      return;
    }

    const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

    try {
      setIsMoving(true);

    //   const toDefault = targetGroupId === "default";
    //   const result = await changeGroupPUT({
    //     itemIds: productToMove.map((product) => Number(product.orderGroupItemID)),
    //     targetOrderGuideGroupID: toDefault ? undefined : Number(targetGroupId),
    //     // Default of the SAME order guide needs no id; Default of another guide needs it
    //     targetOrderGuideID:
    //       toDefault && String(targetOrderId) !== String(selectedOrder.id)
    //         ? Number(targetOrderId)
    //         : undefined,
    //     modifyBY,
    //     toGuideLevel: toDefault ? true : false, // true if moving to "Default" (ungrouped) group
  
  
//     const toDefault = targetGroupId === "default";
// const isSameGuide = String(targetOrderId) === String(selectedOrder.id);

// const result = await changeGroupPUT({
//   itemIds: productToMove.map((product) => Number(product.orderGroupItemID)),

//   // specific group -> send its id; Default -> no group id
//   targetOrderGuideGroupID: toDefault ? undefined : Number(targetGroupId),

//   // another order guide (Default OR a group) -> send orderGuideID
//   // same order guide -> don't send it
//   targetOrderGuideID: isSameGuide ? undefined : Number(targetOrderId),

//   modifyBY,

//   // true ONLY for "group -> Default" inside the same guide
//   toGuideLevel: toDefault && isSameGuide,

// const toDefault = targetGroupId === "default";
// const isSameGuide = String(targetOrderId) === String(selectedOrder.id);

// const result = await changeGroupPUT({
//   itemIds: productToMove.map((product) => Number(product.orderGroupItemID)),

//   // real group      -> its id
//   // Default, same guide    -> omit (toGuideLevel: true handles it)
//   // Default, another guide -> 0
//   targetOrderGuideGroupID: toDefault
//     ? (isSameGuide ? undefined : 0)
//     : Number(targetGroupId),

//   // only when the target is in ANOTHER order guide
//   targetOrderGuideID: isSameGuide ? undefined : Number(targetOrderId),

//   modifyBY,

//   // true ONLY for "group -> Default" inside the same guide
//   toGuideLevel: toDefault && isSameGuide,


// const toDefault = targetGroupId === "default";
// const isSameGuide = String(targetOrderId) === String(selectedOrder.id);

// const result = await changeGroupPUT({
//   itemIds: productToMove.map((product) => Number(product.orderGroupItemID)),

//   targetOrderGuideGroupID: toDefault
//     ? (isSameGuide ? undefined : 0)   // Default of another guide -> 0
//     : Number(targetGroupId),

//   targetOrderGuideID: isSameGuide ? undefined : Number(targetOrderId),

//   modifyBY,

//   toGuideLevel: toDefault, 
const toDefault = targetGroupId === "default";
const isSameGuide = String(targetOrderId) === String(selectedOrder.id);

const result = await changeGroupPUT({
  itemIds: productToMove.map((product) => Number(product.orderGroupItemID)),

 // Default (same guide or another guide) -> don't send a group id
  // real group -> its id
  targetOrderGuideGroupID: toDefault ? undefined : Number(targetGroupId),

  // Only when the target is in ANOTHER guide
  targetOrderGuideID: isSameGuide ? undefined : Number(targetOrderId),

  modifyBY,

    // Always true when moving to a Default
  toGuideLevel: toDefault,


});

      const moved = result?.movedCount ?? 0;
      const skipped = Array.isArray(result?.alreadyInGroup) ? result.alreadyInGroup : [];

      // Nothing moved -> keep the dialog open so the user can pick another group
      if (moved === 0) {
        if (skipped.length > 0) {
          toast.warning(
            skipped.length === 1
              ? `${formatNames(skipped)} is already in this group.`
              : `${formatNames(skipped)} are already in this group.`,
          );
        } else {
          toast.error("No items were moved.");
        }
        return;
      }

      // At least one item moved
      toast.success(
        moved === 1 ? "1 item moved." : `${moved} items moved.`,
        skipped.length > 0
          ? { description: `Skipped ${formatNames(skipped)} (already in this group).` }
          : undefined,
      );

      onRefresh?.();   // reload so the source and target groups match the server

      closeGroupDialog();
      setSelection({ group: selectionKey, ids: [] });
    } catch (error) {
      console.error("Move items failed:", error);
      toast.error(error?.message || "Failed to move items.");
    } finally {
      setIsMoving(false);   // also runs after the early return
    }
  }
  //API FOR MOVE TO TOP & BOTTOM
  async function handleMovePosition(position) {
    // position is "top" or "bottom" (lowercase, used by reorderProducts)
    if (!selectedCount || isMoving) return;

    if (!userId) {
      toast.error("Unable to identify the logged-in user.");
      return;
    }

    const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

    try {
      setIsMoving(true);

      await moveTotop({
        itemIds: selectedProducts.map((product) =>
          Number(product.orderGroupItemID),
        ),
        position: position === "top" ? "Top" : "Bottom", // API needs "Top" / "Bottom"
        modifyBY,
      });
    } catch (error) {
      console.error("Move position failed:", error);
      toast.error(error?.message || "Failed to move items.");
      return; // don't touch the UI if the API failed
    } finally {
      setIsMoving(false);
    }

    // API succeeded -> update the UI with your existing local reorder
    reorderProducts(position);
    toast.success(position === "top" ? "Moved to top." : "Moved to bottom.");
  }

  //duplicate function
  // async function handleDuplicate({ targetGroupId, newGroupName }) {
  //   if (!productToMove?.length || isMoving) return;

  //   if (!userId) {
  //     toast.error("Unable to identify the logged-in user.");
  //     return;
  //   }

  //   const createdBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

  //   try {
  //     setIsMoving(true);

  //     const result = await itemsDuplicatePost({
  //       itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
  //       targetOrderGuideGroupID: targetGroupId ? Number(targetGroupId) : undefined,
  //       newGroupName,
  //       createdBY,
  //     });

  //     if (result.duplicatedCount === 0) {
  //       toast.info("No items were duplicated (they may already exist there).");
  //     } else {
  //       toast.success(
  //         newGroupName
  //           ? `Created "${newGroupName}" with ${result.duplicatedCount} item(s).`
  //           : `${result.duplicatedCount} item(s) duplicated.`,
  //       );
  //     }

  //     // Reload from the API (see note below)
  //     onRefresh?.();

  //     setProductToMove(null);
  //     setNewGroupName(null);
  //     setSelection({ group: selectionKey, ids: [] });
  //   } catch (error) {
  //     console.error("Duplicate failed:", error);
  //     toast.error(error?.message || "Failed to duplicate items.");
  //   } finally {
  //     setIsMoving(false);
  //   }
  // }

  function formatNames(names) {
    const list = names.map((n) => `"${n}"`);
    if (list.length <= 2) return list.join(" and ");
    return `${list.slice(0, 2).join(", ")} and ${list.length - 2} more`;
  }

//   async function handleDuplicate({ targetGroupId, targetOrderId = selectedOrder?.id, newGroupName }) {
//     if (!productToMove?.length || isMoving) return;

//     if (!userId) {
//       toast.error("Unable to identify the logged-in user.");
//       return;
//     }

//     const createdBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

//     try {
//       setIsMoving(true);

//       const toDefault = targetGroupId === "default";
//       const result = await itemsDuplicatePost({
//         itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
//         targetOrderGuideGroupID: targetGroupId && !toDefault ? Number(targetGroupId) : undefined,
//         targetOrderGuideID: toDefault ? Number(targetOrderId) : undefined,
//         newGroupName,
//         createdBY,
//       });

//       const duplicated = result?.duplicatedCount ?? 0;
//       const skipped = Array.isArray(result?.alreadyInGroup) ? result.alreadyInGroup : [];

//       // Nothing was duplicated -> keep the dialog open so the user can pick another group
//       if (duplicated === 0) {
//         if (skipped.length > 0) {
//           toast.warning(
//             skipped.length === 1
//               ? `${formatNames(skipped)} is already in this group.`
//               : `${formatNames(skipped)} are already in this group.`,
//           );
//         } else {
//           toast.error("No items were duplicated.");
//         }
//         return;
//       }

//       // At least one item was duplicated
//       toast.success(
//         newGroupName
//           ? `Created "${newGroupName}" with ${duplicated} item(s).`
//           : `${duplicated} item(s) duplicated.`,
//         skipped.length > 0
//           ? { description: `Skipped ${formatNames(skipped)} (already in this group).` }
//           : undefined,
//       );

//       onRefresh?.();

//       setProductToMove(null);
//       setNewGroupName(null);
//       setSelection({ group: selectionKey, ids: [] });
//     } catch (error) {
//       console.error("Duplicate failed:", error);
//       toast.error(error?.message || "Failed to duplicate items.");
//     } finally {
//       setIsMoving(false);   // still runs after the early return above
//     }
//   }

  async function handleDuplicate({ newGroupName } = {}) {
    const destinations = newGroupName ? [{ targetOrderId: selectedOrder?.id }] : selectedDestinations;
    if (!productToMove?.length || !destinations.length || isMoving) return;

    if (!userId) {
      toast.error("Unable to identify the logged-in user.");
      return;
    }

    const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);
    const itemIds = productToMove.map((product) => Number(product.orderGroupItemID));
    const skipped = new Set();
    const failed = [];
    let duplicated = 0;

    setIsMoving(true);
    try {
      for (const destination of destinations) {
        const { targetGroupId, targetOrderId } = destination;
        // const toDefault = targetGroupId === "default";
        // const isSameGuide = Number(targetOrderId) === Number(selectedOrder?.id);
        // const toGuideLevel = toDefault && isSameGuide;
const toDefault = targetGroupId === "default";
const isSameGuide = Number(targetOrderId) === Number(selectedOrder?.id);

        try {
          const result = await itemsDuplicatePost({
            // itemIds,
            // modifyBY,
            // toGuideLevel,
            // targetOrderGuideGroupID: newGroupName || toGuideLevel
            //   ? undefined
            //   : toDefault ? 0 : Number(targetGroupId),
            // targetOrderGuideID: isSameGuide ? undefined : Number(targetOrderId),
            // newGroupName,
              itemIds,
  modifyBY,

  // Always true when the target is a Default (same guide or another guide)
  toGuideLevel: toDefault,

 // Default -> don't send a group id; real group -> its id
  targetOrderGuideGroupID: newGroupName || toDefault
    ? undefined
    : Number(targetGroupId),

  // Only when the target is in ANOTHER guide
  targetOrderGuideID: isSameGuide ? undefined : Number(targetOrderId),

  newGroupName,
          });

          const count = Number(result?.duplicatedCount) || 0;
          const existing = Array.isArray(result?.alreadyInGroup) ? result.alreadyInGroup : [];
          if (count === 0 && existing.length === 0) throw new Error("No items were duplicated.");

          duplicated += count;
          existing.forEach((name) => skipped.add(name));
        } catch (error) {
          console.error("Duplicate failed:", error);
          failed.push({ destination, message: error?.message || "Failed to duplicate items." });
        }
      }

      const skippedNames = [...skipped];
      if (duplicated > 0) {
        toast.success(
          newGroupName
            ? `Created "${newGroupName}" with ${duplicated} item(s).`
            : `${duplicated} item(s) duplicated.`,
          skippedNames.length > 0
            ? { description: `Skipped ${formatNames(skippedNames)} (already in the destination).` }
            : undefined,
        );
        onRefresh?.();
      }

      if (failed.length > 0) {
        if (!newGroupName) setSelectedDestinations(failed.map(({ destination }) => destination));
        toast.error(failed[0].message);
        return;
      }

      if (duplicated === 0) {
        toast.warning(skippedNames.length === 1
          ? `${formatNames(skippedNames)} was already in the destination.`
          : `${formatNames(skippedNames)} were already in the destination.`);
        return;
      }

      closeGroupDialog();
      setSelection({ group: selectionKey, ids: [] });
    } finally {
      setIsMoving(false);
    }
  }


  //Changegroup-- create group
  async function handleMoveToNewGroup(name) {
    if (!productToMove?.length || isMoving) return;

    if (!userId) {
      toast.error("Unable to identify the logged-in user.");
      return;
    }

    const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

    try {
      setIsMoving(true);

      // { itemIds, newGroupName, modifyBY }
      await changeGroupPUT({
        itemIds: productToMove.map((p) => Number(p.orderGroupItemID)),
        newGroupName: name,
        modifyBY,
      });

      toast.success(`Moved to new group "${name}".`);
      onRefresh?.(); // reload so the new group and its real IDs appear

      closeGroupDialog();
      setSelection({ group: selectionKey, ids: [] });
    } catch (error) {
      console.error("Move to new group failed:", error);
      toast.error(error?.message || "Failed to create group and move items.");
    } finally {
      setIsMoving(false);
    }
  }

  // async function confirmDeleteProduct() {
  //   if (!productToDelete) return;

  //   try {
  //     const response = await deleteOrderGroupItemApiv1_DEL(
  //       productToDelete.orderGroupItemID,
  //     );

  //     console.log("Delete Order Group Item Response:", response);
  //   } catch (error) {
  //     console.error("Delete Order Group Item Error:", error);
  //   }

  //   removeFromGroup(productToDelete.id);
  //   setProductToDelete(null);
  // }
  async function confirmDeleteProduct() {
    if (!productToDelete || isDeletingProduct) return;

    setIsDeletingProduct(true);
    try {
      await dispatch(
        DeleteOrderGroupItem(Number(productToDelete.orderGroupItemID)),
      ).unwrap();

      // API succeeded -> update the UI
      removeFromGroup(productToDelete);
      toast.success("Product deleted successfully");
      setProductToDelete(null);
    } catch (error) {
      console.error("Delete Order Group Item Error:", error);
      toast.error(
        typeof error === "string"
          ? error
          : error?.Msg || error?.message || "Failed to delete product",
      );
      // dialog stays open so the user can retry
    } finally {
      setIsDeletingProduct(false);
    }
  }

  async function persistDragReorder(activeId, overId) {
    if (isAllView) {
      toast.error("Select a specific group to reorder items.");
      return;
    }
    if (!userId) {
      toast.error("Unable to identify the logged-in user.");
      return;
    }

    const visibleIds = products.map((product) => product.id);
    const from = visibleIds.indexOf(activeId);
    const to = visibleIds.indexOf(overId);
    if (from < 0 || to < 0) return;

    const reorderedVisible = arrayMove(visibleIds, from, to);

    let visibleIndex = 0;
    const orderedIds = allProducts.map((product) =>
      visibleIds.includes(product.id) ? reorderedVisible[visibleIndex++] : product.id,
    );

    const idToProduct = new Map(allProducts.map((product) => [product.id, product]));
    const orderGroupItemIds = orderedIds.map((id) =>
      Number(idToProduct.get(id)?.orderGroupItemID),
    );

    const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);
    const ranks = new Map(orderedIds.map((id, index) => [id, index]));

    // Apply the new order to the UI immediately so the drop feels instant,
    // and keep a snapshot to roll back to if the API call fails.
    let previousGroupProducts = null;
    let previousUngrouped = null;
    setSortBy("custom");
    setQuickOrders((orders) =>
      orders.map((order) => {
        if (order.id !== selectedOrder.id) return order;
        if (isDefaultView) {
          previousUngrouped = order.ungroupedItems ?? [];
          return touchOrder({
            ...order,
            ungroupedItems: [...previousUngrouped].sort(
              (a, b) => ranks.get(a.id) - ranks.get(b.id),
            ),
          });
        }
        return touchOrder({
          ...order,
          groups: order.groups.map((group) => {
            if (group.id !== selectedGroup.id) return group;
            previousGroupProducts = group.products;
            return {
              ...group,
              products: [...group.products].sort(
                (a, b) => ranks.get(a.id) - ranks.get(b.id),
              ),
            };
          }),
        });
      }),
    );

    setIsReordering(true);
    try {
      // await dispatch(
      //   PutItemSequence({
      //     // Default (ungrouped) has no real group id -> confirm with backend what it expects (null / 0)
      //     orderGuideGroupID: isDefaultView ? null : Number(selectedGroup.id),
      //     orderGroupItemIds,
      //     modifyBY,
      //   }),
      // ).unwrap();

      await dispatch(
  PutItemSequence(
    isDefaultView
      ? { orderGuideID: Number(selectedOrder.id), orderGroupItemIds, modifyBY }
      : { orderGuideGroupID: Number(selectedGroup.id), orderGroupItemIds, modifyBY },
  ),
).unwrap();

      toast.success("Order group items updated");
    } catch (error) {
      console.error("Reorder items failed:", error);
      toast.error(error?.Msg || error?.message || "Failed to save the new order.");

      // API failed -> roll back to the order before the drag
      if (isDefaultView && previousUngrouped) {
        setQuickOrders((orders) =>
          orders.map((order) =>
            order.id !== selectedOrder.id
              ? order
              : touchOrder({ ...order, ungroupedItems: previousUngrouped }),
          ),
        );
      } else if (previousGroupProducts) {
        setQuickOrders((orders) =>
          orders.map((order) =>
            order.id !== selectedOrder.id
              ? order
              : touchOrder({
                ...order,
                groups: order.groups.map((group) =>
                  group.id !== selectedGroup.id
                    ? group
                    : { ...group, products: previousGroupProducts },
                ),
              }),
          ),
        );
      }
    } finally {
      setIsReordering(false);
    }
  }


  // async function persistDragReorder(activeId, overId) {
  //   if (isAllView) {
  //     toast.error("Select a specific group to reorder items.");
  //     return;
  //   }
  //   if (!userId) {
  //     toast.error("Unable to identify the logged-in user.");
  //     return;
  //   }

  //   const visibleIds = products.map((product) => product.id);
  //   const from = visibleIds.indexOf(activeId);
  //   const to = visibleIds.indexOf(overId);
  //   if (from < 0 || to < 0) return;

  //   const reorderedVisible = arrayMove(visibleIds, from, to);

  //   // Keep filtered-out products in their existing positions, same as reorderProducts
  //   let visibleIndex = 0;
  //   const orderedIds = allProducts.map((product) =>
  //     visibleIds.includes(product.id) ? reorderedVisible[visibleIndex++] : product.id,
  //   );

  //   const idToProduct = new Map(allProducts.map((product) => [product.id, product]));
  //   const orderGroupItemIds = orderedIds.map((id) =>
  //     Number(idToProduct.get(id)?.orderGroupItemID),
  //   );

  //   const modifyBY = Number.isNaN(Number(userId)) ? userId : Number(userId);

  //   try {
  //     setIsReordering(true);

  //     await dispatch(
  //       PutItemSequence({
  //         orderGuideGroupID: Number(selectedGroup.id),
  //         orderGroupItemIds,
  //         modifyBY,
  //       }),
  //     )
  //     .unwrap()
  //       .then(() => {
  //         toast.success("Order group items updated");
  //       });
  //   } catch (error) {
  //     console.error("Reorder items failed:", error);
  //     toast.error(error?.Msg || error?.message || "Failed to save the new order.");
  //     return; // API failed — don't touch the UI, drag snaps back visually next render
  //   } finally {
  //     setIsReordering(false);
  //   }

  //   // API succeeded -> update the UI
  //   const ranks = new Map(orderedIds.map((id, index) => [id, index]));
  //   setSortBy("custom");
  //   setQuickOrders((orders) =>
  //     orders.map((order) =>
  //       order.id !== selectedOrder.id
  //         ? order
  //         : touchOrder({
  //             ...order,
  //             groups: order.groups.map((group) =>
  //               group.id !== selectedGroup.id
  //                 ? group
  //                 : {
  //                     ...group,
  //                     products: [...group.products].sort(
  //                       (a, b) => ranks.get(a.id) - ranks.get(b.id),
  //                     ),
  //                   },
  //             ),
  //           }),
  //     ),
  //   );
  // }
  async function addGuideProductsToCart(products) {
    // skip items already in the local cart
    const pending = products.filter((p) => !cartQuantities.get(getCartProductId(p)))
    const ids = pending.map((p) => Number(p.orderGroupItemID)).filter(Boolean)
    if (ids.length === 0) return

    const custNmbr = localStorage.getItem("custnmbr")
    if (!custNmbr) {
      toast.error("Unable to identify the customer.")
      return
    }

    try {
      const result = await dispatch(
        PostCart({ data: { custNmbr, orderGroupItemIds: ids } })
      ).unwrap()

      // Re-fetch from the server so the header badge and cart sidebar
      // update immediately, instead of waiting for the sidebar to open.
      await fetchCustomerCart(custNmbr)

      const skipped = result.skipped?.length ?? 0
      const added = result.totalAdded ?? result.added?.length ?? 0
      if (skipped > 0) toast.warning(`${added} added, ${skipped} skipped`)
      else toast.success(`${added} item(s) added to cart`)
    } catch (err) {
      toast.error(typeof err === "string" ? err : err?.Msg || err?.message || "Failed to add to cart")
    }
  }

  function openEditParDialog(product) {
    setProductToEditPar(product);
    setParDraft(
      product.par === null || product.par === undefined
        ? ""
        : String(product.par),
    );
  }

  // function saveProductPar() {
  //   if (!productToEditPar) return;

  //   const nextPar = parDraft.trim() === "" ? null : Number(parDraft);
  //   if (nextPar !== null && (!Number.isFinite(nextPar) || nextPar < 0)) return;

  //   updateProductInGroup(productToEditPar.id, {
  //     par: nextPar,
  //   });

  //   setProductToEditPar(null);
  //   setParDraft("");
  // }

  async function saveProductPar() {
    if (!productToEditPar || isSavingPar) return;

    const nextPar = parDraft.trim() === "" ? null : Number(parDraft);
    if (nextPar !== null && (!Number.isFinite(nextPar) || nextPar < 0)) return;

    if (!userId) {
      toast.error("Unable to identify the logged-in user.");
      return;
    }

    try {
      setIsSavingPar(true);

      await updateParPUT({
        orderGroupItemID: Number(productToEditPar.orderGroupItemID),
        parValue: nextPar,
        modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
      });
    } catch (error) {
      console.error("Update PAR failed:", error);
      toast.error(error?.message || "Failed to update PAR.");
      return; // keep the dialog open, don't touch the UI
    } finally {
      setIsSavingPar(false);
    }

    // API succeeded -> update the UI
    updateProductInGroup(productToEditPar.id, { par: nextPar });
    toast.success("PAR updated.");
    setProductToEditPar(null);
    setParDraft("");
  }

  async function toggleEssential(product, nextValue) {
    if (!userId) {
      toast.error("Unable to identify the logged-in user.");
      return false;
    }

    try {
      await dispatch(
        Essentialupdate({
          orderGroupItemID: Number(product.orderGroupItemID),
          essentialItems: nextValue,
          modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
        }),
      ).unwrap();

      // API succeeded -> update the UI
      updateProductInGroup(product.id, { essentialItems: nextValue });
      toast.success(nextValue ? "Marked as essential." : "Removed from essentials.");
      return true;
    } catch (error) {
      console.error("Update essential failed:", error);
      toast.error(error?.message || error?.Msg || "Failed to update essential item.");
      return false;
    }
  }

    async function updateNote(product, notes) {
    if (!userId) {
      toast.error("Unable to identify the logged-in user.");
      return false;
    }

    try {
      await dispatch(
        Notesupdate({
          orderGroupItemID: Number(product.orderGroupItemID),
          notes,
          modifyBY: Number.isNaN(Number(userId)) ? userId : Number(userId),
        }),
      ).unwrap();

      // API succeeded -> update the UI
      updateProductInGroup(product.id, { notes });
      toast.success(notes ? "Note saved." : "Note removed.");
      return true;
    } catch (error) {
      console.error("Update note failed:", error);
      toast.error(error?.message || error?.Msg || "Failed to update note.");
      return false;
    }
  }

  if (!selectedOrder || !selectedGroup) {
    return (
      <section className="grid h-full min-h-[420px] place-items-center rounded-lg border bg-card">
        <p className="text-sm text-muted-foreground">
          Select or create a group to begin.
        </p>
      </section>
    );
  }

  return (
    <>
      <section className="flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-lg border bg-card shadow-sm">
        <div className="flex shrink-0 flex-col gap-2 p-2 sm:flex-row sm:items-start sm:justify-between lg:p-3">
          <div className="flex min-w-0 gap-2 lg:gap-3">
            <Button
              variant="outline"
              size="icon-sm"
              className="mt-0.5 shrink-0 lg:hidden"
              aria-label="Back to order guides"
              onClick={onBack}
            >
              <ChevronLeft />
            </Button>

            <div className="min-w-0">
              <div className="flex min-w-0 items-center gap-2 text-[0.7rem] font-semibold text-muted-foreground lg:text-xs">
                <span className="truncate">{selectedOrder.name}</span>
                <span>/</span>
                <span className="truncate text-foreground">
                  {selectedGroup.name}
                </span>
              </div>

              <div className="mt-1 flex min-w-0 items-center gap-2">
                <h2 className="truncate text-lg font-bold lg:text-xl">
                  {selectedGroup.name}
                </h2>
                <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
                  {normalizedSearch || isGroupFiltered
                    ? `${products.length} of ${allProducts.length} items`
                    : selectedGroup.isAll
                      ? `${totalGuideItems} items · ${allProducts.length} unique`
                      : `${allProducts.length} items`}
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto sm:shrink-0 sm:self-center">
            {canAddProducts && can(role, "orderGuide.products") ? (
              <Button asChild size="sm" className="h-9 min-w-max grow whitespace-nowrap sm:h-8 sm:grow-0">
                <Link
                  href={
                    selectedGroup.isAll || selectedGroup.isDefault
                      ? `/catalog?orderGuideId=${encodeURIComponent(selectedOrder.id)}&groupId=default`
                      : `/catalog?orderGuideId=${encodeURIComponent(selectedOrder.id)}&groupId=${encodeURIComponent(selectedGroup.id)}`
                  }
                >
                  <Plus className="size-4" />
                  Add Items
                </Link>
              </Button>
            ) : null}

            {canAddProducts ? (
              <Button
                type="button"
                variant={isOnDashboard ? "destructive" : "default"}
                size="sm"
                className="h-9 min-w-max grow whitespace-nowrap sm:h-8 sm:grow-0"
                disabled={isUpdatingQuickOrder}
                onClick={toggleDashboardQuickOrder}
              >
                {/* {!isOnDashboard ? <Plus className="size-4" /> : null} */}
                {isUpdatingQuickOrder ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : !isOnDashboard ? (
                  <Plus className="size-4" />
                ) : null}
                {isOnDashboard
                  ? "Remove from Quick Order"
                  : "Add to Quick Order"}
              </Button>
            ) : null}
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2 border-b px-2 pb-2 sm:flex-row sm:items-center lg:px-3 lg:pb-3">
          <div className="relative min-w-0 sm:flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={productSearch}
              onChange={(event) => setProductSearch(event.target.value)}
              placeholder="Search products..."
              aria-label="Search order guide products"
              className="h-9 pl-9 text-sm"
            />
          </div>

          <div className="flex min-w-0 items-center gap-1.5 sm:shrink-0 sm:gap-2">
            {groupOptions ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="h-9 w-36 shrink justify-between max-sm:gap-1 max-sm:px-2 sm:shrink-0">
                    <span className="sr-only">{t("filterByGroup")}: </span>
                    <span className="truncate">{groupOptions.get(activeGroupFilter)}</span>
                    <ChevronDown className="size-3.5 sm:size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-58">
                  <DropdownMenuRadioGroup
                    value={activeGroupFilter}
                    onValueChange={(value) => setGroupFilter({ orderId: selectedOrder.id, value })}
                  >
                    {[...groupOptions].map(([value, label]) => (
                      <DropdownMenuRadioItem key={value} value={value}>
                        <span className="truncate">{label}</span>
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : null}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="h-9 whitespace-nowrap max-sm:px-2">
                  Sort by <ChevronDown className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-58">
                <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
                  <DropdownMenuRadioItem value="custom">Custom order</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="name-asc">
                    Item name A-Z
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="name-desc">
                    Item name Z-A
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="code-asc">
                    Item code (Low to high)
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="code-desc">
                    Item code (High to low)
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <div
              role="group"
              aria-label="Product layout"
              className="ml-auto flex shrink-0 items-center rounded-lg border bg-muted/40 p-1 sm:ml-0"
            >
              <Button
                variant={layout === "list" ? "default" : "ghost"}
                size="icon-sm"
                className={
                  layout === "list" ? "shadow-sm" : "text-muted-foreground"
                }
                aria-label="List layout"
                title="List layout"
                aria-pressed={layout === "list"}
                onClick={() => setLayout("list")}
              >
                <List className="size-4" />
              </Button>
              <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />
              <Button
                variant={layout === "card" ? "default" : "ghost"}
                size="icon-sm"
                className={
                  layout === "card" ? "shadow-sm" : "text-muted-foreground"
                }
                aria-label="Card layout"
                title="Card layout"
                aria-pressed={layout === "card"}
                onClick={() => setLayout("card")}
              >
                <LayoutGrid className="size-4" />
              </Button>
            </div>
          </div>
        </div>

        {products.length > 0 && (canEdit || canPlaceOrder) && (
          <div className="mx-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-blue-50 p-2 lg:mx-3 dark:bg-blue-950/40 mt-2">
            <label className="flex shrink-0 cursor-pointer items-center gap-2 text-[10px] font-medium sm:text-xs">
              <input type="checkbox" checked={allSelected}
                ref={(node) => { if (node) node.indeterminate = selectedCount > 0 && !allSelected; }}
                onChange={() => setSelection({ group: selectionKey, ids: allSelected ? [] : products.map((product) => product.id) })}
                aria-label="Select all products" className="size-4 accent-blue-600" />
              {selectedCount ? `${selectedCount} selected` : "Select all"}
            </label>
            <div className="ml-auto flex items-center gap-1.5 lg:flex-wrap lg:gap-2">
              {canEdit && (
                <div className="hidden flex-wrap gap-2 lg:flex">
                  {can(role, "orderGuide.groupMove") && (
                    <>
                  {!isAllView && (
                    <>
                      <Button variant="outline" size="sm"
                        disabled={!selectedCount || isMoving}
                        title={isAllView ? "Select a group to reorder items" : undefined}
                        onClick={() => handleMovePosition("top")}>
                        <ArrowUpToLine />Move to Top
                      </Button>
                      <Button variant="outline" size="sm"
                        disabled={!selectedCount || isMoving}
                        title={isAllView ? "Select a group to reorder items" : undefined}
                        onClick={() => handleMovePosition("bottom")}>
                        <ArrowDownToLine />Move to Bottom
                      </Button>
                    </>
                  )}
                  </>
                )}
                  {/* <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("top")}><ArrowUpToLine />Move to Top</Button>
                <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => reorderProducts("bottom")}><ArrowDownToLine />Move to Bottom</Button> */}
                  <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => openGroupDialog(selectedProducts, false)}><Folder />Change Group</Button>
                   {can(role, "orderGuide.groupMove") && (
                  <Button variant="outline" size="sm" disabled={!selectedCount} onClick={() => openGroupDialog(selectedProducts, true)}><Copy />Duplicate</Button>
                   )}
                </div>
              )}
              {canPlaceOrder && (
                <Button size="sm"
                  variant={allSelectedInCart ? "secondary" : "default"}
                  className="h-8 gap-1 px-2 text-[10px] sm:gap-2 sm:px-3 sm:text-xs"
                  disabled={!selectedCount}
                  onClick={() => addGuideProductsToCart(selectedProducts)}
                // onClick={() => {
                //   selectedProducts.forEach((product) => { if (!cartQuantities.get(product.id)) addItem(product, 1); });
                // }}

                ><ShoppingCart /><span className="lg:hidden">{allSelectedInCart ? "Added" : "Add to Cart"}</span><span className="hidden lg:inline">{allSelectedInCart ? "Added" : selectedCount ? `Add ${selectedCount} to Cart` : "Add to Cart"}</span></Button>
              )}

              {canEdit && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" className="h-8 gap-1 px-2 text-[10px] sm:text-xs lg:hidden" disabled={!selectedCount}>
                      Actions <ChevronDown className="size-3" />
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="w-44 lg:hidden">
                    {!isAllView && (
                      <>
                        <DropdownMenuItem disabled={isMoving} onSelect={() => handleMovePosition("top")}>
                          <ArrowUpToLine />Move to Top
                        </DropdownMenuItem>
                        <DropdownMenuItem disabled={isMoving} onSelect={() => handleMovePosition("bottom")}>
                          <ArrowDownToLine />Move to Bottom
                        </DropdownMenuItem>
                      </>
                    )}
                    {/* <DropdownMenuItem onSelect={() => reorderProducts("top")}>
                    <ArrowUpToLine />Move to Top
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => reorderProducts("bottom")}>
                    <ArrowDownToLine />Move to Bottom
                  </DropdownMenuItem> */}
                    <DropdownMenuItem onSelect={() => openGroupDialog(selectedProducts, false)}>
                      <Folder />Change Group
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => openGroupDialog(selectedProducts, true)}>
                      <Copy />Duplicate
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
        )}

        <div className="min-h-0 flex-1 p-2 lg:p-3">
          {allProducts.length === 0 ? (
            <EmptyProductsCard canAddProducts={canAddProducts} />
          ) : products.length === 0 ? (
            <div className="grid min-h-[240px] place-items-center text-sm text-muted-foreground">
              {isGroupFiltered ? "No products match your filters." : "No products match your search."}
            </div>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragStart={({ active }) => setActiveProductId(active.id)}
              // onDragCancel={() => setActiveProductId(null)}
              // onDragEnd={({ active, over }) => {
              //   setActiveProductId(null);
              //   if (canEdit && layout === "list" && over && active.id !== over.id) {
              //     reorderProducts(null, active.id, over.id);
              //   }
              // }}
              onDragCancel={() => {
                setActiveProductId(null);
                document.activeElement?.blur();
              }}
              onDragEnd={({ active, over }) => {
                setActiveProductId(null);
                document.activeElement?.blur();
                if (canEdit && layout === "list" && !isAllView && over && active.id !== over.id) {
                  persistDragReorder(active.id, over.id);
                }
              }}
            >
              <SortableContext items={products.map((product) => product.id)} strategy={verticalListSortingStrategy}>
                <div className="no-scrollbar h-full overflow-y-auto">
                  <div
                    className={cn(
                      "grid gap-2 sm:gap-3",
                      layout === "list"
                        ? "grid-cols-1"
                        : "grid-cols-1 min-[460px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
                    )}
                  >
                    {products.map((product) => (
                      <SavedProductCard
                        key={product.id}
                        product={product}
                        groupName={groupsByProductId?.get(product.id)?.name ?? fallbackGroupName}
                        isUngrouped={isAllView && !groupsByProductId.has(product.id)}
                        layout={layout}
                        selected={selectedIds.includes(product.id)}
                        onSelect={() => setSelection({ group: selectionKey, ids: selectedIds.includes(product.id) ? selectedIds.filter((id) => id !== product.id) : [...selectedIds, product.id] })}
                        cartQuantity={cartQuantities.get(getCartProductId(product)) ?? 0}
                        // onAddToCart={addItem}
                        onAddToCart={(product) => addGuideProductsToCart([product])}
                        onIncrement={() => incrementItem(getCartProductId(product))}
                        onDecrement={() => decrementItem(getCartProductId(product))}
                        onChangeGroup={(product) => openGroupDialog([product], false)}
                        onEditPar={openEditParDialog}
                        onToggleEssential={toggleEssential}
                        onUpdateNote={updateNote}
                        onRequestDelete={setProductToDelete}
                        canEdit={canEdit}
                        canPlaceOrder={canPlaceOrder}
                        isAllView={isAllView}
                      />
                    ))}
                  </div>
                </div>
              </SortableContext>
              <DragOverlay>
                {activeProduct ? (
                  <div className="flex items-center gap-3 rounded-lg border border-primary/80 bg-background/95 p-3 shadow-2xl">
                    <GripVertical className="size-4 text-primary" />
                    <div className="size-12 shrink-0 overflow-hidden rounded">
                      <ProductImage product={activeProduct} listLayout />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{activeProduct.name}</p>
                      <p className="text-sm text-muted-foreground">{formatPrice(activeProduct.price, activeProduct.unit)}</p>
                    </div>
                  </div>
                ) : null}
              </DragOverlay>
            </DndContext>
          )}
        </div>
      </section>

      <Dialog
        open={Boolean(productToMove)}
        onOpenChange={(open) => !open && !isMoving && closeGroupDialog()}
      >
        <DialogContent showCloseButton={!isMoving} className="flex h-[min(85svh,40rem)] flex-col gap-4 overflow-hidden sm:max-w-md">
          <DialogHeader className="shrink-0">
            <DialogTitle>{duplicate ? "Duplicate to Group" : "Change Group"}</DialogTitle>
            <DialogDescription>
              {duplicate
                ? t(allowMultipleDestinations ? "multipleDuplicateDestinationHint" : "singleDuplicateDestinationHint")
                : t("moveDestinationHint")}
            </DialogDescription>
          </DialogHeader>

          <div className="custom-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto py-1 pr-2">
            <p className="truncate text-sm font-semibold">
              {productToMove?.length === 1 ? productToMove[0].name : `${productToMove?.length ?? 0} products selected`}
            </p>
            <Accordion type="single" collapsible defaultValue={String(selectedOrder.id)} className="gap-2">
              {(quickOrders.some((order) => String(order.id) === String(selectedOrder.id))
                ? quickOrders
                : [selectedOrder, ...quickOrders]
              ).map((order) => {
                const targets = [
                  {
                    id: "default",
                    name: t("default"),
                    isDefault: true,
                    products: order.ungroupedItems ?? [],
                  },
                  ...(order.groups ?? []),
                ];

                return (
                  <OrderGuideAccordionItem
                    key={order.id}
                    value={String(order.id)}
                    name={order.name}
                    summary={tCatalog("groupsAvailable", { count: targets.length })}
                  >
                    {targets.map((group) => {
                      const destination = {
                        key: JSON.stringify([String(order.id), String(group.id)]),
                        targetGroupId: group.id,
                        targetOrderId: order.id,
                      };
                      const checked = selectedDestinations.some((target) => target.key === destination.key);
                      const isCurrent =
                        String(order.id) === String(selectedOrder.id) &&
                        (group.isDefault ? isDefaultView : String(group.id) === String(selectedGroup.id));
                      const disabled = isCurrent || isMoving || newGroupName !== null
                        || (!allowMultipleDestinations && selectedDestinations.length > 0 && !checked);

                      return (
                        <label
                          key={group.id}
                          className={cn(orderGuideOptionClassName, disabled ? "cursor-default opacity-50" : "cursor-pointer")}
                        >
                          <input
                            type="checkbox"
                            className="mt-0.5 size-4 shrink-0 accent-primary"
                            checked={checked}
                            disabled={disabled}
                            onChange={(event) => toggleDestination(destination, event.target.checked)}
                          />
                          <span className="grid min-w-0 gap-1">
                            <span className="truncate font-medium">{group.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {tCart("itemsLabel", { count: group.products.length })}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </OrderGuideAccordionItem>
                );
              })}
            </Accordion>
          </div>
          {/* {duplicate && ( */}
          <div className="shrink-0 space-y-3 border-t pt-3">
            <div className="flex flex-wrap justify-between gap-2">
              <Button
                type="button"
                variant="outline"
                aria-expanded={newGroupName !== null}
                aria-controls="dialog-create-group"
                disabled={isMoving}
                onClick={() => {
                  setSelectedDestinations([]);
                  setNewGroupName((name) => name === null ? "" : null);
                }}
              >
                <Plus className="size-4" />
                Create group
              </Button>
              <Button type="button" disabled={isMoving || !selectedDestinations.length} onClick={confirmDestinations}>
                {isMoving ? t("saving") : t(duplicate ? "duplicateAction" : "moveAction")}
              </Button>
            </div>
            {newGroupName !== null && (

              // <form
              //   id="duplicate-create-group"
              //   className="space-y-2"
              //   onSubmit={(event) => {
              //     event.preventDefault();
              //     const name = newGroupName.trim();
              //     if (!name || !productToMove?.length) return;

              //     const group = {
              //       id: crypto.randomUUID(),
              //       name,
              //       products: productToMove.map((product) => ({ ...product })),
              //     };
              //     setQuickOrders((orders) =>
              //       orders.map((order) =>
              //         order.id === selectedOrder.id
              //           ? touchOrder({ ...order, groups: [...order.groups, group] })
              //           : order,
              //       ),
              //     );
              //     setProductToMove(null);
              //     setNewGroupName(null);
              //     setSelection({ group: selectionKey, ids: [] });
              //     toast.success(`Created "${name}" with the selected products.`);
              //   }}
              // >
              <form
                id="dialog-create-group"
                className="space-y-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  const name = newGroupName.trim();
                  if (!name) return;

                  if (duplicate) {
                    handleDuplicate({ newGroupName: name });
                  } else {
                    handleMoveToNewGroup(name);
                  }
                }}
              >
                <label htmlFor="duplicate-group-name" className="block text-sm font-medium">
                  Group name
                </label>
                <Input
                  id="duplicate-group-name"
                  autoFocus
                  value={newGroupName}
                  onChange={(event) => setNewGroupName(event.target.value)}
                  placeholder="Enter group name"
                  required
                />
                <div className="flex justify-end pt-2">
                  <Button type="submit" disabled={!newGroupName.trim() || isMoving}>
                    Create
                  </Button>
                </div>
              </form>
            )}
          </div>
          {/* // )} */}
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(productToDelete)}
        onOpenChange={(open) => !open && !isDeletingProduct && setProductToDelete(null)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Product</DialogTitle>
            <DialogDescription>
              Remove {productToDelete?.name} from {selectedGroup.name}?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button variant="outline" onClick={() => setProductToDelete(null)}>
              Cancel
            </Button>
            {/* <Button variant="destructive" onClick={confirmDeleteProduct}>
              Delete
            </Button> */}
            <Button
              variant="destructive"
              onClick={confirmDeleteProduct}
              disabled={isDeletingProduct}
            >
              {isDeletingProduct && <Loader2 className="size-4 animate-spin" />}
              {isDeletingProduct ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(productToEditPar)}
        onOpenChange={(open) => {
          if (!open) {
            setProductToEditPar(null);
            setParDraft("");
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit PAR</DialogTitle>
            <DialogDescription>
              Update the PAR value for {productToEditPar?.name}.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2 py-2">
            <Input
              type="number"
              min="0"
              value={parDraft}
              onChange={(event) => setParDraft(event.target.value)}
              placeholder="Enter PAR"
              aria-label="PAR value"
            />
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setProductToEditPar(null);
                setParDraft("");
              }}
            >
              Cancel
            </Button>
            <Button onClick={saveProductPar} disabled={isSavingPar}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// "use client";
// import { useDispatch, useSelector } from "react-redux";
// import { GetItems } from "../../redux/slices/getSlice"; 
// import { useEffect, useMemo, useRef, useState } from "react";
// import { useLocale, useTranslations } from "next-intl";
// import {
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   CalendarDays,
//   Clock3,
//   Star,
//   RotateCcw,
//   Search,
//   SlidersHorizontal,
//   Loader2,
//   List,
//   LayoutGrid,
// } from "lucide-react";
// import { CatalogListView } from "./CatalogListView";
// import { CatalogCard } from "./CatalogCard";
// import { toast } from "sonner";

// import { fetchItemsApi, resolveItemImageUrl } from "@/lib/api/itemsApi";
// import { useCart, useQuickOrders } from "@/app/context/app-context";
// import { OrderGuidePickerDialog } from "./OrderGuidePickerDialog";
// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Input } from "@/components/ui/input";
// import {
//   Sheet,
//   SheetContent,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from "@/components/ui/sheet";
// import { cn } from "@/lib/utils";
// import { getCategoryPlaceholderImage } from "@/lib/category-placeholder-images";
// import VoiceSearch from "@/components/ai/VoiceSearch";
// import { askVoiceAi } from "@/components/ai/voiceOpenAiClient";



// const pageSizeOptions = [10, 20, 40, 60];
// const sortOptions = ["Name A-Z", "Price Low to High", "Price High to Low"];
// const sortLabelKeys = {
//   "Name A-Z": "sortNameAsc",
//   "Price Low to High": "sortPriceAsc",
//   "Price High to Low": "sortPriceDesc",
// };

// const DEFAULT_SORT = sortOptions[0];
// const CUTOFF_TIME = "8:00 AM 6/6";

// const formatDeliveryDate = (date, locale) =>
//   date.toLocaleDateString(locale, {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   });

// const startOfDay = (date) =>
//   new Date(date.getFullYear(), date.getMonth(), date.getDate());

// const isSameDay = (first, second) =>
//   first.getFullYear() === second.getFullYear() &&
//   first.getMonth() === second.getMonth() &&
//   first.getDate() === second.getDate();

// // function pluralizeFilterLabel(label) {
// //   return label.toLowerCase().endsWith("y")
// //     ? `${label.toLowerCase().slice(0, -1)}ies`
// //     : `${label.toLowerCase()}s`;
// // }

// function SelectMenu({
//   label,
//   value,
//   options,
//   onChange,
//   className,
//   searchable = false,
//    getOptionLabel = (option) => option,
// }) {
//    const t = useTranslations("catalog");
//   const [open, setOpen] = useState(false);
//   const [optionSearch, setOptionSearch] = useState("");
//   const searchPlaceholder = t("searchPlaceholder", { label: label.toLowerCase() });
//   // const emptyStateLabel = pluralizeFilterLabel(label);
//    const filteredOptions = searchable
//     ? options.filter((option) =>
//         getOptionLabel(option)
//           .toLowerCase()
//           .includes(optionSearch.trim().toLowerCase()),
//       )
//     : options;

//   return (
//     <div
//       className={cn(
//         "grid min-w-0 gap-1.5 text-xs font-semibold text-foreground sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-2",
//         className,
//       )}
//     >
//       <span className="whitespace-nowrap">{label}</span>
//       <DropdownMenu
//         open={open}
//         onOpenChange={(nextOpen) => {
//           setOpen(nextOpen);
//           if (!nextOpen) setOptionSearch("");
//         }}
//       >
//         <DropdownMenuTrigger asChild>
//           <Button
//             variant="outline"
//             className="h-9 w-full min-w-0 justify-between rounded-md px-2 text-xs font-semibold lg:h-10 lg:px-3"
//           >
//             <span className="truncate">{getOptionLabel(value)}</span>
//             <ChevronDown className="shrink-0 text-muted-foreground" />
//           </Button>
//         </DropdownMenuTrigger>
//         <DropdownMenuContent align="start" className="w-56">
//           {searchable && (
//             <div className="border-b p-2">
//               <div className="relative">
//                 <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
//                 <Input
//                   value={optionSearch}
//                   onChange={(event) => setOptionSearch(event.target.value)}
//                   onKeyDown={(event) => event.stopPropagation()}
//                   placeholder={searchPlaceholder}
//                   className="h-8 rounded-md pl-8 text-xs"
//                 />
//               </div>
//             </div>
//           )}
//           {filteredOptions.map((option) => (
//             <DropdownMenuItem key={option} onSelect={() => onChange(option)}>
//               {getOptionLabel(option)}
//             </DropdownMenuItem>
//           ))}
//           {filteredOptions.length === 0 && (
//             <div className="px-2 py-2 text-xs font-medium text-muted-foreground">
//              {t("noMatches", { label: label.toLowerCase() })}
//             </div>
//           )}
//         </DropdownMenuContent>
//       </DropdownMenu>
//     </div>
//   );
// }

// function MobileDeliveryInfo() {
//   const t = useTranslations("catalog")
//   const locale = useLocale()
//   const today = startOfDay(new Date());
//   const calendarRef = useRef(null);
//   const calendarTriggerRef = useRef(null);
//   const [calendarOpen, setCalendarOpen] = useState(false);
//   const [deliveryDate, setDeliveryDate] = useState(() => new Date(2026, 5, 12));
//   const [calendarMonth, setCalendarMonth] = useState(
//     () => new Date(2026, 5, 1),
//   );

//   const calendarDays = useMemo(() => {
//     const year = calendarMonth.getFullYear();
//     const month = calendarMonth.getMonth();
//     const firstDay = new Date(year, month, 1);
//     const dayOffset = firstDay.getDay();
//     const daysInMonth = new Date(year, month + 1, 0).getDate();

//     return Array.from({ length: dayOffset + daysInMonth }, (_, index) => {
//       if (index < dayOffset) {
//         return null;
//       }

//       return new Date(year, month, index - dayOffset + 1);
//     });
//   }, [calendarMonth]);

//  const calendarTitle = calendarMonth.toLocaleDateString(locale, {
//   month: "long",
//   year: "numeric",
// });

// const weekdayLabels = useMemo(() => {
//   const formatter = new Intl.DateTimeFormat(locale, { weekday: "narrow" });
//   // Jan 1, 2023 was a Sunday
//   return Array.from({ length: 7 }, (_, i) => formatter.format(new Date(2023, 0, 1 + i)));
// }, [locale]);
//   useEffect(() => {
//     if (!calendarOpen) {
//       return undefined;
//     }

//     const handlePointerDown = (event) => {
//       const target = event.target;

//       if (
//         calendarRef.current?.contains(target) ||
//         calendarTriggerRef.current?.contains(target)
//       ) {
//         return;
//       }

//       setCalendarOpen(false);
//     };

//     document.addEventListener("pointerdown", handlePointerDown);

//     return () => {
//       document.removeEventListener("pointerdown", handlePointerDown);
//     };
//   }, [calendarOpen]);

//   return (
//     <div className="relative grid grid-cols-2 divide-x rounded-md py-1 md:hidden">
//       <button
//         ref={calendarTriggerRef}
//         type="button"
//         className="px-3 py-0  text-center transition-colors hover:bg-muted/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
//         onClick={() => setCalendarOpen((open) => !open)}
//         aria-expanded={calendarOpen}
//       >
//         <div className="flex items-center justify-center gap-2 text-primary">
//           <CalendarDays className="size-4" />
//           <span className="text-[11px] font-medium text-muted-foreground">
//             {t("deliveryDate")}
//           </span>
//         </div>
//         <p className="mt-1 text-sm font-bold">
//          {formatDeliveryDate(deliveryDate, locale)}
//         </p>
//       </button>

//       <div className="px-3 py-0">
//         <div className="flex items-center justify-center gap-2 text-primary">
//           <Clock3 className="size-4" />
//           <span className="text-[11px] font-medium text-muted-foreground">
//             {t("cutoffTime")}
//           </span>
//         </div>
//         <p className="mt-1 text-sm text-center font-bold">{CUTOFF_TIME}</p>
//       </div>

//       {calendarOpen && (
//         <div
//           ref={calendarRef}
//           className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-40 rounded-lg border bg-popover p-3 text-popover-foreground shadow-lg"
//         >
//           <div className="mb-3 flex items-center justify-between">
//             <button
//               type="button"
//               className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted"
//               onClick={() =>
//                 setCalendarMonth(
//                   new Date(
//                     calendarMonth.getFullYear(),
//                     calendarMonth.getMonth() - 1,
//                     1,
//                   ),
//                 )
//               }
//             >
//               {t("prev")}
//             </button>
//             <p className="text-sm font-semibold">{calendarTitle}</p>
//             <button
//               type="button"
//               className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted"
//               onClick={() =>
//                 setCalendarMonth(
//                   new Date(
//                     calendarMonth.getFullYear(),
//                     calendarMonth.getMonth() + 1,
//                     1,
//                   ),
//                 )
//               }
//             >
//               {t("next")}
//             </button>
//           </div>
//           <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-muted-foreground">
//             {/* {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
//               <span key={`${day}-${index}`}>{day}</span>
//             ))} */}
//             {weekdayLabels.map((day, index) => (
//   <span key={`${day}-${index}`}>{day}</span>
// ))}
//           </div>
//           <div className="mt-1 grid grid-cols-7 gap-1">
//             {calendarDays.map((date, index) => {
//               const disabled = date ? startOfDay(date) < today : true;
//               const selected = date ? isSameDay(date, deliveryDate) : false;

//               return date ? (
//                 <button
//                   key={date.toISOString()}
//                   type="button"
//                   disabled={disabled}
//                   className={cn(
//                     "flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors",
//                     selected && "bg-primary text-primary-foreground",
//                     !selected && !disabled && "hover:bg-muted",
//                     disabled && "cursor-not-allowed text-muted-foreground/35",
//                   )}
//                   onClick={() => {
//                     setDeliveryDate(date);
//                     setCalendarOpen(false);
//                   }}
//                 >
//                   {date.getDate()}
//                 </button>
//               ) : (
//                 <span key={`empty-${index}`} />
//               );
//             })}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function getVisiblePages(currentPage, totalPages) {
//   if (totalPages <= 5) {
//     return Array.from({ length: totalPages }, (_, index) => index + 1);
//   }

//   const pages = new Set([1, totalPages, currentPage]);

//   if (currentPage > 1) pages.add(currentPage - 1);
//   if (currentPage < totalPages) pages.add(currentPage + 1);

//   return [...pages].sort((a, b) => a - b);
// }

// function getProductSearchText(product) {
//   return [
//     product.id,
//     product.sku,
//     product.name,
//     product.brand,
//     product.category,
//     product.subcategory,
//     product.unit,
//   ]
//     .filter(Boolean)
//     .join(" ")
//     .toLowerCase();
// }

// function findProduct(products, searchText) {
//   if (!searchText) return null;

//   const rawSearch = searchText.trim().toLowerCase();
//   // Strip action prefixes and suffixes (e.g. "add chicken to cart" -> "chicken")
//   const search = rawSearch
//     .replace(/^(add|search|find|buy|put|get|please)\s+/g, "")
//     .replace(/\s+(to\s+cart|in\s+cart|please)$/g, "")
//     .trim();

//   if (!search) return null;

//   return (
//     products.find((product) => String(product.id).toLowerCase() === search) ||
//     products.find((product) => product.name.toLowerCase() === search) ||
//     products.find((product) => getProductSearchText(product).includes(search)) ||
//     products.find((product) => search.split(/\s+/).some((term) => term.length > 2 && getProductSearchText(product).includes(term))) ||
//     products.find((product) => getProductSearchText(product).includes(rawSearch)) ||
//     null
//   );
// }

// function getVisibleProductsForAi(products) {
//   return products.map((product, index) => ({
//     number: index + 1,
//     id: product.id,
//     name: product.name,
//     brand: product.brand,
//     category: product.category,
//     subcategory: product.subcategory,
//     unit: product.unit,
//   }));
// }

// function CatalogLayoutToggle({ layout, onChange }) {
//    const t = useTranslations("catalog")
//   return (
//          <div role="group" aria-label={t("productLayout")} className="flex shrink-0 items-center rounded-lg border bg-muted/40 p-1">
//       <Button variant={layout === "list" ? "secondary" : "ghost"} size="icon-sm" aria-label={t("listLayout")} title={t("listLayout")} aria-pressed={layout === "list"} onClick={() => onChange("list")}>
//         <List className="size-4" />
//       </Button>
//       <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />
//       <Button variant={layout === "card" ? "secondary" : "ghost"} size="icon-sm" aria-label={t("cardLayout")} title={t("cardLayout")} aria-pressed={layout === "card"} onClick={() => onChange("card")}>
//         <LayoutGrid className="size-4" />
//       </Button>
//     </div>
//   );
// }

// function CatalogFilterControls({
//   searchQuery,
//   categoryName,
//   categoryNames,
//   subcategoryName,
//   subcategoryNames,
//   sortBy,
//   activeFilterCount,
//   voiceStatus,
//   onVoiceStatusChange,
//   onVoiceTranscript,
//   onSearchChange,
//   onCategoryChange,
//   onSubcategoryChange,
//   onSortChange,
//   onClearAll,
//   layout = "desktop",
//   productLayout,
//   onLayoutChange,
// }) {
//   const isMobile = layout === "mobile";
//   const t = useTranslations("catalog");
//   const getAllLabel = (option) => (option === "All" ? t("all") : option);
//   const getSortLabel = (option) => t(sortLabelKeys[option]);

//   return (
//     <div className="min-w-0 space-y-4">
//       <div
//         className={cn(
//           "grid min-w-0 gap-2",
//           isMobile
//             ? "grid-cols-1"
//             : "sm:grid-cols-[minmax(0,1fr)_8.5rem_auto]",
//         )}
//       >
//         <div className="relative min-w-0">
//           <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
//           <Input
//             type="search"
//             value={searchQuery}
//             onChange={onSearchChange}
//             placeholder={t("searchProducts")}
//             className="h-10 rounded-md pl-9 text-sm"
//           />
//           <VoiceSearch
//             voiceStatus={voiceStatus}
//             onVoiceStatusChange={onVoiceStatusChange}
//             onTranscript={onVoiceTranscript}
//           />
//         </div>

//         {/* {!isMobile && (
//           <Button
//             variant="outline"
//             className="relative mt-1 h-10 min-w-0 justify-start rounded-md text-xs font-semibold sm:mt-0"
//           >
//             <SlidersHorizontal className="shrink-0" />
//             <span className="truncate">{t("filters")}</span>
//             {activeFilterCount > 0 && (
//               <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-primary text-[0.65rem] font-bold text-primary-foreground">
//                 {activeFilterCount}
//               </span>
//             )}
//           </Button>
//         )} */}

//         {!isMobile && (
//           <Button
//             variant="ghost"
//             className="h-10 justify-start px-3 text-xs font-semibold text-muted-foreground hover:text-foreground"
//             onClick={onClearAll}
//             disabled={activeFilterCount === 0}
//           >
//             <RotateCcw className="size-4" />
//             {t("clearAll")}
//           </Button>
//         )}
//       </div>

//       <div
//         className={cn(
//           "grid min-w-0 gap-2",
//           isMobile ? "grid-cols-2" : "md:grid-cols-3 md:gap-3",
//         )}
//       >
//         <SelectMenu
//           label={t("category")}
//           value={categoryName}
//           options={categoryNames}
//           onChange={onCategoryChange}
//           searchable
//           getOptionLabel={getAllLabel}
//         />
//         <SelectMenu
//           label={t("subcategory")}
//           value={subcategoryName}
//           options={subcategoryNames}
//           onChange={onSubcategoryChange}
//           searchable
//           getOptionLabel={getAllLabel}
//         />
//         <div
//           className={cn(
//             "flex min-w-0 items-end gap-2",
//             isMobile ? "col-span-2" : "md:col-span-1",
//           )}
//         >
//           {/* {isMobile && (
//             <Button
//               variant="outline"
//               className="relative h-9 shrink-0 gap-1 rounded-md px-2 text-xs font-semibold"
//             >
//               <SlidersHorizontal className="size-3.5" />
//               {t("filters")}
//               {activeFilterCount > 0 && (
//                 <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-primary text-[10px] text-primary-foreground">
//                   {activeFilterCount}
//                 </span>
//               )}
//             </Button>
//           )} */}
//           <SelectMenu
//             className="flex-1"
//             label={t("sortBy")}
//             value={sortBy}
//             options={sortOptions}
//             onChange={onSortChange}
//             getOptionLabel={getSortLabel}
//           />
//           {!isMobile && (
//             <CatalogLayoutToggle
//               layout={productLayout}
//               onChange={onLayoutChange}
//             />
//           )}
//         </div>
//       </div>

//       {isMobile && (
//         <Button
//           variant="ghost"
//           className="h-9 w-full justify-center text-xs font-semibold text-muted-foreground hover:text-foreground"
//           onClick={onClearAll}
//           disabled={activeFilterCount === 0}
//         >
//           <RotateCcw className="size-4" />
//           {t("clearAll")}
//         </Button>
//       )}
//     </div>
//   );
// }

// export function Catalog() {
//   const [selectedIds, setSelectedIds] = useState([]);
//   const [orderGuideOpen, setOrderGuideOpen] = useState(false);
//   const [orderGuideProducts, setOrderGuideProducts] = useState([]);
//   const { quickOrders, addProductToQuickOrder, removeProductFromQuickOrder } = useQuickOrders();
//   const [layout, setLayout] = useState("card");
//   const dispatch = useDispatch();
//   const t = useTranslations("catalog");
//   const itemsStatus = useSelector((state) => state.getSlice.itemsStatus);
//   const itemsData = useSelector((state) => state.getSlice.itemsData);
//  const itemsLoading = useSelector((state) => state.getSlice.itemsLoading);
 
//  console.log(itemsLoading, itemsStatus,itemsData, "--find getItems Data");
 

// const rawItems = useMemo(() => {
//   if (itemsStatus === "succeeded") return itemsData
//   return []                                          // idle / loading
// }, [itemsStatus, itemsData])

//  const {
//     items: cartItems,
//     incrementItem,
//     addItem,
//     decrementItem,
//     removeItem,
//     clearCart,
//   } = useCart();

//   // Both layouts use the same quantities and cart actions.
//   const [draftQuantities, setDraftQuantities] = useState({});
//   const [addingIds, setAddingIds] = useState([]);

//   function getCartState(productId) {
//     const cartItem = cartItems.find((item) => item.id === productId);
//     return {
//       quantity: cartItem?.quantity ?? draftQuantities[productId] ?? 1,
//       isInCart: Boolean(cartItem),
//       isAdding: addingIds.includes(productId),
//     };
//   }

//   function handleQuantityChange(productId, change) {
//     if (getCartState(productId).isAdding) return;
//     if (getCartState(productId).isInCart) {
//       if (change > 0) incrementItem(productId);
//       else decrementItem(productId);
//       return;
//     }
//     setDraftQuantities((current) => ({
//       ...current,
//       [productId]: Math.max(1, (current[productId] ?? 1) + change),
//     }));
//   }

//   function toggleProductSelection(productId) {
//     setSelectedIds((current) => current.includes(productId)
//       ? current.filter((id) => id !== productId)
//       : [...current, productId]);
//   }

//   async function handleAddToCart(product) {
//     const { isInCart, isAdding, quantity } = getCartState(product.id);
//     if (isInCart || isAdding) return;

//     setAddingIds((current) => [...current, product.id]);
//     try {
//       const liveItems = await fetchItemsApi();
//       const liveItem = Array.isArray(liveItems)
//         ? liveItems.find(
//           (item) =>
//             (item.itemnmbr || item.ITEMNMBR)?.trim() === product.id,
//         )
//         : null;

//       const finalProduct = liveItem
//         ? {
//           ...product,
//           price: Number(liveItem.qtybsuom ?? liveItem.QTYBSUOM ?? liveItem.avgWeight) || product.price,
//           unit: (liveItem.uomschdl || liveItem.UOMSCHDL)?.trim() || product.unit,
//         }
//         : product;

//       addItem(finalProduct, quantity);
//     } catch (error) {
//       console.warn("Failed to fetch latest item details, adding product:", error);
//       addItem(product, quantity);
//     } finally {
//       setAddingIds((current) => current.filter((id) => id !== product.id));
//     }
//   }



//   useEffect(() => {
//       // fetchCatalogItems();
//       dispatch(GetItems());
//     }, [dispatch]);

//   const catalog = useMemo(() => {
//     const categories = new Map();

//     rawItems.forEach((item) => {
//       const categoryName = (item.MainGroup || item.mainGroup)?.trim() || "Other";
//       const subcategoryName = (item["Sub-Group"] || item.subGroup || item.SubGroup)?.trim() || "Other";
//       const category = categories.get(categoryName) ?? {
//         name: categoryName,
//         subcategories: new Map(),
//       };
//       const products = category.subcategories.get(subcategoryName) ?? [];

//       const id = (item.ITEMNMBR || item.itemnmbr)?.trim() || "";
//       const brand = (item.ppc_Brand || item.brand || item.itmshnam)?.trim() || "";
//       const name = (item.ItemName || item.itemName || item.ITEMDESC || item.itemdesc)?.trim() || "";
//       const unit = (item.UOMSCHDL || item.uomschdl)?.trim() || "unit";
//       const price = Number(item.QTYBSUOM ?? item.qtybsuom ?? item.avgWeight) || 0;
//       const rawImage = item.image ?? item.Image ?? item.IMAGE;
//       const resolvedImg = resolveItemImageUrl(rawImage);
//       const image = resolvedImg || getCategoryPlaceholderImage(categoryName);

//       products.push({
//       id, brand, name, sku: id, unit, price,
//   category: categoryName,
//   subcategory: subcategoryName,
//   image,
//   inOrderGuide: Boolean(item.inOrderGuide),
//       });
      
//       category.subcategories.set(subcategoryName, products);
//       categories.set(categoryName, category);
//     });

//     return Array.from(categories.values()).map((category) => ({
//       name: category.name,
//       subcategories: Array.from(category.subcategories, ([name, products]) => ({
//         name,
//         products,
//       })),
//     }));
//   }, [rawItems]);

//   const categoryNames = ["All", ...catalog.map((category) => category.name)];
//   const allProducts = useMemo(
//     () =>
//       catalog.flatMap((category) =>
//         category.subcategories.flatMap((subcategory) =>
//           subcategory.products.map((product) => ({
//             ...product,
//             category: category.name,
//             subcategory: subcategory.name,
//           })),
//         ),
//       ),
//     [catalog],
//   );
//   const [voiceProducts, setVoiceProducts] = useState([]);
//   const [categoryName, setCategoryName] = useState("All");
//   const activeCategory =
//     categoryName === "All"
//       ? null
//       : catalog.find((category) => category.name === categoryName);

//   const subcategoryNames =
//     categoryName === "All"
//       ? ["All"]
//       : ["All", ...(activeCategory?.subcategories.map((subcategory) => subcategory.name) ?? [])];

//   const [subcategoryName, setSubcategoryName] = useState("All");
//   const [sortBy, setSortBy] = useState(DEFAULT_SORT);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [appliedSearchQuery, setAppliedSearchQuery] = useState("");
//   const [voiceStatus, setVoiceStatus] = useState("idle");
//   const [voiceTranscript, setVoiceTranscript] = useState("");
//   const [filtersOpen, setFiltersOpen] = useState(false);
//   const [pageSize, setPageSize] = useState(20);
//   const [currentPage, setCurrentPage] = useState(1);
//   const catalogScrollRef = useRef(null);

//   function scrollCatalogToTop() {
//     catalogScrollRef.current?.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   }

//   useEffect(() => {
//     const searchDelay = window.setTimeout(() => {
//       setAppliedSearchQuery(searchQuery);
//       setCurrentPage(1);
//     }, 1000);

//     return () => window.clearTimeout(searchDelay);
//   }, [searchQuery]);


//   const products = useMemo(() => {
//     let filtered = [];
//     if (voiceProducts.length > 0) {
//       filtered = [...voiceProducts];
//     } else if (categoryName === "All") {
//       filtered = catalog.flatMap((category) =>
//         category.subcategories.flatMap((subcategory) =>
//           subcategory.products.map((product) => ({
//             ...product,
//             category: category.name,
//             subcategory: subcategory.name,
//           })),
//         ),
//       );
//     } else if (subcategoryName === "All") {
//       filtered =
//         activeCategory?.subcategories.flatMap((subcategory) =>
//           subcategory.products.map((product) => ({
//             ...product,
//             category: activeCategory.name,
//             subcategory: subcategory.name,
//           })),
//         ) ?? [];
//     } else {
//       const selectedSubcategory = activeCategory?.subcategories.find(
//         (subcategory) => subcategory.name === subcategoryName,
//       );

//       filtered = selectedSubcategory?.products ?? [];
//     }

//     const normalizedSearch = appliedSearchQuery.trim().toLowerCase();

//     if (normalizedSearch && voiceProducts.length === 0) {
//       filtered = filtered.filter((product) =>
//         [
//           product.name,
//           product.category,
//           product.subcategory,
//           product.unit,
//           product.id,
//         ]
//           .filter(Boolean)
//           .some((value) =>
//             String(value).toLowerCase().includes(normalizedSearch),
//           ),
//       );
//     }

//     if (sortBy === "Price Low to High") {
//       filtered.sort((a, b) => a.price - b.price);
//     } else if (sortBy === "Price High to Low") {
//       filtered.sort((a, b) => b.price - a.price);
//     } else {
//       filtered.sort((a, b) => a.name.localeCompare(b.name));
//     }

//     return filtered;
//   }, [
//     catalog,
//     categoryName,
//     subcategoryName,
//     sortBy,
//     appliedSearchQuery,
//     activeCategory,
//     voiceProducts,
//   ]);

//   const totalPages = Math.max(1, Math.ceil(products.length / pageSize));
//   const safePage = Math.min(currentPage, totalPages);
//   const startIndex = products.length === 0 ? 0 : (safePage - 1) * pageSize;
//   const endIndex = Math.min(startIndex + pageSize, products.length);
//   const visibleProducts = products.slice(startIndex, endIndex);
//   const visiblePages = getVisiblePages(safePage, totalPages);

//   function handleCategoryChange(nextCategoryName) {
//     setCategoryName(nextCategoryName);
//     setSubcategoryName("All");
//     setVoiceProducts([]);
//     setCurrentPage(1);
//   }

//   function handleLayoutChange(nextLayout) {
//     setLayout(nextLayout);
//   }

//   function handleSubcategoryChange(nextSubcategoryName) {
//     setSubcategoryName(nextSubcategoryName);
//     setVoiceProducts([]);
//     setCurrentPage(1);
//   }

//   function handleSortChange(nextSortBy) {
//     setSortBy(nextSortBy);
//     setCurrentPage(1);
//   }

//   function handleSearchChange(event) {
//     setVoiceProducts([]);
//     setVoiceStatus("idle");
//     setSearchQuery(event.target.value);
//   }

//   function handleVoiceStatusChange(nextStatus) {
//     if (nextStatus === "listening") {
//       setVoiceTranscript("");
//     }

//     setVoiceStatus(nextStatus);
//   }

//   function applyVoiceSearch(text) {
//     setSearchQuery(text);
//     setAppliedSearchQuery(text);
//     setVoiceProducts([]);
//     setCurrentPage(1);
//   }

//   function findVoiceProduct(aiResult, transcript) {
//     if (aiResult.productId) {
//       const targetId = String(aiResult.productId).trim().toLowerCase();
//       const match = allProducts.find(
//         (product) => String(product.id).trim().toLowerCase() === targetId
//       );
//       if (match) return match;
//     }

//     return findProduct(allProducts, aiResult.searchText || transcript);
//   }

//   function addProductsByNumber(productNumbers, quantity) {
//     productNumbers.forEach((number) => {
//       const product = visibleProducts[number - 1];

//       if (product) {
//         addItem(product, quantity);
//       }
//     });
//   }

//   function decreaseProductCount(productId, quantity) {
//     const cartItem = cartItems.find((item) => item.id === productId);
//     const removeCount = Math.min(quantity, cartItem?.quantity || 0);

//     for (let index = 0; index < removeCount; index += 1) {
//       decrementItem(productId);
//     }
//   }

//   async function handleVoiceAction(aiResult, transcript) {
//     const quantity = Math.max(1, Number(aiResult.quantity) || 1);
//     const productNumbers = aiResult.productNumbers || [];
//     const product = findVoiceProduct(aiResult, transcript) || findProduct(allProducts, aiResult.searchText || transcript);

//     if (aiResult.action === "add") {
//       if (product) {
//         try {
//           const liveItems = await fetchItemsApi();
//           const liveItem = Array.isArray(liveItems)
//             ? liveItems.find(
//               (item) =>
//                 (item.itemnmbr || item.ITEMNMBR)?.trim() === product.id,
//             )
//             : null;

//           const finalProduct = liveItem
//             ? {
//               ...product,
//               price: Number(liveItem.qtybsuom ?? liveItem.QTYBSUOM ?? liveItem.avgWeight) || product.price,
//               unit: (liveItem.uomschdl || liveItem.UOMSCHDL)?.trim() || product.unit,
//             }
//             : product;

//           addItem(finalProduct, quantity);
//           toast.success(t("voiceAdded", { quantity, name: finalProduct.name }));
//         } catch {
//           addItem(product, quantity);
//           toast.success(t("voiceAdded", { quantity, name: product.name }));
//         }
//         return;
//       }

//       if (productNumbers.length > 0) {
//         addProductsByNumber(productNumbers, quantity);
//         return;
//       }
//     }

//     if (aiResult.action === "increase" && product) {
//       addItem(product, quantity);
//       return;
//     }

//     if (aiResult.action === "decrease" && product) {
//       decreaseProductCount(product.id, quantity);
//       return;
//     }

//     if (aiResult.action === "remove" && product) {
//       removeItem(product.id);
//       return;
//     }

//     if (aiResult.action === "clear") {
//       clearCart();
//       return;
//     }

//     applyVoiceSearch(aiResult.searchText || transcript);
//   }

//   async function handleVoiceTranscript(transcript) {
//     setVoiceTranscript(transcript);

//     try {
//       const aiResult = await askVoiceAi({
//         transcript,
//         products: getVisibleProductsForAi(visibleProducts),
//       });

//       await handleVoiceAction(aiResult, transcript);
//     } catch (error) {
//       console.error(error);
//       alert(error.message || t("voiceFailed"));
//     }
//   }

//   function handleClearAll() {
//     setVoiceProducts([]);
//     setVoiceStatus("idle");
//     setVoiceTranscript("");
//     setSearchQuery("");
//     setAppliedSearchQuery("");
//     setCategoryName("All");
//     setSubcategoryName("All");
//     setSortBy(DEFAULT_SORT);
//     setCurrentPage(1);
//   }

//   const activeFilterCount =
//     (searchQuery.trim() ? 1 : 0) +
//     (categoryName !== "All" ? 1 : 0) +
//     (subcategoryName !== "All" ? 1 : 0) +
//     (sortBy !== DEFAULT_SORT ? 1 : 0);

//   function handlePageSizeChange(nextPageSize) {
//     setPageSize(nextPageSize);
//     setCurrentPage(1);
//     scrollCatalogToTop();
//   }

//   return (
//     <main className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden p-2 sm:p-3 lg:p-4">
//       {voiceStatus !== "idle" ? (
//         <div
//           role="status"
//           aria-live="polite"
//           className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4"
//         >
//           <div className="grid min-w-64 max-w-sm gap-3 rounded-lg border bg-background px-6 py-5 text-center text-foreground shadow-xl">
//             <Loader2 className="mx-auto size-5 animate-spin text-primary" />
//             <div className="space-y-1">
//               <p className="text-sm font-semibold">
//                 {voiceStatus === "listening" ? t("listening") : t("justASec")}
//               </p>
//               {voiceTranscript ? (
//                 <p className="text-xs font-medium text-muted-foreground">
//                  {t("youSaid", { text: voiceTranscript })}
//                 </p>
//               ) : null}
//             </div>
//           </div>
//         </div>
//       ) : null}

//       <div className="mb-3 md:hidden">
//         <MobileDeliveryInfo />
//       </div>

//       <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
//         <div className="mb-3 flex shrink-0 items-center gap-2 md:hidden">
//         <SheetTrigger asChild>
//           <Button
//             variant="outline"
//             className="h-10 min-w-0 flex-1 justify-center rounded-md text-sm font-semibold"
//           >
//             <SlidersHorizontal className="size-4" />
//             {t("showFilters")}
//             {activeFilterCount > 0 && (
//               <span className="grid size-5 place-items-center rounded-full bg-primary text-[0.65rem] font-bold text-primary-foreground">
//                 {activeFilterCount}
//               </span>
//             )}
//           </Button>
//         </SheetTrigger>
//           <CatalogLayoutToggle layout={layout} onChange={handleLayoutChange} />
//         </div>
//         <SheetContent
//           side="top"
//           className="max-h-[85svh] overflow-y-auto p-4 md:hidden"
//         >
//           <SheetHeader>
//             <SheetTitle>{t("catalogFilters")}</SheetTitle>
//           </SheetHeader>

//           <div className=" space-y-4">
//             <CatalogFilterControls
//               productLayout={layout}
//               onLayoutChange={handleLayoutChange}
//               layout="mobile"
//               searchQuery={searchQuery}
//               categoryName={categoryName}
//               categoryNames={categoryNames}
//               subcategoryName={subcategoryName}
//               subcategoryNames={subcategoryNames}
//               sortBy={sortBy}
//               activeFilterCount={activeFilterCount}
//               voiceStatus={voiceStatus}
//               onVoiceStatusChange={handleVoiceStatusChange}
//               onVoiceTranscript={handleVoiceTranscript}
//               onSearchChange={handleSearchChange}
//               onCategoryChange={handleCategoryChange}
//               onSubcategoryChange={handleSubcategoryChange}
//               onSortChange={handleSortChange}
//               onClearAll={handleClearAll}
//             />
//           </div>
//         </SheetContent>
//       </Sheet>

//       <section className="hidden min-w-0 shrink-0 rounded-lg border bg-background p-3 shadow-sm md:block lg:p-4">
//         <CatalogFilterControls
//           productLayout={layout}
//           onLayoutChange={handleLayoutChange}
//           searchQuery={searchQuery}
//           categoryName={categoryName}
//           categoryNames={categoryNames}
//           subcategoryName={subcategoryName}
//           subcategoryNames={subcategoryNames}
//           sortBy={sortBy}
//           activeFilterCount={activeFilterCount}
//           voiceStatus={voiceStatus}
//           onVoiceStatusChange={handleVoiceStatusChange}
//           onVoiceTranscript={handleVoiceTranscript}
//           onSearchChange={handleSearchChange}
//           onCategoryChange={handleCategoryChange}
//           onSubcategoryChange={handleSubcategoryChange}
//           onSortChange={handleSortChange}
//           onClearAll={handleClearAll}
//         />
//       </section>

//       <div
//         ref={catalogScrollRef}
//         className={cn(
//           "no-scrollbar mt-3 min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden pr-1",
//           itemsLoading && "flex items-center justify-center",
//         )}
//       >
//         {itemsLoading ? (
//           <div
//             role="status"
//             aria-live="polite"
//             className="flex flex-col items-center justify-center gap-2 text-center text-muted-foreground"
//           >
//             <Loader2 className="size-6 animate-spin text-primary" />
//             <p className="text-xs font-medium">{t("loadingProducts")}</p>
//           </div>
//         ) : itemsStatus === "failed" ? (
//           <div role="alert" className="grid justify-items-center gap-3 p-6 text-center">
//             <p className="text-sm text-muted-foreground">{t("loadFailed")}</p>
// <Button variant="outline" onClick={() => dispatch(GetItems())}>{t("tryAgain")}</Button>
//           </div>
//         ) : (
//           <>
//             <div className="mb-3 flex min-h-10 min-w-0 items-center justify-between gap-3 text-xs text-muted-foreground sm:text-sm">
//               <p aria-live="polite">
//                 {t("showingProducts", { start: products.length === 0 ? 0 : startIndex + 1, end: endIndex, total: products.length })}
//               </p>
//               {selectedIds.length > 0 && (
//                 <Button type="button" size="sm" onClick={() => {
//                   setOrderGuideProducts(allProducts.filter((product) => selectedIds.includes(product.id)));
//                   setOrderGuideOpen(true);
//                 }} className="h-8 shrink-0 gap-1.5 whitespace-nowrap rounded-md border-primary px-3 text-xs font-semibold hover:bg-primary/90">
//                   <Star className="size-3.5" />
//                   {t("addToOrderGuide")}
//                 </Button>
//               )}
//             </div>
//             {layout === "list" ? (
//               <CatalogListView
//                 products={visibleProducts}
//                 selectedIds={selectedIds}
//                 onSelect={toggleProductSelection}
//                 getCartState={getCartState}
//                 onQuantityChange={handleQuantityChange}
//                 onAddToCart={handleAddToCart}
//               />
//             ) : (
//               <section className="grid min-w-0 auto-rows-min grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 min-[1800px]:grid-cols-6">
//                 {visibleProducts.map((product) => (
//                   <CatalogCard
//                     key={product.id}
//                     product={product}
//                     selected={selectedIds.includes(product.id)}
//                     onSelect={() => toggleProductSelection(product.id)}
//                     {...getCartState(product.id)}
//                     onQuantityChange={handleQuantityChange}
//                     onAddToCart={handleAddToCart}
//                   />
//                 ))}
//               </section>
//             )}

//             <div className="mt-6 flex flex-row items-center justify-between gap-2 pb-1 text-xs text-muted-foreground sm:text-sm">
//           <div className="flex items-center justify-center gap-1.5 sm:gap-2">
//             <Button
//               variant="outline"
//               size="icon-sm"
//               aria-label={t("previousPage")}
//               disabled={safePage === 1}
//               onClick={() => {
//                 setCurrentPage((page) => Math.max(1, page - 1));
//                 scrollCatalogToTop();
//               }}
//             >
//               <ChevronLeft />
//             </Button>
//             {visiblePages.map((page, index) => {
//               const previousPage = visiblePages[index - 1];
//               const showGap = previousPage && page - previousPage > 1;

//               return (
//                 <span key={page} className="contents">
//                   {showGap ? (
//                     <Button
//                       variant="outline"
//                       size="icon-sm"
//                       aria-label={t("skippedPages")}
//                       disabled
//                     >
//                       ...
//                     </Button>
//                   ) : null}
//                   <Button
//                     variant={page === safePage ? "default" : "outline"}
//                     size="icon-sm"
//                    aria-label={t("pageAria", { page })}
//                     onClick={() => {
//                       setCurrentPage(page);
//                       scrollCatalogToTop();
//                     }}
//                   >
//                     {page}
//                   </Button>
//                 </span>
//               );
//             })}
//             <Button
//               variant="outline"
//               size="icon-sm"
//               aria-label={t("nextPage")}
//               disabled={safePage === totalPages}
//               onClick={() => {
//                 setCurrentPage((page) => Math.min(totalPages, page + 1));
//                 scrollCatalogToTop();
//               }}
//             >
//               <ChevronRight />
//             </Button>
//           </div>

//           <div className="flex items-center justify-between gap-2">
//             <span>{t("show")}</span>
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button
//                   variant="outline"
//                   className="h-8 min-w-14 justify-between rounded-md lg:h-9 lg:min-w-16"
//                 >
//                   {pageSize}
//                   <ChevronDown />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end">
//                 {pageSizeOptions.map((amount) => (
//                   <DropdownMenuItem
//                     key={amount}
//                     onSelect={() => handlePageSizeChange(amount)}
//                   >
//                     {amount}
//                   </DropdownMenuItem>
//                 ))}
//               </DropdownMenuContent>
//             </DropdownMenu>
//             <span>{t("perPage")}</span>
//           </div>
//             </div>
//           </>
//         )}
//       </div>

//       <OrderGuidePickerDialog
//         products={orderGuideProducts}
//         onAddComplete={() => {
//           setSelectedIds([]);
//         }}
//         quickOrders={quickOrders}
//         open={orderGuideOpen}
//         onOpenChange={setOrderGuideOpen}
//         onAdd={addProductToQuickOrder}
//         onRemove={removeProductFromQuickOrder}
//       />
//     </main>
//   );
// }


"use client";
import { useDispatch, useSelector } from "react-redux";
import { GetItems } from "../../redux/slices/getSlice"; 
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowDownWideNarrow,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock3,
  Star,
  RotateCcw,
  Search,
  SearchX,
  Filter,
  FolderTree,
  Layers,
  SlidersHorizontal,
  Loader2,
  List,
  LayoutGrid,
  Plus,
  BookOpen,
  Info,
} from "lucide-react";
import { CatalogListView } from "./CatalogListView";
import { CatalogCard, useCanViewPrice } from "./CatalogCard";
import { toast } from "sonner";

import { fetchItemsApi, resolveItemImageUrl } from "@/lib/api/itemsApi";
import { useCart, useQuickOrders } from "@/app/context/app-context";
import { OrderGuidePickerDialog, addProductsToGroup } from "./OrderGuidePickerDialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { LoadingState } from "@/components/ui/loading-state";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { getCategoryPlaceholderImage } from "@/lib/category-placeholder-images";
import { readReorderDraft, reorderReturnPath, saveReorderDraft, useReorderDraft } from "@/lib/reorder-draft";
import VoiceSearch from "@/components/ai/VoiceSearch";
import { askVoiceAi } from "@/components/ai/voiceOpenAiClient";
import { PutcataloQuickorder } from "../../redux/slices/postSlice";
import { requireCustomerNumber } from "@/lib/customer";


const pageSizeOptions = [10, 20, 40, 60];
const sortOptions = ["Name A-Z","Name Z-A", "Price Low to High", "Price High to Low"];
const sortLabelKeys = {
  "Name A-Z": "sortNameAsc",
  "Name Z-A": "sortNameDesc",
  "Price Low to High": "sortPriceAsc",
  "Price High to Low": "sortPriceDesc",
};

const DEFAULT_SORT = sortOptions[0];
const CUTOFF_TIME = "8:00 AM 6/6";

const formatDeliveryDate = (date, locale) =>
  date.toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const startOfDay = (date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const isSameDay = (first, second) =>
  first.getFullYear() === second.getFullYear() &&
  first.getMonth() === second.getMonth() &&
  first.getDate() === second.getDate();

// function pluralizeFilterLabel(label) {
//   return label.toLowerCase().endsWith("y")
//     ? `${label.toLowerCase().slice(0, -1)}ies`
//     : `${label.toLowerCase()}s`;
// }

function SelectMenu({
  label,
  icon: Icon,
  value,
  options,
  onChange,
  className,
  searchable = false,
   getOptionLabel = (option) => option,
}) {
   const t = useTranslations("catalog");
  const [open, setOpen] = useState(false);
  const [optionSearch, setOptionSearch] = useState("");
  const searchPlaceholder = t("searchPlaceholder", { label: label.toLowerCase() });
  // const emptyStateLabel = pluralizeFilterLabel(label);
   const filteredOptions = searchable
    ? options.filter((option) =>
        getOptionLabel(option)
          .toLowerCase()
          .includes(optionSearch.trim().toLowerCase()),
      )
    : options;

  return (
    <div
      className={cn(
        "grid min-w-0 gap-1.5 text-xs font-semibold text-foreground sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-2 md:grid-cols-1 md:gap-1.5",
        className,
      )}
    >
      <span className="flex items-center gap-1.5 whitespace-nowrap md:wrap-anywhere md:whitespace-normal">
        {Icon && <Icon aria-hidden="true" className="hidden size-3.5 shrink-0 text-muted-foreground md:block" />}
        {label}
      </span>
      <DropdownMenu
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          if (!nextOpen) setOptionSearch("");
        }}
      >
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="h-9 w-full min-w-0 justify-between rounded-md px-2 text-xs font-semibold lg:h-10 lg:px-3"
          >
            <span className="truncate">{getOptionLabel(value)}</span>
            <ChevronDown className="shrink-0 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          {searchable && (
            <div className="border-b p-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={optionSearch}
                  onChange={(event) => setOptionSearch(event.target.value)}
                  onKeyDown={(event) => event.stopPropagation()}
                  placeholder={searchPlaceholder}
                  className="h-8 rounded-md pl-8 text-xs"
                />
              </div>
            </div>
          )}
          {filteredOptions.map((option) => (
            <DropdownMenuItem key={option} onSelect={() => onChange(option)}>
              {getOptionLabel(option)}
            </DropdownMenuItem>
          ))}
          {filteredOptions.length === 0 && (
            <div className="px-2 py-2 text-xs font-medium text-muted-foreground">
             {t("noMatches", { label: label.toLowerCase() })}
            </div>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function MobileDeliveryInfo() {
  const t = useTranslations("catalog")
  const locale = useLocale()
  const today = startOfDay(new Date());
  const calendarRef = useRef(null);
  const calendarTriggerRef = useRef(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState(() => new Date(2026, 5, 12));
  const [calendarMonth, setCalendarMonth] = useState(
    () => new Date(2026, 5, 1),
  );

  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const dayOffset = firstDay.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    return Array.from({ length: dayOffset + daysInMonth }, (_, index) => {
      if (index < dayOffset) {
        return null;
      }

      return new Date(year, month, index - dayOffset + 1);
    });
  }, [calendarMonth]);

 const calendarTitle = calendarMonth.toLocaleDateString(locale, {
  month: "long",
  year: "numeric",
});

const weekdayLabels = useMemo(() => {
  const formatter = new Intl.DateTimeFormat(locale, { weekday: "narrow" });
  // Jan 1, 2023 was a Sunday
  return Array.from({ length: 7 }, (_, i) => formatter.format(new Date(2023, 0, 1 + i)));
}, [locale]);
  useEffect(() => {
    if (!calendarOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      const target = event.target;

      if (
        calendarRef.current?.contains(target) ||
        calendarTriggerRef.current?.contains(target)
      ) {
        return;
      }

      setCalendarOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [calendarOpen]);

  return (
    <div className="relative grid grid-cols-2 divide-x rounded-md py-1 md:hidden">
      <button
        ref={calendarTriggerRef}
        type="button"
        className="px-3 py-0  text-center transition-colors hover:bg-muted/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => setCalendarOpen((open) => !open)}
        aria-expanded={calendarOpen}
      >
        <div className="flex items-center justify-center gap-2 text-primary">
          <CalendarDays className="size-4" />
          <span className="text-[11px] font-medium text-muted-foreground">
            {t("deliveryDate")}
          </span>
        </div>
        <p className="mt-1 text-sm font-bold">
         {formatDeliveryDate(deliveryDate, locale)}
        </p>
      </button>

      <div className="px-3 py-0">
        <div className="flex items-center justify-center gap-2 text-primary">
          <Clock3 className="size-4" />
          <span className="text-[11px] font-medium text-muted-foreground">
            {t("cutoffTime")}
          </span>
        </div>
        <p className="mt-1 text-sm text-center font-bold">{CUTOFF_TIME}</p>
      </div>

      {calendarOpen && (
        <div
          ref={calendarRef}
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-40 rounded-lg border bg-popover p-3 text-popover-foreground shadow-lg"
        >
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted"
              onClick={() =>
                setCalendarMonth(
                  new Date(
                    calendarMonth.getFullYear(),
                    calendarMonth.getMonth() - 1,
                    1,
                  ),
                )
              }
            >
              {t("prev")}
            </button>
            <p className="text-sm font-semibold">{calendarTitle}</p>
            <button
              type="button"
              className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted"
              onClick={() =>
                setCalendarMonth(
                  new Date(
                    calendarMonth.getFullYear(),
                    calendarMonth.getMonth() + 1,
                    1,
                  ),
                )
              }
            >
              {t("next")}
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-muted-foreground">
            {/* {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
              <span key={`${day}-${index}`}>{day}</span>
            ))} */}
            {weekdayLabels.map((day, index) => (
  <span key={`${day}-${index}`}>{day}</span>
))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {calendarDays.map((date, index) => {
              const disabled = date ? startOfDay(date) < today : true;
              const selected = date ? isSameDay(date, deliveryDate) : false;

              return date ? (
                <button
                  key={date.toISOString()}
                  type="button"
                  disabled={disabled}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors",
                    selected && "bg-primary text-primary-foreground",
                    !selected && !disabled && "hover:bg-muted",
                    disabled && "cursor-not-allowed text-muted-foreground/35",
                  )}
                  onClick={() => {
                    setDeliveryDate(date);
                    setCalendarOpen(false);
                  }}
                >
                  {date.getDate()}
                </button>
              ) : (
                <span key={`empty-${index}`} />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function getVisiblePages(currentPage, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set([1, totalPages, currentPage]);

  if (currentPage > 1) pages.add(currentPage - 1);
  if (currentPage < totalPages) pages.add(currentPage + 1);

  return [...pages].sort((a, b) => a - b);
}

function getProductSearchText(product) {
  return [
    product.id,
    product.sku,
    product.name,
    product.brand,
    product.category,
    product.subcategory,
    product.unit,
    product.packSize,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function findProduct(products, searchText) {
  if (!searchText) return null;

  const rawSearch = searchText.trim().toLowerCase();
  // Strip action prefixes and suffixes (e.g. "add chicken to cart" -> "chicken")
  const search = rawSearch
    .replace(/^(add|search|find|buy|put|get|please)\s+/g, "")
    .replace(/\s+(to\s+cart|in\s+cart|please)$/g, "")
    .trim();

  if (!search) return null;

  return (
    products.find((product) => String(product.id).toLowerCase() === search) ||
    products.find((product) => product.name.toLowerCase() === search) ||
    products.find((product) => getProductSearchText(product).includes(search)) ||
    products.find((product) => search.split(/\s+/).some((term) => term.length > 2 && getProductSearchText(product).includes(term))) ||
    products.find((product) => getProductSearchText(product).includes(rawSearch)) ||
    null
  );
}

function getVisibleProductsForAi(products) {
  return products.map((product, index) => ({
    number: index + 1,
    id: product.id,
    name: product.name,
    brand: product.brand,
    category: product.category,
    subcategory: product.subcategory,
    unit: product.unit,
  }));
}

function CatalogLayoutToggle({ layout, onChange }) {
  const t = useTranslations("catalog");
  return (
    <div role="group" aria-label={t("productLayout")} className="flex shrink-0 items-center justify-self-end rounded-lg border bg-muted/40 p-1">
      <Button variant={layout === "list" ? "default" : "ghost"} size="icon-sm" aria-label={t("listLayout")} title={t("listLayout")} aria-pressed={layout === "list"} onClick={() => onChange("list")}>
        <List className="size-4" />
      </Button>
      <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />
      <Button variant={layout === "card" ? "default" : "ghost"} size="icon-sm" aria-label={t("cardLayout")} title={t("cardLayout")} aria-pressed={layout === "card"} onClick={() => onChange("card")}>
        <LayoutGrid className="size-4" />
      </Button>
    </div>
  );
}

// Page title on the left, price notice on the right (hidden when prices are hidden)
function CatalogHeading({ className }) {
  const canViewPrice = useCanViewPrice();

  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-2", className)}>
      <h1 className="flex min-w-0 items-center gap-2 text-lg font-bold lg:text-xl">
        <BookOpen aria-hidden="true" className="size-5 shrink-0 text-brand" />
        Catalog
      </h1>
      {canViewPrice && (
        <p className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-200">
          <Info aria-hidden="true" className="size-4 shrink-0" />
          Prices are subject to change
        </p>
      )}
    </div>
  );
}

function CatalogFilterControls({
  searchQuery,
  categoryName,
  categoryNames,
  subcategoryName,
  subcategoryNames,
  sortBy,
  activeFilterCount,
  voiceStatus,
  onVoiceStatusChange,
  onVoiceTranscript,
  onSearchChange,
  onCategoryChange,
  onSubcategoryChange,
  onSortChange,
  onClearAll,
  layout = "desktop",
  productLayout,
  onLayoutChange,
}) {
  const isMobile = layout === "mobile";
  const t = useTranslations("catalog");
  const searchId = useId();
  // No price sorting for roles that cannot see prices
  const canViewPrice = useCanViewPrice();
  const visibleSortOptions = canViewPrice ? sortOptions : sortOptions.filter((option) => !option.startsWith("Price"));
  const getAllLabel = (option) => (option === "All" ? t("all") : option);
  const getSortLabel = (option) => t(sortLabelKeys[option]);

  return (
    <div
      className={cn(
        "min-w-0",
        isMobile
          ? "space-y-4"
          : "grid grid-cols-2 items-end gap-3 @min-[32rem]/catalog-filters:grid-cols-[minmax(8rem,1.7fr)_minmax(7rem,1fr)_minmax(7rem,1fr)_minmax(6.5rem,0.8fr)] xl:@min-[58rem]/catalog-filters:grid-cols-[minmax(0,3fr)_minmax(6rem,1fr)_minmax(7.5rem,1fr)_minmax(7.5rem,0.75fr)_auto_auto]",
      )}
    >
      <div className="min-w-0 md:grid md:gap-1.5">
        <label htmlFor={searchId} className="sr-only text-xs font-semibold text-foreground md:not-sr-only md:flex md:items-center md:gap-1.5">
          <Search aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
          {t("searchLabel")}
        </label>
        <div className="relative min-w-0">
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground md:hidden" />
          <Input
            id={searchId}
            type="search"
            value={searchQuery}
            onChange={onSearchChange}
            placeholder={t("searchProducts")}
            className="h-10 rounded-md pl-9 text-sm md:pr-12 md:pl-3"
          />
          <VoiceSearch
            voiceStatus={voiceStatus}
            onVoiceStatusChange={onVoiceStatusChange}
            onTranscript={onVoiceTranscript}
          />
        </div>
      </div>

      <div className={isMobile ? "grid min-w-0 grid-cols-2 gap-2" : "contents"}>
        <SelectMenu
          label={t("category")}
          icon={Layers}
          value={categoryName}
          options={categoryNames}
          onChange={onCategoryChange}
          searchable
          getOptionLabel={getAllLabel}
        />
        <SelectMenu
          label={t("subcategory")}
          icon={FolderTree}
          value={subcategoryName}
          options={subcategoryNames}
          onChange={onSubcategoryChange}
          searchable
          getOptionLabel={getAllLabel}
        />
        <SelectMenu
          className={isMobile ? "col-span-2" : undefined}
          label={t("sortBy")}
          icon={ArrowDownWideNarrow}
          value={sortBy}
          options={visibleSortOptions}
          onChange={onSortChange}
          getOptionLabel={getSortLabel}
        />
      </div>

      <div className={isMobile ? "grid" : "col-span-full flex items-end justify-between gap-2 xl:@min-[58rem]/catalog-filters:contents"}>
        <Button
          type="button"
          variant="outline"
          className={cn("text-xs font-semibold", isMobile ? "h-9 w-full" : "h-10 px-3")}
          onClick={onClearAll}
          disabled={activeFilterCount === 0}
        >
          <RotateCcw className="size-4" />
          {t("clearAll")}
        </Button>
        {!isMobile && (
          <CatalogLayoutToggle layout={productLayout} onChange={onLayoutChange} />
        )}
      </div>
    </div>
  );
}

export function Catalog() {
  const reorderDraftId = useSearchParams().get("reorderDraft");
  return <CatalogContent key={reorderDraftId ?? "catalog"} reorderDraftId={reorderDraftId} />;
}

function CatalogContent({ reorderDraftId }) {
  const router = useRouter();
  const reorderMode = Boolean(reorderDraftId);
  const reorderDraft = useReorderDraft(reorderDraftId);
  const addedReorderItems = new Map(reorderDraft?.items
    .filter((item) => item.fromCatalog || item.addedInCatalog)
    .map((item) => [item.itemNumber, item]));
  const [selectedIds, setSelectedIds] = useState([]);
  const [orderGuideOpen, setOrderGuideOpen] = useState(false);
  const [orderGuideProducts, setOrderGuideProducts] = useState([]);
  const { quickOrders, addProductToQuickOrder, removeProductFromQuickOrder } = useQuickOrders();
  const [target, setTarget] = useState(null); // { orderId, groupId }
const [isDirectAdding, setIsDirectAdding] = useState(false);

const [isAddingQuickOrder, setIsAddingQuickOrder] = useState(false);
const [addedQuickOrderIds, setAddedQuickOrderIds] = useState([]);
const isInQuickOrder = (product) => Boolean(product.inQuickOrder) || addedQuickOrderIds.includes(product.id);
  const [layout, setLayout] = useState("card");
  const dispatch = useDispatch();
  const t = useTranslations("catalog");
  const itemsStatus = useSelector((state) => state.getSlice.itemsStatus);
  const itemsData = useSelector((state) => state.getSlice.itemsData);
 const itemsLoading = useSelector((state) => state.getSlice.itemsLoading);
 
 console.log(itemsLoading, itemsStatus,itemsData, "--find getItems Data");
 


 useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const orderId = params.get("orderGuideId");
  const groupId = params.get("groupId");
  if (orderId && groupId) setTarget({ orderId, groupId });
}, []);

const targetOrder = !reorderMode && target ? quickOrders.find((o) => String(o.id) === target.orderId) : null;
const isDefaultTarget = target?.groupId === "default" || target?.groupId === "all";
const targetGroup = targetOrder
  ? isDefaultTarget
    ? { id: "default", name: targetOrder.name, products: targetOrder.ungroupedItems ?? [] }
    : targetOrder.groups.find((g) => String(g.id) === target.groupId) ?? null
  : null;

async function handleDirectAdd(productsToAdd) {
  if (!targetOrder || !targetGroup || isDirectAdding) return;
  setIsDirectAdding(true);
  try {
    const count = await addProductsToGroup({
      order: targetOrder,
      group: targetGroup,
      products: productsToAdd,
      onAdd: addProductToQuickOrder,
    });
    if (count > 0) clearProductSelection(productsToAdd);
  } catch (err) {
    toast.error(err?.message || "Unable to add products. Please try again.");
  } finally {
    setIsDirectAdding(false);
  }
}


async function handleAddToQuickOrder(productsToAdd) {
  if (!productsToAdd.length || isAddingQuickOrder) return;

  const loggedInUser = localStorage.getItem("loggedInUser")?.trim();
  if (!loggedInUser) {
    toast.error("Unable to identify the logged-in user.");
    return;
  }

  try {
    const custnmbr = requireCustomerNumber();
    setIsAddingQuickOrder(true);

    const result = await dispatch(
      PutcataloQuickorder({
        custnmbr,
        itemNumbers: productsToAdd.map((product) => String(product.id).trim()),
        quantity: 1,
        createdBY: Number.isNaN(Number(loggedInUser)) ? loggedInUser : Number(loggedInUser),
      }),
    ).unwrap();

    const added = result?.addedCount ?? 0;
    const updated = result?.updatedCount ?? 0;
    const missing = new Set((result?.notFound ?? []).map(String));

    if (added > 0) {
      toast.success(`Added ${added} ${added === 1 ? "item" : "items"} to Quick Order.`);
    } else if (updated > 0) {
      toast.info("Selected items are already in Quick Order.");
    }
    if (missing.size) toast.warning(`${missing.size} item(s) could not be found.`);

    setAddedQuickOrderIds((current) => [
      ...current,
      ...productsToAdd.filter((p) => !missing.has(String(p.id).trim())).map((p) => p.id),
    ]);

    // Clear the checkboxes for items that were saved
    clearProductSelection(productsToAdd.filter((p) => !missing.has(String(p.id).trim())));
  } catch (error) {
    toast.error(
      typeof error === "string" ? error : error?.Msg || error?.message || "Unable to add items to Quick Order.",
    );
  } finally {
    setIsAddingQuickOrder(false);
  }
}

// function exitTargetMode() {
//   setTarget(null);
//   // window.history.replaceState(null, "", "/catalog");
//   router.push("/order-guide");
// }

function exitTargetMode() {
  const orderId = target?.orderId;
  const groupId = target?.groupId;

  setTarget(null);

  const query = orderId
    ? `?orderGuideId=${encodeURIComponent(orderId)}${
        groupId ? `&groupId=${encodeURIComponent(groupId)}` : ""
      }`
    : "";

  router.push(`/order-guide/${query}`);
}

const rawItems = useMemo(() => {
  if (itemsStatus === "succeeded") return itemsData
  return []                                          // idle / loading
}, [itemsStatus, itemsData])

 const {
    items: cartItems,
    incrementItem,
    addItem,
    decrementItem,
    setItemQuantity,
    removeItem,
    clearCart,
  } = useCart();

  // Both layouts use the same quantities and cart actions.
  const [draftQuantities, setDraftQuantities] = useState({});
  const [addingIds, setAddingIds] = useState([]);

  function getCartState(productId) {
    const cartItem = reorderMode ? null : cartItems.find((item) => item.id === productId);
    const reorderItem = addedReorderItems.get(productId);
    return {
      quantity: reorderItem?.quantity ?? cartItem?.quantity ?? draftQuantities[productId] ?? 1,
      isInCart: Boolean(cartItem),
      isInReorder: Boolean(reorderItem),
      isAdding: addingIds.includes(productId),
    };
  }

  function handleQuantityChange(productId, change) {
    const { isAdding, isInCart, isInReorder } = getCartState(productId);
    if (isAdding || isInReorder) return;
    if (isInCart) {
      if (change > 0) incrementItem(productId);
      else decrementItem(productId);
      return;
    }
    setDraftQuantities((current) => ({
      ...current,
      [productId]: Math.max(1, (current[productId] ?? 1) + change),
    }));
  }

  // Manual entry: set an exact quantity (draft if not in cart, otherwise sync cart).
  // function handleQuantitySet(productId, nextQuantity) {
  //   const { isInCart, isAdding, quantity } = getCartState(productId);
  //   if (isAdding) return;
  //   const target = Math.max(1, Math.floor(Number(nextQuantity)) || 1);
  //   if (!isInCart) {
  //     setDraftQuantities((current) => ({ ...current, [productId]: target }));
  //     return;
  //   }
  //   const diff = target - quantity;
  //   for (let i = 0; i < Math.abs(diff); i += 1) {
  //     if (diff > 0) incrementItem(productId);
  //     else decrementItem(productId);
  //   }
  // }
   function handleQuantitySet(productId, nextQuantity) {
    const { isInCart, isAdding, isInReorder } = getCartState(productId);
    if (isAdding || isInReorder) return;
    const target = Math.max(1, Math.floor(Number(nextQuantity)) || 1);
    if (!isInCart) {
      setDraftQuantities((current) => ({ ...current, [productId]: target }));
      return;
    }
    setItemQuantity(productId, target);
  }

  function toggleProductSelection(productId) {
    if (addedReorderItems.has(productId)) return;
    setSelectedIds((current) => current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId]);
  }

  function clearProductSelection(productsToClear) {
    const idsToClear = new Set(productsToClear.map((product) => product.id));
    setSelectedIds((current) => current.filter((id) => !idsToClear.has(id)));
  }

  function addToReorder(productsToAdd) {
    const draft = readReorderDraft(reorderDraftId);
    if (!draft) {
      toast.error(t("reorderUnavailable"));
      return;
    }

    const items = [...draft.items];
    const addedIds = new Set(items.filter((item) => item.fromCatalog || item.addedInCatalog).map((item) => item.itemNumber));
    const validProducts = productsToAdd.filter((product) => product.id && !addedIds.has(product.id));
    if (!validProducts.length) return;

    for (const product of validProducts) {
      const itemNumber = product.id;
      const quantity = draftQuantities[itemNumber] ?? 1;
      const existing = items.findIndex((item) => item.itemNumber === itemNumber);

      if (existing >= 0) {
        const item = items[existing];
        items[existing] = { ...item, quantity: item.quantity + quantity, addedInCatalog: true };
      } else {
        items.push({
          ...product,
          draftId: `catalog:${itemNumber}`,
          itemNumber,
          quantity,
          unitPrice: product.price,
          fromCatalog: true,
        });
      }
    }

    try {
      saveReorderDraft({ ...draft, items });
      clearProductSelection(validProducts);
      toast.success(t("reorderItemsAdded", { count: validProducts.length }));
    } catch {
      toast.error(t("reorderSaveFailed"));
    }
  }

  async function handleAddToCart(product) {
    if (reorderMode) {
      addToReorder([product]);
      return;
    }

    const { isInCart, isAdding, quantity } = getCartState(product.id);
    if (isInCart || isAdding) return;

    setAddingIds((current) => [...current, product.id]);
    try {
      const liveItems = await fetchItemsApi();
      const liveItem = Array.isArray(liveItems)
        ? liveItems.find(
          (item) =>
            (item.itemnmbr || item.ITEMNMBR)?.trim() === product.id,
        )
        : null;

      const finalProduct = liveItem
        ? {
          ...product,
          price: Number(liveItem.qtybsuom ?? liveItem.QTYBSUOM ?? liveItem.avgWeight) || product.price,
          unit: (liveItem.uomschdl || liveItem.UOMSCHDL)?.trim() || product.unit,
        }
        : product;

      addItem(finalProduct, quantity);
    } catch (error) {
      console.warn("Failed to fetch latest item details, adding product:", error);
      addItem(product, quantity);
    } finally {
      setAddingIds((current) => current.filter((id) => id !== product.id));
    }
  }



  useEffect(() => {
      // fetchCatalogItems();
      dispatch(GetItems());
    }, [dispatch]);

  const catalog = useMemo(() => {
    const categories = new Map();

    rawItems.forEach((item) => {
      const categoryName = (item.MainGroup || item.mainGroup)?.trim() || "Other";
      const subcategoryName = (item["Sub-Group"] || item.subGroup || item.SubGroup)?.trim() || "Other";
      const category = categories.get(categoryName) ?? {
        name: categoryName,
        subcategories: new Map(),
      };
      const products = category.subcategories.get(subcategoryName) ?? [];

      const id = (item.ITEMNMBR || item.itemnmbr)?.trim() || "";
      const brand = (item.ppc_Brand || item.brand || item.itmshnam)?.trim() || "";
      const name = (item.ItemName || item.itemName || item.ITEMDESC || item.itemdesc)?.trim() || "";
      const unit = (item.UOMSCHDL || item.uomschdl)?.trim() || "unit";
      const packSize = (item.ppc_PackSize || item.ppc_packSize || item.packSize)?.trim() || "";
      const price = Number(item.QTYBSUOM ?? item.qtybsuom ?? item.avgWeight) || 0;
      const rawImage = item.image ?? item.Image ?? item.IMAGE;
      const resolvedImg = resolveItemImageUrl(rawImage);
      const image = resolvedImg || getCategoryPlaceholderImage(categoryName);

      products.push({
      id, brand, name, sku: id, unit, packSize, price,
  category: categoryName,
  subcategory: subcategoryName,
  image,
  inOrderGuide: Boolean(item.inOrderGuide),
  inQuickOrder: Boolean(item.inQuickOrder),
      });
      
      category.subcategories.set(subcategoryName, products);
      categories.set(categoryName, category);
    });

    return Array.from(categories.values()).map((category) => ({
      name: category.name,
      subcategories: Array.from(category.subcategories, ([name, products]) => ({
        name,
        products,
      })),
    }));
  }, [rawItems]);

  const categoryNames = ["All", ...catalog.map((category) => category.name)];
  const allProducts = useMemo(
    () =>
      catalog.flatMap((category) =>
        category.subcategories.flatMap((subcategory) =>
          subcategory.products.map((product) => ({
            ...product,
            category: category.name,
            subcategory: subcategory.name,
          })),
        ),
      ),
    [catalog],
  );
  const [voiceProducts, setVoiceProducts] = useState([]);
  const [categoryName, setCategoryName] = useState("All");
  const activeCategory =
    categoryName === "All"
      ? null
      : catalog.find((category) => category.name === categoryName);

  const subcategoryNames =
    categoryName === "All"
      ? ["All"]
      : ["All", ...(activeCategory?.subcategories.map((subcategory) => subcategory.name) ?? [])];

  const [subcategoryName, setSubcategoryName] = useState("All");
  const [sortBy, setSortBy] = useState(DEFAULT_SORT);
  const [searchQuery, setSearchQuery] = useState("");
  const [appliedSearchQuery, setAppliedSearchQuery] = useState("");
  const [voiceStatus, setVoiceStatus] = useState("idle");
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [pageSize, setPageSize] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);
  const catalogScrollRef = useRef(null);

  function scrollCatalogToTop() {
    catalogScrollRef.current?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  useEffect(() => {
    const searchDelay = window.setTimeout(() => {
      setAppliedSearchQuery(searchQuery);
      setCurrentPage(1);
    }, 300);

    return () => window.clearTimeout(searchDelay);
  }, [searchQuery]);


  const products = useMemo(() => {
    let filtered = [];
    if (voiceProducts.length > 0) {
      filtered = [...voiceProducts];
    } else if (categoryName === "All") {
      filtered = catalog.flatMap((category) =>
        category.subcategories.flatMap((subcategory) =>
          subcategory.products.map((product) => ({
            ...product,
            category: category.name,
            subcategory: subcategory.name,
          })),
        ),
      );
    } else if (subcategoryName === "All") {
      filtered =
        activeCategory?.subcategories.flatMap((subcategory) =>
          subcategory.products.map((product) => ({
            ...product,
            category: activeCategory.name,
            subcategory: subcategory.name,
          })),
        ) ?? [];
    } else {
      const selectedSubcategory = activeCategory?.subcategories.find(
        (subcategory) => subcategory.name === subcategoryName,
      );

      filtered = selectedSubcategory?.products ?? [];
    }

    const searchTerms = appliedSearchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    if (searchTerms.length > 0 && voiceProducts.length === 0) {
      filtered = filtered.filter((product) => {
        const haystack = getProductSearchText(product);
        return searchTerms.every((term) => haystack.includes(term));
      });
    }

   if (sortBy === "Price Low to High") {
  filtered.sort((a, b) => a.price - b.price);
} else if (sortBy === "Price High to Low") {
  filtered.sort((a, b) => b.price - a.price);
} else if (sortBy === "Name Z-A") {
  filtered.sort((a, b) => b.name.localeCompare(a.name));
} else {
  filtered.sort((a, b) => a.name.localeCompare(b.name));
}

    return filtered;
  }, [
    catalog,
    categoryName,
    subcategoryName,
    sortBy,
    appliedSearchQuery,
    activeCategory,
    voiceProducts,
  ]);

  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = products.length === 0 ? 0 : (safePage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, products.length);
  const visibleProducts = products.slice(startIndex, endIndex);
  const selectedProducts = (reorderMode ? allProducts : visibleProducts).filter((product) => selectedIds.includes(product.id));
  const visiblePages = getVisiblePages(safePage, totalPages);

  function handleCategoryChange(nextCategoryName) {
    setCategoryName(nextCategoryName);
    setSubcategoryName("All");
    setVoiceProducts([]);
    setCurrentPage(1);
  }

  function handleLayoutChange(nextLayout) {
    setLayout(nextLayout);
  }

  function handleSubcategoryChange(nextSubcategoryName) {
    setSubcategoryName(nextSubcategoryName);
    setVoiceProducts([]);
    setCurrentPage(1);
  }

  function handleSortChange(nextSortBy) {
    setSortBy(nextSortBy);
    setCurrentPage(1);
  }

  function handleSearchChange(event) {
    setVoiceProducts([]);
    setVoiceStatus("idle");
    setSearchQuery(event.target.value);
  }

  function handleVoiceStatusChange(nextStatus) {
    if (nextStatus === "listening") {
      setVoiceTranscript("");
    }

    setVoiceStatus(nextStatus);
  }

  function applyVoiceSearch(text) {
    setSearchQuery(text);
    setAppliedSearchQuery(text);
    setVoiceProducts([]);
    setCurrentPage(1);
  }

  function findVoiceProduct(aiResult, transcript) {
    if (aiResult.productId) {
      const targetId = String(aiResult.productId).trim().toLowerCase();
      const match = allProducts.find(
        (product) => String(product.id).trim().toLowerCase() === targetId
      );
      if (match) return match;
    }

    return findProduct(allProducts, aiResult.searchText || transcript);
  }

  function addProductsByNumber(productNumbers, quantity) {
    productNumbers.forEach((number) => {
      const product = visibleProducts[number - 1];

      if (product) {
        addItem(product, quantity);
      }
    });
  }

  function decreaseProductCount(productId, quantity) {
    const cartItem = cartItems.find((item) => item.id === productId);
    const removeCount = Math.min(quantity, cartItem?.quantity || 0);

    for (let index = 0; index < removeCount; index += 1) {
      decrementItem(productId);
    }
  }

  async function handleVoiceAction(aiResult, transcript) {
    if (reorderMode) {
      applyVoiceSearch(aiResult.searchText || transcript);
      return;
    }

    const quantity = Math.max(1, Number(aiResult.quantity) || 1);
    const productNumbers = aiResult.productNumbers || [];
    const product = findVoiceProduct(aiResult, transcript) || findProduct(allProducts, aiResult.searchText || transcript);

    if (aiResult.action === "add") {
      if (product) {
        try {
          const liveItems = await fetchItemsApi();
          const liveItem = Array.isArray(liveItems)
            ? liveItems.find(
              (item) =>
                (item.itemnmbr || item.ITEMNMBR)?.trim() === product.id,
            )
            : null;

          const finalProduct = liveItem
            ? {
              ...product,
              price: Number(liveItem.qtybsuom ?? liveItem.QTYBSUOM ?? liveItem.avgWeight) || product.price,
              unit: (liveItem.uomschdl || liveItem.UOMSCHDL)?.trim() || product.unit,
            }
            : product;

          addItem(finalProduct, quantity);
          toast.success(t("voiceAdded", { quantity, name: finalProduct.name }));
        } catch {
          addItem(product, quantity);
          toast.success(t("voiceAdded", { quantity, name: product.name }));
        }
        return;
      }

      if (productNumbers.length > 0) {
        addProductsByNumber(productNumbers, quantity);
        return;
      }
    }

    if (aiResult.action === "increase" && product) {
      addItem(product, quantity);
      return;
    }

    if (aiResult.action === "decrease" && product) {
      decreaseProductCount(product.id, quantity);
      return;
    }

    if (aiResult.action === "remove" && product) {
      removeItem(product.id);
      return;
    }

    if (aiResult.action === "clear") {
      clearCart();
      return;
    }

    applyVoiceSearch(aiResult.searchText || transcript);
  }

  async function handleVoiceTranscript(transcript) {
    setVoiceTranscript(transcript);

    try {
      const aiResult = await askVoiceAi({
        transcript,
        products: getVisibleProductsForAi(visibleProducts),
      });

      await handleVoiceAction(aiResult, transcript);
    } catch (error) {
      console.error(error);
      alert(error.message || t("voiceFailed"));
    }
  }

  function handleClearAll() {
    setVoiceProducts([]);
    setVoiceStatus("idle");
    setVoiceTranscript("");
    setSearchQuery("");
    setAppliedSearchQuery("");
    setCategoryName("All");
    setSubcategoryName("All");
    setSortBy(DEFAULT_SORT);
    setCurrentPage(1);
  }

  const activeFilterCount =
    (searchQuery.trim() ? 1 : 0) +
    (categoryName !== "All" ? 1 : 0) +
    (subcategoryName !== "All" ? 1 : 0) +
    (sortBy !== DEFAULT_SORT ? 1 : 0);

  function handlePageSizeChange(nextPageSize) {
    setPageSize(nextPageSize);
    setCurrentPage(1);
    scrollCatalogToTop();
  }

  const resultsRange = !itemsLoading && itemsStatus !== "failed" && products.length > 0
    ? t("showingProducts", { start: startIndex + 1, end: endIndex, total: products.length })
    : null;
  const resultsBar = resultsRange || (reorderMode && selectedProducts.length > 0) ? (
    <div className={cn(
      "mb-2 min-h-10 min-w-0 shrink-0 flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs text-muted-foreground sm:text-sm md:mb-3 md:flex md:pr-1",
      selectedProducts.length > 0 ? "flex" : "hidden",
    )}>
      <p aria-live="polite" className="hidden md:block">
        {resultsRange}
      </p>
      {/* {selectedProducts.length > 0 && (
        <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1 md:ml-auto md:w-auto md:justify-end">
          <span role="status" className="whitespace-nowrap font-medium text-foreground">
            {t("selectedCount", { count: selectedProducts.length })}
          </span> */}
          {selectedProducts.length > 0 && (
  <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1 md:ml-auto md:w-auto md:justify-end">
    <span role="status" className="whitespace-nowrap font-medium text-foreground">
      {t("selectedCount", { count: selectedProducts.length })}
    </span>

    {!reorderMode && !targetGroup && (
    <Button
  type="button"
  size="sm"
  disabled={isAddingQuickOrder}
  aria-busy={isAddingQuickOrder}
  className="ml-auto h-9 shrink-0 gap-1.5 whitespace-nowrap rounded-md border-primary px-2.5 text-xs font-semibold hover:bg-primary/90 md:ml-0 md:h-8 md:px-3"
  onClick={() => handleAddToQuickOrder(selectedProducts)}
>
  {isAddingQuickOrder ? <Loader2 className="size-3.5 animate-spin" /> : <Plus className="size-3.5" />}
  Add to Quick Order
</Button>
    )}
          <Button
            type="button"
            size="sm"
            className="ml-auto h-9 shrink-0 gap-1.5 whitespace-nowrap rounded-md border-primary px-2.5 text-xs font-semibold hover:bg-primary/90 md:ml-0 md:h-8 md:px-3"
            onClick={() => {
              if (reorderMode) {
                addToReorder(selectedProducts);
              } else if (targetGroup) {
                handleDirectAdd(selectedProducts);
              } else {
                setOrderGuideProducts(selectedProducts);
                setOrderGuideOpen(true);
              }
            }}
          >
            {reorderMode ? <Plus className="size-3.5" /> : <Star className="size-3.5" />}
            {t(reorderMode ? "addToReorder" : "addToOrderGuide")}
          </Button>
        </div>
      )}
    </div>
  ) : null;

  if (reorderMode && !reorderDraft) {
    return (
      <main className="grid justify-items-center gap-3 p-6 text-center">
        <p role="alert" className="text-sm text-muted-foreground">{t("reorderUnavailable")}</p>
        <Button type="button" variant="outline" onClick={() => router.replace("/catalog/")}>
          {t("backToCatalog")}
        </Button>
      </main>
    );
  }

  return (
    <main className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden p-2 sm:p-3 lg:p-4">
      {reorderDraft && (
        <div className="mb-3 flex shrink-0 items-center justify-between gap-3 rounded-md border border-primary/25 bg-brand-accent px-3 py-2 text-sm">
          <div className="min-w-0">
            <p className="font-semibold">{t("reorderSelection")}</p>
            <p aria-live="polite" className="text-xs text-muted-foreground">{t("reorderItemCount", { count: reorderDraft.items.length })}</p>
          </div>
          <Button type="button" size="sm" onClick={() => router.replace(reorderReturnPath(reorderDraft))}>
            {t("reorderDone")}
          </Button>
        </div>
      )}
      {voiceStatus !== "idle" ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4"
        >
          <div className="grid min-w-64 max-w-sm gap-3 rounded-lg border bg-background px-6 py-5 text-center text-foreground shadow-xl">
            <Loader2 className="mx-auto size-5 animate-spin text-primary" />
            <div className="space-y-1">
              <p className="text-sm font-semibold">
                {voiceStatus === "listening" ? t("listening") : t("justASec")}
              </p>
              {voiceTranscript ? (
                <p className="text-xs font-medium text-muted-foreground">
                 {t("youSaid", { text: voiceTranscript })}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <div className="mb-3 md:hidden">
        <MobileDeliveryInfo />
      </div>

      <CatalogHeading className="mb-2 shrink-0 md:hidden" />

      <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
        <div className="mb-2 flex shrink-0 items-center gap-2 md:hidden">
        <SheetTrigger asChild>
          <Button
            variant="outline"
            className="h-11 min-w-0 flex-1 justify-center rounded-md text-sm font-semibold"
          >
            <SlidersHorizontal className="size-4" />
            {t("showFilters")}
            {activeFilterCount > 0 && (
              <span className="grid size-5 place-items-center rounded-full bg-primary text-[0.65rem] font-bold text-primary-foreground">
                {activeFilterCount}
              </span>
            )}
          </Button>
        </SheetTrigger>
          <CatalogLayoutToggle layout={layout} onChange={handleLayoutChange} />
        </div>
        <SheetContent
          side="top"
          className="max-h-[85svh] overflow-y-auto p-4 md:hidden"
        >
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-lg">
              <Filter aria-hidden="true" className="size-4 shrink-0" />
              {t("catalogFilters")}
            </SheetTitle>
          </SheetHeader>

          <div className=" space-y-4">
            <CatalogFilterControls
              productLayout={layout}
              onLayoutChange={handleLayoutChange}
              layout="mobile"
              searchQuery={searchQuery}
              categoryName={categoryName}
              categoryNames={categoryNames}
              subcategoryName={subcategoryName}
              subcategoryNames={subcategoryNames}
              sortBy={sortBy}
              activeFilterCount={activeFilterCount}
              voiceStatus={voiceStatus}
              onVoiceStatusChange={handleVoiceStatusChange}
              onVoiceTranscript={handleVoiceTranscript}
              onSearchChange={handleSearchChange}
              onCategoryChange={handleCategoryChange}
              onSubcategoryChange={handleSubcategoryChange}
              onSortChange={handleSortChange}
              onClearAll={handleClearAll}
            />
          </div>
        </SheetContent>
      </Sheet>

      <section className="@container/catalog-filters mb-3 hidden min-w-0 shrink-0 rounded-lg border bg-background p-3 shadow-sm md:block lg:p-4">
        <CatalogHeading className="mb-3" />
        <CatalogFilterControls
          productLayout={layout}
          onLayoutChange={handleLayoutChange}
          searchQuery={searchQuery}
          categoryName={categoryName}
          categoryNames={categoryNames}
          subcategoryName={subcategoryName}
          subcategoryNames={subcategoryNames}
          sortBy={sortBy}
          activeFilterCount={activeFilterCount}
          voiceStatus={voiceStatus}
          onVoiceStatusChange={handleVoiceStatusChange}
          onVoiceTranscript={handleVoiceTranscript}
          onSearchChange={handleSearchChange}
          onCategoryChange={handleCategoryChange}
          onSubcategoryChange={handleSubcategoryChange}
          onSortChange={handleSortChange}
          onClearAll={handleClearAll}
        />
      </section>

      {resultsBar}

      <div
        ref={catalogScrollRef}
        className={cn(
          "no-scrollbar min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden pr-1",
          layout === "list" && "lg:overflow-x-auto",
          itemsLoading && "flex items-center justify-center",
        )}
      >
        {itemsLoading ? (
          <LoadingState>{t("loadingProducts")}</LoadingState>
        ) : itemsStatus === "failed" ? (
          <div role="alert" className="grid justify-items-center gap-3 p-6 text-center">
            <p className="text-sm text-muted-foreground">{t("loadFailed")}</p>
<Button variant="outline" onClick={() => dispatch(GetItems())}>{t("tryAgain")}</Button>
          </div>
        ) : (
          <>
            {/* 👇 PASTE THE BANNER HERE */}
            {targetGroup && (
              <div className="mb-3 flex items-center justify-between gap-2 rounded-md border border-sky-500/40 bg-sky-500/10 px-3 py-2 text-xs sm:text-sm">
                <span>Adding items to <b>{targetOrder.name}{!isDefaultTarget && ` / ${targetGroup.name}`}</b>. Click the ★ on a product to add it.</span>
                <Button
                  type="button"
                  size="sm"
                  className="h-8 shrink-0 rounded-md bg-[#15803D] px-5 text-xs font-bold text-white hover:bg-[#166534]"
                  onClick={exitTargetMode}
                >
                  Done
                </Button>
              </div>
            )}
            {products.length === 0 ? (
              <div
                role="status"
                aria-live="polite"
                className="mx-auto grid max-w-md justify-items-center gap-3 px-4 py-16 text-center"
              >
                <div className="icon-badge size-14">
                  <SearchX className="size-7" />
                </div>
                <h2 className="text-base font-semibold text-foreground">
                  {searchQuery.trim()
                    ? `No match found for "${searchQuery.trim()}"`
                    : "No products found"}
                </h2>
                {/* <p className="text-sm text-muted-foreground">
                  We couldn&apos;t find any products matching your search. Try one of these:
                </p>
                <ul className="space-y-1 text-left text-sm text-muted-foreground">
                  <li>• Check the spelling of your keywords</li>
                  <li>• Use fewer or more general words (e.g. &quot;chicken&quot; instead of &quot;chicken breast 5kg&quot;)</li>
                  <li>• Search by item code or brand name</li>
                  <li>• Set Category and Subcategory back to &quot;All&quot;</li>
                </ul>
                <div className="mt-2 flex flex-wrap justify-center gap-2">
                  {searchQuery.trim() ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setVoiceProducts([]);
                        setVoiceStatus("idle");
                        setSearchQuery("");
                        setAppliedSearchQuery("");
                        setCurrentPage(1);
                      }}
                    >
                      Clear search
                    </Button>
                  ) : null}
                  <Button type="button" size="sm" onClick={handleClearAll}>
                    <RotateCcw className="size-3.5" />
                    Clear all filters
                  </Button>
                </div> */}
              </div>
            ) : (
            <>
            {layout === "list" ? (
              <CatalogListView
                products={visibleProducts}
                reorderMode={reorderMode}
                selectedIds={selectedIds}
                onSelect={toggleProductSelection}
                getCartState={getCartState}
                onQuantityChange={handleQuantityChange}
                onQuantitySet={handleQuantitySet}
                onAddToCart={handleAddToCart}
                targetGroup={targetGroup}
                onDirectAdd={targetGroup ? handleDirectAdd : undefined}
                isDirectAdding={isDirectAdding}
                isInQuickOrder={isInQuickOrder}
                onQuickOrder={(product) => handleAddToQuickOrder([product])}
              />
            ) : (
              <section className="grid min-w-0 auto-rows-min grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 min-[1800px]:grid-cols-6">
                {visibleProducts.map((product) => (
                  <CatalogCard
                    key={product.id}
                    product={product}
                    reorderMode={reorderMode}
                    selected={selectedIds.includes(product.id)}
                    onSelect={() => toggleProductSelection(product.id)}
                    {...getCartState(product.id)}
                    onQuantityChange={handleQuantityChange}
                    onQuantitySet={handleQuantitySet}
                    onAddToCart={handleAddToCart}
                    targetGroup={targetGroup}
  onDirectAdd={targetGroup ? handleDirectAdd : undefined}
                    isInQuickOrder={isInQuickOrder(product)}
                    onQuickOrder={(item) => handleAddToQuickOrder([item])}
                  />
                ))}
              </section>
            )}

            <div className="mt-6 flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-3 pb-12 text-xs text-muted-foreground sm:pb-1 sm:text-sm md:pr-20">
          <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
            <Button
              variant="outline"
              size="icon-sm"
              aria-label={t("previousPage")}
              disabled={safePage === 1}
              onClick={() => {
                setCurrentPage((page) => Math.max(1, page - 1));
                scrollCatalogToTop();
              }}
            >
              <ChevronLeft />
            </Button>
            {visiblePages.map((page, index) => {
              const previousPage = visiblePages[index - 1];
              const showGap = previousPage && page - previousPage > 1;

              return (
                <span key={page} className="contents">
                  {showGap ? (
                    <Button
                      variant="outline"
                      size="icon-sm"
                      aria-label={t("skippedPages")}
                      disabled
                    >
                      ...
                    </Button>
                  ) : null}
                  <Button
                    variant={page === safePage ? "default" : "outline"}
                    size="icon-sm"
                    className="w-auto min-w-7 px-1"
                    aria-label={t("pageAria", { page })}
                    aria-current={page === safePage ? "page" : undefined}
                    onClick={() => {
                      setCurrentPage(page);
                      scrollCatalogToTop();
                    }}
                  >
                    {page}
                  </Button>
                </span>
              );
            })}
            <Button
              variant="outline"
              size="icon-sm"
              aria-label={t("nextPage")}
              disabled={safePage === totalPages}
              onClick={() => {
                setCurrentPage((page) => Math.min(totalPages, page + 1));
                scrollCatalogToTop();
              }}
            >
              <ChevronRight />
            </Button>
          </div>

          <div className="flex min-w-0 items-center gap-2">
            <span>{t("show")}</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="h-8 min-w-14 justify-between rounded-md lg:h-9 lg:min-w-16"
                >
                  {pageSize}
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {pageSizeOptions.map((amount) => (
                  <DropdownMenuItem
                    key={amount}
                    onSelect={() => handlePageSizeChange(amount)}
                  >
                    {amount}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <span>{t("perPage")}</span>
          </div>
            </div>
            </>
            )}
          </>
        )}
      </div>

      {resultsRange && (
        <p aria-live="polite" className="-mx-2 -mb-2 shrink-0 border-t bg-background px-2 py-2 text-xs text-muted-foreground max-sm:pr-20 sm:-mx-3 sm:-mb-3 sm:px-3 md:hidden">
          {resultsRange}
        </p>
      )}

      {!reorderMode && (
        <OrderGuidePickerDialog
          products={orderGuideProducts}
          onAddComplete={() => clearProductSelection(orderGuideProducts)}
          quickOrders={quickOrders}
          open={orderGuideOpen}
          onOpenChange={setOrderGuideOpen}
          onAdd={addProductToQuickOrder}
          onRemove={removeProductFromQuickOrder}
        />
      )}
    </main>
  );
}
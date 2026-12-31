// "use client";

// import { useState } from "react";
// import { useTranslations } from "next-intl";
// import { Loader2, Package2, ShoppingCart, Star } from "lucide-react";
// import { useQuickOrders } from "@/app/context/app-context";
// import { resolveItemImageUrl } from "@/lib/api/itemsApi";
// import { getCategoryPlaceholderImage } from "@/lib/category-placeholder-images";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
// import { OrderGuidePickerDialog, isProductInGroup } from "./OrderGuidePickerDialog";

// export function ProductImage({ product, compact = false }) {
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
//     <div className={compact ? "relative size-14 shrink-0 overflow-hidden rounded-md bg-muted" : "relative aspect-[1.25] overflow-hidden bg-muted sm:aspect-[1.35] xl:aspect-[1.45]"}>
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

// export function CatalogCard({ product, selected, onSelect, quantity, isInCart, isAdding, onQuantityChange, onAddToCart }) {
//   const t = useTranslations("catalog");
//   const { quickOrders, addProductToQuickOrder, removeProductFromQuickOrder } = useQuickOrders();
//   const [orderGuideOpen, setOrderGuideOpen] = useState(false);
//   const isInOrderGuide = quickOrders.some((order) =>
//     order.groups.some((group) => isProductInGroup(group, product.id)),
//   );

//   return (
//     <article className="min-w-0 overflow-hidden rounded-md border bg-card text-card-foreground shadow-sm">
//       <div className="relative">
//         <input
//           type="checkbox"
//           aria-label={`Select ${product.name}`}
//           checked={selected}
//           onChange={onSelect}
//           className="absolute left-2 top-2 z-10 size-4 cursor-pointer accent-primary"
//         />
//         <div className="block">
//           <ProductImage product={product} />
//         </div>

//         <TooltipProvider>
//           <Tooltip>
//             <TooltipTrigger asChild>
//               <Button
//                 variant="outline"
//                 size="icon-sm"
//                 aria-label={`Order Guide ${product.name}`}
//                 className={cn(
//                   "absolute right-1.5 top-1.5 rounded-full border bg-card text-muted-foreground shadow-md hover:text-primary dark:border-border dark:bg-card hover:dark:bg-card/60 sm:right-2 sm:top-2",
//                   isInOrderGuide && "border-sky-500 bg-sky-500 text-white hover:bg-sky-500 hover:text-white dark:border-sky-400 dark:bg-sky-500 dark:text-white dark:hover:bg-sky-500 dark:hover:text-white",
//                 )}
//                 onClick={() => setOrderGuideOpen(true)}
//               >
//                 <Star className={cn("h-4 w-4", isInOrderGuide && "fill-current")} />
//               </Button>
//             </TooltipTrigger>

//             <TooltipContent>
//               <p>{t("addToOrderGuide")}</p>
//             </TooltipContent>
//           </Tooltip>
//         </TooltipProvider>
//       </div>

//       <div className="space-y-2 p-2 lg:space-y-3 lg:p-3">
//         <div className="min-w-0 space-y-1">
//           <p className="block truncate text-xs text-muted-foreground uppercase font-bold lg:text-sm">
//             {product.brand}
//           </p>
//           <p className="block truncate text-xs font-bold lg:text-sm">
//             {product.name}
//           </p>
//           <p className="truncate text-[0.68rem] font-semibold text-muted-foreground lg:text-xs">
//             {product.category}
//           </p>
//           <div className="grid gap-0.5 text-[0.62rem] font-medium text-muted-foreground lg:text-[0.7rem]">
//             <span className="truncate">{t("packSize", { unit: product.unit })}</span>
//           </div>
//         </div>

//         <p className="text-sm font-bold lg:text-base">
//           {`${Number(product.price).toFixed(2)} / ${product.unit}`}
//         </p>

//         <div className="grid gap-1.5 grid-cols-[3.8rem_1fr] lg:grid-cols-[4.25rem_1fr]">
//           <div className="grid h-8 grid-cols-3 overflow-hidden rounded-md border bg-background">
//             <Button
//               variant="ghost"
//               size="icon-sm"
//               aria-label={`Decrease ${product.name} quantity`}
//               disabled={isAdding || (!isInCart && quantity === 1)}
//               className="h-full w-full min-w-0 rounded-none bg-background p-0 text-foreground hover:bg-muted"
//               onClick={() => onQuantityChange(product.id, -1)}
//             >
//               <span className="grid size-full place-items-center">-</span>
//             </Button>
//             <Input
//               value={quantity}
//               readOnly
//               aria-label={`${product.name} quantity`}
//               className="h-full min-w-0 rounded-none border-0 bg-muted/50 px-0 text-center text-xs font-normal text-foreground shadow-none dark:bg-muted/50 focus-visible:ring-0"
//             />
//             <Button
//               variant="ghost"
//               size="icon-sm"
//               aria-label={`Increase ${product.name} quantity`}
//               disabled={isAdding}
//               className="h-full w-full min-w-0 rounded-none bg-background p-0 text-foreground hover:bg-muted"
//               onClick={() => onQuantityChange(product.id, 1)}
//             >
//               <span className="grid size-full place-items-center">+</span>
//             </Button>
//           </div>

//           <Button
//             variant={isInCart ? "secondary" : "default"}
//             disabled={isAdding || isInCart}
//             className="h-8 min-w-0 rounded-md px-2 text-[0.68rem] font-bold lg:text-xs"
//             onClick={() => onAddToCart(product)}
//           >
//             {isAdding ? (
//               <Loader2 className="size-3.5 animate-spin" />
//             ) : (
//               <ShoppingCart />
//             )}
//             <span className="truncate">
//               {isInCart
//                 ? t("addedToCart")
//                 : isAdding
//                   ? "Adding..."
//                   : t("addToCart")}
//             </span>
//           </Button>
//         </div>
//       </div>

//       <OrderGuidePickerDialog
//         product={product}
//         quickOrders={quickOrders}
//         open={orderGuideOpen}
//         onOpenChange={setOrderGuideOpen}
//         onAdd={addProductToQuickOrder}
//         onRemove={removeProductFromQuickOrder}
//       />
//     </article>
//   );
// }

//old by 08-12-2026
"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Loader2, Package2, Plus, ShoppingCart, Star } from "lucide-react";
import { useQuickOrders } from "@/app/context/app-context";
import ItemProductImage from "@/components/product-image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { QuantityInput } from "../Catalog/Quantityinput";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { OrderGuidePickerDialog } from "./OrderGuidePickerDialog";
import { isProductInGroup, isProductInOrderGuide } from "@/lib/order-guide-membership";
import { ProductDetailsLink } from "./ProductDetailsLink";
import { QuickOrderButton } from "./QuickOrderButton";
import { can } from "@/lib/permissions";

// false until the role is read, so the price never flashes for employees
export function useCanViewPrice() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    setAllowed(can(localStorage.getItem("roles"), "catalog.price"));
  }, []);
  return allowed;
}

function preventTooltipForVisibleName(event) {
  const { clientWidth, scrollWidth } = event.currentTarget;
  if (scrollWidth <= clientWidth) event.preventDefault();
}

export function ProductImage({ product, compact = false }) {
  return (
    <div className={compact ? "relative size-20 shrink-0 overflow-hidden rounded-md bg-muted lg:size-14" : "relative aspect-square overflow-hidden bg-muted sm:aspect-[1.35] xl:aspect-[1.45]"}>
      <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,var(--muted),var(--background))]">
        <span aria-hidden="true" className="icon-badge size-12">
          <Package2 className="size-7" />
        </span>
      </div>
      <ItemProductImage
        item={product}
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  );
}

export function CatalogCard({ product, selected, onSelect, quantity, isInCart, isAdding,
  onQuantityChange, onQuantitySet, onAddToCart, targetGroup, onDirectAdd, isDirectAdding,
  reorderMode, isInReorder, isInQuickOrder, onQuickOrder }) {
  const t = useTranslations("catalog");
  const canViewPrice = useCanViewPrice();
  const isTargetMode = Boolean(targetGroup && onDirectAdd);
  const actionLabel = isInReorder ? "addedShort" : reorderMode ? "addToReorder" : isInCart ? "addedToCart" : "addToCart";
  const { quickOrders, addProductToQuickOrder, removeProductFromQuickOrder } = useQuickOrders();
  const [orderGuideOpen, setOrderGuideOpen] = useState(false);
  // const isInOrderGuide = quickOrders.some((order) =>
  //   order.groups.some((group) => isProductInGroup(group, product.id)),
  // );
  const isInOrderGuide = targetGroup
    ? isProductInGroup(targetGroup, product.id)
    : quickOrders.some((order) => isProductInOrderGuide(order, product.id));

  return (
    <article className="min-w-0 overflow-hidden rounded-md border bg-card text-card-foreground shadow-sm">
      <div className="relative">
        <input
          type="checkbox"
          aria-label={`Select ${product.name}`}
          checked={selected}
          disabled={isInReorder}
          onChange={onSelect}
          className="absolute left-2 top-2 z-10 size-4 cursor-pointer accent-primary"
        />
        <ProductImage product={product} />

        {!reorderMode && <div className="absolute right-1.5 top-1.5 flex items-center gap-4 sm:right-2 sm:top-2">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon-sm"
                aria-label={`Order Guide ${product.name}`}
                className={cn(
                  "rounded-full border bg-card text-muted-foreground shadow-md hover:text-primary dark:border-border dark:bg-card hover:dark:bg-card/60",
                  isInOrderGuide && "border-sky-500 bg-sky-500 text-white hover:bg-sky-500 hover:text-white dark:border-sky-400 dark:bg-sky-500 dark:text-white dark:hover:bg-sky-500 dark:hover:text-white",
                )}
                // onClick={() => setOrderGuideOpen(true)}
                onClick={() => (onDirectAdd ? onDirectAdd([product]) : setOrderGuideOpen(true))}
              >
                <Star className={cn("h-4 w-4", isInOrderGuide && "fill-current")} />
              </Button>
            </TooltipTrigger>

            <TooltipContent>
              <p>{t("addToOrderGuide")}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <QuickOrderButton
          productName={product.name}
          active={isInQuickOrder}
          onClick={() => onQuickOrder(product)}
        />
        </div>}
      </div>

      <div className="space-y-2 p-2 lg:space-y-3 lg:p-3">
        <div className="min-w-0 space-y-1">
          <p className="block truncate text-xs text-muted-foreground uppercase font-bold lg:text-sm">
            {product.brand}
          </p>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild onPointerMove={preventTooltipForVisibleName} onFocus={preventTooltipForVisibleName}>
                <ProductDetailsLink productId={reorderMode ? null : product.id} className={cn("block truncate text-xs font-bold lg:text-sm", !reorderMode && "hover:text-primary")}>
                  {product.name}
                </ProductDetailsLink>
              </TooltipTrigger>
              <TooltipContent sideOffset={4} className="wrap-anywhere">
                {product.name}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <p className="truncate text-[0.68rem] font-semibold text-muted-foreground lg:text-xs">
            {product.category}
          </p>
          <div className="grid gap-0.5 text-[0.62rem] font-medium text-muted-foreground lg:text-[0.7rem]">
            <span className="truncate">{t("packSize", { unit: product.packSize  })}</span>
          </div>
        </div>

        {canViewPrice && (
          <p className="text-sm font-bold lg:text-base">
            {`$${Number(product.price).toFixed(2)} `}
          </p>
        )}
{/* 
        <div className="grid gap-1.5 grid-cols-[3.8rem_1fr] lg:grid-cols-[4.25rem_1fr]">
          <div className="grid h-8 grid-cols-3 overflow-hidden rounded-md border bg-background">
            */}
            <div className={cn("grid gap-1.5", !isTargetMode && "grid-cols-[3.8rem_1fr] lg:grid-cols-[4.25rem_1fr]")}>
  {!isTargetMode && (
    <div className="grid h-8 grid-cols-3 overflow-hidden rounded-md border bg-background">

            <Button 
              variant="ghost"
              size="icon-sm"
              aria-label={`Decrease ${product.name} quantity`}
              disabled={isAdding || isInReorder || (!isInCart && quantity === 1)}
              className="h-full w-full min-w-0 rounded-none bg-background p-0 text-foreground hover:bg-muted"
              onClick={() => onQuantityChange(product.id, -1)}
            >
              <span className="grid size-full place-items-center">-</span>
            </Button>
            <QuantityInput
              value={quantity}
              disabled={isAdding || isInReorder}
              label={`${product.name} quantity`}
              onCommit={(next) => onQuantitySet(product.id, next)}
              className="rounded-none shadow-none dark:bg-muted/50"
            />
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Increase ${product.name} quantity`}
              disabled={isAdding || isInReorder}
              className="h-full w-full min-w-0 rounded-none bg-background p-0 text-foreground hover:bg-muted"
              onClick={() => onQuantityChange(product.id, 1)}
            >
              <span className="grid size-full place-items-center">+</span>
            </Button>
          </div>
  )}
{isTargetMode ? (
  <Button
    variant={isInOrderGuide ? "secondary" : "default"}
    disabled={isDirectAdding || isInOrderGuide}
    aria-label={t("addToOrderGuide")}
    aria-busy={isDirectAdding}
    className="h-8 min-w-0 gap-1 rounded-md px-1 text-[0.62rem] font-bold leading-tight lg:px-2 lg:text-xs"
    onClick={() => onDirectAdd([product])}
  >
    {isDirectAdding ? (
      <Loader2 className="size-3.5 animate-spin" />
    ) : isInOrderGuide ? (
      <Check className="size-3.5" />
    ) : (
      <Star className="size-3.5" />
    )}
    <span className="truncate">{isInOrderGuide ? t("addedShort") : t("addToOrderGuide")}</span>
  </Button>
) : (
          <Button
            variant={isInCart || isInReorder ? "secondary" : "default"}
            disabled={isAdding || isInCart || isInReorder}
            aria-label={t(actionLabel)}
            aria-busy={isAdding}
            className="h-8 min-w-0 gap-1 rounded-md px-1 text-[0.68rem] font-bold leading-tight lg:px-2 lg:text-xs"
            onClick={() => onAddToCart(product)}
          >
            {isAdding ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : isInReorder ? (
              <Check className="size-3.5" />
            ) : reorderMode ? (
              <Plus className="size-3.5" />
            ) : (
              <ShoppingCart className={cn("size-3.5", isInCart && "hidden lg:block")} />
            )}
            <span className="lg:hidden">{t(isInCart || isInReorder ? "addedShort" : "addShort")}</span>
            <span className="hidden lg:inline">{t(actionLabel)}</span>
          </Button>
          )}
        </div>
      </div>

      {!reorderMode && (
        <OrderGuidePickerDialog
          product={product}
          quickOrders={quickOrders}
          open={orderGuideOpen}
          onOpenChange={setOrderGuideOpen}
          onAdd={addProductToQuickOrder}
          onRemove={removeProductFromQuickOrder}
        />
      )}
    </article>
  );
}
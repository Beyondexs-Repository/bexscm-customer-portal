// "use client";

// import { useTranslations } from "next-intl";
// import { Loader2, ShoppingCart } from "lucide-react";
// import { ProductImage } from "./CatalogCard";

// const buttonClass =
//   "inline-flex h-8 shrink-0 whitespace-nowrap items-center justify-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";


// export function CatalogListView({ products, selectedIds, onSelect, getCartState, onQuantityChange, onAddToCart }) {
//   const t = useTranslations("catalog");
//   return (
//     <section aria-label="Catalog list" className="min-w-0">
//       <div className="lg:overflow-x-auto lg:rounded-lg lg:border">
//         <table className="block w-full text-left text-sm lg:table lg:min-w-[880px]">
//           <thead className="hidden border-b bg-muted/50 text-xs text-muted-foreground lg:table-header-group">
//             <tr>
//               <th scope="col" className="w-10 px-3 py-3">
//                 <span className="sr-only">Select product</span>
//               </th>
//               <th scope="col" className="px-3 py-3 font-medium">
//                 Products
//               </th>
//               <th scope="col" className="px-3 py-3 font-medium">
//                 Category
//               </th>
//               <th scope="col" className="px-3 py-3 font-medium">
//                 Pack Size
//               </th>
//               <th scope="col" className="px-3 py-3 font-medium">
//                 Price
//               </th>
//               <th scope="col" className="w-56 px-3 py-3 font-medium">
//                 Quantity &amp; Order
//               </th>
//             </tr>
//           </thead>
//           <tbody className="grid gap-2 lg:table-row-group lg:divide-y">
//             {products.map((product) => {
//               const selected = selectedIds.includes(product.id);
//               const { quantity, isInCart, isAdding } = getCartState(product.id);
//               return (
//                 <tr
//                   key={product.id}
//                   className={`relative grid min-w-0 grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2 rounded-lg border p-2.5 sm:gap-x-3 lg:table-row lg:rounded-none lg:border-0 lg:p-0 ${selected ? "border-primary/50 bg-primary/5" : "bg-card hover:bg-muted/30"}`}
//                 >
//                   <td className="self-start pt-1 lg:px-3 lg:py-3">
//                     <input
//                       type="checkbox"
//                       aria-label={`Select ${product.name}`}
//                       checked={selected}
//                       className="size-4 cursor-pointer accent-primary"
//                       onChange={() => onSelect(product.id)}
//                     />
//                   </td>
//                   <td className="min-w-0 lg:px-3 lg:py-3">
//                     <div className="flex items-start gap-3 lg:items-center">
//                       <ProductImage product={product} compact />
//                       <div className="min-w-0 flex-1">
//                         <div className="flex min-w-0 items-start justify-between gap-2">
//                           <p className="min-w-0 flex-1 break-words text-xs font-semibold lg:truncate lg:text-sm">{product.name}</p>
//                           <p className="shrink-0 whitespace-nowrap text-sm font-bold lg:hidden">${product.price.toFixed(2)}</p>
//                         </div>
//                         <span className="mt-1 inline-block rounded bg-secondary px-1.5 text-[10px] text-secondary-foreground lg:hidden">{product.category}</span>
//                         <p className="mt-1 text-xs text-muted-foreground">
//                           Item code: {product.id}
//                         </p>
//                         <p className="mt-1 text-xs text-muted-foreground lg:hidden">{t("packSize", { unit: product.unit })}</p>
//                       </div>
//                     </div>
//                   </td>
//                   <td className="hidden px-3 py-3 text-muted-foreground lg:table-cell">
//                     {product.category}
//                   </td>
//                   <td className="hidden whitespace-nowrap px-3 py-3 text-muted-foreground lg:table-cell">
//                     {t("packSize", { unit: product.unit })}
//                   </td>
//                   <td className="hidden px-3 py-3 font-semibold lg:table-cell">
//                     ${product.price.toFixed(2)}
//                   </td>
//                   <td className="col-start-2 min-w-0 pt-2 pl-[68px] lg:px-3 lg:py-3">
//                     <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center gap-2 lg:flex">
//                       <div className="grid h-8 min-w-0 grid-cols-3 overflow-hidden rounded-md border bg-background text-foreground lg:w-20 lg:shrink-0">
//                         <button
//                           type="button"
//                           className="grid h-full min-w-0 place-items-center bg-background p-0 text-foreground hover:bg-muted disabled:opacity-40"
//                           aria-label={`Decrease ${product.name} quantity`}
//                           disabled={isAdding || (!isInCart && quantity === 1)}
//                           onClick={() => onQuantityChange(product.id, -1)}
//                         >
//                           −
//                         </button>
//                         <output
//                           aria-label={`${product.name} quantity`}
//                           className="grid h-full min-w-0 place-items-center bg-muted/50 text-center text-xs text-foreground"
//                         >
//                           {quantity}
//                         </output>
//                         <button
//                           type="button"
//                           className="grid h-full min-w-0 place-items-center bg-background p-0 text-foreground hover:bg-muted"
//                           aria-label={`Increase ${product.name} quantity`}
//                           disabled={isAdding}
//                           onClick={() => onQuantityChange(product.id, 1)}
//                         >
//                           +
//                         </button>
//                       </div>
//                       <button
//                         type="button"
//                         aria-label={
//                           isInCart
//                             ? `${product.name} added to cart`
//                             : `Add ${product.name} to cart`
//                         }
//                         disabled={isAdding || isInCart}
//                         className={`${buttonClass} min-w-0 max-lg:gap-1 max-lg:px-1 max-lg:text-[10px] lg:min-w-28 ${isInCart ? "bg-secondary text-secondary-foreground" : "border-primary bg-primary text-primary-foreground hover:bg-primary/90"}`}
//                         onClick={() => onAddToCart(product)}
//                       >
//                         {isAdding ? <Loader2 className="size-3.5 animate-spin" /> : <ShoppingCart className="size-3.5" />}
//                         {isInCart ? t("addedToCart") : isAdding ? "Adding..." : t("addToCart")}
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     </section>
//   );
// }

//old by 08-12-2026
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Loader2, Plus, ShoppingCart, Star } from "lucide-react";
import { useQuickOrders } from "@/app/context/app-context";
import { isProductInGroup, isProductInOrderGuide } from "@/lib/order-guide-membership";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { OrderGuidePickerDialog } from "./OrderGuidePickerDialog";
import { ProductImage, useCanViewPrice } from "./CatalogCard";
import { QuantityInput } from "../Catalog/Quantityinput";
import { ProductDetailsLink } from "./ProductDetailsLink";
import { QuickOrderButton } from "./QuickOrderButton";

const buttonClass =
  "inline-flex h-8 shrink-0 whitespace-nowrap items-center justify-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";


// export function CatalogListView({ products, selectedIds, onSelect, getCartState, onQuantityChange, onQuantitySet, onAddToCart, reorderMode }) {
//   const t = useTranslations("catalog");
export function CatalogListView({ products, selectedIds, onSelect, getCartState, onQuantityChange,
  onQuantitySet, onAddToCart, reorderMode, targetGroup, onDirectAdd, isDirectAdding,
  isInQuickOrder, onQuickOrder }) {
  const t = useTranslations("catalog");
  const canViewPrice = useCanViewPrice();
  const isTargetMode = Boolean(targetGroup && onDirectAdd);
  const { quickOrders, addProductToQuickOrder, removeProductFromQuickOrder } = useQuickOrders();
  const [guideProduct, setGuideProduct] = useState(null); // product shown in the order guide dialog
  return (
    <section aria-label="Catalog list" className="min-w-0">
      <div className="lg:relative lg:isolate lg:min-w-[880px] lg:overflow-clip lg:rounded-lg lg:after:pointer-events-none lg:after:absolute lg:after:inset-0 lg:after:z-[1] lg:after:rounded-lg lg:after:border-x lg:after:border-b lg:after:border-border">
        <table className="block w-full text-left text-sm lg:table">
          <thead className="hidden bg-background text-xs text-muted-foreground after:pointer-events-none after:absolute after:inset-0 after:rounded-t-lg after:border after:border-border lg:sticky lg:top-0 lg:z-10 lg:table-header-group lg:shadow-[0_-2px_0_var(--background)]">
            <tr className="bg-muted/50 lg:[clip-path:inset(0_round_var(--radius)_var(--radius)_0_0)]">
              <th scope="col" className="px-3 py-3 font-medium">
                Products
              </th>
              {!reorderMode && (
                <th scope="col" className="w-36 px-3 py-3 text-center font-medium">
                  Actions
                </th>
              )}
              <th scope="col" className="px-3 py-3 font-medium">
                Category
              </th>
              <th scope="col" className="px-3 py-3 font-medium">
                Pack Size
              </th>
              {canViewPrice && (
                <th scope="col" className="px-3 py-3 font-medium">
                  Price
                </th>
              )}
              <th scope="col" className="w-56 px-3 py-3 font-medium">
                Quantity &amp; Order
              </th>
            </tr>
          </thead>
          <tbody className="grid gap-2 lg:table-row-group lg:divide-y">
            {products.map((product) => {
              const selected = selectedIds.includes(product.id);
              const { quantity, isInCart, isAdding, isInReorder } = getCartState(product.id);
              const actionLabel = isInReorder ? "addedShort" : reorderMode ? "addToReorder" : isInCart ? "addedToCart" : "addToCart";
              const ActionIcon = isInReorder ? Check : reorderMode ? Plus : ShoppingCart;
              const inGuide = isTargetMode && isProductInGroup(targetGroup, product.id);
              const isStarred = targetGroup
                ? inGuide
                : quickOrders.some((order) => isProductInOrderGuide(order, product.id));
              return (
                <tr
                  key={product.id}
                  className={`relative grid min-w-0 grid-cols-[5rem_minmax(0,1fr)] gap-x-3 rounded-lg border p-2.5 lg:table-row lg:rounded-none lg:border-0 lg:p-0 ${selected ? "border-primary/50 bg-primary/5" : "bg-card hover:bg-muted/30"}`}
                >
                  <td className="col-span-full min-w-0 lg:px-3 lg:py-3">
                    <div className="flex items-start gap-3 lg:items-center">
                      <div className="relative shrink-0">
                        <ProductImage product={product} compact />
                        <input
                          type="checkbox"
                          aria-label={`Select ${product.name}`}
                          checked={selected}
                          disabled={isInReorder}
                          className="absolute left-1.5 top-1.5 z-10 size-4 cursor-pointer accent-primary"
                          onChange={() => onSelect(product.id)}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex min-w-0 items-start justify-between gap-2">
                          <div className="flex min-w-0 flex-1 items-center gap-2">
                            <ProductDetailsLink productId={reorderMode ? null : product.id} className="min-w-0 break-words text-[13px] leading-4 font-semibold hover:text-primary lg:truncate lg:text-sm lg:leading-5">
                              {product.name}
                            </ProductDetailsLink>
                          </div>
                          {canViewPrice && <p className="shrink-0 whitespace-nowrap text-sm font-bold lg:hidden">${product.price.toFixed(2)}</p>}
                        </div>
                        <span className="mt-1 inline-block rounded bg-secondary px-1.5 text-[10px] text-secondary-foreground lg:hidden">{product.category}</span>
                        <p className="mt-1 text-[11px] text-muted-foreground lg:text-xs">
                          Item code: {product.id}
                        </p>
                        <p className="mt-1 text-[11px] text-muted-foreground lg:hidden">{t("packSize", { unit: product.unit })}</p>
                      </div>
                    </div>
                  </td>
                  {!reorderMode && (
                    <td className="self-center pt-2 align-middle lg:w-36 lg:px-3 lg:py-3">
                      <div className="flex items-center justify-center gap-4 lg:gap-3">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                type="button"
                                variant="outline"
                                size="icon-sm"
                                aria-label={`Order Guide ${product.name}`}
                                className={cn(
                                  "rounded-full border bg-card text-muted-foreground shadow-md hover:text-primary dark:border-border dark:bg-card hover:dark:bg-card/60",
                                  isStarred && "border-sky-500 bg-sky-500 text-white hover:bg-sky-500 hover:text-white dark:border-sky-400 dark:bg-sky-500 dark:text-white dark:hover:bg-sky-500 dark:hover:text-white",
                                )}
                                onClick={() => (onDirectAdd ? onDirectAdd([product]) : setGuideProduct(product))}
                              >
                                <Star className={cn("h-4 w-4", isStarred && "fill-current")} />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{t("addToOrderGuide")}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <QuickOrderButton
                          productName={product.name}
                          active={isInQuickOrder(product)}
                          onClick={() => onQuickOrder(product)}
                        />
                      </div>
                    </td>
                  )}
                  <td className="hidden px-3 py-3 text-muted-foreground lg:table-cell">
                    {product.category}
                  </td>
                  <td className="hidden whitespace-nowrap px-3 py-3 text-muted-foreground lg:table-cell">
                    {t("packSize", { unit: product.packSize  })}
                  </td>
                  {canViewPrice && (
                    <td className="hidden px-3 py-3 font-semibold lg:table-cell">
                      ${product.price.toFixed(2)}
                    </td>
                  )}
                  <td className="col-start-2 min-w-0 pt-2 lg:px-3 lg:py-3">
                    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center gap-2 lg:flex">
                      <div className="grid h-8 min-w-0 grid-cols-3 overflow-hidden rounded-md border bg-background text-foreground lg:w-20 lg:shrink-0">
                        <button
                          type="button"
                          className="grid h-full min-w-0 place-items-center bg-background p-0 text-foreground hover:bg-muted disabled:opacity-40"
                          aria-label={`Decrease ${product.name} quantity`}
                          disabled={isAdding || isInReorder || (!isInCart && quantity === 1)}
                          onClick={() => onQuantityChange(product.id, -1)}
                        >
                          −
                        </button>
                        <QuantityInput
                          value={quantity}
                          disabled={isAdding || isInReorder}
                          label={`${product.name} quantity`}
                          onCommit={(next) => onQuantitySet(product.id, next)}
                        />
                        <button
                          type="button"
                          className="grid h-full min-w-0 place-items-center bg-background p-0 text-foreground hover:bg-muted"
                          aria-label={`Increase ${product.name} quantity`}
                          disabled={isAdding || isInReorder}
                          onClick={() => onQuantityChange(product.id, 1)}
                        >
                          +
                        </button>
                      </div>
                      {isTargetMode ? (
  <button
    type="button"
    aria-label={inGuide ? `${product.name} is in the order guide` : `Add ${product.name} to order guide`}
    disabled={isDirectAdding || inGuide}
    aria-busy={isDirectAdding}
    className={`${buttonClass} min-w-0 max-lg:gap-1 max-lg:px-1 max-lg:text-[10px] max-lg:leading-tight max-lg:whitespace-normal lg:min-w-28 ${inGuide ? "bg-secondary text-secondary-foreground" : "border-primary bg-primary text-primary-foreground hover:bg-primary/90"}`}
    onClick={() => onDirectAdd([product])}
  >
    {isDirectAdding ? (
      <Loader2 className="size-3.5 shrink-0 animate-spin" />
    ) : inGuide ? (
      <Check className="size-3.5 shrink-0" />
    ) : (
      <Star className="size-3.5 shrink-0" />
    )}
    <span>{inGuide ? t("addedShort") : t("addToOrderGuide")}</span>
  </button>
) : (
                      <button
                        type="button"
                        aria-label={
                          reorderMode ? t(actionLabel) : isInCart
                            ? `${product.name} added to cart`
                            : `Add ${product.name} to cart`
                        }
                        disabled={isAdding || isInCart || isInReorder}
                        aria-busy={isAdding}
                        className={`${buttonClass} min-w-0 max-lg:gap-1 max-lg:px-1 max-lg:text-[10px] max-lg:leading-tight max-lg:whitespace-normal lg:min-w-28 ${isInCart || isInReorder ? "bg-secondary text-secondary-foreground" : "border-primary bg-primary text-primary-foreground hover:bg-primary/90"}`}
                        onClick={() => onAddToCart(product)}
                      >
                        {isAdding ? <Loader2 className="size-3.5 shrink-0 animate-spin" /> : <ActionIcon className="size-3.5 shrink-0" />}
                        <span>{t(actionLabel)}</span>
                      </button>
)}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {guideProduct && (
        <OrderGuidePickerDialog
          product={guideProduct}
          quickOrders={quickOrders}
          open
          onOpenChange={(open) => {
            if (!open) setGuideProduct(null);
          }}
          onAdd={addProductToQuickOrder}
          onRemove={removeProductFromQuickOrder}
        />
      )}
    </section>
  );
}

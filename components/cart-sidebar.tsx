// "use client"

// import { useState } from "react"
// import { Label } from "@/components/ui/label"

// import { useTranslations } from "next-intl"
// import { Tabs } from "radix-ui"
// import { ChevronDownIcon, Loader2, LockIcon, UsersIcon, MinusIcon, MoreVertical, PlusIcon, ShoppingBagIcon, ShoppingCartIcon, Trash2Icon } from "lucide-react"

// import { Button } from "@/components/ui/button"
// import { LoadingState } from "@/components/ui/loading-state"
// import { Badge } from "@/components/ui/badge"
// import { Input } from "@/components/ui/input"
// import {
//   DropdownMenu,
//   DropdownMenuCheckboxItem,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuRadioGroup,
//   DropdownMenuRadioItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import {
//   Sheet,
//   SheetContent,
//   SheetFooter,
//   SheetHeader,
//   SheetTitle,
// } from "@/components/ui/sheet"
// import ProductImage from "@/components/product-image"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"

// const checkoutFieldPanelClassName =
//   "col-start-1 row-start-1 min-w-0 space-y-1.5 data-[state=inactive]:invisible"

// export type NewCartPayload = {
//   name: string
//   visibility: "Public" | "Private"
//   fulfillmentDate: string
// }

// const MAX_NAME_LENGTH = 36

// function CartQuantityInput({
//   value,
//   label,
//   onCommit,
// }: {
//   value: number
//   label: string
//   onCommit: (next: number) => void
// }) {
//   const [draft, setDraft] = useState<string | null>(null)

//   function commit() {
//     if (draft === null) return
//     const parsed = parseInt(draft, 10)
//     setDraft(null)
//     if (!Number.isFinite(parsed)) return
//     const next = Math.min(9999, Math.max(1, parsed))
//     if (next !== value) onCommit(next)
//   }

//   return (
//     <input
//       type="text"
//       inputMode="numeric"
//       pattern="[0-9]*"
//       autoComplete="off"
//       aria-label={label}
//       value={draft ?? String(value)}
//       onFocus={(e) => e.target.select()}
//       onChange={(e) => setDraft(e.target.value.replace(/\D/g, "").slice(0, 4))}
//       onBlur={commit}
//       onKeyDown={(e) => {
//         if (e.key === "Enter") {
//           e.preventDefault()
//           e.currentTarget.blur()
//         } else if (e.key === "Escape") {
//           setDraft(null)
//           e.currentTarget.blur()
//         }
//       }}
//       className="h-full w-full min-w-0 bg-transparent px-0 text-center text-xs font-semibold outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
//     />
//   )
// }
// export function CartSidebar({
//   open,
//   onOpenChange,
//   itemCount,
//   total,
//   items = [],
//   isLoading = false,
//   error = null,
//   onRetry,
//   isCheckingOut = false,
//   onIncrement,
//   onDecrement,
//   onRemove,
//   onCheckout,
//   deliveryDate,
//   onDeliveryDateChange,
//   poNumber,
//   onPoNumberChange,
//   promoCode,
//   onPromoCodeChange,
//   notes,
//   onNotesChange,
//   cartGroups = [],
//   cartGroupsLoading = false,
//   selectedCartGroupID,
//   onSelectCartGroup,
//   onCreate,
//   isCreating = false,
//   onQuantityChange,
// }: {
//   open: boolean
//   onOpenChange: (open: boolean) => void
//   onCreate?: (data: NewCartPayload) => Promise<boolean | void>
//   isCreating?: boolean
//   itemCount: number
//   total: string
//   items?: {
//     id: string
//     name: string
//     qtybsuom: number
//     quantity: number
//     itemNumber: string
//     unit: string
//     image?: string
//     category?: string
//     subcategory?: string

//   }[]
//   isLoading?: boolean
//   error?: string | null
//   onRetry?: () => void
//   isCheckingOut?: boolean
//   onIncrement?: (id: string) => void
//   onDecrement?: (id: string) => void
//   onRemove?: (id: string) => void
//   onCheckout?: () => void
//   deliveryDate?: string
//   onDeliveryDateChange?: (value: string) => void
//   poNumber?: string
//   onPoNumberChange?: (value: string) => void
//   promoCode?: string
//   onPromoCodeChange?: (value: string) => void
//   notes?: string
//   onNotesChange?: (value: string) => void

//   cartGroups?: {
//     cartGroupID: number | string
//     name: string
//     isDefault?: boolean
//     visibility?: string
//     itemCount?: number
//     unitsCount?: number
//     estimatedTotal?: number
//   }[]
//   cartGroupsLoading?: boolean
//   selectedCartGroupID?: number | string | null
//   onSelectCartGroup?: (id: number | string) => void
//   onQuantityChange?: (id: string, quantity: number) => void
// }) {
//   const isEmpty = items.length === 0
//   const showCartAmounts = !isLoading && !error
//   const t = useTranslations("cart")

//   const [showDescription, setShowDescription] = useState(true)
//   const [newCartDialogOpen, setNewCartDialogOpen] = useState(false)

//   const [name, setName] = useState("")
//   const [date, setDate] = useState("")
//   const [visibility, setVisibility] = useState<"Public" | "Private">("Public")

//   const [minDate, setMinDate] = useState("")
//   const selectedCart = cartGroups.find((group) => String(group.cartGroupID) === String(selectedCartGroupID))
//   const canCreate = name.trim().length > 0 && !!date && !isCreating && !!onCreate

//   async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     if (!canCreate || !date) return

//     const ok = await onCreate?.({
//       name: name.trim(),
//       visibility,
//       fulfillmentDate: date,
//     })

//     if (ok !== false) setNewCartDialogOpen(false)
//   }


//   return (
//     <Sheet open={open} onOpenChange={onOpenChange}>
//       <SheetContent
//         side="right"
//         className="gap-0 p-0 data-[side=right]:w-screen data-[side=right]:max-w-none sm:data-[side=right]:w-[min(100vw,26rem)] sm:data-[side=right]:max-w-md"
//       >
//         <SheetHeader className="border-b px-3 py-4">
//           <SheetTitle className="pr-16 text-lg font-semibold">
//             {t("title")}
//             {showCartAmounts && (
//               <>
//                 {" "}
//                 <span className="text-sm font-normal text-muted-foreground">
//                   {t("itemsCount", { count: itemCount })}
//                 </span>
//               </>
//             )}
//           </SheetTitle>
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="ghost" size="icon-sm" className="absolute right-11 top-3" aria-label={t("cartOptions")}>
//                 <MoreVertical />
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className="w-48 whitespace-nowrap">
//               <DropdownMenuCheckboxItem checked={showDescription} onCheckedChange={setShowDescription}>
//                 {t("showDescription")}
//               </DropdownMenuCheckboxItem>
//               <DropdownMenuSeparator />
//               <DropdownMenuItem
//                 variant="destructive"
//                 disabled={!showCartAmounts || isEmpty || isCheckingOut || !onRemove}
//                 onSelect={() => items.forEach((item) => onRemove?.(item.id))}
//               >
//                 <Trash2Icon />
//                 {t("clearAll")}
//               </DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>
//         </SheetHeader>


//         <div className="flex shrink-0 items-center gap-2 px-3 pt-2 pb-2">
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="outline" className="h-10 min-w-0 flex-1 justify-start gap-2 px-3 py-1" disabled={cartGroupsLoading}>
//                 {cartGroupsLoading ? <Loader2 className="size-5 animate-spin" /> : <ShoppingCartIcon className="size-5 text-primary" />}
//                 <span className="min-w-0 flex-1 truncate text-left text-xs">
//                   <span className="font-normal text-muted-foreground">{t("selectedCart")}{" "}</span>
//                   {selectedCart?.name ?? t("selectCart")}
//                 </span>
//                 {selectedCart && showCartAmounts && (
//                   <Badge variant="secondary" aria-label={t("itemsLabel", { count: itemCount })}>{itemCount}</Badge>
//                 )}
//                 <ChevronDownIcon className="size-4 text-muted-foreground" />
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" collisionPadding={16} className="w-56 max-h-[320px] p-2">
//               <DropdownMenuRadioGroup
//                 value={selectedCartGroupID == null ? "" : String(selectedCartGroupID)}
//                 onValueChange={(value) => {
//                   const group = cartGroups.find((group) => String(group.cartGroupID) === value)
//                   if (group) onSelectCartGroup?.(group.cartGroupID)
//                 }}
//               >
//                 {cartGroups.map((group) => {
//                   const active = String(group.cartGroupID) === String(selectedCartGroupID)
//                   const count = active && showCartAmounts ? itemCount : group.itemCount ?? 0
//                   return (
//                     <DropdownMenuRadioItem
//                       key={group.cartGroupID}
//                       value={String(group.cartGroupID)}
//                       disabled={!onSelectCartGroup || isCheckingOut}
//                       className={`gap-2 py-3 pl-2 pr-8 ${active ? "bg-primary/10 text-primary" : ""}`}
//                     >
//                       <ShoppingCartIcon className="size-4 text-blue-500" />
//                       <span className="truncate">{group.name}</span>
//                       <Badge variant="secondary" aria-label={t("itemsLabel", { count })}>
//                         {count}
//                       </Badge>
//                     </DropdownMenuRadioItem>
//                   )
//                 })}
//               </DropdownMenuRadioGroup>
//             </DropdownMenuContent>
//           </DropdownMenu>
//           <Button
//             type="button"
//             className="h-10 gap-1 whitespace-nowrap px-3"
//             disabled={!onCreate || isCreating || isCheckingOut}
//             onClick={() => {
//               setName("")
//               setDate("")
//               setVisibility("Public")
//               setMinDate(new Date().toLocaleDateString("en-CA"))
//               setNewCartDialogOpen(true)
//             }}
//           >
//             <PlusIcon className="size-4" />
//             {t("newCart")}
//           </Button>
//           <Dialog
//             open={newCartDialogOpen}
//             onOpenChange={setNewCartDialogOpen}
//           >
//             <DialogContent className="gap-0 rounded-2xl p-6 sm:max-w-xl">
//               <DialogHeader className="gap-1 text-left">
//                 <DialogTitle className="text-xl font-semibold">{t("newCartTitle")}</DialogTitle>
//                 <DialogDescription className="text-sm">
//                   {t("newCartDescription")}
//                 </DialogDescription>
//               </DialogHeader>

//               <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
//                 {/* Cart name */}
//                 <div className="grid gap-1.5">
//                   <Label htmlFor="new-cart-name" className="text-xs font-medium text-muted-foreground">
//                     {t("cartName")}
//                   </Label>
//                   <Input
//                     id="new-cart-name"
//                     autoFocus
//                     value={name}
//                     maxLength={MAX_NAME_LENGTH}
//                     onChange={(event) => setName(event.target.value)}
//                     placeholder={t("cartNamePlaceholder")}
//                     className="h-12 rounded-lg px-4 text-base"
//                   />
//                   <p className="mt-1 text-right text-xs text-muted-foreground">
//                     {name.length} / {MAX_NAME_LENGTH}
//                   </p>
//                 </div>


//                 {/* Fulfillment date */}
//                 <div className="grid gap-1.5">
//                   <Label
//                     htmlFor="fulfillment-date"
//                     className="text-xs font-medium text-muted-foreground"
//                   >
//                     {t("fulfillmentDate")}
//                   </Label>

//                   <Input
//                     id="fulfillment-date"
//                     type="date"
//                     value={date}
//                     min={minDate}
//                     onChange={(event) => setDate(event.target.value)}
//                     className="h-12 w-full rounded-lg px-4 text-base"
//                     required
//                   />
//                 </div>

//                 {/* Visibility */}
//                 <div className="grid gap-1.5">
//                   <Label className="text-xs font-medium text-muted-foreground">{t("visibility")}</Label>
//                   <div role="radiogroup" aria-label={t("visibility")} className="grid grid-cols-2 gap-3">
//                     {(
//                       [
//                         { value: "Public", title: t("public"), hint: t("publicHint"), Icon: UsersIcon },
//                         { value: "Private", title: t("private"), hint: t("privateHint"), Icon: LockIcon },
//                       ] as const
//                     ).map(({ value, title, hint, Icon }) => {
//                       const active = visibility === value
//                       return (
//                         <button
//                           key={value}
//                           type="button"
//                           role="radio"
//                           aria-checked={active}
//                           onClick={() => setVisibility(value)}
//                           className={`rounded-lg border px-3.5 py-3 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring ${active
//                             ? "border-primary bg-primary/10"
//                             : "border-input bg-background hover:bg-muted/50"
//                             }`}
//                         >
//                           <span className="flex items-center gap-2 text-sm font-semibold">
//                             <Icon className="size-4" />
//                             {title}
//                           </span>
//                           <span className="mt-0.5 block text-xs text-muted-foreground">{hint}</span>
//                         </button>
//                       )
//                     })}
//                   </div>
//                 </div>

//                 {/* Actions */}
//                 <DialogFooter className="-mx-6 -mb-6 mt-2 flex-row justify-end rounded-b-2xl p-4">
//                   <Button
//                     type="button"
//                     variant="outline"
//                     onClick={() => setNewCartDialogOpen(false)}
//                     disabled={isCreating}
//                   >
//                     {t("cancel")}
//                   </Button>
//                   <Button type="submit" disabled={!canCreate}>
//                     {isCreating ? <Loader2 className="size-4 animate-spin" /> : null}
//                     {t("createCart")}
//                   </Button>
//                 </DialogFooter>
//               </form>
//             </DialogContent>
//           </Dialog>
//         </div>


//         <div className="min-h-0 flex-1 overflow-y-auto px-3 py-0 pb-3">
//           {error && !isLoading && (
//             <div role="alert" className="mb-3 space-y-2 rounded-lg border border-destructive/25 bg-destructive/5 p-3">
//               <p className="text-sm font-semibold text-destructive">{t("loadFailed")}</p>
//               <p className="break-words text-xs text-muted-foreground">{error}</p>
//               {onRetry && <Button type="button" variant="outline" size="sm" onClick={onRetry}>{t("retryLoad")}</Button>}
//             </div>
//           )}
//           {isLoading ? (
//             <LoadingState className="min-h-full">{t("loadingCart")}</LoadingState>
//           ) : error ? null :
//             isEmpty ? (
//               <div className="flex h-full items-center justify-center">
//                 <div className="flex flex-col items-center text-center">
//                   <div className="icon-badge mb-4 size-16">
//                     <ShoppingBagIcon className="size-7" />
//                   </div>
//                   <p className="text-base font-semibold text-foreground">
//                     {t("emptyTitle")}
//                   </p>
//                   <p className="mt-1 text-sm text-muted-foreground">
//                     {t("emptyDescription")}
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <div className="space-y-3">
//                 {items.map((item) => {

//                   return (
//                     <article
//                       key={item.id}
//                       className="rounded-xl border bg-card p-3 text-card-foreground shadow-sm"
//                     >
//                       <div className="flex items-start gap-3">
//                         <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">
//                           <ProductImage
//                             item={item}
//                             className="size-full object-cover"
//                           />
//                         </div>

//                         <div className="min-w-0 flex-1">
//                           <div className="flex items-start justify-between gap-3">
//                             <div className="min-w-0">
//                               <h3 className="text-sm font-semibold leading-5">
//                                 {item.name}
//                               </h3>
//                               <p className="text-xs text-muted-foreground">{t("itemNum")}: {item.itemNumber}</p>
//                               {showDescription && (
//                                 <p className="text-xs text-muted-foreground">
//                                   ${(Number(item.qtybsuom ?? 0) * item.quantity).toFixed(2)}
//                                 </p>
//                               )}
//                             </div>

//                             <Button
//                               variant="ghost"
//                               size="icon-sm"
//                               aria-label={t("remove", { name: item.name })}
//                               onClick={() => onRemove?.(item.id)}
//                             >
//                               <Trash2Icon className="text-destructive" />
//                             </Button>
//                           </div>

//                           <div className="mt-3 flex items-center justify-between gap-3">
//                             {/* <div className="grid h-8 grid-cols-3 overflow-hidden rounded-lg border bg-background">
//                               <Button
//                                 variant="ghost"
//                                 size="icon-sm"
//                                 aria-label={t("decrease", { name: item.name })}
//                                 className="h-full rounded-none"
//                                 onClick={() => onDecrement?.(item.id)}
//                               >
//                                 <MinusIcon />
//                               </Button>
//                               <div className="grid min-w-8 place-items-center px-2 text-xs font-semibold">
//                                 {item.quantity}
//                               </div>
//                               <Button
//                                 variant="ghost"
//                                 size="icon-sm"
//                                 aria-label={t("increase", { name: item.name })}
//                                 className="h-full rounded-none"
//                                 onClick={() => onIncrement?.(item.id)}
//                               >
//                                 <PlusIcon />
//                               </Button>
//                             </div> */}
//                             <div className="grid h-8 grid-cols-[2rem_3.5rem_2rem] overflow-hidden rounded-lg border bg-background">
//   <Button
//     variant="ghost"
//     size="icon-sm"
//     aria-label={t("decrease", { name: item.name })}
//     className="h-full rounded-none"
//     onClick={() => onDecrement?.(item.id)}
//   >
//     <MinusIcon />
//   </Button>

//   <CartQuantityInput
//     value={item.quantity}
//     label={`${item.name} quantity`}
//     onCommit={(next) => onQuantityChange?.(item.id, next)}
//   />

//   <Button
//     variant="ghost"
//     size="icon-sm"
//     aria-label={t("increase", { name: item.name })}
//     className="h-full rounded-none"
//     onClick={() => onIncrement?.(item.id)}
//   >
//     <PlusIcon />
//   </Button>
// </div>
//                             <p className="text-sm font-semibold">
//                               ${(item.qtybsuom * item.quantity).toFixed(2)}
//                             </p>
//                           </div>
//                         </div>
//                       </div>
//                     </article>
//                   )
//                 })}
//               </div>
//             )}
//         </div>

//         <SheetFooter className="border-t px-3 py-3">
//           <Tabs.Root defaultValue="delivery-date" className="w-full">
//             <Tabs.List
//               aria-label={t("orderDetails")}
//               className="flex w-full items-center"
//             >
//               {[
//                 ["delivery-date", t("deliveryDate")],
//                 ["po-number", t("poNumber")],
//                 ["promo-code", t("promoCode")],
//                 ["order-notes", t("orderNotes")],
//               ].map(([value, label]) => (
//                 <Tabs.Trigger
//                   key={value}
//                   value={value}
//                   className="relative flex-1 whitespace-nowrap border-b-2 border-transparent px-1 py-2 text-[10px] text-muted-foreground outline-none after:absolute after:right-0 after:top-1/2 after:h-3 after:w-px after:-translate-y-1/2 after:bg-border last:after:hidden hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:border-primary data-[state=active]:font-semibold data-[state=active]:text-foreground sm:text-[11px]"
//                 >
//                   {label}
//                 </Tabs.Trigger>
//               ))}
//             </Tabs.List>
//             <div className="mt-2 grid">
//               <Tabs.Content value="delivery-date" forceMount className={checkoutFieldPanelClassName}>
//                 <p className="text-xs text-muted-foreground">{t("deliveryDateHint")}</p>
//                 <Input
//                   type="date"
//                   aria-label={t("deliveryDate")}
//                   className="w-full rounded-sm"
//                   value={deliveryDate}
//                   onChange={(e) => onDeliveryDateChange?.(e.target.value)}
//                 />
//               </Tabs.Content>
//               <Tabs.Content value="po-number" forceMount className={checkoutFieldPanelClassName}>
//                 <p className="text-xs text-muted-foreground">{t("poNumberHint")}</p>
//                 <Input
//                   aria-label={t("poNumber")}
//                   placeholder={t("poNumberPlaceholder")}
//                   className="rounded-sm placeholder:text-xs"
//                   value={poNumber}
//                   onChange={(e) => onPoNumberChange?.(e.target.value)}
//                 />
//               </Tabs.Content>
//               <Tabs.Content value="promo-code" forceMount className={checkoutFieldPanelClassName}>
//                 <p className="text-xs text-muted-foreground">{t("promoCodeHint")}</p>
//                 <Input
//                   aria-label={t("promoCode")}
//                   placeholder={t("promoCodePlaceholder")}
//                   className="rounded-sm placeholder:text-xs"
//                   value={promoCode}
//                   onChange={(e) => onPromoCodeChange?.(e.target.value)}
//                 />
//               </Tabs.Content>
//               <Tabs.Content
//                 value="order-notes"
//                 forceMount
//                 className="col-start-1 row-start-1 max-h-20 min-w-0 self-start overflow-hidden transition-[max-height] duration-200 ease-out motion-reduce:transition-none data-[state=inactive]:invisible data-[state=inactive]:max-h-12"
//               >
//                 <textarea
//                   rows={3}
//                   aria-label={t("orderNotes")}
//                   placeholder={t("orderNotesPlaceholder")}
//                   className="block w-full resize-none rounded-sm border border-input bg-transparent px-2.5 py-2 text-sm leading-5 outline-none placeholder:text-xs placeholder:text-muted-foreground focus-visible:border-ring focus-visible:inset-ring-2 focus-visible:inset-ring-ring/50 dark:bg-input/30"
//                   value={notes}
//                   onChange={(e) => onNotesChange?.(e.target.value)}
//                 />
//               </Tabs.Content>
//             </div>
//           </Tabs.Root>
//           {showCartAmounts && (
//             <div className="mt-1 flex items-center justify-between text-base font-semibold">
//               <span>{t("total")}</span>
//               <span>{total}</span>
//             </div>
//           )}
//           <Button
//             className="h-11 w-full gap-2"
//             disabled={!showCartAmounts || isEmpty || isCheckingOut}
//             onClick={onCheckout}
//           >
//             {isCheckingOut ? (
//               <>
//                 <Loader2 className="size-4 animate-spin" />
//                 {t("processing")}
//               </>
//             ) : (
//               t("proceed")
//             )}
//           </Button>
//         </SheetFooter>
//       </SheetContent>
//     </Sheet>
//   )
// }

"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"

import { useTranslations } from "next-intl"
import { Tabs } from "radix-ui"
import { ChevronDownIcon, Loader2, LockIcon, UsersIcon, MinusIcon, MoreVertical, PlusIcon, ShoppingBagIcon, ShoppingCartIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { LoadingState } from "@/components/ui/loading-state"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import ProductImage from "@/components/product-image"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const checkoutFieldPanelClassName =
  "col-start-1 row-start-1 min-w-0 space-y-1.5 data-[state=inactive]:invisible"

export type NewCartPayload = {
  name: string
  visibility: "Public" | "Private"
  fulfillmentDate: string
}

const MAX_NAME_LENGTH = 36

function CartQuantityInput({
  value,
  label,
  onCommit,
}: {
  value: number
  label: string
  onCommit: (next: number) => void
}) {
  const [draft, setDraft] = useState<string | null>(null)

  function commit() {
    if (draft === null) return
    const parsed = parseInt(draft, 10)
    setDraft(null)
    if (!Number.isFinite(parsed)) return
    const next = Math.min(9999, Math.max(1, parsed))
    if (next !== value) onCommit(next)
  }

  return (
    <input
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      autoComplete="off"
      aria-label={label}
      value={draft ?? String(value)}
      onFocus={(e) => e.target.select()}
      onChange={(e) => setDraft(e.target.value.replace(/\D/g, "").slice(0, 4))}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault()
          e.currentTarget.blur()
        } else if (e.key === "Escape") {
          setDraft(null)
          e.currentTarget.blur()
        }
      }}
      className="h-full w-full min-w-0 bg-transparent px-0 text-center text-xs font-semibold outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
    />
  )
}
export function CartSidebar({
  open,
  onOpenChange,
  itemCount,
  total,
  items = [],
  isLoading = false,
  error = null,
  onRetry,
  isCheckingOut = false,
  onIncrement,
  onDecrement,
  onRemove,
  onCheckout,
  deliveryDate,
  onDeliveryDateChange,
  poNumber,
  onPoNumberChange,
  promoCode,
  onPromoCodeChange,
  notes,
  onNotesChange,
  cartGroups = [],
  cartGroupsLoading = false,
  selectedCartGroupID,
  onSelectCartGroup,
  onCreate,
  onDeleteCartGroup,
  isCreating = false,
  onQuantityChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreate?: (data: NewCartPayload) => Promise<boolean | void>
  onDeleteCartGroup?: (id: number | string) => Promise<boolean>
  isCreating?: boolean
  itemCount: number
  total: string
  items?: {
    id: string
    name: string
    qtybsuom: number
    quantity: number
    itemNumber: string
    unit: string
    image?: string
    category?: string
    subcategory?: string

  }[]
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  isCheckingOut?: boolean
  onIncrement?: (id: string) => void
  onDecrement?: (id: string) => void
  onRemove?: (id: string) => void
  onCheckout?: () => void
  deliveryDate?: string
  onDeliveryDateChange?: (value: string) => void
  poNumber?: string
  onPoNumberChange?: (value: string) => void
  promoCode?: string
  onPromoCodeChange?: (value: string) => void
  notes?: string
  onNotesChange?: (value: string) => void

  cartGroups?: {
    cartGroupID: number | string
    name: string
    isDefault?: boolean
    visibility?: string
    itemCount?: number
    unitsCount?: number
    estimatedTotal?: number
  }[]
  cartGroupsLoading?: boolean
  selectedCartGroupID?: number | string | null
  onSelectCartGroup?: (id: number | string) => void
  onQuantityChange?: (id: string, quantity: number) => void
}) {
  const isEmpty = items.length === 0
  const showCartAmounts = !isLoading && !error
  const t = useTranslations("cart")

  const [showDescription, setShowDescription] = useState(true)
  const [newCartDialogOpen, setNewCartDialogOpen] = useState(false)

  const [name, setName] = useState("")
  const [date, setDate] = useState("")
  const [visibility, setVisibility] = useState<"Public" | "Private">("Public")

  const [minDate, setMinDate] = useState("")
  const [cartToDelete, setCartToDelete] = useState<{ id: number | string; name: string } | null>(null)
  const [deleting, setDeleting] = useState(false)

  async function handleDeleteCart() {
    if (!cartToDelete || deleting) return
    setDeleting(true)
    const ok = await onDeleteCartGroup?.(cartToDelete.id)
    setDeleting(false)
    if (ok) setCartToDelete(null)
  }
  const selectedCart = cartGroups.find((group) => String(group.cartGroupID) === String(selectedCartGroupID))
  const canCreate = name.trim().length > 0 && !!date && !isCreating && !!onCreate

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canCreate || !date) return

    const ok = await onCreate?.({
      name: name.trim(),
      visibility,
      fulfillmentDate: date,
    })

    if (ok !== false) setNewCartDialogOpen(false)
  }


  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="gap-0 p-0 data-[side=right]:w-screen data-[side=right]:max-w-none sm:data-[side=right]:w-[min(100vw,26rem)] sm:data-[side=right]:max-w-md"
      >
        <SheetHeader className="border-b px-3 py-4">
          <SheetTitle className="pr-16 text-lg font-semibold">
            {t("title")}
            {showCartAmounts && (
              <>
                {" "}
                <span className="text-sm font-normal text-muted-foreground">
                  {t("itemsCount", { count: itemCount })}
                </span>
              </>
            )}
          </SheetTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm" className="absolute right-11 top-3" aria-label={t("cartOptions")}>
                <MoreVertical />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 whitespace-nowrap">
              <DropdownMenuCheckboxItem checked={showDescription} onCheckedChange={setShowDescription}>
                {t("showDescription")}
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                disabled={!showCartAmounts || isEmpty || isCheckingOut || !onRemove}
                onSelect={() => items.forEach((item) => onRemove?.(item.id))}
              >
                <Trash2Icon />
                {t("clearAll")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SheetHeader>


        <div className="flex shrink-0 items-center gap-2 px-3 pt-2 pb-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-10 min-w-0 flex-1 justify-start gap-2 bg-background px-3 data-[state=open]:border-primary/50" disabled={cartGroupsLoading}>
                {cartGroupsLoading ? <Loader2 className="size-4 animate-spin" /> : <ShoppingCartIcon className="size-4 text-primary" />}
                <span className="min-w-0 flex-1 truncate text-left text-[13px] font-medium" title={selectedCart?.name}>
                  <span className="sr-only">{t("selectedCart")}{" "}</span>
                  {selectedCart?.name ?? t("selectCart")}
                </span>
                {selectedCart && showCartAmounts && (
                  <Badge variant="secondary" className="min-w-6 bg-primary/10 px-1.5 text-[11px] tabular-nums text-primary" aria-label={t("itemsLabel", { count: itemCount })}>{itemCount}</Badge>
                )}
                <ChevronDownIcon className="size-4 text-muted-foreground transition-transform [[data-state=open]>&]:rotate-180" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              sideOffset={6}
              collisionPadding={16}
              className="max-h-[min(20rem,var(--radix-dropdown-menu-content-available-height))] min-w-[min(15rem,calc(100vw-2rem))] p-1.5"
            >
              <DropdownMenuRadioGroup
                aria-label={t("selectCart")}
                className="space-y-1"
                value={selectedCartGroupID == null ? "" : String(selectedCartGroupID)}
                onValueChange={(value) => {
                  const group = cartGroups.find((group) => String(group.cartGroupID) === value)
                  if (group) onSelectCartGroup?.(group.cartGroupID)
                }}
              >
                {cartGroups.map((group) => {
                  const active = String(group.cartGroupID) === String(selectedCartGroupID)
                  const count = active && showCartAmounts ? itemCount : group.itemCount ?? 0
                  return (
                    <div
                      key={group.cartGroupID}
                      className={`flex items-center rounded-md pr-1 ${active ? "bg-primary/10 text-primary" : "focus-within:bg-muted hover:bg-muted"}`}
                    >
                      <DropdownMenuRadioItem
                        value={String(group.cartGroupID)}
                        disabled={!onSelectCartGroup || isCheckingOut}
                        className="min-h-10 min-w-0 flex-1 cursor-pointer gap-2 py-2 pr-2 pl-9 text-[13px] focus:bg-transparent focus:text-inherit focus-visible:ring-2 focus-visible:ring-ring data-checked:font-medium [&>[data-slot=dropdown-menu-radio-item-indicator]]:right-auto [&>[data-slot=dropdown-menu-radio-item-indicator]]:left-2.5"
                      >
                        {!active && <ShoppingCartIcon className="absolute left-2.5 size-4 text-muted-foreground" />}
                        <span className="min-w-0 flex-1 truncate" title={group.name}>{group.name}</span>
                        <Badge
                          variant="secondary"
                          className={`min-w-6 px-1.5 text-[11px] tabular-nums ${active ? "bg-primary/10 text-primary" : "bg-background ring-1 ring-border"}`}
                          aria-label={t("itemsLabel", { count })}
                        >
                          {count}
                        </Badge>
                      </DropdownMenuRadioItem>
                      {group.isDefault || !onDeleteCartGroup ? (
                        <span className="size-8 shrink-0" />
                      ) : (
                        <DropdownMenuItem
                          aria-label={`Delete ${group.name}`}
                          disabled={isCheckingOut}
                          className="size-8 shrink-0 cursor-pointer justify-center p-0 text-muted-foreground focus:bg-destructive/10 focus:text-destructive hover:bg-destructive/10 hover:text-destructive"
                          onSelect={() => setCartToDelete({ id: group.cartGroupID, name: group.name })}
                        >
                          <Trash2Icon className="size-3.5" />
                        </DropdownMenuItem>
                      )}
                    </div>
                  )
                })}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            type="button"
            className="h-10 gap-1 whitespace-nowrap px-3"
            disabled={!onCreate || isCreating || isCheckingOut}
            onClick={() => {
              setName("")
              setDate("")
              setVisibility("Public")
              setMinDate(new Date().toLocaleDateString("en-CA"))
              setNewCartDialogOpen(true)
            }}
          >
            <PlusIcon className="size-4" />
            {t("newCart")}
          </Button>
          <Dialog open={!!cartToDelete} onOpenChange={(value) => !value && !deleting && setCartToDelete(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Delete cart</DialogTitle>
              <DialogDescription>
  {/* Are you sure you want to delete the cart */}
  &quot;{cartToDelete?.name}&quot;? All items in this cart will also be removed.
</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button type="button" variant="outline" disabled={deleting} onClick={() => setCartToDelete(null)}>
                  Cancel
                </Button>
                <Button type="button" variant="destructive" disabled={deleting} onClick={handleDeleteCart}>
                  {deleting && <Loader2 className="size-4 animate-spin" />}
                  Delete
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Dialog
            open={newCartDialogOpen}
            onOpenChange={setNewCartDialogOpen}
          >
            <DialogContent className="gap-0 rounded-2xl p-6 sm:max-w-xl">
              <DialogHeader className="gap-1 text-left">
                <DialogTitle className="text-xl font-semibold">{t("newCartTitle")}</DialogTitle>
                <DialogDescription className="text-sm">
                  {t("newCartDescription")}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
                {/* Cart name */}
                <div className="grid gap-1.5">
                  <Label htmlFor="new-cart-name" className="text-xs font-medium text-muted-foreground">
                    {t("cartName")}
                  </Label>
                  <Input
                    id="new-cart-name"
                    autoFocus
                    value={name}
                    maxLength={MAX_NAME_LENGTH}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={t("cartNamePlaceholder")}
                    className="h-12 rounded-lg px-4 text-base"
                  />
                  <p className="mt-1 text-right text-xs text-muted-foreground">
                    {name.length} / {MAX_NAME_LENGTH}
                  </p>
                </div>


                {/* Fulfillment date */}
                <div className="grid gap-1.5">
                  <Label
                    htmlFor="fulfillment-date"
                    className="text-xs font-medium text-muted-foreground"
                  >
                    {t("fulfillmentDate")}
                  </Label>

                  <Input
                    id="fulfillment-date"
                    type="date"
                    value={date}
                    min={minDate}
                    onChange={(event) => setDate(event.target.value)}
                    className="h-12 w-full rounded-lg px-4 text-base"
                    required
                  />
                </div>

                {/* Visibility */}
                <div className="grid gap-1.5">
                  <Label className="text-xs font-medium text-muted-foreground">{t("visibility")}</Label>
                  <div role="radiogroup" aria-label={t("visibility")} className="grid grid-cols-2 gap-3">
                    {(
                      [
                        { value: "Public", title: t("public"), hint: t("publicHint"), Icon: UsersIcon },
                        { value: "Private", title: t("private"), hint: t("privateHint"), Icon: LockIcon },
                      ] as const
                    ).map(({ value, title, hint, Icon }) => {
                      const active = visibility === value
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setVisibility(value)}
                          className={`rounded-lg border px-3.5 py-3 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring ${active
                            ? "border-primary bg-primary/10"
                            : "border-input bg-background hover:bg-muted/50"
                            }`}
                        >
                          <span className="flex items-center gap-2 text-sm font-semibold">
                            <Icon className="size-4" />
                            {title}
                          </span>
                          <span className="mt-0.5 block text-xs text-muted-foreground">{hint}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Actions */}
                <DialogFooter className="-mx-6 -mb-6 mt-2 flex-row justify-end rounded-b-2xl p-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setNewCartDialogOpen(false)}
                    disabled={isCreating}
                  >
                    {t("cancel")}
                  </Button>
                  <Button type="submit" disabled={!canCreate}>
                    {isCreating ? <Loader2 className="size-4 animate-spin" /> : null}
                    {t("createCart")}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>


        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-0 pb-3">
          {error && !isLoading && (
            <div role="alert" className="mb-3 space-y-2 rounded-lg border border-destructive/25 bg-destructive/5 p-3">
              <p className="text-sm font-semibold text-destructive">{t("loadFailed")}</p>
              <p className="break-words text-xs text-muted-foreground">{error}</p>
              {onRetry && <Button type="button" variant="outline" size="sm" onClick={onRetry}>{t("retryLoad")}</Button>}
            </div>
          )}
          {isLoading ? (
            <LoadingState className="min-h-full">{t("loadingCart")}</LoadingState>
          ) : error ? null :
            isEmpty ? (
              <div className="flex h-full items-center justify-center">
                <div className="flex flex-col items-center text-center">
                  <div className="icon-badge mb-4 size-16">
                    <ShoppingBagIcon className="size-7" />
                  </div>
                  <p className="text-base font-semibold text-foreground">
                    {t("emptyTitle")}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t("emptyDescription")}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => {

                  return (
                    <article
                      key={item.id}
                      className="rounded-xl border bg-card p-3 text-card-foreground shadow-sm"
                    >
                      <div className="flex items-start gap-3">
                        <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                          <ProductImage
                            item={item}
                            className="size-full object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold leading-5">
                                {item.name}
                              </h3>
                              <p className="text-xs text-muted-foreground">{t("itemNum")}: {item.itemNumber}</p>
                              {showDescription && (
                                <p className="text-xs text-muted-foreground">
                                  ${(Number(item.qtybsuom ?? 0) * item.quantity).toFixed(2)}
                                </p>
                              )}
                            </div>

                            <Button
                              variant="ghost"
                              size="icon-sm"
                              aria-label={t("remove", { name: item.name })}
                              onClick={() => onRemove?.(item.id)}
                            >
                              <Trash2Icon className="text-destructive" />
                            </Button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-3">
                            {/* <div className="grid h-8 grid-cols-3 overflow-hidden rounded-lg border bg-background">
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={t("decrease", { name: item.name })}
                                className="h-full rounded-none"
                                onClick={() => onDecrement?.(item.id)}
                              >
                                <MinusIcon />
                              </Button>
                              <div className="grid min-w-8 place-items-center px-2 text-xs font-semibold">
                                {item.quantity}
                              </div>
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={t("increase", { name: item.name })}
                                className="h-full rounded-none"
                                onClick={() => onIncrement?.(item.id)}
                              >
                                <PlusIcon />
                              </Button>
                            </div> */}
                            <div className="grid h-8 grid-cols-[2rem_3.5rem_2rem] overflow-hidden rounded-lg border bg-background">
  <Button
    variant="ghost"
    size="icon-sm"
    aria-label={t("decrease", { name: item.name })}
    className="h-full rounded-none"
    onClick={() => onDecrement?.(item.id)}
  >
    <MinusIcon />
  </Button>

  <CartQuantityInput
    value={item.quantity}
    label={`${item.name} quantity`}
    onCommit={(next) => onQuantityChange?.(item.id, next)}
  />

  <Button
    variant="ghost"
    size="icon-sm"
    aria-label={t("increase", { name: item.name })}
    className="h-full rounded-none"
    onClick={() => onIncrement?.(item.id)}
  >
    <PlusIcon />
  </Button>
</div>
                            <p className="text-sm font-semibold">
                              ${(item.qtybsuom * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
        </div>

        <SheetFooter className="border-t px-3 py-3">
          <Tabs.Root defaultValue="delivery-date" className="w-full">
            <Tabs.List
              aria-label={t("orderDetails")}
              className="flex w-full items-center"
            >
              {[
                ["delivery-date", t("deliveryDate")],
                ["po-number", t("poNumber")],
                ["promo-code", t("promoCode")],
                ["order-notes", t("orderNotes")],
              ].map(([value, label]) => (
                <Tabs.Trigger
                  key={value}
                  value={value}
                  className="relative flex-1 whitespace-nowrap border-b-2 border-transparent px-1 py-2 text-[10px] text-muted-foreground outline-none after:absolute after:right-0 after:top-1/2 after:h-3 after:w-px after:-translate-y-1/2 after:bg-border last:after:hidden hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:border-primary data-[state=active]:font-semibold data-[state=active]:text-foreground sm:text-[11px]"
                >
                  {label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            <div className="mt-2 grid">
              <Tabs.Content value="delivery-date" forceMount className={checkoutFieldPanelClassName}>
                <p className="text-xs text-muted-foreground">{t("deliveryDateHint")}</p>
                <Input
                  type="date"
                  aria-label={t("deliveryDate")}
                  className="w-full rounded-sm"
                  value={deliveryDate}
                  onChange={(e) => onDeliveryDateChange?.(e.target.value)}
                />
              </Tabs.Content>
              <Tabs.Content value="po-number" forceMount className={checkoutFieldPanelClassName}>
                <p className="text-xs text-muted-foreground">{t("poNumberHint")}</p>
                <Input
                  aria-label={t("poNumber")}
                  placeholder={t("poNumberPlaceholder")}
                  className="rounded-sm placeholder:text-xs"
                  value={poNumber}
                  onChange={(e) => onPoNumberChange?.(e.target.value)}
                />
              </Tabs.Content>
              <Tabs.Content value="promo-code" forceMount className={checkoutFieldPanelClassName}>
                <p className="text-xs text-muted-foreground">{t("promoCodeHint")}</p>
                <Input
                  aria-label={t("promoCode")}
                  placeholder={t("promoCodePlaceholder")}
                  className="rounded-sm placeholder:text-xs"
                  value={promoCode}
                  onChange={(e) => onPromoCodeChange?.(e.target.value)}
                />
              </Tabs.Content>
              <Tabs.Content
                value="order-notes"
                forceMount
                className="col-start-1 row-start-1 max-h-20 min-w-0 self-start overflow-hidden transition-[max-height] duration-200 ease-out motion-reduce:transition-none data-[state=inactive]:invisible data-[state=inactive]:max-h-12"
              >
                <textarea
                  rows={3}
                  aria-label={t("orderNotes")}
                  placeholder={t("orderNotesPlaceholder")}
                  className="block w-full resize-none rounded-sm border border-input bg-transparent px-2.5 py-2 text-sm leading-5 outline-none placeholder:text-xs placeholder:text-muted-foreground focus-visible:border-ring focus-visible:inset-ring-2 focus-visible:inset-ring-ring/50 dark:bg-input/30"
                  value={notes}
                  onChange={(e) => onNotesChange?.(e.target.value)}
                />
              </Tabs.Content>
            </div>
          </Tabs.Root>
          {showCartAmounts && (
            <div className="mt-1 flex items-center justify-between text-base font-semibold">
              <span>{t("total")}</span>
              <span>{total}</span>
            </div>
          )}
          <Button
            className="h-11 w-full gap-2"
            disabled={!showCartAmounts || isEmpty || isCheckingOut}
            onClick={onCheckout}
          >
            {isCheckingOut ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                {t("processing")}
              </>
            ) : (
              t("proceed")
            )}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

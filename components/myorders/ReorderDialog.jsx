"use client"

import { useState } from "react"
import { useFormatter, useTranslations } from "next-intl"
import { useDispatch } from "react-redux"
import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react"
import { toast } from "sonner"
import { useCart } from "@/app/context/app-context"
import ProductImage from "@/components/product-image"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { PostReorder } from "@/redux/slices/postSlice"

function createDraft(order) {
  return {
    orderNumber: String(order.orderNumber ?? "").trim(),
    items: order.items.map((item, index) => {
      const originalQuantity = Number(item.quantity)
      const quantity = Number.isFinite(originalQuantity) && originalQuantity >= 1 ? originalQuantity : 1
      return {
        ...item,
        draftId: index,
        itemNumber: String(item.itemNumber ?? item.sku ?? item.itemCode ?? "").trim(),
        quantity,
        unitPrice: (Number(item.price) || 0) / quantity,
      }
    }),
  }
}

export default function ReorderDialog({ order, canRemoveItems, onClose, onReorderSuccess }) {
  const dispatch = useDispatch()
  const t = useTranslations("myOrders")
  const format = useFormatter()
  const { cartGroups, fetchCustomerCart, selectedCartGroupID } = useCart()
  const [draft, setDraft] = useState(() => createDraft(order))
  const [isAdding, setIsAdding] = useState(false)

  const { items } = draft
  const formatCurrency = (amount) => format.number(amount, { style: "currency", currency: "USD" })
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)

  function changeQuantity(draftId, change) {
    setDraft((current) => ({
      ...current,
      items: current.items.map((item) => item.draftId === draftId
        ? { ...item, quantity: Math.max(1, item.quantity + change) }
        : item,
      ),
    }))
  }

  async function handleReorder() {
    if (isAdding || !items.length) return
    if (!draft.orderNumber) {
      toast.error("Order number is missing.")
      return
    }
    if (items.some((item) => !item.itemNumber || !Number.isFinite(item.quantity) || item.quantity < 1)) {
      toast.error("Each item needs an item number and a quantity of at least 1.")
      return
    }
    const defaultCart = cartGroups.find((cart) => cart.isDefault) ?? cartGroups[0]
    const cartGroupID = selectedCartGroupID ?? defaultCart?.cartGroupID
    if (!cartGroupID) {
      toast.error("No cart selected. Please select a cart and try again.")
      return
    }

    try {
      setIsAdding(true)
      await dispatch(PostReorder({
        orderNumber: draft.orderNumber,
        cartGroupID,
        items,
      })).unwrap()
    } catch (error) {
      toast.error(typeof error === "string" ? error : error?.Msg || error?.message || error?.error || "Unable to add the reordered items to cart.")
      return
    } finally {
      setIsAdding(false)
    }

    toast.success("Items added to cart successfully.")
    onClose()
    onReorderSuccess?.()
    await fetchCustomerCart()
  }

  return (
    <Dialog open onOpenChange={(open) => { if (!open && !isAdding) onClose() }}>
      <DialogContent
        showCloseButton={false}
        className="z-[100] flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden border bg-card p-0 text-card-foreground shadow-xl sm:max-w-lg"
      >
        <DialogHeader className="shrink-0 flex-row items-start justify-between gap-3 border-b p-4">
          <div>
            <DialogTitle className="font-bold">Reorder</DialogTitle>
            <DialogDescription className="mt-1 text-xs">
              {t("orderNumber", { number: order.displayOrderNumber ?? order.orderNumber })}
            </DialogDescription>
          </div>
          <Button type="button" variant="ghost" size="icon-sm" onClick={onClose} disabled={isAdding} aria-label="Close">
            <X className="size-4" />
          </Button>
        </DialogHeader>

        <div className="min-h-0 max-h-[65vh] overflow-y-auto p-4">
          {items.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted-foreground">No items selected.</p>
          ) : (
            <div className="divide-y rounded-lg border">
              {items.map((item) => (
                <div key={item.draftId} className="relative flex gap-3 p-3">
                  {canRemoveItems && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="absolute top-2 right-2"
                      disabled={isAdding}
                      onClick={() => setDraft((current) => ({
                        ...current,
                        items: current.items.filter((candidate) => candidate.draftId !== item.draftId),
                      }))}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  )}

                  <div className="size-14 shrink-0 overflow-hidden rounded-md border bg-muted">
                    <ProductImage item={item} className="size-full object-cover" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate pr-6 text-sm font-bold">{item.name}</p>
                    <p className="wrap-anywhere text-xs text-muted-foreground">
                      {[
                        item.brand && `${t("brand")} ${item.brand}`,
                        item.packSize && `${t("packSize")} ${item.packSize}`,
                      ].filter(Boolean).join(" · ")}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">{t("itemNumber")} {item.itemNumber}</p>

                    <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
                      <div className="inline-flex items-center rounded-md border bg-background">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          className="size-7"
                          disabled={isAdding || item.quantity <= 1}
                          onClick={() => changeQuantity(item.draftId, -1)}
                          aria-label={`Decrease quantity for ${item.name}`}
                        >
                          <Minus className="size-3.5" />
                        </Button>
                        <span className="min-w-7 text-center text-xs font-semibold">{item.quantity}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          className="size-7"
                          disabled={isAdding}
                          onClick={() => changeQuantity(item.draftId, 1)}
                          aria-label={`Increase quantity for ${item.name}`}
                        >
                          <Plus className="size-3.5" />
                        </Button>
                      </div>
                      <div className="ml-auto text-right text-sm">
                        <p className="font-bold">{t("units", { count: item.quantity })}</p>
                        <p>{formatCurrency(item.quantity * item.unitPrice)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="shrink-0 border-t px-4 pt-4">
          <div className="space-y-2 pb-3 text-sm">
            <div className="flex justify-between gap-3">
              <span className="font-semibold">{t("totalUnits")}</span>
              <span className="font-bold">{totalUnits}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="font-semibold">{t("orderTotal")}</span>
              <span className="font-bold">{formatCurrency(totalPrice)}</span>
            </div>
          </div>
          <div className="flex justify-end gap-2 border-t py-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={isAdding}>Cancel</Button>
            <Button type="button" onClick={handleReorder} disabled={isAdding || items.length === 0}>
              <ShoppingCart aria-hidden="true" className="size-4" />
              {isAdding ? "Adding..." : "Add to Cart"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

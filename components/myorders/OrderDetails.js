"use client"

import { createPortal } from "react-dom"
import { useTranslations } from "next-intl"
import { toast } from "sonner"
import {
  Building2,
  CalendarClock,
  ChevronLeft,
  CircleDollarSign,
  Download,
  MapPin,
  Minus,
  Plus,
  PackageCheck,
  Phone,
  RotateCcw,
  Store,
  Trash2,
  Loader2,
  User,
  X,
} from "lucide-react"
import { useState, useEffect, useMemo } from "react"
import { useDispatch } from "react-redux"
import OrderItemRatings, { buildRatingsFormData } from "./OrderItemRatings"
import { myOrderitemsRating } from "../../redux/slices/postSlice"
import { GetinvoicePDF } from "../../redux/slices/getSlice"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useCart } from "@/app/context/app-context"
import { formatCurrency, statusStyles } from "./MyOrders"
import ProductImage from "@/components/product-image"
import { can, canAct, getManageableRoles } from "@/lib/permissions"


export default function OrderDetails({ order, onBack, onClose, onReorderSuccess }) {
  const dispatch = useDispatch()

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
  const { fetchCustomerCart, selectedCartGroupID } = useCart()
  const [isDownloadingInvoice, setIsDownloadingInvoice] = useState(false)
  console.log(order, "--find order in order details");
  const [reOrderModalOpen, setReOrderModalOpen] = useState(false);
  const [reOrderItems, setReOrderItems] = useState([]);
  const [ratingOrderId, setRatingOrderId] = useState(null);
  //reorderapi
  const [isReOrdering, setIsReOrdering] = useState(false);

  const t = useTranslations("myOrders")
  const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0)

  const [role, setRole] = useState(null)
  useEffect(() => {
    setRole(localStorage.getItem("roles"))
  }, [])

  const reorderOrderApi = async (orderNumber, items, cartGroupId) => {
    try {
      const url = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orders/reorder/${orderNumber}`;

      console.log("Reorder API URL:", url);

      const requestBody = {
        cartGroupID: cartGroupId,
        items: items.map((item) => ({
          itemNumber: String(item.itemNumber),
          quantity: Number(item.quantity),
        })),
      };

      console.log("Reorder Request Body:", requestBody);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
        body: JSON.stringify(requestBody),
      });

      console.log("Reorder HTTP Status:", response.status);
      console.log("Reorder HTTP OK:", response.ok);

      const responseText = await response.text();

      console.log("Reorder Raw Response:", responseText);

      let result = null;

      try {
        result = responseText ? JSON.parse(responseText) : null;
      } catch (error) {
        console.warn("Reorder response is not JSON:", responseText);
      }

      console.log("Reorder Parsed Response:", result);

      if (!response.ok) {
        throw new Error(
          result?.Msg ||
          result?.message ||
          result?.error ||
          `Unable to reorder. HTTP ${response.status}`,
        );
      }

      if (!result?.success) {
        throw new Error(
          result?.Msg ||
          result?.message ||
          result?.error ||
          "Failed to reorder.",
        );
      }

      return result;
    } catch (error) {
      console.error("Reorder API Error:", error);
      throw error;
    }
  };
  const handleDownloadInvoice = async () => {
    const invoiceNumber = String(order?.invoiceNumber ?? "").trim()

    if (!invoiceNumber) {
      toast.error("Invoice number is missing.")
      return
    }

    try {
      setIsDownloadingInvoice(true)
      await dispatch(GetinvoicePDF(invoiceNumber)).unwrap()
    } catch (error) {
      console.error("PDF download failed:", error)
      toast.error(
        typeof error === "string"
          ? error
          : error?.Msg || error?.message || "Unable to download invoice."
      )
    } finally {
      setIsDownloadingInvoice(false)
    }
  }
  const getItemNumber = (item) =>
    String(item.itemNumber ?? item.sku ?? item.itemCode ?? "").trim()

  const handleReorder = async () => {
    console.log("handleReorder clicked", reOrderItems)

    if (!order?.orderNumber) {
      toast.error("Order number is missing.")
      return
    }

    const requestItems = reOrderItems.map((item) => ({
      itemNumber: getItemNumber(item),
      quantity: Number(item.quantity) || 0,
    }))

    if (!requestItems.length) {
      toast.error("Please select at least one item.")
      return
    }

    // Stop before calling the API if any item number is missing
    const invalid = requestItems.filter((i) => !i.itemNumber || i.quantity < 1)
    if (invalid.length) {
      console.error("Invalid reorder items:", invalid, "source items:", reOrderItems)
      toast.error("Some items have no item number, so they can't be reordered.")
      return
    }
    if (!selectedCartGroupID) {
      toast.error("No cart selected. Please select a cart and try again.")
      return
    }
    try {
      setIsReOrdering(true)
      const result = await reorderOrderApi(order.orderNumber, requestItems, selectedCartGroupID)

      if (result?.success) {
        toast.success("Items added to cart successfully.")
        setReOrderModalOpen(false)
        setReOrderItems([])
        onReorderSuccess?.()
        fetchCustomerCart(localStorage.getItem("custnmbr"))
      }
    } catch (error) {
      console.error("Reorder failed:", error)
      toast.error(error?.message || "Unable to add the reordered items to cart.")
    } finally {
      setIsReOrdering(false)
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
        lockedMap[item.id] = {
          rating: s.isPositive ? "up" : "down",
          review: s.review || "",
          image: s.reviewImageUrl || "",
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
              {t("orderNumber", { number: order.orderNumber })}
            </p>

            <Badge className={cn("h-auto shrink-0 px-2 py-0.5 text-[10px] leading-none ring-1", statusStyles[order.statusTone])}>
              {order.status}
            </Badge>
          </div>

          <h2 className="mt-3 text-lg font-bold leading-tight sm:text-xl">
             {t("deliveryOn", { deliveryDate: formatDisplayDate(order.deliveryDate) })}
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
                {t("placedOnLabel")}{" "}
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
              {t("orderType")}
            </p>
            <p className="break-words text-[11px] font-bold leading-snug sm:text-xs">
              {order.type}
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
          <Button variant="link" size="sm" className="h-auto p-0" onClick={() => setRatingOrderId(order.id)}>Rate items</Button>
        </div>
        <OrderItemRatings key={order.id} open={ratingOrderId === order.id} onOpenChange={(open) => setRatingOrderId(open ? order.id : null)} items={order.items}
          ratings={ratings}
          onSubmit={handleSubmitRatings}
        />

        <div className="mt-3 divide-y rounded-lg border">
          {order.items.map((item) => {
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

      {order.status !== "Order Sent" && (
        <div className="z-10 shrink-0 border-t bg-card p-3 sm:p-4">
          <div className="grid grid-cols-2 gap-3">
            {/* ReOrder - Left */}
            <Button
              variant="default"
              className="h-11 w-full"
              onClick={() => {
                setReOrderItems(
                  order.items.map((item) => {
                    const qty = Number(item.quantity) || 1
                    return {
                      ...item,
                      quantity: qty,
                      unitPrice: (Number(item.price) || 0) / qty,
                    }
                  })
                )
                setReOrderModalOpen(true)
              }}
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Reorder
            </Button>

            <Button
              variant="default"
              className="h-11 w-full"
              disabled={isDownloadingInvoice}
              onClick={handleDownloadInvoice}
            >
              {isDownloadingInvoice ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Downloading
                </>
              ) : (
                <>
                  <Download className="size-4" />
                  {t("downloadInvoice")}
                </>
              )}
            </Button>
          </div>
        </div>
      )}

      {/* For modal */}
      {reOrderModalOpen && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl border bg-card shadow-xl">

            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b p-4">
              <div>
                <h2 className="text-base font-bold">
                  Reorder
                </h2>

                <p className="mt-1 text-xs text-muted-foreground">
                  {t("orderNumber", { number: order.orderNumber })}
                </p>
              </div>

              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setReOrderModalOpen(false)}
                aria-label="Close"
              >
                <X className="size-4" />
              </Button>
            </div>

            {/* Modal Content */}
            <div className="max-h-[65vh] overflow-y-auto p-4">


              <div className="mt-0 divide-y rounded-lg border">
                {reOrderItems.map((item) => {
                  const quantity = Number(item.quantity) || 1
                  const unitPrice = Number(item.unitPrice) || 0
                  const itemTotal = quantity * unitPrice
                  // const price = Number(item.price) || 0
                  // const itemTotal = quantity * price
                  return (
                    <div
                      key={item.id}
                      className="relative flex gap-3 p-3"
                    >
                      {/* Delete Button - Top Right */}
                      {can(role, "orderGuide.groupMove") && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          className="absolute right-2 top-2"
                          onClick={() => {
                            setReOrderItems((currentItems) =>
                              currentItems.filter(
                                (currentItem) =>
                                  currentItem.id !== item.id
                              )
                            )
                          }}
                          aria-label="Delete product"
                        >
                          <Trash2 className="size-4 text-destructive" />
                        </Button>
                      )}

                      {/* Product Image */}
                      <div className="relative size-14 shrink-0 overflow-hidden rounded-md border bg-muted">
                        {/* <img
                          src={item.image}
                          alt={item.name}
                          className="size-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none"
                          }}
                        /> */}
                        <ProductImage
                          item={item}
                          className="size-full object-cover"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold">
                          {item.name}
                        </p>

                        <p className="truncate text-xs text-muted-foreground">
                          {t("brand")} {item.brand}
                        </p>

                        <p className="truncate text-xs text-muted-foreground">
                          {t("packSize")} {item.packSize}
                        </p>

                        <p className="truncate text-xs text-muted-foreground">
                          {t("itemNumber")} {item.itemNumber}
                        </p>

                        {/* Quantity Selector */}
                        <div className="mt-2 inline-flex items-center rounded-md border bg-background">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            className="size-7"
                            onClick={() => {
                              setReOrderItems((currentItems) =>
                                currentItems.map((currentItem) =>
                                  currentItem.id === item.id
                                    ? {
                                      ...currentItem,
                                      quantity: Math.max(
                                        1,
                                        Number(currentItem.quantity) - 1
                                      ),
                                    }
                                    : currentItem
                                )
                              )
                            }}
                          >
                            <Minus className="size-3.5" />
                          </Button>

                          <span className="min-w-7 text-center text-xs font-semibold">
                            {quantity}
                          </span>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            className="size-7"
                            onClick={() => {
                              setReOrderItems((currentItems) =>
                                currentItems.map((currentItem) =>
                                  currentItem.id === item.id
                                    ? {
                                      ...currentItem,
                                      quantity:
                                        Number(currentItem.quantity) + 1,
                                    }
                                    : currentItem
                                )
                              )
                            }}
                          >
                            <Plus className="size-3.5" />
                          </Button>
                        </div>
                      </div>

                      {/* Units / Price */}
                      <div className="w-20 shrink-0 pt-8 absolute bottom-2 right-2 text-right">
                        <p className="text-sm font-bold">
                          {t("units", { count: quantity })}
                        </p>

                        <p className="mt-1 text-sm">
                          {formatCurrency(itemTotal)}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>


            </div>

            <div className="flex flex-col gap-2 border-t p-4 pb-0">
              {/* Order Summary */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="font-semibold">
                    {t("totalUnits")}
                  </span>

                  <span className="font-bold">
                    {reOrderItems.reduce(
                      (sum, item) =>
                        sum + (Number(item.quantity) || 0),
                      0
                    )}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="font-semibold">
                    {t("orderTotal")}
                  </span>

                  <span className="font-bold">
                    {formatCurrency(
                      reOrderItems.reduce(
                        (sum, item) =>
                          sum +
                          (Number(item.quantity) || 0) *
                          (Number(item.unitPrice) || 0),
                        0
                      )
                    )}
                  </span>
                </div>
              </div>
              {/* Modal Footer */}
              <div className="flex justify-end gap-2 border-t p-4">
                <Button
                  variant="outline"
                  onClick={() => setReOrderModalOpen(false)}
                  disabled={isReOrdering}
                >
                  Cancel
                </Button>

                <Button
                  onClick={handleReorder}
                  disabled={isReOrdering || reOrderItems.length === 0}
                >
                  {isReOrdering ? "Adding..." : "Add to Cart"}
                </Button>
                {/* <Button
                variant="outline"
                onClick={() => setReOrderModalOpen(false)}
              >
                Cancel
              </Button>

              <Button
                onClick={() => {
                  // ReOrder action will be added here
                }}
              >
                Add to Cart
              </Button> */}
              </div>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </section>
  )
}

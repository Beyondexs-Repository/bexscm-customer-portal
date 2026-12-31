"use client";

import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GetItems } from "../../redux/slices/getSlice";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  ArrowLeft,
  ChevronLeft,
  ShoppingCart,
  Star,
} from "lucide-react";

import { useCart, useQuickOrders } from "@/app/context/app-context";
import { OrderGuidePickerDialog } from "@/components/Catalog/OrderGuidePickerDialog";
import { isProductInOrderGuide } from "@/lib/order-guide-membership";
import { getCategoryPlaceholderImage } from "@/lib/category-placeholder-images";
import { getProductGalleryImages } from "@/lib/catalog-products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LoadingState } from "@/components/ui/loading-state";
import { cn } from "@/lib/utils";
import { QuantityInput } from "@/components/Catalog/Quantityinput";
import ProductImage from "@/components/product-image";
import { useCanViewPrice } from "@/components/Catalog/CatalogCard";

const orderButtonClassName =
  "h-11 gap-1 rounded-full px-2 py-0 text-[13px] font-bold leading-tight md:h-10 md:px-1 md:text-[10px] md:@min-[400px]:px-2 md:@min-[400px]:text-xs md:@min-[480px]:text-sm";

function formatPrice(price, unit) {
  return `$${Number(price).toFixed(2)} / ${unit}`;
}

function ProductGallery({ product }) {
  const { images } = product;
  const [selectedImage, setSelectedImage] = useState(null);
  const activeImage = images.includes(selectedImage) ? selectedImage : product.image;

  return (
    <div className="mx-auto grid w-full min-w-0 max-w-[26rem] grid-cols-1 gap-4 self-start">
      <ProductImage
        item={product}
        src={activeImage}
        className="mx-auto h-auto max-h-[17rem] max-w-full object-contain sm:max-h-[21.5rem]"
      />

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto p-1">
          {images.map((image, index) => {
            const selected = image === activeImage;

            return (
              <button
                key={image}
                type="button"
                aria-pressed={selected}
                className={cn(
                  "relative size-16 shrink-0 overflow-hidden rounded-md border",
                  selected
                    ? "border-primary ring-2 ring-primary/20"
                    : "hover:border-primary",
                )}
                onClick={() => setSelectedImage(image)}
              >
                <ProductImage
                  item={product}
                  src={image}
                  alt={`${product.name} image ${index + 1}`}
                  className="absolute inset-0 size-full object-contain"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ProductDetails({ productId, backHref }) {
  const t = useTranslations("catalog");
  const canViewPrice = useCanViewPrice();

  const {
    items: cartItems,
    addItem,
    incrementItem,
    decrementItem,
    setItemQuantity,
  } = useCart()
  const {
    quickOrders,
    addProductToQuickOrder,
    removeProductFromQuickOrder,
  } = useQuickOrders()
  const catalogPath = backHref ?? "/catalog"
  
const dispatch = useDispatch();
const itemsData = useSelector((state) => state.getSlice.itemsData);
const itemsStatus = useSelector((state) => state.getSlice.itemsStatus);

// The page can be opened directly by URL, so the store may be empty
useEffect(() => {
  if (itemsStatus === "idle") dispatch(GetItems());
}, [itemsStatus, dispatch]);

  const rawItems = itemsData;

//   useEffect(() => {
//     let isMounted = true;
//  async function loadLiveItems() {
//   try {
//     const apiItems = await GetItems();
//     const list = Array.isArray(apiItems) ? apiItems : apiItems?.data ?? [];
//     const flat = list.map((entry) => ({
//       ...(entry.item ?? entry),
//       inOrderGuide: entry.inOrderGuide ?? false,
//     }));

//     if (isMounted && flat.length > 0) {
//       setRawItems(flat);
//     }
//   } catch (err) {
//     console.warn("Failed to fetch live items in ProductDetails:", err);
//   }
// }
//     loadLiveItems();
//     return () => {
//       isMounted = false;
//     };
//   }, []);

  const product = useMemo(
    () =>
      rawItems
        .map((item, index) => {
          const categoryName = (item.MainGroup || item.mainGroup)?.trim() || "Other";
          const subcategoryName = (item["Sub-Group"] || item.subGroup || item.SubGroup)?.trim() || "Other";
          const id = (item.ITEMNMBR || item.itemnmbr)?.trim() || "";
          const brand = (item.ppc_Brand || item.brand || item.itmshnam)?.trim() || "";
          const name = (item.ItemName || item.itemName || item.ITEMDESC || item.itemdesc)?.trim() || "";
          const unit = (item.UOMSCHDL || item.uomschdl)?.trim() || "unit";
          const packSize = String(item.ppc_PackSize || item.ppc_packSize || item.packSize || "").trim();
          const price = Number(item.QTYBSUOM ?? item.qtybsuom ?? item.avgWeight) || 0;
          const images = getProductGalleryImages({
            image: item.image ?? item.Image ?? item.IMAGE,
            images: Array.isArray(item.images) ? item.images : [],
          });
          const image = images[0] ?? getCategoryPlaceholderImage(categoryName);

          return {
            category: categoryName,
            id,
            brand,
            name,
            sku: id,
            unit,
            packSize,
            price,
            subcategory: subcategoryName,
            fallbackImageIndex: index,
            image,
            images,
          };
        })
        .find((item) => item.id === productId),
    [rawItems, productId],
  );
  const [draftQuantity, setDraftQuantity] = useState(1);
  const [orderGuideOpen, setOrderGuideOpen] = useState(false);

  const cartItem = cartItems.find((item) => item.id === product?.id);
  const isInCart = Boolean(cartItem);
  const quantity = cartItem?.quantity ?? draftQuantity;
  function handleQuantitySet(target) {
    if (!isInCart) {
      setDraftQuantity(target);
      return;
    }
    setItemQuantity(product.id, target);
  }

  const isInOrderGuide = quickOrders.some((order) => isProductInOrderGuide(order, product?.id));

  if (!product && (itemsStatus === "idle" || itemsStatus === "loading")) {
    return <LoadingState className="min-h-full">Loading product…</LoadingState>;
  }

if (itemsStatus === "failed") {
  return (
    <main className="grid h-full place-items-center p-4">
      <section role="alert" className="grid gap-3 text-center">
        <p>Unable to load this product from the API.</p>
        <Button variant="outline" onClick={() => dispatch(GetItems())}>Try again</Button>
      </section>
    </main>
  );
}

if (!product) {
  return (
    <main className="grid h-full min-h-0 place-items-center p-4">
      <section className="grid max-w-md gap-4 rounded-lg border bg-card p-6 text-center shadow-sm">
        <h1 className="text-xl font-bold">{t("productNotFound")}</h1>
        <p className="text-sm text-muted-foreground">
          The product you are looking for is unavailable or has been removed.
        </p>
        <Button asChild>
          <Link href={catalogPath}>
            <ChevronLeft className="size-4" />
            {t("backToCatalog")}
          </Link>
        </Button>
      </section>
    </main>
  );
}
  // if (!product && (itemsStatus === "idle" || itemsStatus === "loading")) {
  //   return (
  //     <main className="grid h-full min-h-0 place-items-center p-4">
  //       <section className="grid max-w-md gap-4 rounded-lg border bg-card p-6 text-center shadow-sm">
  //         <h1 className="text-xl font-bold">{t("productNotFound")}</h1>
  //         <p className="text-sm text-muted-foreground">
  //           The product you are looking for is unavailable or has been removed.
  //         </p>
  //         <Button asChild>
  //           <Link href={catalogPath}>
  //             <ChevronLeft className="size-4" />
  //             {t("backToCatalog")}
  //           </Link>
  //         </Button>
  //       </section>
  //     </main>
  //   );
  // }

  return (
    <main className="min-h-screen bg-background">
      <div className="sticky top-0 z-30 bg-background/95 px-4 py-3 backdrop-blur">
        <Link
          href={catalogPath}
          className="inline-flex h-7 items-center gap-1 rounded-sm text-[0.8rem] font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-6">
        <ProductGallery key={product.id} product={product} />

        <section className="@container min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{product.category}</Badge>
            <Badge variant="outline">{product.subcategory}</Badge>
          </div>

          <h1 className="mt-4 text-2xl font-semibold leading-tight sm:text-3xl">
            {product.name}
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            SKU: {product.sku}
          </p>

          <div className="mt-4 border-b pb-4">
            {canViewPrice && (
              <p className="text-3xl font-bold">
                {formatPrice(product.price, product.unit)}
              </p>
            )}
            <p className="mt-2 text-sm font-semibold text-green-600">
              {t("inStock")}
            </p>
          </div>

          <div className="mt-5 space-y-3 text-sm">
            <div className="grid grid-cols-[120px_1fr] gap-3">
              <span className="font-semibold">{t("unit")}</span>
              <span>{product.unit}</span>
            </div>

            <div className="grid grid-cols-[120px_1fr] gap-3">
              <span className="font-semibold">{t("packSizeLabel")}</span>
              <span>{product.packSize || "—"}</span>
            </div>

            <div className="grid grid-cols-[120px_1fr] gap-3">
              <span className="font-semibold">{t("category")}</span>
              <span>{product.category}</span>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-2 md:grid-cols-[minmax(0,1fr)_repeat(2,minmax(0,2fr))]">
            <div className="grid h-11 grid-cols-[1fr_1.8fr_1fr] overflow-hidden rounded-md border bg-background md:h-10">
              <Button
                variant="ghost"
                size="icon-sm"
                className="h-full w-full rounded-none p-0 font-bold"
                onClick={() => {
                  if (isInCart) {
                    decrementItem(product.id);
                    return;
                  }

                  setDraftQuantity((current) => Math.max(1, current - 1));
                }}
              >
                <span className="grid size-full place-items-center">-</span>
              </Button>

              <QuantityInput
                value={quantity}
                label={`${product.name} quantity`}
                onCommit={handleQuantitySet}
                className="w-full bg-transparent text-xs font-bold md:text-[10px] md:@min-[400px]:text-sm"
              />

              <Button
                variant="ghost"
                size="icon-sm"
                className="h-full w-full rounded-none p-0 font-bold"
                onClick={() => {
                  if (isInCart) {
                    incrementItem(product.id);
                    return;
                  }

                  setDraftQuantity((current) => current + 1);
                }}
              >
                <span className="grid size-full place-items-center">+</span>
              </Button>
            </div>

            <Button
              className={orderButtonClassName}
              variant={isInCart ? "secondary" : "default"}
              onClick={() => {
                if (!isInCart) {
                  addItem(product, draftQuantity);
                }
              }}
            >
              <ShoppingCart className="size-4 md:hidden md:@min-[400px]:block" />
              {isInCart ? t("addedToCart") : t("addToCart")}
            </Button>
            <Button
              variant={isInOrderGuide ? "default" : "outline"}
              className={cn(
                orderButtonClassName,
                "col-span-2 md:col-span-1",
                isInOrderGuide && "border-sky-500 bg-sky-500 text-white hover:bg-sky-500 hover:text-white dark:border-sky-400 dark:bg-sky-500 dark:text-white dark:hover:bg-sky-500 dark:hover:text-white",
              )}
              onClick={() => setOrderGuideOpen(true)}
            >
              <Star className={cn("size-4 md:hidden md:@min-[400px]:block", isInOrderGuide && "fill-current")} />
              {t("addToOrderGuide")}
            </Button>
          </div>
        </section>
      </div>

      <OrderGuidePickerDialog
        product={product}
        quickOrders={quickOrders}
        open={orderGuideOpen}
        onOpenChange={setOrderGuideOpen}
        onAdd={addProductToQuickOrder}
        onRemove={removeProductFromQuickOrder}
      />

      <section className="mx-auto max-w-7xl border-t px-4 py-8 lg:px-6">
        <h2 className="text-xl font-bold">{t("productDescription")}</h2>

        <p className="mt-3 max-w-4xl leading-7 text-muted-foreground">
          Fresh, reliable product packed for Bex SCM ordering. This
          product is suitable for restaurants, retailers, catering services, and
          business buyers who need consistent quality and dependable supply.
        </p>

        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li>• {t("desc1")}</li>
          <li>• {t("desc2")}</li>
          <li>• {t("desc3")}</li>
          <li>• {t("desc4")}</li>
        </ul>
      </section>

    </main>
  );
}
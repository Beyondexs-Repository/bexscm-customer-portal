import { useEffect, useMemo } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getCatalogProducts } from "@/lib/catalog-products"
import { getCustomerNumber } from "@/lib/customer"
import { GetItems } from "@/redux/slices/getSlice"

export function useGuideProducts(products) {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.getSlice.itemsData)
  const status = useSelector((state) => state.getSlice.itemsStatus)

  useEffect(() => {
    if (products.length && status === "idle" && getCustomerNumber()) dispatch(GetItems())
  }, [dispatch, products.length, status])

  const catalog = useMemo(
    () => new Map(getCatalogProducts(items).map((item) => [item.id, item])),
    [items],
  )

  return useMemo(() => products.map((product) => {
    const sku = String(product.sku || product.itemNumber || "").trim()
    const item = catalog.get(sku)
    if (!sku || !item) return product

    // Quick Order uses catalog details. For order guides, use the catalog as a fallback.
    const [primary, fallback] = product.guideId ? [item, product] : [product, item]
    return {
      ...product,
      price: primary.price || fallback.price,
      unit: primary.unit && primary.unit !== "unit" ? primary.unit : fallback.unit || "unit",
      packSize: primary.packSize || fallback.packSize,
    }
  }), [products, catalog])
}

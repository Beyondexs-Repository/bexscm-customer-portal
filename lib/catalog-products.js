import { resolveItemImageUrl } from "@/lib/api/itemsApi"

export function getCatalogProducts(items = []) {
  return items.map(item => ({
    ...item,
    id: String(item.ITEMNMBR ?? item.itemnmbr ?? item.itemNumber ?? item.ItemNumber ?? item.sku ?? item.id ?? "").trim(),
    name: item.ItemName ?? item.itemName ?? item.ITEMDESC ?? item.name ?? "",
    price: Number(item.QTYBSUOM ?? item.qtybsuom) || Number(item.price) || 0,
    unit: String(item.UOMSCHDL || item.uomschdl || item.unit || "").trim(),
    packSize: String(item.ppc_PackSize || item.ppc_packSize || item.packSize || "").trim(),
    image: item.image ?? item.Image ?? item.IMAGE,
  }))
}

export function formatProductPrice(price, unit) {
  if (!Number.isFinite(price) || price <= 0) return "—"
  return `$${price.toFixed(2)} / ${unit || "unit"}`
}

export function findCatalogProduct(productId, items = []) {
  return getCatalogProducts(items).find(product => product.id === String(productId).trim() || product.slug === productId)
}

export function getProductGalleryImages(product) {
  if (!product) return []
  return [...new Set([product.image, ...(product.images ?? [])].map(resolveItemImageUrl).filter(Boolean))].slice(0, 5)
}

export function isProductInGroup(group, productId) {
  const sku = String(productId ?? "").trim()
  if (!sku) return false

  return Boolean(group.products?.some((product) => {
    const itemNumber = product.itemNumber || product.itemnumber || product.ITEMNMBR || product.itemnmbr || product.sku || product.id
    return String(itemNumber ?? "").trim() === sku
  }))
}

export function isProductInOrderGuide(order, productId) {
  return isProductInGroup({ products: order.ungroupedItems }, productId)
    || Boolean(order.groups?.some((group) => isProductInGroup(group, productId)))
}

import { apiFetch } from "./apiClient"

export function getAllOrderGuideProducts(order) {
  const products = new Map()
  for (const group of order.groups) {
    for (const product of group.products) products.set(product.id, product)
  }
  for (const product of order.ungroupedItems ?? []) {
    if (!products.has(product.id)) products.set(product.id, product)
  }
  return [...products.values()]
}

async function saveGuideRecord(path, method, body) {
  const result = await apiFetch(path, { method, body: JSON.stringify(body) })
  if (!result?.success) {
    throw new Error(result?.Msg || result?.message || result?.error || "Unable to save order guide changes.")
  }
  return result
}

// export function createOrderGuide({ name, custnmbr, createdBY }) {
//   return saveGuideRecord("/orderguides", "POST", { name, custnmbr, createdBY })
// }

export function createOrderGuideGroup({ orderGuideID, name, createdBY }) {
  return saveGuideRecord("/orderguidegroups", "POST", { orderGuideID, name, createdBY })
}

// export function renameOrderGuide(id, name, modifyBY) {
//   return saveGuideRecord(`/orderguides/${encodeURIComponent(id)}`, "PUT", { name, modifyBY })
// }

export function renameOrderGuideGroup(id, name, modifyBY) {
  return saveGuideRecord(`/orderguidegroups/${encodeURIComponent(id)}`, "PUT", { name, modifyBY })
}

async function readOrderGuideRows(path, signal) {
  const result = await apiFetch(path, { signal })
  if (result?.success === false) {
    throw new Error(result.Msg || result.message || "Unable to load order guide data.")
  }

  const rows = Array.isArray(result) ? result : result?.data
  if (!Array.isArray(rows)) throw new Error("Unexpected order guide response.")
  return rows
}

function mapOrderGroupItemToProduct(item) {
  const itemNumber = String(item.itemNumber || item.ItemNumber || item.itemnumber || item.ITEMNMBR || item.itemnmbr || item.sku || "").trim()
  const name = item.itemName ?? item.itemname ?? item.ItemName ?? item.itemdesc ?? ""
  const par = item.parValue ?? item.par

  return {
    id: String(item.orderGroupItemID),
    orderGroupItemID: item.orderGroupItemID,
    orderGuideGroupID: item.orderGuideGroupID,
    sku: itemNumber,
    itemNumber,
    name,
    itemName: name,
    brand: item.brand ?? item.ppc_Brand ?? "",
    unit: String(item.unit || item.uomschdl || item.UOMSCHDL || "").trim() || "unit",
    packSize: String(item.ppc_PackSize || item.ppc_packSize || item.packSize || "").trim(),
    price: Number(item.price) || Number(item.qtybsuom ?? item.QTYBSUOM) || 0,
    category: item.category ?? item.mainGroup ?? item.MainGroup ?? "",
    subcategory: item.subcategory ?? item.subGroup ?? item["Sub-Group"] ?? "",
    image: item.image ?? item.Image ?? "",
    quantity: Number(item.quantity ?? 0),
    par: par == null ? null : String(par),
    notes: item.notes ?? "",
    essentialItems: Boolean(item.essentialItems),
  }
}

export async function fetchOrderGuideProducts(groupId, signal) {
  const rows = await readOrderGuideRows(`/ordergroupitems/group/${encodeURIComponent(groupId)}`, signal)
  return rows.map(mapOrderGroupItemToProduct)
}

export async function fetchOrderGuideGroups(orderId, signal) {
  const rows = await readOrderGuideRows(`/orderguidegroups/orderguide/${encodeURIComponent(orderId)}`, signal)
  return Promise.all(rows.map(async (group) => {
    const id = String(group.orderGuideGroupID)
    return {
      id,
      name: group.name,
      products: await fetchOrderGuideProducts(id, signal),
    }
  }))
}

export async function fetchOrderGuides(customerNumber, signal) {
  const rows = await readOrderGuideRows(`/orderguides/customer/full/${encodeURIComponent(customerNumber)}`, signal)
  return Promise.all(rows.map(async (guide) => {
    const id = String(guide.orderGuideID)
    const ungroupedItems = Array.isArray(guide.items) ? guide.items.map(mapOrderGroupItemToProduct) : []

    return {
      id,
      name: guide.name,
      custnmbr: guide.custnmbr,
      sequence: guide.sequence,
      isDefault: guide.defaultOrderGuide === "Y",
      createdBY: guide.createdBY,
      createdDTS: guide.createdDTS,
      modifyBY: guide.modifyBY,
      updatedAt: guide.updatedDTS || guide.createdDTS,
      quickOrder: guide.quickOrder,
      groups: await fetchOrderGuideGroups(id, signal),
      ungroupedItems,
      ungroupedCount: ungroupedItems.length,
    }
  }))
}

export async function updateDefaultOrderGuide({ orderGuideID, custnmbr, modifyBY }) {
  const result = await apiFetch("/orderguides/default", {
    method: "PUT",
    body: JSON.stringify({ orderGuideID, custnmbr, modifyBY }),
  })

  if (result?.success === false) {
    throw new Error(result.Msg || result.message || "Unable to set the default order guide.")
  }
}

export const ranges = ["7d", "30d", "last-month", "3m", "6m", "custom"]
export const sorts = ["newest", "oldest", "highest", "lowest"]
export const types = ["all", "app", "web", "others", "unknown"]
export const statuses = ["all", "upcoming", "delivered", "past", "unknown"]

const clean = (value) => String(value ?? "").trim()
const key = (value) => clean(value).toLowerCase()
const pad = (number) => String(number).padStart(2, "0")
const toISO = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

// Keep API calendar dates in local time, including ISO timestamps near midnight.
export function parseHistoryDate(value) {
  const text = clean(value)
  if (!text) return null
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(text)
  const us = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(text)
  if (iso || us) {
    const [year, month, day] = (iso ? iso.slice(1) : [us[3], us[1], us[2]]).map(Number)
    const date = new Date(year, month - 1, day)
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? date : null
  }
  const date = new Date(text)
  return Number.isNaN(date.getTime()) ? null : date
}

export function dateRange(range, today = new Date()) {
  if (range === "all") return { range, from: "", to: "" }
  const year = today.getFullYear()
  const month = today.getMonth()
  if (range === "last-month") {
    return { range, from: toISO(new Date(year, month - 1, 1)), to: toISO(new Date(year, month, 0)) }
  }
  const from = new Date(today)
  if (range === "3m" || range === "6m") {
    const target = month - (range === "3m" ? 3 : 6)
    const lastDay = new Date(year, target + 1, 0).getDate()
    from.setMonth(target, Math.min(today.getDate(), lastDay))
  } else {
    from.setDate(today.getDate() - (range === "30d" ? 29 : 6))
  }
  return { range, from: toISO(from), to: toISO(today) }
}

export function invoiceFilters(params) {
  const from = params.get("from")
  const to = params.get("to")
  const range = params.get("range")
  const type = params.get("type")
  const status = params.get("status")
  const sort = params.get("sort")
  const validDate = (date) => /^\d{4}-\d{2}-\d{2}$/.test(date) && parseHistoryDate(date)
  const dates = validDate(from) && validDate(to) && from <= to
    ? { range: "custom", from, to }
    : dateRange(ranges.includes(range) && range !== "custom" ? range : "7d")
  return {
    ...dates,
    type: types.includes(type) ? type : "all",
    status: statuses.includes(status) || status?.startsWith("exact:") ? status : "all",
    sort: sorts.includes(sort) ? sort : "newest",
  }
}

export function invoiceFilterParams({ range, from, to, status, type, sort }) {
  const params = new URLSearchParams(range === "custom" ? { from, to } : { range })
  if (status !== "all") params.set("status", status)
  if (type !== "all") params.set("type", type)
  if (sort !== "newest") params.set("sort", sort)
  return params
}

export function isUpcomingOrder(order) {
  return /sent|created|pending|open|processing/i.test(order.status || "")
}

export function isDeliveredOrder(order) {
  return /delivered|completed/i.test(order.status || "")
}

export function orderType(order) {
  return clean(order.type) || clean(order.createType) || clean(order.orderType) || clean(order.source)
}

export function matchesOrderFilters(order, { type, status }) {
  const source = key(orderType(order))
  const bucket = !source ? "unknown" : ["app", "web"].includes(source) ? source : "others"
  if (type !== "all" && type !== bucket) return false
  if (status === "all") return true
  const current = key(order.status)
  if (!current) return status === "unknown"
  if (status === "delivered") return isDeliveredOrder(order)
  if (status === "upcoming") return isUpcomingOrder(order)
  if (status === "past") return !isUpcomingOrder(order)
  return status === `exact:${current}`
}

export function statusOptions(records, selected) {
  const options = new Map()
  for (const record of records) {
    const status = clean(record.status)
    if (status && !statuses.includes(key(status))) options.set(`exact:${key(status)}`, status)
  }
  if (selected.startsWith("exact:") && !options.has(selected)) options.set(selected, selected.slice(6))
  return [...options].sort((a, b) => a[1].localeCompare(b[1]))
}

// Some orders provide the placement time separately from the calendar date.
function historyTime(date, raw, placedAt) {
  if (!date) return null
  const time = clean(placedAt) || clean(raw).match(/\d{1,2}:\d{2}(?::\d{2})?\s*(?:am|pm)?/i)?.[0]
  const parts = time?.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(am|pm)?/i)
  if (!parts) return date.getTime()
  const hour = parts[4] ? Number(parts[1]) % 12 + (key(parts[4]) === "pm" ? 12 : 0) : Number(parts[1])
  return date.setHours(hour, Number(parts[2]), Number(parts[3] || 0))
}

// Missing dates always sort last. Decorate first so each date is parsed only once.
export function sortHistory(records, { sort, from, to }, getDate) {
  const entries = []
  for (const record of records) {
    const raw = getDate(record)
    const date = parseHistoryDate(raw)
    const day = date && toISO(date)
    if (from && (!day || day < from || day > to)) continue
    entries.push({ record, time: historyTime(date, raw, record.placedAt) })
  }
  entries.sort((a, b) => {
    if (sort === "highest" || sort === "lowest") {
      return ((Number(a.record.total) || 0) - (Number(b.record.total) || 0)) * (sort === "highest" ? -1 : 1)
    }
    if (a.time == null || b.time == null) return Number(a.time == null) - Number(b.time == null)
    return (a.time - b.time) * (sort === "oldest" ? 1 : -1)
  })
  return entries.map(({ record }) => record)
}

export function ordersByInvoice(orders) {
  const index = new Map()
  for (const order of orders) {
    const number = key(order.invoiceNumber || order.invoiceNo)
    if (number) index.set(number, order)
  }
  return index
}

export function invoiceOrderFields(invoice, index) {
  const details = invoice.details ?? {}
  const order = index.get(key(invoice.invoiceNo || details.InvoiceNo))
  return {
    type: clean(invoice.orderType) || clean(details.OrderType) || clean(invoice.createType) ||
      clean(details.CreateType) || orderType(order ?? {}) || clean(invoice.type) || clean(details.Type),
    status: clean(invoice.orderStatus) || clean(details.OrderStatus) || clean(order?.status) ||
      clean(invoice.status) || clean(details.Status),
  }
}

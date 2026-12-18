import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"
import { toast } from "sonner"
import { requireCustomerNumber } from "@/lib/customer"
import { getPastSunday } from "./configSlice";

// ─── Inline API helper (no lib/api dependency — Crea pattern) ───────────────
// All axios calls are written directly inside each thunk's try block.
// Base URL and token come from environment variables.

// ============================================================
// INITIAL STATE  (Crea pattern — Data / Loading / Status / Error per thunk)
// ============================================================
const initialState = {

  // ── CART_GET /overview ─────────────────────────────
  GetCartData: [],
  GetCartLoading: false,
  GetCartStatus: "idle",
  GetCartError: null,
  GetCartRequestId: null,

  // ── CARTGROUPS_GET /overview ─────────────────────────────
  GetCartGroupsData: null,
  GetCartGroupsLoading: false,
  GetCartGroupsStatus: "idle",
  GetCartGroupsError: null,



  // ── Catalog Items  GET /items ─────────────────────────────
  itemsData: [],
  itemsLoading: false,
  itemsStatus: "idle",
  itemsError: null,

  // ── Customer Orders  GET /customers/{custnmbr}/orders ─────
  ordersData: [],
  ordersLoading: false,
  ordersStatus: "idle",
  ordersError: null,

  // ── Order Guide List  GET /orderguides/customer/{custnmbr} ─
  orderGuideListData: [],
  orderGuideListLoading: false,
  orderGuideListStatus: "idle",
  orderGuideListError: null,

  // ── Order Guide Groups  GET /orderguidegroups/orderguide/{id} ─
  orderGuideGroupsData: [],
  orderGuideGroupsLoading: false,
  orderGuideGroupsStatus: "idle",
  orderGuideGroupsError: null,

  // ── Order Group Items  GET /ordergroupitems/group/{id} ────
  orderGroupItemsData: [],
  orderGroupItemsLoading: false,
  orderGroupItemsStatus: "idle",
  orderGroupItemsError: null,

  // ── Ivoice GET /Customer Invoice ────
  customerInvoicesdata: [],
  customerInvoicesloading: false,
  customerInvoicesStatus: "idle",
  customerInvoiceserror: null,

  // ── Ivoice GET /Customer biinvoices header ────
  // customerbiinvoicesdata: [],
  // customerbiinvoicesloading: false,
  // customerbiinvoicesStatus: "idle",
  // customerbiinvoiceserror: null,
  // customerbiinvoicestruncated: false,

  // Invoice details
  GetInvoicedetailsdata: null,
  GetInvoicedetailsloading: false,
  GetInvoicedetailsStatus: "idle",
  GetInvoicedetailserror: null,

  
  // ── Ivoice GET /Customer biinvoices header ────
  customerbiinvoicesdata: [],
  customerbiinvoicesloading: false,
  customerbiinvoicesStatus: "idle",
  customerbiinvoiceserror: null,
  customerbiinvoicestruncated: false,
  customerbiinvoicesRequestId: null,

  // ── Invoice / Getbiinvoicedetails_GET addcase ──────────────────────────────────────────
  Getbiinvoicesdetaildata: [],
  Getbiinvoicesdetailsloading: false,
  GetbiinvoicesdetailsStatus: "idle",
  Getbiinvoicesdetailserror: null,



  // InvoicePDF details
  GetinvoicePDFloading: false,
  GetinvoicePDFerror: null,

  //GET_PROMOTION_LIST_for Overview Page slides
promotionData: [],
promotionLoading: false,
promotionStatus: "idle",
promotionError: null,
//Userslist_GET_INITIALSTATE
userslistData: [],
userslistLoading: false,
userslistStatus: "idle",
userslistError: null,

//USERS_LISTVIEW_BY_ID_EDIT_USER
edituserData: null,        // { user, assignments }
edituserLoading: false,
edituserStatus: "idle",
edituserError: null,

//GET_TERRITORY_LIST
territoryData: [],
territoryLoading: false,
territoryStatus: "idle",
//GET_AREA_LIST
areaData: [],
areaLoading: false,
areaStatus: "idle",
areaError: null,
areaRequestId: null,
//GET_LOCATION_LIST
locationData: [],
locationLoading: false,
locationStatus: "idle",
locationError: null,
locationRequestId: null,
//GET_DEPT_LIST
deptData: [],
deptLoading: false,
deptStatus: "idle",
deptError: null,
deptRequestId: null,

//USER_STORES
userStoresData: [],
userStoresLoading: false,
userStoresStatus: "idle",
userStoresError: null,

//overview_dashboard
overviewData: {
    promotions: [],
    recommendedItems: [],
    recentInvoices: [],
    recentOrders: [],
  },
  overviewStatus: "idle",   // "idle" | "loading" | "succeeded" | "failed"
  overviewError: null,
//Reports To_GET
reportsToStatus: "idle",
reportsToLoading: false,
reportsToError: null,
reportsToData: null,

//MESSAGES_GET
messageslistData: [],
messageslistLoading: false,
messageslistStatus: "idle",
messageslistError: null,

//***********METRICES DASHBOARD********************************/
// Summary GET
summaryData: null,
summaryLoading: false,
summaryStatus: "idle",
summaryError: null,

// Products GET
productsData: null,
productsLoading: false,
productsStatus: "idle",
productsError: null,

//Payments GET
paymentsData: null,
paymentsLoading: false,
paymentsStatus: "idle",
paymentsError: null,


  error: null,
}



// ============================================================
// ASYNC THUNKS — GET
// (axios written inline — no lib/api folder — Crea architecture)
// ============================================================




// ── GetCart ─────────────────────────────────────
export const GetCart = createAsyncThunk(
  "Overview/GetCartAPI",
  async (customerNumber, { rejectWithValue }) => {
    try {
      const custnmbr = requireCustomerNumber(customerNumber);

      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/cart/customer/${encodeURIComponent(custnmbr)}?contractDate=${getPastSunday()}`;

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      });

      const result = response.data;

      if (result?.success === false) {
        throw new Error(
          result?.Msg ||
          result?.message ||
          "Failed to fetch cart items."
        );
      }

      if (response.status === 204) return [];

      const cart = result?.data ?? result?.Data ?? result;
      const list = Array.isArray(cart) ? cart : cart?.items ?? cart?.cartItems;
      if (!Array.isArray(list)) throw new Error("The cart API returned an unexpected response.");

      return list;
    } catch (error) {
      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);


// ── GetCartGroups ─────────────────────────────────────
export const GetCartGroups = createAsyncThunk(
  "Overview/GetCartGroupsAPI",
  async (_, { rejectWithValue }) => {
    try {
      const custnmbr = localStorage.getItem("custnmbr");

      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/cartgroups/customer/${custnmbr}?contractDate=${getPastSunday()}`;

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      });

      const result = response.data;

      if (result?.success === false) {
        throw new Error(
          result?.Msg ||
          result?.message ||
          "Failed to fetch cart groups."
        );
      }

      return result;
    } catch (error) {
      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);




// ── GET /items ───────────────────────────────────────────────────────────────
export const GetItems = createAsyncThunk(
  "items/GetItems",
  async (_, { rejectWithValue }) => {
    try {
      const custnmbr = localStorage.getItem("custnmbr");
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/items?custNmbr=${custnmbr}`

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data

      if (result?.success === false) {
        throw new Error(result?.Msg || result?.message || "Failed to fetch items.")
      }

      // accept a bare array or { data: [...] }
      const list = Array.isArray(result) ? result : result?.data ?? []

      // { item: {...}, inOrderGuide } → { ...item, inOrderGuide }
      return list.map((entry) => ({
        ...(entry.item ?? entry),
        inOrderGuide: entry.inOrderGuide ?? false,
      }))
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message)
    }
  },
  {
    // Multiple product images can request catalog metadata on the same render.
    condition: (_, { getState }) => getState().getSlice.itemsStatus !== "loading",
  }
)

// ── GET /customers/{custnmbr}/orders ─────────────────────────────────────────
export const GetCustomerOrders = createAsyncThunk(
  "orders/GetCustomerOrders",
  async (_, { rejectWithValue, signal }) => {
    try {
      const custnmbr = requireCustomerNumber()
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/customers/${encodeURIComponent(custnmbr)}/orders`

      const response = await axios.get(URL, {
        signal,
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data

      if (result?.success === false) {
        throw new Error(result?.Msg || result?.message || "Failed to fetch orders.")
      }

      const rows = Array.isArray(result) ? result : result?.orders ?? result?.data?.orders ?? result?.data
      const orders = Array.isArray(rows) ? rows : []
      return { custnmbr, orders }
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message)
    }
  }
)

// ── GET /orderguides/customer/{custnmbr} ─────────────────────────────────────
export const GetOrderGuideList = createAsyncThunk(
  "orderGuide/GetOrderGuideList",
  async (_, { rejectWithValue }) => {
    try {
      const custnmbr = localStorage.getItem("custnmbr");

      // const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguides/customer/${custnmbr}`;
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguides/customer/full/${custnmbr}`;

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      });

      const result = response.data;

      if (result?.success === false) {
        throw new Error(
          result?.Msg ||
          result?.message ||
          "Failed to fetch order guides."
        );
      }

      const list = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : [];

      return list;
    } catch (error) {
      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);

export const GetQuickOrderItems = createAsyncThunk(
  "overview/GetQuickOrderItems",
  async (_, { rejectWithValue }) => {
    try {
      const custnmbr = requireCustomerNumber()
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/quickorder/customer/${encodeURIComponent(custnmbr)}`

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data
      if (result?.success === false || !Array.isArray(result?.data)) {
        throw new Error(result?.Msg || result?.message || "Failed to fetch Quick Order items.")
      }

      return result.data
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message)
    }
  }
)

export const GetoverviewquickorderGuideList = createAsyncThunk(
  "overview/quickorder",
  async (_, { rejectWithValue }) => {
    try {
      const custnmbr = localStorage.getItem("custnmbr");

      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguides/customer/${custnmbr}`;
      // const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguides/customer/full/${custnmbr}`;

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      });

      const result = response.data;

      if (result?.success === false) {
        throw new Error(
          result?.Msg ||
          result?.message ||
          "Failed to fetch order guides."
        );
      }

      const list = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : [];

      return list;
    } catch (error) {
      return rejectWithValue(
        error.response ? error.response.data : error.message
      );
    }
  }
);


// ── GET /orderguidegroups/orderguide/{orderGuideID} ──────────────────────────
export const GetOrderGuideGroups = createAsyncThunk(
  "orderGuide/GetOrderGuideGroups",
  async (orderGuideID, { rejectWithValue }) => {
    try {
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguidegroups/orderguide/${orderGuideID}`
      console.log("GetOrderGuideGroups URL:", URL)

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data

      if (result?.success === false) {
        throw new Error(result?.Msg || result?.message || "Failed to fetch order guide groups.")
      }

      const list = Array.isArray(result?.data) ? result.data : Array.isArray(result) ? result : []
      return list
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message)
    }
  }
)

// ── GET /ordergroupitems/group/{orderGuideGroupID} ───────────────────────────
export const GetOrderGroupItems = createAsyncThunk(
  "orderGuide/GetOrderGroupItems",
  async (orderGuideGroupID, { rejectWithValue }) => {
    try {
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/ordergroupitems/group/${orderGuideGroupID}`
      console.log("GetOrderGroupItems URL:", URL)

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data

      if (result?.success === false) {
        throw new Error(result?.Msg || result?.message || "Failed to fetch order group items.")
      }

      return Array.isArray(result) ? result : Array.isArray(result?.data) ? result.data : []
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message)
    }
  }
)


// ── GET /ORDERGUIDE/Download PAR Sheet ───────────────────────────
export const GetOrderGuidePARsheet = createAsyncThunk(
  "orderGuide/PARsheetdownload",
  async (orderGuideID, { rejectWithValue }) => {
    try {
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/orderguides/par-sheet/${orderGuideID}`

      const response = await axios.get(URL, {
        responseType: "blob", // required for file downloads
        headers: {
          Accept: "*/*",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const contentType =
        response.headers["content-type"] || "application/octet-stream"

      // Some APIs return a JSON error body with HTTP 200
      if (contentType.includes("application/json")) {
        const text = await response.data.text()
        let json = null
        try { json = JSON.parse(text) } catch { }
        throw new Error(json?.Msg || json?.message || "Failed to download PAR sheet.")
      }

      // File name: from Content-Disposition if available, otherwise build one
      const disposition = response.headers["content-disposition"] || ""
      const match = disposition.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i)
      let fileName = match ? decodeURIComponent(match[1]) : null

      if (!fileName) {
        const ext = contentType.includes("pdf")
          ? "pdf"
          : contentType.includes("csv")
            ? "csv"
            : contentType.includes("spreadsheet") || contentType.includes("excel")
              ? "xlsx"
              : "xlsx" // <-- change if your API returns another type
        fileName = `PAR-Sheet-${orderGuideID}.${ext}`
      }

      // Trigger the browser download
      const blobUrl = window.URL.createObjectURL(
        new Blob([response.data], { type: contentType }),
      )
      const link = document.createElement("a")
      link.href = blobUrl
      link.download = fileName
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(blobUrl)

      return { fileName }
    } catch (error) {
      // With responseType "blob", error bodies also arrive as a Blob
      if (error.response?.data instanceof Blob) {
        try {
          const text = await error.response.data.text()
          return rejectWithValue(JSON.parse(text))
        } catch {
          return rejectWithValue(`Failed to download PAR sheet. HTTP ${error.response.status}`)
        }
      }
      return rejectWithValue(error.response ? error.response.data : error.message)
    }
  }
)



// ── GET /Invoice/{CustomerInvoiceItems} ───────────────────────────
export const GetCustomerInvoiceItems = createAsyncThunk(
  "Invoice/CustomerInvoiceItems",
  async (_, { rejectWithValue }) => {
    try {
      const custnmbr = localStorage.getItem("custnmbr");



      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/invoices/customer/${custnmbr}`
      console.log("CustomerInvoiceItems URL:", URL)

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data

      if (result?.success === false) {
        throw new Error(result?.Msg || result?.message || "Failed to fetch order group items.")
      }

      return Array.isArray(result) ? result : Array.isArray(result?.data) ? result.data : []
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message)
    }
  }
)

// export const GetCustomerbiinvoicesheader = createAsyncThunk(
//   "Invoice_header/CustomerbiinvoiceItems",
//   async ({ custnmbr, from, to }, { rejectWithValue, signal }) => {
//     try {
//       const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/biinvoices/${custnmbr}`
//       const headers = {
//         Accept: "application/json",
//         Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//       }
//       const startDate = String(to ?? "")
//       const endDate = String(from ?? "")
//       const startTime = Date.parse(`${startDate}T00:00:00.000Z`)
//       const endTime = Date.parse(`${endDate}T00:00:00.000Z`)

//       if (!Number.isFinite(startTime) || !Number.isFinite(endTime) || startTime > endTime) {
//         throw new Error("Invoice date range is invalid.")
//       }

//       const fetchRange = async ({ fromDate, toDate }) => {
//         const response = await axios.get(URL, {
//           params: { fromDate, toDate },
//           headers,
//           signal,
//         })
//         const result = response.data

//         if (result?.success === false) {
//           throw new Error(result?.Msg || result?.message || "Failed to fetch invoices.")
//         }

//         // The API caps large ranges, so smaller ranges are fetched below when truncated.
//         const payload = result?.data ?? result
//         return {
//           fromDate,
//           toDate,
//           invoices: Array.isArray(payload?.invoices) ? payload.invoices : [],
//           truncated: Boolean(payload?.truncated),
//         }
//       }

//       const toISODate = (timestamp) => new Date(timestamp).toISOString().slice(0, 10)
//       const pendingRanges = [{ fromDate: startDate, toDate: endDate }]
//       const completedRanges = []
//       let truncated = false

//       while (pendingRanges.length) {
//         const batch = pendingRanges.splice(0, 4)
//         const results = await Promise.all(batch.map(fetchRange))

//         for (const result of results) {
//           const rangeStart = Date.parse(`${result.fromDate}T00:00:00.000Z`)
//           const rangeEnd = Date.parse(`${result.toDate}T00:00:00.000Z`)
//           const dayCount = Math.floor((rangeEnd - rangeStart) / 86_400_000) + 1

//           if (result.truncated && dayCount > 1) {
//             const leftEnd = rangeStart + (Math.floor(dayCount / 2) - 1) * 86_400_000
//             const rightStart = leftEnd + 86_400_000
//             pendingRanges.push(
//               { fromDate: result.fromDate, toDate: toISODate(leftEnd) },
//               { fromDate: toISODate(rightStart), toDate: result.toDate },
//             )
//           } else {
//             completedRanges.push(result)
//             truncated ||= result.truncated
//           }
//         }
//       }

//       // Keep newest invoices first and remove any overlap duplicates from API date boundaries.
//       const invoicesByNumber = new Map()
//       completedRanges
//         .sort((a, b) => b.fromDate.localeCompare(a.fromDate))
//         .flatMap((range) => range.invoices)
//         .forEach((invoice, index) => {
//           const invoiceNumber = String(invoice?.invoiceNo ?? invoice?.details?.InvoiceNo ?? "").trim()
//           const key = invoiceNumber || `unkeyed-${index}`
//           if (!invoicesByNumber.has(key)) invoicesByNumber.set(key, invoice)
//         })

//       return {
//         invoices: Array.from(invoicesByNumber.values()),
//         truncated,
//       }
//     } catch (error) {
//       return rejectWithValue(error.response ? error.response.data : error.message)
//     }
//   }
// )


const DAY = 86_400_000
const CHUNK_DAYS = 15        // initial chunk size; tune to your API's cap
const MAX_PARALLEL = 6
const CACHE_TTL = 2 * 60 * 1000
const invoiceCache = new Map() // key -> { at, value }

export const GetCustomerbiinvoicesheader = createAsyncThunk(
  "Invoice_header/CustomerbiinvoiceItems",
  async ({ custnmbr, fromDate, toDate }, { rejectWithValue, signal }) => {
    try {
      const cacheKey = `${custnmbr}:${fromDate}:${toDate}`
      const hit = invoiceCache.get(cacheKey)
      if (hit && Date.now() - hit.at < CACHE_TTL) return hit.value

      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/biinvoices/${custnmbr}`
      const headers = {
        Accept: "application/json",
        Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
      }
      const startTime = Date.parse(`${fromDate}T00:00:00.000Z`)
      const endTime = Date.parse(`${toDate}T00:00:00.000Z`)
      if (!Number.isFinite(startTime) || !Number.isFinite(endTime) || startTime > endTime) {
        throw new Error("Invoice date range is invalid.")
      }
      const toISODate = (ts) => new Date(ts).toISOString().slice(0, 10)

      const fetchRange = async ({ fromDate, toDate }) => {
        const response = await axios.get(URL, { params: { fromDate, toDate }, headers, signal })
        const result = response.data
        if (result?.success === false) {
          throw new Error(result?.Msg || result?.message || "Failed to fetch invoices.")
        }
        const payload = result?.data ?? result
        return {
          fromDate,
          toDate,
          invoices: Array.isArray(payload?.invoices) ? payload.invoices : [],
          truncated: Boolean(payload?.truncated),
        }
      }

      // Start with fixed chunks instead of one big request that gets truncated
      const queue = []
      for (let s = startTime; s <= endTime; s += CHUNK_DAYS * DAY) {
        queue.push({
          fromDate: toISODate(s),
          toDate: toISODate(Math.min(s + (CHUNK_DAYS - 1) * DAY, endTime)),
        })
      }

      const completed = []
      let truncated = false

      const handle = (result) => {
        const rs = Date.parse(`${result.fromDate}T00:00:00.000Z`)
        const re = Date.parse(`${result.toDate}T00:00:00.000Z`)
        const dayCount = Math.floor((re - rs) / DAY) + 1
        if (result.truncated && dayCount > 1) {
          const leftEnd = rs + (Math.floor(dayCount / 2) - 1) * DAY
          queue.push(
            { fromDate: result.fromDate, toDate: toISODate(leftEnd) },
            { fromDate: toISODate(leftEnd + DAY), toDate: result.toDate },
          )
        } else {
          completed.push(result)
          truncated ||= result.truncated
        }
      }

      // Pool: always keep up to MAX_PARALLEL requests running (no batch barrier)
      await new Promise((resolve, reject) => {
        let active = 0
        let failed = false
        const pump = () => {
          if (failed) return
          while (active < MAX_PARALLEL && queue.length) {
            active++
            fetchRange(queue.shift()).then(
              (result) => { active--; handle(result); pump() },
              (err) => { failed = true; reject(err) },
            )
          }
          if (!active && !queue.length) resolve()
        }
        pump()
      })

      const invoicesByNumber = new Map()
      completed
        .sort((a, b) => b.fromDate.localeCompare(a.fromDate))
        .flatMap((range) => range.invoices)
        .forEach((invoice, index) => {
          const no = String(invoice?.invoiceNo ?? invoice?.details?.InvoiceNo ?? "").trim()
          const key = no || `unkeyed-${index}`
          if (!invoicesByNumber.has(key)) invoicesByNumber.set(key, invoice)
        })

      const value = { invoices: Array.from(invoicesByNumber.values()), truncated }
      invoiceCache.set(cacheKey, { at: Date.now(), value })
      return value
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message)
    }
  }
)


// ── GET /invoices/{invoiceNumber}  (invoice details) ─────────────────────────
export const GetInvoicedetails = createAsyncThunk(
  "Invoice_list/Invoice_Details",
  async (INVNumber, { rejectWithValue }) => {
    try {
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/invoices/${encodeURIComponent(INVNumber)}`
      console.log("Invoice_Details URL:", URL)

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data

      if (result?.success === false) {
        throw new Error(result?.Msg || result?.message || "Failed to fetch invoice details.")
      }

      // details endpoint: data is an OBJECT (not an array).
      // The old line returned [] here, which is why nothing showed up.
      const data = result?.data
      return data && !Array.isArray(data) ? data : null
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message)
    }
  }
)

export const Getbiinvoicesdetails = createAsyncThunk(
  "Invoice_details/Details",
  async ({ custnmbr, invoiceNo }, { rejectWithValue }) => {
    try {
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/biinvoices/${custnmbr}/${encodeURIComponent(invoiceNo)}`

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data

      if (result?.success === false) {
        throw new Error(result?.Msg || result?.message || "Failed to fetch invoice details.")
      }

      const data = result?.data
      return data && !Array.isArray(data) ? data : null
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message)
    }
  }
)

// ── GET invoice PDF ─────────────────────────────────────────────
export const GetinvoicePDF = createAsyncThunk(
  "Invoice/InvoicePDF",
  async (invoice, { rejectWithValue, signal }) => {
    let blobUrl
    try {
      const invoiceNumber = String((typeof invoice === "object" ? invoice?.invoiceNumber : invoice) ?? "").trim()
      if (!invoiceNumber) throw new Error("Invoice number is missing.")
      const isOrderInvoice = typeof invoice === "object" && invoice?.source === "order"
      const URL = isOrderInvoice
        ? `${process.env.NEXT_PUBLIC_NRL_API_URL}/invoices/pdf/${encodeURIComponent(invoiceNumber)}`
        : `${process.env.NEXT_PUBLIC_NRL_API_URL}/biinvoices/${encodeURIComponent(requireCustomerNumber())}/${encodeURIComponent(invoiceNumber)}/pdf`

      const response = await axios.get(URL, {
        responseType: "blob",
        signal,
        headers: {
          Accept: "application/pdf",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const pdf = response.data
      if (!pdf.size || pdf.type.includes("json")) throw new Error("Invoice PDF is unavailable.")
      blobUrl = window.URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }))

      const openPdf = () => {
        const tab = window.open(blobUrl, "_blank")
        if (!tab) return false
        tab.opener = null

        const cleanup = window.setInterval(() => {
          if (tab.closed) {
            window.clearInterval(cleanup)
            window.URL.revokeObjectURL(blobUrl)
          }
        }, 1000)
        return true
      }

      if (!openPdf()) {
        toast.info("Invoice PDF is ready.", {
          duration: Infinity,
          closeButton: true,
          action: {
            label: "Open PDF",
            onClick: (event) => {
              if (!openPdf()) event.preventDefault()
            },
          },
          onDismiss: () => window.URL.revokeObjectURL(blobUrl),
        })
      }

      return { invoiceNumber }
    } catch (error) {
      if (blobUrl) window.URL.revokeObjectURL(blobUrl)
      if (error.response?.status === 404) return rejectWithValue("No PDF is available for this invoice.")
      return rejectWithValue(error.message)
    }
  }
)


//PROMOTION_LISTVIEW
export const GetPromotionlist= createAsyncThunk(
  "Sidebar/Promotion_list",
  async (_, { rejectWithValue }) => {
    try {
      
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/promotions`
 
       const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      });
 
      const result = response.data
 
      if (result?.success === false) {
        return rejectWithValue(
          result?.Msg || result?.message || "Failed to fetch promotions.",
        )
      }

      // API returns { success: true, data: [...] }; also accept a bare array
      return Array.isArray(result) ? result : result?.data ?? []
    } catch (error) {
      const data = error.response?.data
      return rejectWithValue(
        data?.Msg || data?.message || (typeof data === "string" ? data : null) || error.message,
      )
    }
  },
)

//OVERVIEW_DASHBOARD
export const GetOverviewlist = createAsyncThunk(
  "overview/fetchHome",
  async (custNmbrArg, { rejectWithValue }) => {
    try {
      // guard against being passed a click event
      const argValue = typeof custNmbrArg === "string" ? custNmbrArg : null
      const custnmbr = argValue || localStorage.getItem("custnmbr")

      if (!custnmbr) return rejectWithValue("Customer number not found.")

      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/home/${encodeURIComponent(custnmbr)}?take=6&invoiceTake=5&orderTake=5`

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data

      if (result?.success === false) {
        return rejectWithValue(
          result?.Msg || result?.message || "Failed to fetch overview data.",
        )
      }

      const data = result?.data ?? {}
      return {
        promotions: data.promotions ?? [],
        recommendedItems: data.recommendedItems ?? [],
        recentInvoices: data.recentInvoices ?? [],
        recentOrders: data.recentOrders ?? [],
      }
    } catch (error) {
      const data = error.response?.data
      return rejectWithValue(
        data?.Msg ||
          data?.message ||
          (typeof data === "string" ? data : null) ||
          error.message,
      )
    }
  },
)

/*******************EMPLOYEE SCREEN GET API FUNCTIONS START***************************/

//USERS_LISTVIEW_BY_ID
export const Getuserslist = createAsyncThunk(
  "Users/Users_list__GET",
  async (custNmbrArg, { rejectWithValue }) => {
    try {
      const custnmbr = custNmbrArg || localStorage.getItem("custnmbr")

      if (!custnmbr || custnmbr === "undefined") {
        return rejectWithValue("Customer number missing. Please log in again.")
      }
 
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/users/customer/${custnmbr}`

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      });
 
      const result = response.data
 
      if (result?.success === false) {
        throw new Error(result?.Msg || result?.message || "Failed to fetch orders.")
      }
 
      // The customer portal receives a bare array; also accept { data: [...] }
      return Array.isArray(result) ? result : result?.data ?? []
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message)
    }
  }
)

//TERRITORY_LIST
export const GetTerritorylist = createAsyncThunk(
  "Territory/Territory_list_GET",
  async (custNmbrArg, { rejectWithValue }) => {
    try {
      const custnmbr = custNmbrArg || localStorage.getItem("custnmbr")

      if (!custnmbr || custnmbr === "undefined") {
        return rejectWithValue("Customer number missing. Please log in again.")
      }

      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/territory?custNmbr=${custnmbr}`

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data

      if (result?.success === false) {
        return rejectWithValue(
          result?.Msg || result?.message || "Failed to fetch territories.",
        )
      }

      return Array.isArray(result) ? result : result?.data ?? []
    } catch (error) {
      const data = error.response?.data
      return rejectWithValue(
        data?.Msg || data?.message || (typeof data === "string" ? data : null) || error.message,
      )
    }
  },
)

// //AREA_LIST
// export const GetAreaList = createAsyncThunk(
//   "Area/Area_list_GET",
//   async (territoryID, { rejectWithValue }) => {
//     if (!territoryID?.length) return []

//     try {
//      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/area?territoryId=${territoryID}`
//      const response = await axios.get(URL, {
//         headers: {
//           Accept: "application/json",
//           Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//         },
//       })

//       const result = response.data

//       if (result?.success === false) {
//         return rejectWithValue(
//           result?.Msg || result?.message || "Failed to fetch areas.",
//         )
//       }

//       return Array.isArray(result) ? result : result?.data ?? []
//     } catch (error) {
//       const data = error.response?.data
//       return rejectWithValue(
//         data?.Msg || data?.message || (typeof data === "string" ? data : null) || error.message,
//       )
//     }
//   },
// )

// //LOCATION_LIST
// export const GetLocationList = createAsyncThunk(
//   "Location/Location_list_GET",
//   async (areaId, { rejectWithValue }) => {
//     if (!areaId?.length) return []

//     try {
//      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/location?areaId=${areaId}`
//      const response = await axios.get(URL, {
//         headers: {
//           Accept: "application/json",
//           Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//         },
//       })

//       const result = response.data

//       if (result?.success === false) {
//         return rejectWithValue(
//           result?.Msg || result?.message || "Failed to fetch locations.",
//         )
//       }

//       return Array.isArray(result) ? result : result?.data ?? []
//     } catch (error) {
//       const data = error.response?.data
//       return rejectWithValue(
//         data?.Msg || data?.message || (typeof data === "string" ? data : null) || error.message,
//       )
//     }
//   },
// )
// //DEPT_LIST
// export const GetdeptList = createAsyncThunk(
//   "Department/Department_list_GET",
//   async (locationId, { rejectWithValue }) => {
//     if (!locationId?.length) return []

//     try {
//      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/department?locationId=${locationId}`
//      const response = await axios.get(URL, {
//         headers: {
//           Accept: "application/json",
//           Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//         },
//       })

//       const result = response.data

//       if (result?.success === false) {
//         return rejectWithValue(
//           result?.Msg || result?.message || "Failed to fetch locations.",
//         )
//       }

//       return Array.isArray(result) ? result : result?.data ?? []
//     } catch (error) {
//       const data = error.response?.data
//       return rejectWithValue(
//         data?.Msg || data?.message || (typeof data === "string" ? data : null) || error.message,
//       )
//     }
//   },
// )

export const GetAreaList = createAsyncThunk(
  "Area/Area_list_GET",
  /** @param {(number | string)[]} territoryIds */
  async (territoryIds, { rejectWithValue }) => {
    if (!territoryIds?.length) return [];

    try {
      const headers = {
        Accept: "application/json",
        Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
      };

      // Retain each request's parent when the filtered API omits it in records.
      const parentIds = [...new Set(territoryIds)];
      // one request per territory ID (the API rejects comma-separated lists)
      const responses = await Promise.all(
        parentIds.map((id) =>
          axios.get(
            `${process.env.NEXT_PUBLIC_NRL_API_URL}/area?territoryIds=${encodeURIComponent(id)}&custNmbr=${localStorage.getItem("custnmbr")}`,
            { headers },
          ),
        ),
      );

      return responses.flatMap(({ data }, index) => {
        if (data?.success === false) {
          throw new Error(data?.Msg || data?.message || "Failed to fetch areas.");
        }
        const records = Array.isArray(data) ? data : data?.data ?? [];
        return records.map((area) => ({
          ...area,
          territoryID: area.territoryID ?? area.territoryId ?? parentIds[index],
        }));
      });
    } catch (error) {
      const data = error.response?.data;
      return rejectWithValue(
        data?.Msg ||
          data?.message ||
          (typeof data === "string" ? data : null) ||
          error.message,
      );
    }
  },
);

export const GetLocationList = createAsyncThunk(
  "Location/Location_list_GET",
  /** @param {(number | string)[] | { areaIds?: (number | string)[], territoryIds?: (number | string)[] }} selection */
  async (selection, { rejectWithValue }) => {
    const areaIds = Array.isArray(selection) ? selection : selection?.areaIds ?? [];
    const territoryIds = Array.isArray(selection) ? [] : selection?.territoryIds ?? [];
    const parentKey = areaIds.length ? "areaIds" : "territoryIds";
    const parentIds = [...new Set(areaIds.length ? areaIds : territoryIds)];
    if (!parentIds.length) return [];

    try {
      const headers = {
        Accept: "application/json",
        Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
      };

      // Support both the Area cascade and direct Territory selection.
      const responses = await Promise.all(
        parentIds.map((id) =>
          axios.get(
            `${process.env.NEXT_PUBLIC_NRL_API_URL}/location?${parentKey}=${encodeURIComponent(id)}&custNmbr=${localStorage.getItem("custnmbr")}`,
            { headers },
          ),
        ),
      );

      return responses.flatMap(({ data }, index) => {
        if (data?.success === false) {
          throw new Error(data?.Msg || data?.message || "Failed to fetch locations.");
        }
        const records = Array.isArray(data) ? data : data?.data ?? [];
        return records.map((location) => ({
          ...location,
          ...(parentKey === "areaIds"
            ? { areaID: location.areaID ?? location.areaId ?? parentIds[index] }
            : { territoryID: location.territoryID ?? location.territoryId ?? parentIds[index] }),
        }));
      });
    } catch (error) {
      const data = error.response?.data;
      return rejectWithValue(
        data?.Msg ||
          data?.message ||
          (typeof data === "string" ? data : null) ||
          error.message,
      );
    }
  },
);

export const GetdeptList = createAsyncThunk(
  "Department/Department_list_GET",
  async (locationIds, { rejectWithValue }) => {
    if (!locationIds?.length) return [];

    try {
      const headers = {
        Accept: "application/json",
        Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
      };

      // one request per location (store) ID
      const parentIds = [...new Set(locationIds)];
      const responses = await Promise.all(
        parentIds.map((id) =>
          axios.get(
            `${process.env.NEXT_PUBLIC_NRL_API_URL}/department?locationId=${id}`,
            { headers },
          ),
        ),
      );

      return responses.flatMap(({ data }, index) => {
        if (data?.success === false) {
          throw new Error(data?.Msg || data?.message || "Failed to fetch departments.");
        }
        const records = Array.isArray(data) ? data : data?.data ?? [];
        return records.map((department) => ({
          ...department,
          locationID: department.locationID ?? department.locationId ?? parentIds[index],
        }));
      });
    } catch (error) {
      const data = error.response?.data;
      return rejectWithValue(
        data?.Msg ||
          data?.message ||
          (typeof data === "string" ? data : null) ||
          error.message,
      );
    }
  },
);


//USERS_LISTVIEW_BY_ID_EDIT_USER
export const EdituserGet = createAsyncThunk(
  "Users/User_by_id_GET",
  async (userId, { rejectWithValue }) => {
    try {

      
        if (userId === undefined || userId === null || userId === "") {
      return rejectWithValue("User id is missing.")
    }

 
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/users/${userId}`

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      });
 
      const result = response.data
 
           if (result?.success === false) {
        return rejectWithValue(
          result?.Msg || result?.message || "Failed to fetch user.",
        )
      }

      // keep BOTH the user and its assignments
      return {
        user: result?.data ?? null,
        assignments: {
          territoryIds: result?.assignments?.territoryIds ?? [],
          areaIds: result?.assignments?.areaIds ?? [],
          locationIds: result?.assignments?.locationIds ?? [],
          departmentIds: result?.assignments?.departmentIds ?? [],
        },
      }
    } catch (error) {
      const data = error.response?.data
      return rejectWithValue(
        data?.Msg ||
          data?.message ||
          (typeof data === "string" ? data : null) ||
          error.message,
      )
    }
  },
)



//Reports To_GET
export const ReportsToGet = createAsyncThunk(
  "Users/ReportsTo_GET",
  async (custNmbrArg, { rejectWithValue }) => {
    try {
      const custnmbr = custNmbrArg || localStorage.getItem("custnmbr")   // ← fallback
      if (!custnmbr || custnmbr === "undefined") {
        return rejectWithValue("Customer number is missing.")
      }

      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/users/reporting-managers/${encodeURIComponent(custnmbr)}`

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data
      if (result?.success === false) {
        return rejectWithValue(result?.error || result?.Msg || result?.message || "Failed to fetch reporting managers.")
      }

      return result?.data?.groups ?? []          // ← just the groups array
    } catch (error) {
      const data = error.response?.data
      return rejectWithValue(
        data?.error || data?.Msg || data?.message ||
          (typeof data === "string" ? data : null) || error.message,
      )
    }
  },
)
/*******************EMPLOYEE SCREEN GET API FUNCTIONS END***************************/
//DOWNTOWN STORE
//STORES THE LOGGED-IN USER CAN ACCESS
//STORES THE LOGGED-IN USER CAN ACCESS
export const GetUserStores = createAsyncThunk(
  "Location/User_stores_GET",
  async (_, { rejectWithValue }) => {
    try {
      const assignments = JSON.parse(localStorage.getItem("assignments") || "{}")
      const areaIds = [...new Set(assignments.areaIds ?? [])]
      const territoryIds = [...new Set(assignments.territoryIds ?? [])]
      const locationIds = new Set((assignments.locationIds ?? []).map(Number))

      // Owner / Area manager: fetch by areas. Territory manager (no areas): fetch by territories.
      const parentKey = areaIds.length ? "areaIds" : "territoryIds"
      const parentIds = areaIds.length ? areaIds : territoryIds
      if (!parentIds.length) return []

      const headers = {
        Accept: "application/json",
        Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
      }
      const stores = new Map() // keyed by locationID, so no duplicates

      // 10 requests at a time
      for (let i = 0; i < parentIds.length; i += 10) {
        const responses = await Promise.all(
          parentIds
            .slice(i, i + 10)
            .map((id) =>
              axios.get(
                `${process.env.NEXT_PUBLIC_NRL_API_URL}/location?${parentKey}=${encodeURIComponent(id)}&custNmbr=${localStorage.getItem("custnmbr")}`,
                { headers },
              ),
            ),
        )
        for (const { data } of responses) {
          if (data?.success === false) {
            throw new Error(data?.Msg || data?.message || "Failed to fetch locations.")
          }
          const list = Array.isArray(data) ? data : data?.data ?? []
          for (const store of list) {
            if (store.isActive === false) continue
            // locationIds given -> only those stores; empty -> every store in the user's areas/territories
            if (locationIds.size && !locationIds.has(Number(store.locationID))) continue
            stores.set(store.locationID, store)
          }
        }
      }

      return [...stores.values()].sort((a, b) =>
        String(a.storeName ?? "").localeCompare(String(b.storeName ?? "")),
      )
    } catch (error) {
      const data = error.response?.data
      return rejectWithValue(
        data?.Msg || data?.message || (typeof data === "string" ? data : null) || error.message,
      )
    }
  },
)

//****************MESSAGES SCREEN GET */
export const GetMessageslist = createAsyncThunk(
  "Messages/GET",
  async (custNmbrArg, { rejectWithValue }) => {
    try {
      const custnmbr = custNmbrArg || localStorage.getItem("custnmbr")

      if (!custnmbr || custnmbr === "undefined") {
        return rejectWithValue("Customer number missing. Please log in again.")
      }
 
      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/customerchat/customer/${custnmbr}`

      const response = await axios.get(URL, {
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      });
 
      const result = response.data
 
      if (result?.success === false) {
        throw new Error(result?.Msg || result?.message || "Failed to fetch messages.")
      }
 
      // The customer portal receives a bare array; also accept { data: [...] }
      return Array.isArray(result) ? result : result?.data ?? []
    } catch (error) {
      return rejectWithValue(error.response ? error.response.data : error.message)
    }
  }
)

//************METRICES DASHBOARD/SUMMARY *****************************/
// export const GetSummarylist = createAsyncThunk(
//   "Metrices/GET_Summary",
//   async (custNmbrArg,period, { rejectWithValue }) => {
//     try {
//       const custnmbr = custNmbrArg || localStorage.getItem("custnmbr")

//       if (!custnmbr || custnmbr === "undefined") {
//         return rejectWithValue("Customer number missing. Please log in again.")
//       }
 
//       const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/metrics/${custnmbr}/summary?period=${period}`

//       const response = await axios.get(URL, {
//         headers: {
//           Accept: "application/json",
//           Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//         },
//       });
 
//       const result = response.data
 
//       if (result?.success === false) {
//         throw new Error(result?.Msg || result?.message || "Failed to fetch getsummary.")
//       }
 
//       // The customer portal receives a bare array; also accept { data: [...] }
//       return Array.isArray(result) ? result : result?.data ?? []
//     } catch (error) {
//       return rejectWithValue(error.response ? error.response.data : error.message)
//     }
//   }
// )
export const GetSummarylist = createAsyncThunk(
  "Metrices/GET_Summary",
  // Usage: dispatch(GetSummarylist({ period: "30d" }))
  async (arg, { rejectWithValue }) => {
    try {
      const { custnmbr: custArg, period = "30d" } =
        typeof arg === "object" && arg !== null ? arg : { custnmbr: arg }

      const custnmbr = custArg || localStorage.getItem("custnmbr")

      if (!custnmbr || custnmbr === "undefined") {
        return rejectWithValue("Customer number missing. Please log in again.")
      }

      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/metrics/${custnmbr}/summary`

      const response = await axios.get(URL, {
        params: { period },
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data

      if (result?.success === false) {
        return rejectWithValue(
          result?.error || result?.Msg || result?.message || "Failed to fetch summary."
        )
      }

      // The whole data object: { period, kpis, purchases, intervals, spendByCategory, topProducts, orderStatus }
      return result?.data ?? null
    } catch (error) {
      const d = error.response?.data
      return rejectWithValue(
        d?.error ||
          d?.Msg ||
          d?.message ||
          (typeof d === "string" ? d : null) ||
          error.message ||
          "Failed to fetch summary."
      )
    }
  }
)

// export const GetProductslist = createAsyncThunk(
//   "Metrices/GET_Products",
//   async (custNmbrArg, period, { rejectWithValue }) => {
//     try {
//       const custnmbr = custNmbrArg || localStorage.getItem("custnmbr")

//       if (!custnmbr || custnmbr === "undefined") {
//         return rejectWithValue("Customer number missing. Please log in again.")
//       }
 
//       const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/metrics/${custnmbr}/products?period=${period}`

//       const response = await axios.get(URL, {
//         headers: {
//           Accept: "application/json",
//           Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//         },
//       });
 
//       const result = response.data
 
//       if (result?.success === false) {
//         throw new Error(result?.Msg || result?.message || "Failed to fetch getproducts.")
//       }
 
//       // The customer portal receives a bare array; also accept { data: [...] }
//       return Array.isArray(result) ? result : result?.data ?? []
//     } catch (error) {
//       return rejectWithValue(error.response ? error.response.data : error.message)
//     }
//   }
// )
//********************METRICS / GET_PRODUCTS************************************ */
export const GetProductslist = createAsyncThunk(
  "Metrices/GET_Products",
  // Usage: dispatch(GetProductslist({ period: "30d" }))
  async (arg, { rejectWithValue }) => {
    try {
      const { custnmbr: custArg, period = "30d" } =
        typeof arg === "object" && arg !== null ? arg : { custnmbr: arg }

      const custnmbr = custArg || localStorage.getItem("custnmbr")

      if (!custnmbr || custnmbr === "undefined") {
        return rejectWithValue("Customer number missing. Please log in again.")
      }

      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/metrics/${custnmbr}/products`

      const response = await axios.get(URL, {
        params: { period },
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data

      if (result?.success === false) {
        return rejectWithValue(
          result?.error || result?.Msg || result?.message || "Failed to fetch products."
        )
      }

      // Return the whole data object: { items, total, page, pageSize }
      return result?.data ?? { items: [], total: 0, page: 1, pageSize: 20 }
    } catch (error) {
      const d = error.response?.data
      return rejectWithValue(
        d?.error ||
          d?.Msg ||
          d?.message ||
          (typeof d === "string" ? d : null) ||
          error.message ||
          "Failed to fetch products."
      )
    }
  }
)

// export const GetPaymentslist = createAsyncThunk(
//   "Metrices/GET_Payments",
//   async (custNmbrArg,{ rejectWithValue }) => {
//     try {
//       const custnmbr = custNmbrArg || localStorage.getItem("custnmbr")

//       if (!custnmbr || custnmbr === "undefined") {
//         return rejectWithValue("Customer number missing. Please log in again.")
//       }
 
//       const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/metrics/${custnmbr}/payments?attentionTake=5`

//       const response = await axios.get(URL, {
//         headers: {
//           Accept: "application/json",
//           Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
//         },
//       });
 
//       const result = response.data
 
//       if (result?.success === false) {
//         throw new Error(result?.Msg || result?.message || "Failed to fetch getpayments.")
//       }
 
//       // The customer portal receives a bare array; also accept { data: [...] }
//       return Array.isArray(result) ? result : result?.data ?? []
//     } catch (error) {
//       return rejectWithValue(error.response ? error.response.data : error.message)
//     }
//   }
// )
//********************METRICS / GET_PAYMENTS************************************ */
export const GetPaymentslist = createAsyncThunk(
  "Metrices/GET_Payments",
  // Usage: dispatch(GetPaymentslist({ attentionTake: 5 }))
  async (arg, { rejectWithValue }) => {
    try {
      const { custnmbr: custArg, attentionTake = 5 } =
        typeof arg === "object" && arg !== null ? arg : { custnmbr: arg }

      const custnmbr = custArg || localStorage.getItem("custnmbr")

      if (!custnmbr || custnmbr === "undefined") {
        return rejectWithValue("Customer number missing. Please log in again.")
      }

      const URL = `${process.env.NEXT_PUBLIC_NRL_API_URL}/metrics/${custnmbr}/payments`

      const response = await axios.get(URL, {
        params: { attentionTake },
        headers: {
          Accept: "application/json",
          Authorization: `${process.env.NEXT_PUBLIC_AUTH_TOKEN}`,
        },
      })

      const result = response.data

      if (result?.success === false) {
        return rejectWithValue(
          result?.error || result?.Msg || result?.message || "Failed to fetch payments."
        )
      }

      // { asOf, paymentStatus, aging, attention } as one object
      return result?.data ?? null
    } catch (error) {
      const d = error.response?.data
      return rejectWithValue(
        d?.error ||
          d?.Msg ||
          d?.message ||
          (typeof d === "string" ? d : null) ||
          error.message ||
          "Failed to fetch payments."
      )
    }
  }
)





// ============================================================
// SLICE  (Crea pattern — createSlice with extraReducers builder)
// ============================================================
const getSlice = createSlice({
  name: "getSlice",
  initialState,
  reducers: {
    resetGetSlice: () => initialState,
    clearOrderGroupItems: (state) => {
      state.orderGroupItemsData = []
      state.orderGroupItemsStatus = "idle"
    },
    clearOrderGuideGroups: (state) => {
      state.orderGuideGroupsData = []
      state.orderGuideGroupsStatus = "idle"
    },

  clearAreaList: (state) => {
    state.areaRequestId = null
    state.areaData = []
    state.areaLoading = false
    state.areaStatus = "idle"
    state.areaError = null
  },
  clearLocationList: (state) => {
    state.locationRequestId = null
    state.locationData = []
    state.locationLoading = false
    state.locationStatus = "idle"
    state.locationError = null
  },
  clearDepartmentList: (state) => {
    state.deptRequestId = null
    state.deptData = []
    state.deptLoading = false
    state.deptStatus = "idle"
    state.deptError = null
  },

  },
  extraReducers(builder) {
    builder

      // ── GetcartAPI ──────────────────────────────────────────
      .addCase(GetCart.pending, (state, action) => {
        state.GetCartRequestId = action.meta.requestId
        state.GetCartStatus = "loading"
        state.GetCartLoading = true
        state.GetCartError = null
      })
      .addCase(GetCart.fulfilled, (state, action) => {
        if (state.GetCartRequestId !== action.meta.requestId) return
        state.GetCartRequestId = null
        state.GetCartStatus = "succeeded"
        state.GetCartLoading = false
        state.GetCartData = action.payload
      })
      .addCase(GetCart.rejected, (state, action) => {
        if (state.GetCartRequestId !== action.meta.requestId) return
        state.GetCartRequestId = null
        state.GetCartStatus = "failed"
        state.GetCartLoading = false
        state.GetCartError = action.payload || action.error.message
        state.GetCartData = []
      })


      // ── GetCartGroups API ─────────────────────────────────
      .addCase(GetCartGroups.pending, (state) => {
        state.GetCartGroupsStatus = "loading";
        state.GetCartGroupsLoading = true;
        state.GetCartGroupsError = null;
      })

      .addCase(GetCartGroups.fulfilled, (state, action) => {
        state.GetCartGroupsStatus = "succeeded";
        state.GetCartGroupsLoading = false;
        state.GetCartGroupsData = action.payload;
      })

      .addCase(GetCartGroups.rejected, (state, action) => {
        state.GetCartGroupsStatus = "failed";
        state.GetCartGroupsLoading = false;
        state.GetCartGroupsError =
          action.payload || action.error.message;
        state.GetCartGroupsData = null;
      })


      // ── GetItems ──────────────────────────────────────────
      .addCase(GetItems.pending, (state) => {
        state.itemsStatus = "loading"
        state.itemsLoading = true
        state.itemsError = null
      })
      .addCase(GetItems.fulfilled, (state, action) => {
        state.itemsStatus = "succeeded"
        state.itemsLoading = false
        state.itemsData = action.payload
      })
      .addCase(GetItems.rejected, (state, action) => {
        state.itemsStatus = "failed"
        state.itemsLoading = false
        state.itemsError = action.payload || action.error.message
        state.itemsData = []
      })

      // ── GetCustomerOrders ─────────────────────────────────
      .addCase(GetCustomerOrders.pending, (state) => {
        state.ordersStatus = "loading"
        state.ordersLoading = true
        state.ordersError = null
      })
      .addCase(GetCustomerOrders.fulfilled, (state, action) => {
        state.ordersStatus = "succeeded"
        state.ordersLoading = false
        state.ordersData = action.payload.orders

      })
      .addCase(GetCustomerOrders.rejected, (state, action) => {
        state.ordersStatus = "failed"
        state.ordersLoading = false
        state.ordersError = action.payload || action.error.message
        state.ordersData = []
      })

      // ── GetOrderGuideList ─────────────────────────────────
      .addCase(GetOrderGuideList.pending, (state) => {
        state.orderGuideListStatus = "loading"
        state.orderGuideListLoading = true
        state.orderGuideListError = null
      })
      .addCase(GetOrderGuideList.fulfilled, (state, action) => {
        state.orderGuideListStatus = "succeeded"
        state.orderGuideListLoading = false
        state.orderGuideListData = action.payload
        console.log(state.orderGuideListData, "--find state.orderGuideListData in getslice");
      })
      .addCase(GetOrderGuideList.rejected, (state, action) => {
        state.orderGuideListStatus = "failed"
        state.orderGuideListLoading = false
        state.orderGuideListError = action.payload || action.error.message
        state.orderGuideListData = []
      })

      // ── GetOrderGuideGroups ───────────────────────────────
      .addCase(GetOrderGuideGroups.pending, (state) => {
        state.orderGuideGroupsStatus = "loading"
        state.orderGuideGroupsLoading = true
        state.orderGuideGroupsError = null
      })
      .addCase(GetOrderGuideGroups.fulfilled, (state, action) => {
        state.orderGuideGroupsStatus = "succeeded"
        state.orderGuideGroupsLoading = false
        state.orderGuideGroupsData = action.payload
      })
      .addCase(GetOrderGuideGroups.rejected, (state, action) => {
        state.orderGuideGroupsStatus = "failed"
        state.orderGuideGroupsLoading = false
        state.orderGuideGroupsError = action.payload || action.error.message
        state.orderGuideGroupsData = []
      })

      // ── GetOrderGroupItems ────────────────────────────────
      .addCase(GetOrderGroupItems.pending, (state) => {
        state.orderGroupItemsStatus = "loading"
        state.orderGroupItemsLoading = true
        state.orderGroupItemsError = null
      })
      .addCase(GetOrderGroupItems.fulfilled, (state, action) => {
        state.orderGroupItemsStatus = "succeeded"
        state.orderGroupItemsLoading = false
        state.orderGroupItemsData = action.payload
      })
      .addCase(GetOrderGroupItems.rejected, (state, action) => {
        state.orderGroupItemsStatus = "failed"
        state.orderGroupItemsLoading = false
        state.orderGroupItemsError = action.payload || action.error.message
        state.orderGroupItemsData = []
      })

      // ── GetCustomerInvoiceItems_GET addcase ──────────────────────────────────────────
      .addCase(GetCustomerInvoiceItems.pending, (state) => {
        state.customerInvoicesStatus = "loading"
        state.customerInvoicesloading = true
        state.itemsError = null
      })
      .addCase(GetCustomerInvoiceItems.fulfilled, (state, action) => {
        state.customerInvoicesStatus = "succeeded"
        state.customerInvoicesloading = false
        state.customerInvoicesdata = action.payload
      })
      .addCase(GetCustomerInvoiceItems.rejected, (state, action) => {
        state.customerInvoicesStatus = "failed"
        state.customerInvoicesloading = false
        state.customerInvoiceserror = action.payload || action.error.message
        state.customerInvoicesdata = []
      })

      //-----INVOICE_HEADER_BIIINVOICE
      //    .addCase(GetCustomerbiinvoicesheader.pending, (state) => {
      //   state.customerbiinvoicesStatus = "loading"
      //   state.customerbiinvoicesloading = true
      //   state.customerbiinvoiceserror = null
      // })
      // .addCase(GetCustomerbiinvoicesheader.fulfilled, (state, action) => {
      //   state.customerbiinvoicesStatus = "succeeded"
      //   state.customerbiinvoicesloading = false
      //   state.customerbiinvoicesdata = action.payload.invoices
      //   state.customerbiinvoicestruncated = action.payload.truncated
      // })
      // .addCase(GetCustomerbiinvoicesheader.rejected, (state, action) => {
      //   state.customerbiinvoicesStatus = "failed"
      //   state.customerbiinvoicesloading = false
      //   state.customerbiinvoiceserror = action.payload || action.error.message
      //   state.customerbiinvoicesdata = []
      //   state.customerbiinvoicestruncated = false
      // })

      .addCase(GetCustomerbiinvoicesheader.pending, (state, action) => {
  state.customerbiinvoicesRequestId = action.meta.requestId
  state.customerbiinvoicesStatus = "loading"
  state.customerbiinvoicesloading = true
  state.customerbiinvoiceserror = null
})
.addCase(GetCustomerbiinvoicesheader.fulfilled, (state, action) => {
  if (state.customerbiinvoicesRequestId !== action.meta.requestId) return // stale
  state.customerbiinvoicesStatus = "succeeded"
  state.customerbiinvoicesloading = false
  state.customerbiinvoicesdata = action.payload.invoices
  state.customerbiinvoicestruncated = action.payload.truncated
})
.addCase(GetCustomerbiinvoicesheader.rejected, (state, action) => {
  if (state.customerbiinvoicesRequestId !== action.meta.requestId) return // stale
  state.customerbiinvoicesloading = false
  if (action.meta.aborted) {
    state.customerbiinvoicesStatus = "idle" // cancelled on purpose, not an error
    return
  }
  state.customerbiinvoicesStatus = "failed"
  state.customerbiinvoiceserror = action.payload || action.error.message
  state.customerbiinvoicesdata = []
  state.customerbiinvoicestruncated = false
})

      // ── Invoice / GetInvoicedetails_GET addcase ──────────────────────────────────────────
      .addCase(GetInvoicedetails.pending, (state) => {
        state.GetInvoicedetailsStatus = "loading"
        state.GetInvoicedetailsloading = true
        state.GetInvoicedetailserror = null // removed state.itemsError
      })
      .addCase(GetInvoicedetails.fulfilled, (state, action) => {
        state.GetInvoicedetailsStatus = "succeeded"
        state.GetInvoicedetailsloading = false
        state.GetInvoicedetailsdata = action.payload // object or null
      })
      .addCase(GetInvoicedetails.rejected, (state, action) => {
        state.GetInvoicedetailsStatus = "failed"
        state.GetInvoicedetailsloading = false
        state.GetInvoicedetailserror = action.payload || action.error.message
        state.GetInvoicedetailsdata = null
      })

      // ── Invoice / Getbiinvoicedetails_GET addcase ──────────────────────────────────────────

       .addCase(Getbiinvoicesdetails.pending, (state) => {
        state.GetbiinvoicesdetailsStatus = "loading"
        state.Getbiinvoicesdetailsloading = true
        state.Getbiinvoicesdetailserror = null // removed state.itemsError
      })
      .addCase(Getbiinvoicesdetails.fulfilled, (state, action) => {
        state.GetbiinvoicesdetailsStatus = "succeeded"
        state.Getbiinvoicesdetailsloading = false
        state.Getbiinvoicesdetaildata = action.payload // object or null
      })
      .addCase(Getbiinvoicesdetails.rejected, (state, action) => {
        state.GetbiinvoicesdetailsStatus = "failed"
        state.Getbiinvoicesdetailsloading = false
        state.Getbiinvoicesdetailserror = action.payload || action.error.message
        state.Getbiinvoicesdetaildata = null
      })

      // Invoice_PDF
      .addCase(GetinvoicePDF.pending, (state) => {
        state.GetinvoicePDFloading = true
        state.GetinvoicePDFerror = null
      })
      .addCase(GetinvoicePDF.fulfilled, (state) => {
        state.GetinvoicePDFloading = false
      })
      .addCase(GetinvoicePDF.rejected, (state, action) => {
        state.GetinvoicePDFloading = false
        state.GetinvoicePDFerror = action.payload || action.error.message
      })

      //GET_PROMOTION_LIST_GET

.addCase(GetPromotionlist.pending, (state) => {
  state.promotionStatus = "loading"
  state.promotionLoading = true
  state.promotionError = null
})
.addCase(GetPromotionlist.fulfilled, (state, action) => {
  state.promotionStatus = "succeeded"
  state.promotionLoading = false
 state.promotionData = Array.isArray(action.payload) ? action.payload : []
 console.log("GetPromotionlist fulfilled:", state.promotionData)
})
.addCase(GetPromotionlist.rejected, (state, action) => {
  state.promotionStatus = "failed"
  state.promotionLoading = false
  state.promotionError = action.payload || action.error.message
  state.promotionData = []
})


//USER_STORES
.addCase(GetUserStores.pending, (state) => {
  state.userStoresStatus = "loading"
  state.userStoresLoading = true
  state.userStoresError = null
})
.addCase(GetUserStores.fulfilled, (state, action) => {
  state.userStoresStatus = "succeeded"
  state.userStoresLoading = false
  state.userStoresData = Array.isArray(action.payload) ? action.payload : []
})
.addCase(GetUserStores.rejected, (state, action) => {
  state.userStoresStatus = "failed"
  state.userStoresLoading = false
  state.userStoresError = action.payload || action.error.message
  state.userStoresData = []
})

//************MESSAGES_GET_ADDCASE****************/
.addCase(GetMessageslist.pending, (state) => {
  state.messageslistStatus = "loading"
  state.messageslistLoading = true
  state.messageslistError = null
})
.addCase(GetMessageslist.fulfilled, (state, action) => {
  state.messageslistStatus = "succeeded"
  state.messageslistLoading = false
  state.messageslistData = action.payload
})
.addCase(GetMessageslist.rejected, (state, action) => {
  state.messageslistStatus = "failed"
  state.messageslistLoading = false
  state.messageslistError = action.payload || action.error.message
  state.messageslistData = []
})

/*******************EMPLOYEE SCREEN GET API FUNCTIONS START***************************/

//Userslist_GET_ADDCASE
.addCase(Getuserslist.pending, (state) => {
  state.userslistStatus = "loading"
  state.userslistLoading = true
  state.userslistError = null
})
.addCase(Getuserslist.fulfilled, (state, action) => {
  state.userslistStatus = "succeeded"
  state.userslistLoading = false
  state.userslistData = action.payload
})
.addCase(Getuserslist.rejected, (state, action) => {
  state.userslistStatus = "failed"
  state.userslistLoading = false
  state.userslistError = action.payload || action.error.message
  state.userslistData = []
})


//GET_USER_BY_ID
.addCase(EdituserGet.pending, (state) => {
  state.edituserStatus = "loading"
  state.edituserLoading = true
  state.edituserError = null
})
.addCase(EdituserGet.fulfilled, (state, action) => {
  state.edituserStatus = "succeeded"
  state.edituserLoading = false
  state.edituserData = action.payload
})
.addCase(EdituserGet.rejected, (state, action) => {
  state.edituserStatus = "failed"
  state.edituserLoading = false
  state.edituserError = action.payload || action.error.message
  state.edituserData = null
})

//GET_TERRITORY_LIST_GET
.addCase(GetTerritorylist.pending, (state) => {
  state.territoryStatus = "loading"
  state.territoryLoading = true
  state.territoryError = null
})
.addCase(GetTerritorylist.fulfilled, (state, action) => {
  state.territoryStatus = "succeeded"
  state.territoryLoading = false
  state.territoryData = Array.isArray(action.payload) ? action.payload : []
})
.addCase(GetTerritorylist.rejected, (state, action) => {
  state.territoryStatus = "failed"
  state.territoryLoading = false
  state.territoryError = action.payload || action.error.message
  state.territoryData = []
})


//GET_AREA_LIST_GET
.addCase(GetAreaList.pending, (state, action) => {
  state.areaRequestId = action.meta.requestId
  state.areaStatus = "loading"
  state.areaLoading = true
  state.areaError = null
})
.addCase(GetAreaList.fulfilled, (state, action) => {
  if (state.areaRequestId !== action.meta.requestId) return
  state.areaRequestId = null
  state.areaStatus = "succeeded"
  state.areaLoading = false
  state.areaData = Array.isArray(action.payload) ? action.payload : []
})
.addCase(GetAreaList.rejected, (state, action) => {
  if (state.areaRequestId !== action.meta.requestId) return
  state.areaRequestId = null
  state.areaStatus = "failed"
  state.areaLoading = false
  state.areaError = action.payload || action.error.message
  state.areaData = []
})

//GET_LOCATION_LIST
.addCase(GetLocationList.pending, (state, action) => {
  state.locationRequestId = action.meta.requestId
  state.locationStatus = "loading"
  state.locationLoading = true
  state.locationError = null
})
.addCase(GetLocationList.fulfilled, (state, action) => {
  if (state.locationRequestId !== action.meta.requestId) return
  state.locationRequestId = null
  state.locationStatus = "succeeded"
  state.locationLoading = false
  state.locationData = Array.isArray(action.payload) ? action.payload : []
})
.addCase(GetLocationList.rejected, (state, action) => {
  if (state.locationRequestId !== action.meta.requestId) return
  state.locationRequestId = null
  state.locationStatus = "failed"
  state.locationLoading = false
  state.locationError = action.payload || action.error.message
  state.locationData = []
})
//GET_DEPT_LIST
.addCase(GetdeptList.pending, (state, action) => {
  state.deptRequestId = action.meta.requestId
  state.deptStatus = "loading"
  state.deptLoading = true
  state.deptError = null
})
.addCase(GetdeptList.fulfilled, (state, action) => {
  if (state.deptRequestId !== action.meta.requestId) return
  state.deptRequestId = null
  state.deptStatus = "succeeded"
  state.deptLoading = false
  state.deptData = Array.isArray(action.payload) ? action.payload : []
})
.addCase(GetdeptList.rejected, (state, action) => {
  if (state.deptRequestId !== action.meta.requestId) return
  state.deptRequestId = null
  state.deptStatus = "failed"
  state.deptLoading = false
  state.deptError = action.payload || action.error.message
  state.deptData = []
})
//overview_dshboard
 .addCase(GetOverviewlist.pending, (state) => {
      state.overviewStatus = "loading"
      state.overviewLoading = true
      state.overviewError = null
    })
    .addCase(GetOverviewlist.fulfilled, (state, action) => {
      state.overviewStatus = "succeeded"
      state.overviewLoading = false
      state.overviewData = action.payload
    })
    .addCase(GetOverviewlist.rejected, (state, action) => {
      state.overviewStatus = "failed"
      state.overviewLoading = false
      state.overviewError = action.payload || action.error?.message || "Something went wrong."
    })

//GET_REPORTSTO_LIST
.addCase(ReportsToGet.pending, (state) => {
  state.reportsToStatus = "loading"
  state.reportsToLoading = true
  state.reportsToError = null
})
.addCase(ReportsToGet.fulfilled, (state, action) => {
  state.reportsToStatus = "succeeded"
  state.reportsToLoading = false
  state.reportsToData = action.payload
})
.addCase(ReportsToGet.rejected, (state, action) => {
  state.reportsToStatus = "failed"
  state.reportsToLoading = false
  state.reportsToError = action.payload || action.error.message
  state.reportsToData = null
})

/*******************EMPLOYEE SCREEN GET API FUNCTIONS END***************************/

//************METRICES DASHBOARD/SUMMARY *****************************/
.addCase(GetSummarylist.pending, (state) => {
  state.summaryStatus = "loading"
  state.summaryLoading = true
  state.summaryError = null
})
.addCase(GetSummarylist.fulfilled, (state, action) => {
  state.summaryStatus = "succeeded"
  state.summaryLoading = false
  state.summaryData = action.payload // object: { period, kpis, purchases, intervals, ... }
})
.addCase(GetSummarylist.rejected, (state, action) => {
  state.summaryStatus = "failed"
  state.summaryLoading = false
  state.summaryError = action.payload || action.error.message
  state.summaryData = null // was [], which is the wrong type for an object
})

// Products GET
.addCase(GetProductslist.pending, (state) => {
  state.productsStatus = "loading"
  state.productsLoading = true
  state.productsError = null
})
.addCase(GetProductslist.fulfilled, (state, action) => {
  state.productsStatus = "succeeded"
  state.productsLoading = false
  state.productsData = action.payload
})
.addCase(GetProductslist.rejected, (state, action) => {
  state.productsStatus = "failed"
  state.productsLoading = false
  state.productsError = action.payload || action.error.message
  state.productsData = null
})

//Payments GET

.addCase(GetPaymentslist.pending, (state) => {
  state.paymentsStatus = "loading"
  state.paymentsLoading = true
  state.paymentsError = null
})
.addCase(GetPaymentslist.fulfilled, (state, action) => {
  state.paymentsStatus = "succeeded"
  state.paymentsLoading = false
  state.paymentsData = action.payload
})
.addCase(GetPaymentslist.rejected, (state, action) => {
  state.paymentsStatus = "failed"
  state.paymentsLoading = false
  state.paymentsError = action.payload || action.error.message
  state.paymentsData = null
})

  },
})

export const {
  resetGetSlice,
  clearOrderGroupItems,
  clearOrderGuideGroups,
  clearAreaList,
  clearLocationList,
  clearDepartmentList,
  clearSummaryList,
  clearProductsList,
  clearPaymentsList,
} = getSlice.actions



export default getSlice.reducer

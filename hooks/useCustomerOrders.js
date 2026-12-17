import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { GetCustomerOrders } from "@/redux/slices/getSlice"

const empty = []

export function useCustomerOrders(customer, refreshKey = 0) {
  const dispatch = useDispatch()
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!customer) return
    const request = dispatch(GetCustomerOrders())
    request.then((action) => {
      if (action.meta.aborted) return
      if (GetCustomerOrders.fulfilled.match(action)) {
        setResult({ customer: action.payload.custnmbr, refreshKey, orders: action.payload.orders })
      } else {
        const error = action.payload || action.error
        setResult({ customer, refreshKey, orders: empty, error: typeof error === "string" ? error : error?.Msg || error?.message || "Unable to load orders." })
      }
    })
    return () => request.abort()
  }, [customer, refreshKey, dispatch])

  const current = result?.customer === customer ? result : null
  return {
    orders: current?.orders ?? empty,
    isLoading: Boolean(customer) && current?.refreshKey !== refreshKey,
    error: current?.error,
  }
}

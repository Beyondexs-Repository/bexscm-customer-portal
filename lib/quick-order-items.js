import { requireCustomerNumber } from "./customer"

export function quickOrderItemsKey() {
  const user = localStorage.getItem("loggedInUser")?.trim()
  if (!user) throw new Error("Unable to identify the signed-in user.")
  return `quickOrder.items:${requireCustomerNumber()}:${user}`
}

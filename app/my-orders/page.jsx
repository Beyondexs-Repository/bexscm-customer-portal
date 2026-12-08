import { Suspense } from "react"
import MyOrders from "@/components/myorders/MyOrders"
import { LoadingState } from "@/components/ui/loading-state"

export default function MyOrdersPage() {
	return (
		<Suspense fallback={<LoadingState className="min-h-full">Loading orders...</LoadingState>}>
			<MyOrders />
		</Suspense>
	)
}

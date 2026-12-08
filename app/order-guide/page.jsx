import { Suspense } from "react";
import { OrderGuide } from "@/components/OrderGuide/OrderGuide";
import { LoadingState } from "@/components/ui/loading-state";

export default function OrderGuidePage() {
  return (
    <Suspense fallback={<LoadingState className="min-h-full">Loading order guides...</LoadingState>}>
      <OrderGuide />
    </Suspense>
  );
}

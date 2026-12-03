import { Suspense } from "react";
import { OrderGuide } from "@/components/OrderGuide/OrderGuide";

export default function OrderGuidePage() {
  return (
    <Suspense>
      <OrderGuide />
    </Suspense>
  );
}

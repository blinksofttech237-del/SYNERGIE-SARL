import { Suspense } from "react";
import { Confirmation } from "@/components/shop/orders";

export const metadata = { title: "Confirmation", robots: { index: false } };

export default function Page() {
  return (
    <div className="container-page py-10">
      <Suspense>
        <Confirmation />
      </Suspense>
    </div>
  );
}

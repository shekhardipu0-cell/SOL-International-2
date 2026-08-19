import { Suspense } from "react";
import type { Metadata } from "next";
import ProductsView from "@/components/ProductsView";
import { totalProductCount } from "@/lib/products";

export const metadata: Metadata = {
  title: "Product Catalog — SOL International",
  description:
    "Browse SOL International's full catalog of APIs, excipients, nutraceutical ingredients and industrial salts, with CAS and HS codes.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
          <div className="eyebrow">Product Catalog &middot; {totalProductCount}+ Lines</div>
          <h1>Every product, <em className="grad">CAS &amp; HS verified.</em></h1>
          <p>
            Search across our full portfolio of active pharmaceutical ingredients,
            excipients, nutraceutical ingredients and industrial salts — every
            entry documented and ready for quotation.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 56 }}>
        <div className="wrap">
          <Suspense fallback={<div className="section-desc">Loading catalog…</div>}>
            <ProductsView />
          </Suspense>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { OutlineText } from "@/components/OutlineText";
import { PageShell } from "@/components/PageShell";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/content/products";
import { store } from "@/content/store";

export const metadata: Metadata = { title: store.shop.metaTitle };

export default function ShopPage() {
  return (
    <PageShell>
      <section className="relative px-20 pt-116 md:px-40 lg:px-90 lg:pt-146">
        <OutlineText className="top-150 left-20 text-[22cqw] md:left-40 md:text-[16cqw] lg:top-90 lg:right-90 lg:left-auto lg:text-[calc(234*var(--spacing))]">
          {store.shop.outline}
        </OutlineText>
        <div className="relative">
          <p className="flex h-30 w-fit items-center rounded-full bg-tag-pill px-16 text-15 font-medium tracking-[0.02em] whitespace-nowrap md:text-18">
            {store.shop.tag}
          </p>
          <h1 className="mt-[29cqw] text-30 font-semibold tracking-[0.03em] md:mt-[21cqw] lg:mt-88 md:text-36">
            {store.shop.title}
          </h1>
          <div className="mt-40 lg:mt-56">
            <ProductGrid products={products} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}

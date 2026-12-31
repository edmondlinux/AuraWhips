import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { PageShell } from "@/components/PageShell";
import { store } from "@/content/store";

export const metadata: Metadata = { title: store.cart.metaTitle };

export default function CartPage() {
  return (
    <PageShell>
      <section className="min-h-480 px-20 pt-116 md:px-40 lg:px-90 lg:pt-146">
        <h1 className="text-30 font-semibold tracking-[0.03em] md:text-36">{store.cart.title}</h1>
        <CartView />
      </section>
    </PageShell>
  );
}

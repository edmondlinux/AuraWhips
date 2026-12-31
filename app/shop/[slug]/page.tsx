import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { ProductDetails } from "@/components/ProductDetails";
import { ProductGrid } from "@/components/ProductGrid";
import { findProduct, products } from "@/content/products";
import { store } from "@/content/store";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findProduct((await params).slug);
  return product ? { title: `${product.name} | Ridged`, description: product.description } : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();
  const more = products.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <PageShell>
      <section className="px-20 pt-92 md:px-40 lg:px-90 lg:pt-116">
        <Link
          href="/shop"
          className="inline-flex min-h-44 items-center text-16 font-medium underline underline-offset-4 hover:opacity-70"
        >
          {store.product.back}
        </Link>
        {/* The key resets quantity and image when moving between products. */}
        <ProductDetails key={slug} product={product} />
      </section>
      <section className="mt-80 px-20 md:px-40 lg:mt-117 lg:px-90">
        <h2 className="mb-40 text-32 font-medium">{store.product.moreTitle}</h2>
        <ProductGrid products={more} />
      </section>
    </PageShell>
  );
}

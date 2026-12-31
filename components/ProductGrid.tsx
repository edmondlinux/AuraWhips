import type { Product } from "@/content/products";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid gap-x-36 gap-y-56 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product, i) => (
        <li key={product.slug}>
          <ProductCard product={product} index={i} />
        </li>
      ))}
    </ul>
  );
}

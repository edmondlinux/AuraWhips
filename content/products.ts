import type { SiteImage } from "./site";

export type Product = {
  slug: string;
  name: string;
  /** Price in cents. */
  price: number;
  description: string;
  images: SiteImage[];
};

const image = {
  stack: {
    src: "/images/product-stack.png",
    alt: "Three Ridged energy drink cans stacked on their sides",
  },
  tall: { src: "/images/cans-tall.jpg", alt: "One Ridged can standing on top of another" },
  leaning: { src: "/images/cans-a.jpg", alt: "Ridged can leaning against a taller can" },
  pair: { src: "/images/cans-b.jpg", alt: "A tall and a short Ridged can side by side" },
  above: { src: "/images/thumb-3.jpg", alt: "Tall Ridged can seen from above" },
  tilted: { src: "/images/promo-cans.png", alt: "Two tilted Ridged energy drink cans" },
} satisfies Record<string, SiteImage>;

/*
 * Only the first product comes from the design. TODO: replace the
 * "Placeholder" products (name, price, description, images) with real ones.
 * The first product is the one featured on the landing page.
 */
export const products: Product[] = [
  {
    slug: "ridged-energy-drink",
    name: "Ridged Energy Drink",
    price: 4998,
    description:
      "Its Unique Taste offers a one-of-A-Kind Experience That Makes It A Must-Buy For Anyone Looking for Something special.",
    images: [image.stack, image.tall, image.leaning, image.above],
  },
  {
    slug: "placeholder-2",
    name: "Placeholder Product 2",
    price: 4998,
    description: "Product description to be added.",
    images: [image.tall, image.pair, image.above],
  },
  {
    slug: "placeholder-3",
    name: "Placeholder Product 3",
    price: 4998,
    description: "Product description to be added.",
    images: [image.leaning, image.tall, image.pair],
  },
  {
    slug: "placeholder-4",
    name: "Placeholder Product 4",
    price: 4998,
    description: "Product description to be added.",
    images: [image.pair, image.leaning, image.above],
  },
  {
    slug: "placeholder-5",
    name: "Placeholder Product 5",
    price: 4998,
    description: "Product description to be added.",
    images: [image.above, image.tall, image.leaning],
  },
  {
    slug: "placeholder-6",
    name: "Placeholder Product 6",
    price: 4998,
    description: "Product description to be added.",
    images: [image.tilted, image.pair, image.above],
  },
];

export const featuredProduct = products[0];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);

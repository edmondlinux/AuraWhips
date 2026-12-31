/**
 * All copy, prices, links, image paths and alt text live here.
 * Colours are in app/globals.css. "\n" in a heading is a desktop line break.
 */

import { formatPrice } from "@/lib/price";
import { featuredProduct } from "./products";

export type SiteImage = { src: string; alt: string };
export type SiteLink = { label: string; href: string };
export type Review = {
  quote: string;
  name: string;
  role: string;
  avatar: SiteImage;
};

const brand = "RIDGED";

const reviews: Review[] = [
  {
    quote:
      "On Days When I Need Extra Energy To Get Through My Tasks, This Drink Is My Go-To. It’s Refreshing And Keeps Me Alert Without Making Me Feel Wired",
    name: "Gibran Rakabuming",
    role: "Product Designer",
    avatar: { src: "/images/avatar.jpg", alt: "Portrait of Gibran Rakabuming" },
  },
];

export const site = {
  meta: {
    title: "Ridged | Healthy Energy-Boosting Drinks",
    description:
      "Transform Your Daily Routine with Energy Drinks Designed to Promote Long-term Health Benefits",
  },

  header: {
    brand,
    logo: "/icons/logo-mark.svg",
    homeHref: "/",
    homeLabel: `${brand} home`,
    navLabel: "Main",
    // Pages that do not exist yet point to "#".
    nav: [
      { label: "Home", href: "/" },
      { label: "Shop", href: "/shop" },
      { label: "Delivery", href: "#" },
      { label: "Boxes", href: "#" },
      { label: "Blog", href: "#" },
    ] satisfies SiteLink[],
    wishlistIcon: "/icons/wishlist-pill.svg",
    wishlistLabel: "Add to wishlist",
    bagIcon: "/icons/bag.svg",
    cartLabel: "CART",
    cartHref: "/cart",
    // The design shows one item in the cart. Use {} so new visitors start empty.
    initialCart: { [featuredProduct.slug]: 1 } as Record<string, number>,
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
  },

  hero: {
    outline: brand,
    can: { src: "/images/can.webp", alt: "Green Ridged energy drink can" },
    // The flat artwork wrapped around the 3D can; made from design/can-label.html.
    canLabel: "/images/can-label.webp",
    limeSmall: "/icons/lime-small.svg",
    limeLarge: "/icons/lime-large.svg",
    tag: "Discover Our Exquisite Selections",
    title: "Healthy Energy-\nBoosting Drinks",
    text: "Transform Your Daily Routine with Energy Drinks Designed to Promote Long-term Health Benefits",
    rating: {
      image: { src: "/images/cans-b.jpg", alt: "Two Ridged energy drink cans" },
      star: "/icons/star.svg",
      stars: 5,
      starsLabel: "Rated 5 out of 5 stars",
      count: "12,382",
      label: "Review",
    },
    scrollLabel: "Scroll to reviews",
  },

  review: {
    title: "Top reviews from the United States",
    arrow: "/icons/arrow.svg",
    previousLabel: "Previous review",
    nextLabel: "Next review",
    reviews,
  },

  benefits: {
    title: "The Best Energy Drink For Your Health.",
    largeImage: {
      src: "/images/cans-tall.jpg",
      alt: "One Ridged can standing on top of another",
    },
    lead: "Experience the Benefits of the Top Energy Drink for Health ; Combining Superior Energy Boost with Wellness-Enhancing Ingredients for Optimal performance",
    images: [
      { src: "/images/cans-a.jpg", alt: "Ridged can leaning against a taller can" },
      { src: "/images/cans-b.jpg", alt: "A tall and a short Ridged can side by side" },
    ] satisfies SiteImage[],
    text: "Discover How The Best Energy Drink Can Effectively Support Your Health Goals By Providing A Steady And Reliable Energy Boost Throughout The Entire Day. Enhancing Your Overall Well-Being And Vitality With Carefully selected Ingredients That Promote Long-Term Health Benefits",
    cta: { label: "Learn more", href: "#intro" } satisfies SiteLink,
  },

  intro: {
    title: "A Brief Introduction To Who We Are",
    text: "We produce limited only 2000 units worldwide. However, the ease of service from outlets spread across many countries allows you to get the best service.",
    stats: [
      { value: "150K", label: "Happy Customer" },
      { value: "99%", label: "the quality of the goods is very good" },
    ],
  },

  product: {
    outlineTop: brand,
    outlineBottom: "DRINK",
    title: "With Its Unique Taste, You\nShould Definitely Buy It!",
    text: "Embrace The Uncommon Flavor Of This Product: Its Unique Taste offers a one-of-A-Kind Experience That Makes It A Must-Buy For Anyone Looking for Something special.",
    image: {
      src: "/images/product-stack.png",
      alt: "Three Ridged energy drink cans stacked on their sides",
    },
    slug: featuredProduct.slug,
    name: featuredProduct.name,
    price: formatPrice(featuredProduct.price),
    cta: "Shop Now",
    wishlistIcon: "/icons/wishlist-large.svg",
    wishlistLabel: "Add Ridged Energy Drink to wishlist",
    thumbnailsLabel: "Product images",
    thumbnailAction: "Show image",
    thumbnails: [
      { src: "/images/cans-tall.jpg", alt: "One Ridged can standing on top of another" },
      { src: "/images/cans-a.jpg", alt: "Ridged can leaning against a taller can" },
      { src: "/images/thumb-3.jpg", alt: "Tall Ridged can seen from above" },
    ] satisfies SiteImage[],
  },

  quality: {
    points: ["The best energy drink we have", "guaranteed Quality and taste"],
    statement:
      "rest assured with our commitment to excellence: guaranteed quality and taste that surpasses expectations",
  },

  promo: {
    eyebrow: "(Winter Deal Days)",
    title: "Save 20% or more on Energy Drinks",
    text: "Unlock Savings: Get 20% Or More Off Your Favorite Energy Drinks",
    cta: "Shop Now",
    image: { src: "/images/promo-cans.png", alt: "Two tilted Ridged energy drink cans" },
  },

  subscribe: {
    title: "Subscribe Us",
    arrow: "/icons/arrow-large.svg",
    openLabel: "Show the email sign-up form",
    closeLabel: "Hide the email sign-up form",
    fieldLabel: "Email address",
    placeholder: "you@example.com",
    submit: "Subscribe",
    error: "Enter a valid email address, like you@example.com.",
    success: "That address looks right, but sign-ups are not connected yet, so nothing was sent.",
  },

  footer: {
    columns: [
      {
        title: "Help & Information",
        links: [
          { label: "Pagination", href: "#" },
          { label: "Terms & Conditions", href: "#" },
          { label: "Accessories", href: "#" },
          { label: "Term Of Use", href: "#" },
        ],
      },
      {
        title: "About Us",
        links: [
          { label: "Help Center", href: "#" },
          { label: "Address Store", href: "#" },
          { label: "Privacy Policy", href: "#" },
          { label: "Craftsandore", href: "#" },
        ],
      },
    ] satisfies { title: string; links: SiteLink[] }[],
    faq: {
      title: "Maybe your question have been answered, check this out.",
      arrow: "/icons/arrow-faq.svg",
      items: [
        { question: "What is RIDGED Soft ?", answer: "Answer to be added", tight: false },
        {
          question: "How can I get service from RIDGED Soft ?",
          answer: "Answer to be added",
          tight: true,
        },
        { question: "What kind of service will I get", answer: "Answer to be added", tight: false },
      ],
    },
    legalLabel: "Legal",
    legal: [
      { label: "Terms", href: "#" },
      { label: "Privacy", href: "#" },
      { label: "Cookies", href: "#" },
      { label: "Legal", href: "#" },
      { label: "Recalls", href: "#" },
    ] satisfies SiteLink[],
    copyright: "©2025 Copyright By Sansbro - RIDGED",
    socials: [
      { label: "Facebook", href: "#", icon: "/icons/facebook.svg", size: 30 },
      { label: "Instagram", href: "#", icon: "/icons/instagram.svg", size: 30 },
      { label: "LinkedIn", href: "#", icon: "/icons/linkedin.svg", size: 26 },
      { label: "TikTok", href: "#", icon: "/icons/tiktok.svg", size: 30 },
      {
        label: "YouTube",
        href: "#",
        icon: "/icons/youtube.svg",
        size: 34,
        inset: "16.67% 8.33% 0.77%",
      },
    ] as { label: string; href: string; icon: string; size: number; inset?: string }[],
  },

  credits: {
    metaTitle: "Credits | Ridged",
    title: "Credits",
    workLabel: "Design",
    work: "Ridged",
    workHref: "https://www.figma.com/community/file/1496915715518964408",
    authorLabel: "Author",
    author: "Rajan Maharjan",
    licenseLabel: "License",
    license: "Creative Commons Attribution 4.0 International (CC BY 4.0)",
    licenseHref: "https://creativecommons.org/licenses/by/4.0/",
    note: "The original design was adapted for this website: it was rebuilt in code, small typing errors were corrected, and responsive layouts and interactions were added.",
    back: { label: "Back to the home page", href: "/" } satisfies SiteLink,
  },
};

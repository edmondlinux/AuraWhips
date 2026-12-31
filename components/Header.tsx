"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { useCart } from "@/lib/cart";
import { WishlistButton } from "./WishlistButton";

const { header } = site;

// The design leaves uneven gaps after "Shop" and "Delivery"; these widths reproduce them.
const navWidths = ["", "lg:min-w-58", "lg:min-w-84.75"];

export function Header() {
  const { count } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : href.startsWith("/") && pathname.startsWith(href);

  // Slides away while scrolling down and returns on the way up.
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y < 200) setHidden(false);
      else if (Math.abs(y - last) > 6) setHidden(y > last);
      if (Math.abs(y - last) > 6) last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Shows the header and bumps the count when something is added.
  const cartRef = useRef<HTMLSpanElement>(null);
  const previous = useRef<number | null>(null);
  useEffect(() => {
    const before = previous.current;
    previous.current = count;
    if (before === null || count <= before) return;
    window.dispatchEvent(new Event("cart:added"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cartRef.current?.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }],
      { duration: 350, delay: 750, easing: "ease-out" },
    );
  }, [count]);
  useEffect(() => {
    const show = () => setHidden(false);
    window.addEventListener("cart:added", show);
    return () => window.removeEventListener("cart:added", show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 h-0">
      <div
        data-header-bar
        className={`px-20 transition-[translate,background-color,padding] duration-300 has-focus-visible:translate-y-0 md:px-40 lg:px-90 ${scrolled ? "bg-page/90 pt-12 pb-12 backdrop-blur-md" : "pt-24"} ${hidden && !open ? "-translate-y-full" : ""}`}
      >
        <div className="flex items-center justify-between lg:grid lg:h-42 lg:grid-cols-[calc(363*var(--spacing))_calc(722*var(--spacing))_auto] lg:justify-start">
          <Link
            href={header.homeHref}
            aria-label={header.homeLabel}
            className="flex min-h-44 items-center gap-10 hover:opacity-75 lg:min-h-42 lg:gap-14 lg:justify-self-start"
          >
            <Image src={header.logo} alt="" width={34} height={32} className="h-32.25 w-33.5" />
            <span className="text-24 font-semibold text-green-logo max-[359px]:text-20">{header.brand}</span>
          </Link>

          <nav aria-label={header.navLabel} className="hidden md:block lg:justify-self-start">
            <ul className="flex h-42 items-center gap-12 rounded-full bg-nav-pill px-16 text-14 font-medium text-green-logo lg:min-w-499 lg:gap-32 lg:px-24 lg:text-16">
              {header.nav.map((link, i) => {
                const active = isActive(link.href);
                return (
                  <li key={link.label} className={navWidths[i]}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={
                        active
                          ? "flex min-h-21 items-center justify-center rounded-full bg-page px-12 drop-shadow-[0_4px_7.15px_rgba(0,0,0,.25)] lg:min-w-73"
                          : "hover:opacity-60"
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-4 md:gap-12 lg:gap-30">
            <WishlistButton
              icon={header.wishlistIcon}
              label={header.wishlistLabel}
              className="h-35 w-37"
            />
            <Link
              href={header.cartHref}
              className="flex items-center gap-8 text-14 font-medium whitespace-nowrap text-black hover:opacity-75 max-md:min-h-44 lg:gap-15"
            >
              <span data-cart-icon className="shrink-0 rounded-full bg-icon-pill p-10">
                <Image
                  src={header.bagIcon}
                  alt=""
                  width={14}
                  height={16}
                  className="h-15.75 w-14.25 max-w-none"
                />
              </span>
              <span ref={cartRef} aria-live="polite" className="inline-block">
                <span className="max-[359px]:sr-only">{header.cartLabel} </span>({count})
              </span>
            </Link>
            <button
              type="button"
              aria-label={open ? header.menuCloseLabel : header.menuOpenLabel}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
              className="flex size-44 flex-col items-center justify-center gap-6 md:hidden"
            >
              <span
                className={`h-2 w-22 bg-green transition-transform ${open ? "translate-y-4 rotate-45" : ""}`}
              />
              <span
                className={`h-2 w-22 bg-green transition-transform ${open ? "-translate-y-4 -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>

        <nav
          id="mobile-menu"
          aria-label={header.navLabel}
          hidden={!open}
          className="mt-8 rounded-24 bg-nav-pill p-12 shadow-lg md:hidden"
        >
          <ul>
            {header.nav.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-48 items-center rounded-full px-20 text-18 font-medium text-green-logo hover:bg-page aria-[current=page]:bg-page"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

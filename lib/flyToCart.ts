/** Sends a small can from the pressed button to the cart icon. Decoration only. */
export function flyToCart(from: Element) {
  const target = document.querySelector<HTMLElement>("[data-cart-icon]");
  if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const start = from.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  // The header may be hidden above the page. It always returns to the very top,
  // so measure the icon from the header's own edge.
  const bar = target.closest("[data-header-bar]");
  const endTop = end.top - (bar?.getBoundingClientRect().top ?? 0);

  const height = 84;
  const can = document.createElement("img");
  can.src = "/images/can-small.webp";
  can.alt = "";
  can.setAttribute("aria-hidden", "true");
  Object.assign(can.style, {
    position: "fixed",
    left: "0",
    top: "0",
    height: `${height}px`,
    width: "auto",
    maxWidth: "none",
    zIndex: "50",
    pointerEvents: "none",
  });
  document.body.append(can);

  const x0 = start.left + start.width / 2 - height / 4;
  const y0 = start.top + start.height / 2 - height / 2;
  const x1 = end.left + end.width / 2 - height / 4;
  const y1 = endTop + end.height / 2 - height / 2;
  const peak = Math.min(y0, y1) + Math.abs(y1 - y0) * 0.25 - 40;
  const at = (x: number, y: number, scale: number, turn: number) =>
    `translate(${x}px, ${y}px) scale(${scale}) rotate(${turn}deg)`;

  const flight = can.animate(
    [
      { transform: at(x0, y0, 0.4, 0), opacity: 0 },
      { transform: at(x0, y0 - 40, 1, -8), opacity: 1, offset: 0.2 },
      { transform: at((x0 + x1) / 2, peak, 0.9, 12), opacity: 1, offset: 0.6 },
      { transform: at(x1, y1, 0.2, 30), opacity: 0.6 },
    ],
    { duration: 850, easing: "cubic-bezier(.45,.05,.3,1)" },
  );
  flight.onfinish = flight.oncancel = () => can.remove();
}

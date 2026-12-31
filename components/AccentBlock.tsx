/**
 * Decorative coloured block. Pass position, size, colour and radius as classes.
 * `drift` is how far it moves against the scroll on the home page.
 */
export function AccentBlock({ className, drift }: { className: string; drift?: number }) {
  return (
    <div aria-hidden data-drift={drift} className={`pointer-events-none absolute ${className}`} />
  );
}

type Props = { children: string; className: string; slide?: number; intro?: boolean };

/**
 * Decorative outlined word. Pass position and font size as classes.
 * `slide` moves it sideways while scrolling; `intro` adds it to the hero opening.
 */
export function OutlineText({ children, className, slide, intro }: Props) {
  return (
    <div aria-hidden className={`outline-text pointer-events-none absolute ${className}`}>
      <div data-slide={slide}>
        <div data-intro={intro ? "outline" : undefined}>{children}</div>
      </div>
    </div>
  );
}

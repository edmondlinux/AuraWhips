type Props = React.ComponentProps<"button"> & { label: string };

/** Round, bordered, icon-only button. Pass size and border as classes. */
export function CircleIconButton({ label, className = "", children, ...rest }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`flex shrink-0 items-center justify-center rounded-full enabled:hover:bg-black/5 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

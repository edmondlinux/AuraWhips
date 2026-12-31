import Link from "next/link";

type Props = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit";
  disabled?: boolean;
  describedBy?: string;
};

/** Rounded button; renders a link when `href` is set. */
export function PillButton({
  children,
  className = "",
  href,
  onClick,
  type = "button",
  disabled,
  describedBy,
}: Props) {
  const classes = `inline-flex shrink-0 items-center justify-center rounded-full whitespace-nowrap active:scale-96 max-md:min-h-44 ${className}`;
  return href ? (
    <Link className={classes} href={href}>
      {children}
    </Link>
  ) : (
    <button
      className={classes}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-describedby={describedBy}
    >
      {children}
    </button>
  );
}

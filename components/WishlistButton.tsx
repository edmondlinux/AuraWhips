"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { icon: string; label: string; className: string };

/** Heart toggle. The icon file already includes its background shape. */
export function WishlistButton({ icon, label, className }: Props) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={() => setPressed(!pressed)}
      className="group flex shrink-0 items-center justify-center hover:opacity-75 max-md:min-h-44 max-md:min-w-44"
    >
      <Image
        src={icon}
        alt=""
        width={57}
        height={54}
        className={`rounded-full group-aria-pressed:ring-3 group-aria-pressed:ring-pink ${className}`}
      />
    </button>
  );
}

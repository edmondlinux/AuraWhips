"use client";

import { store } from "@/content/store";
import { MAX_QUANTITY } from "@/lib/cart";

type Props = { name: string; value: number; onChange: (value: number) => void };

export function QuantityStepper({ name, value, onChange }: Props) {
  const button =
    "flex size-44 items-center justify-center rounded-full text-20 enabled:hover:bg-black/5 disabled:opacity-30";
  return (
    <div className="flex h-52 w-fit items-center rounded-full border border-black/50 px-4 font-medium text-black">
      <button
        type="button"
        aria-label={`${store.quantity.decrease} ${name}`}
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className={button}
      >
        −
      </button>
      <output aria-live="polite" className="w-28 text-center text-18">
        {value}
      </output>
      <button
        type="button"
        aria-label={`${store.quantity.increase} ${name}`}
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
        className={button}
      >
        +
      </button>
    </div>
  );
}

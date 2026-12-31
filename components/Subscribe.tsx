"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/content/site";
import { AccentBlock } from "./AccentBlock";
import { CircleIconButton } from "./CircleIconButton";
import { PillButton } from "./PillButton";

const { subscribe } = site;

export function Subscribe() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = event.currentTarget.elements.namedItem("email") as HTMLInputElement;
    const valid = field.value.trim() !== "" && field.validity.valid;
    setStatus(valid ? "success" : "error");
    if (!valid) field.focus();
    // TODO: send the address to an email service here, then update `subscribe.success`.
  }

  return (
    <section className="relative mt-64 px-20 md:px-40 lg:mt-78 lg:min-h-137 lg:px-90">
      <div className="flex flex-wrap items-center gap-x-24 gap-y-16 md:gap-x-48 lg:h-114 lg:flex-nowrap lg:gap-72">
        <h2
          data-split
          className="text-52 leading-big font-medium tracking-[0.01em] whitespace-nowrap max-md:text-[min(52px,13cqw)] md:text-96 max-lg:md:text-[80px]"
        >
          {subscribe.title}
        </h2>
        <CircleIconButton
          data-magnetic
          label={open ? subscribe.closeLabel : subscribe.openLabel}
          aria-expanded={open}
          aria-controls="subscribe-form"
          onClick={() => setOpen(!open)}
          className="group size-64 border-[1.54px] border-black/50 md:h-101 md:w-100"
        >
          <Image
            src={subscribe.arrow}
            alt=""
            width={26}
            height={27}
            className="h-27 w-26 transition-transform duration-200 group-hover:translate-x-3 group-hover:-translate-y-3"
          />
        </CircleIconButton>

        <form
          id="subscribe-form"
          hidden={!open}
          noValidate
          onSubmit={onSubmit}
          className="relative z-10 w-full lg:-ml-40 lg:max-w-420"
        >
          <label htmlFor="subscribe-email" className="text-16 font-medium">
            {subscribe.fieldLabel}
          </label>
          <div className="mt-6 flex gap-8">
            <input
              id="subscribe-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={subscribe.placeholder}
              aria-invalid={status === "error"}
              aria-describedby="subscribe-status"
              onChange={() => setStatus("idle")}
              className="h-44 min-w-0 flex-1 rounded-full border border-black/50 bg-page px-16 text-[16px]"
            />
            <PillButton
              type="submit"
              className="h-44 bg-green px-20 text-16 font-medium text-white hover:opacity-85"
            >
              {subscribe.submit}
            </PillButton>
          </div>
          <p
            id="subscribe-status"
            role="status"
            className={`mt-6 text-14 ${status === "error" ? "text-error" : ""}`}
          >
            {status === "error" && subscribe.error}
            {status === "success" && subscribe.success}
          </p>
        </form>
      </div>
      <div
        data-rule
        className="mt-24 border-t border-rule lg:absolute lg:top-137 lg:left-96 lg:mt-0 lg:w-833"
      />
      <AccentBlock
        className="top-39 left-1350 hidden h-81 w-95 rounded-15 bg-lavender lg:block"
        drift={50}
      />
    </section>
  );
}

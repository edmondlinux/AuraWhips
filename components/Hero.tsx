import Image from "next/image";
import { site } from "@/content/site";
import { AccentBlock } from "./AccentBlock";
import { Lines } from "./Lines";
import { OutlineText } from "./OutlineText";

const { hero } = site;

/*
 * --hu is the hero artwork's own design pixel. On desktop it equals --spacing;
 * on smaller screens it keeps the can large while the text flows underneath.
 */
export function Hero() {
  return (
    <section
      data-hero
      className="relative px-20 pt-[calc(640*var(--hu))] [--hu:calc(100cqw/560)] md:px-40 md:[--hu:0.9px] lg:h-676 lg:px-90 lg:pt-530 lg:[--hu:var(--spacing)]"
    >
      <div className="absolute top-0 left-[calc(50cqw-714*var(--hu))] h-865 w-1440 [--spacing:var(--hu)] lg:left-0">
        <OutlineText
          intro
          className="top-254 left-714 -translate-x-1/2 text-[calc(234*var(--spacing))] max-lg:top-300 max-lg:text-[21.5cqw] lg:left-208 lg:translate-x-0"
        >
          {hero.outline}
        </OutlineText>
        {/* On desktop the can leaves the hero and lands in the benefits panel; see HomeMotion. */}
        <div
          data-can
          className="hero-can pointer-events-none absolute -top-68 left-368 z-20 h-989 w-692 origin-[50%_56.1%]"
        >
          <div data-intro="can" className="h-full">
            <div data-can-tilt className="relative h-full origin-[50%_56.1%] overflow-hidden">
              <Image
                src={hero.can.src}
                alt={hero.can.alt}
                width={4096}
                height={2732}
                preload
                sizes="(min-width: 1440px) 1407px, (min-width: 1024px) 98vw, (min-width: 768px) 1266px, 252vw"
                className="absolute top-[-0.08%] left-[-49.78%] h-full w-[203.27%] max-w-none"
              />
            </div>
          </div>
        </div>
        <div className="absolute top-435 left-1 h-430 w-1440 bg-[linear-gradient(179.63deg,var(--page-clear)_1.64%,var(--page)_45.83%)] max-lg:-left-720 max-lg:w-2880" />
        <div aria-hidden data-pointer="34" className="absolute top-503 left-812 z-20">
          <div data-intro="lime" className="relative">
            <div className="relative h-54 w-53">
              <div className="absolute inset-[-14.81%_-32.08%_-37.04%_-20.75%]">
                <Image src={hero.limeSmall} alt="" fill />
              </div>
            </div>
            <div className="absolute top-0 left-0 h-71 w-77">
              <div className="absolute inset-[-11.27%_-22.08%_-28.17%_-14.29%]">
                <Image src={hero.limeLarge} alt="" fill />
              </div>
            </div>
          </div>
        </div>
      </div>

      <p
        data-intro="tag"
        className="absolute top-[calc(146*var(--hu))] left-1/2 flex h-30 -translate-x-1/2 items-center justify-center rounded-full bg-tag-pill px-16 text-15 font-medium tracking-[0.02em] whitespace-nowrap md:text-18 lg:left-550 lg:min-w-349 lg:translate-x-0"
      >
        {hero.tag}
      </p>

      <div className="relative z-10 flex flex-col gap-12 md:max-w-500 lg:w-407">
        <h1 data-intro="title" className="text-30 font-semibold tracking-[0.03em] md:text-36">
          <Lines text={hero.title} />
        </h1>
        <p data-intro="text" className="text-16 leading-copy text-grey-text">
          {hero.text}
        </p>
      </div>

      <div className="relative z-10 mt-32 flex items-end justify-between lg:static lg:mt-0">
        <div
          data-intro="rating"
          className="relative flex w-154 flex-col items-center gap-12 lg:absolute lg:top-353 lg:left-1210"
        >
          <AccentBlock className="top-27 left-88 h-36 w-69 bg-yellow-2 shadow-[3px_6px_14px_3px_rgba(0,0,0,.25)]" />
          <Image
            src={hero.rating.image.src}
            alt={hero.rating.image.alt}
            width={4096}
            height={2732}
            sizes="128px"
            className="relative h-85 w-125 rounded-10 object-cover"
          />
          <div role="img" aria-label={hero.rating.starsLabel} className="flex gap-4">
            {Array.from({ length: hero.rating.stars }, (_, i) => (
              <Image
                key={i}
                data-intro="star"
                src={hero.rating.star}
                alt=""
                width={20}
                height={19}
                className="h-19 w-20"
              />
            ))}
          </div>
          <p className="flex gap-8 text-16 tracking-[0.06em] whitespace-nowrap">
            <span>{hero.rating.count}</span>
            <span className="font-medium">{hero.rating.label}</span>
          </p>
        </div>

        <a
          data-intro="scroll"
          data-magnetic
          href="#review"
          aria-label={hero.scrollLabel}
          className="flex size-52 items-center justify-center rounded-full border-[1.45px] border-green/50 hover:bg-black/5 lg:absolute lg:top-624 lg:left-1298"
        >
          <span className="relative h-26 w-17 rounded-full border-[calc(2.6*var(--spacing))] border-green">
            <span className="absolute top-[calc(4.65*var(--spacing))] left-1/2 h-5.75 w-1.5 -translate-x-1/2 rounded-full bg-green" />
          </span>
        </a>
      </div>
    </section>
  );
}

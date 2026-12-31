"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { useRef } from "react";
import { canPose, drawCan } from "@/lib/canPose";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/*
 * All home page motion. Sections opt in with data attributes:
 *   data-intro       part of the hero's opening sequence (hidden until it runs)
 *   data-reveal      rises in once; data-reveal="group" staggers its children
 *   data-split       heading whose lines rise from behind a mask
 *   data-words       paragraph whose words fill in while scrolling
 *   data-count       number that counts up
 *   data-drift="n"   moves n design pixels against the scroll
 *   data-slide="n"   moves n design pixels sideways while scrolling
 *   data-zoom        photo that drifts inside its frame
 *   data-magnetic    pulls towards the mouse
 * See MOTION_PLAN.md for the reasoning.
 */

/** One stop on the can's route: progress, centre x, centre y, scale, rotation. */
type Stop = [number, number, number, number, number];

/*
 * Desktop, in design pixels. The can keeps to the right of the review, then drops
 * into the gap in the benefits panel, so it does not sit on top of text.
 */
const DESKTOP_ROUTE: Stop[] = [
  [0, 714, 487, 1, 0],
  [0.21, 1270, 690, 0.62, 16],
  [0.41, 1290, 900, 0.55, 12],
  [0.53, 1130, 1088, 0.42, 4],
  [0.62, 905, 1116, 0.36, -8],
  [0.72, 742, 1195, 0.46, -12],
  [1, 655, 1500, 0.88, 0],
];

/** The can inside its 692 x 989 frame: centre (50%, 56.1%), 525 tall. */
const CAN = { frame: 692, height: 525, centreY: 0.561 * 989 };

/** Position inside the page, ignoring any transforms in progress. */
function pagePosition(el: HTMLElement) {
  let [x, y] = [0, 0];
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
}

/*
 * Phones and tablets, in real pixels. There is no gap beside the text, so the can
 * leaves over the right edge, passes the review off screen, then comes back and
 * lands standing on top of the benefits panel.
 */
function mobileRoute(can: HTMLElement, panel: HTMLElement, width: number): Stop[] {
  const unit = can.offsetWidth / CAN.frame;
  const start = pagePosition(can);
  const x = start.x + can.offsetWidth / 2;
  const y = start.y + CAN.centreY * unit;
  const height = width < 768 ? 165 : 150;
  const scale = height / (CAN.height * unit);
  const landX = width * (width < 768 ? 0.77 : 0.87);
  const landY = pagePosition(panel).y - height / 2 + 2;
  const outside = width + CAN.height * unit * 0.45;
  return [
    [0, x, y, 1, 0],
    [0.09, width * 0.74, y - 34 * unit, 0.8, 12],
    [0.18, width * 0.98, y - 60 * unit, 0.66, 20],
    [0.32, outside, y, 0.6, 26],
    [0.68, outside, landY - 10, scale, 24],
    [0.88, landX, landY - 8, scale, -8],
    [1, landX, landY, scale, 0],
  ];
}

/** Smooth curve through one column of a route at progress p. */
function along(stops: Stop[], p: number, column: 1 | 2 | 3 | 4) {
  const last = stops.length - 1;
  const next = stops.findIndex((stop, n) => n > 0 && p <= stop[0]);
  const i = (next === -1 ? last : next) - 1;
  const slope = (n: number) => {
    // Flat at both ends, so the can leaves and lands gently.
    if (n <= 0 || n >= last) return 0;
    const [before, after] = [stops[n - 1], stops[n + 1]];
    return (after[column] - before[column]) / (after[0] - before[0]);
  };
  const [from, to] = [stops[i], stops[i + 1]];
  const span = to[0] - from[0];
  const t = (p - from[0]) / span;
  return (
    (2 * t ** 3 - 3 * t ** 2 + 1) * from[column] +
    (t ** 3 - 2 * t ** 2 + t) * span * slope(i) +
    (-2 * t ** 3 + 3 * t ** 2) * to[column] +
    (t ** 3 - t ** 2) * span * slope(i + 1)
  );
}

export function HomeMotion({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const root = scope.current!;
      const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, root);
      /** One design pixel; matches --spacing in globals.css. */
      const px = () => Math.min(1, root.clientWidth / 1440);
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        /* ---- Opening sequence ---- */
        const intro = all("[data-intro]");
        const part = (name: string) => intro.filter((el) => el.dataset.intro === name);
        intro.forEach((el) => {
          // Links have CSS transitions, which would fight the opening tweens.
          el.style.transition = "none";
          el.setAttribute("data-ready", "");
        });

        const letters = SplitText.create(part("outline"), { type: "chars", aria: "none" });
        const title = SplitText.create(part("title"), { type: "lines", mask: "lines" });
        gsap
          .timeline({ defaults: { ease: "power3.out", duration: 0.9 } })
          .from(letters.chars, { yPercent: 40, autoAlpha: 0, stagger: 0.05 }, 0.05)
          .from(part("can"), { y: 140, scale: 0.92, autoAlpha: 0, duration: 1.2 }, 0.15)
          .from(part("tag"), { y: -16, autoAlpha: 0 }, 0.5)
          .from(title.lines, { yPercent: 110, stagger: 0.09 }, 0.55)
          .from(part("text"), { y: 20, autoAlpha: 0 }, 0.75)
          .from(
            part("lime"),
            { scale: 0, rotation: -40, duration: 0.8, ease: "back.out(1.8)" },
            0.85,
          )
          .from(part("rating"), { y: 24, autoAlpha: 0 }, 0.8)
          .from(part("star"), { scale: 0, stagger: 0.05, duration: 0.4, ease: "back.out(2.5)" }, 1)
          .from(part("scroll"), { scale: 0.6, autoAlpha: 0, duration: 0.6 }, 1.05)
          .add(() => {
            // Back to plain text, so the word is spaced exactly as designed.
            letters.revert();
            title.revert();
            intro.forEach((el) => el.style.removeProperty("transition"));
          });

        /* ---- Reveals ---- */
        all("[data-reveal]").forEach((el) => {
          const group = el.dataset.reveal === "group";
          gsap.from(group ? el.children : el, {
            y: 36,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: group ? 0.1 : 0,
            clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        all("[data-split]").forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (split) =>
              gsap.from(split.lines, {
                yPercent: 110,
                duration: 1,
                ease: "power4.out",
                stagger: 0.1,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              }),
          });
        });

        all("[data-words]").forEach((el) => {
          const { words } = SplitText.create(el, { type: "words" });
          gsap.from(words, {
            opacity: 0.2,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: 0.4 },
          });
        });

        all("[data-count]").forEach((el) => {
          // Read from the attribute: the visible text may already be mid count.
          const text = el.dataset.count ?? "";
          const target = parseInt(text, 10);
          if (!Number.isFinite(target)) return;
          const suffix = text.replace(/^\d+/, "");
          const state = { n: 0 };
          const show = () => (el.textContent = `${Math.round(state.n)}${suffix}`);
          gsap.to(state, {
            n: target,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: show,
            scrollTrigger: { trigger: el, start: "top 90%", once: true, onEnter: show },
          });
        });

        all("[data-rule]").forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.4,
            ease: "power3.inOut",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });

        /* ---- Depth ---- */
        const through = (trigger: Element) => ({
          trigger,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        });

        all("[data-drift]").forEach((el) => {
          const amount = Number(el.dataset.drift);
          gsap.fromTo(
            el,
            { y: () => amount * px() },
            { y: () => -amount * px(), ease: "none", scrollTrigger: through(el.parentElement!) },
          );
        });

        all("[data-slide]").forEach((el) => {
          // On small screens the two words share a line, so they barely move.
          const amount = Number(el.dataset.slide) * (window.innerWidth < 1024 ? 0.2 : 1);
          gsap.fromTo(
            el,
            { x: () => amount * px() },
            { x: () => -amount * px(), ease: "none", scrollTrigger: through(el.parentElement!) },
          );
        });

        all("[data-zoom]").forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 1.16, yPercent: -6 },
            { scale: 1.16, yPercent: 6, ease: "none", scrollTrigger: through(el.parentElement!) },
          );
        });

        all("[data-settle]").forEach((el) => {
          const turn = Number(el.dataset.settle);
          gsap.from(el, {
            y: () => 130 * px(),
            rotation: turn,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement!,
              start: "top bottom",
              end: "center 55%",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        });

        gsap.from("[data-panel]", {
          scale: 0.93,
          y: 60,
          transformOrigin: "50% 0%",
          ease: "none",
          scrollTrigger: {
            trigger: "[data-panel]",
            start: "top bottom",
            // On small screens the can lands on this edge, so it must be still by then.
            end: () => (window.innerWidth < 1024 ? "top 76%" : "top 45%"),
            scrub: true,
          },
        });

        return () => all("[data-count]").forEach((el) => (el.textContent = el.dataset.count ?? ""));
      });

      /* ---- Travelling can: its own route on desktop and on small screens ---- */
      const travel = (desktop: boolean) => {
        const can = root.querySelector<HTMLElement>("[data-can]")!;
        const panel = root.querySelector<HTMLElement>("[data-panel]")!;
        const shadow = root.querySelector<HTMLElement>("[data-can-shadow]")!;
        const state = { p: 0 };
        let stops: Stop[] = [];
        const measure = () => {
          const u = px();
          stops = desktop
            ? DESKTOP_ROUTE.map(([p, x, y, scale, turn]) => [p, x * u, y * u, scale, turn])
            : mobileRoute(can, panel, root.clientWidth);
        };
        const place = () => {
          const { p } = state;
          gsap.set(can, {
            x: along(stops, p, 1) - stops[0][1],
            y: along(stops, p, 2) - stops[0][2],
            scale: along(stops, p, 3),
            rotation: along(stops, p, 4),
            // Uncovers the part of the can that dissolves into the page in the hero.
            "--can-reveal": gsap.utils.clamp(0, 1, desktop ? p / 0.14 : (p - 0.06) / 0.16),
          });
          // Turns as it travels and slows to a stop facing forwards. Small screens hide
          // part of the trip, so it turns twice there.
          canPose.spin = Math.PI * 2 * (desktop ? 1 : 2) * (1 - (1 - p) ** 1.6);
          canPose.tip = Math.sin(p * Math.PI) * 0.36;
          drawCan();
          if (desktop) gsap.set(shadow, { opacity: gsap.utils.clamp(0, 1, (p - 0.86) / 0.14) });
        };
        measure();
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: place,
          scrollTrigger: {
            start: 0,
            // Desktop: lands mid screen. Small screens: lands with the panel at 70%.
            end: () => {
              measure();
              const landing = desktop
                ? stops[stops.length - 1][2] - window.innerHeight / 2
                : pagePosition(panel).y - window.innerHeight * 0.7;
              return Math.max(400, landing);
            },
            scrub: 0.5,
            onRefresh: place,
          },
        });
      };

      media.add("(prefers-reduced-motion: no-preference) and (max-width: 1023.98px)", () =>
        travel(false),
      );

      /* ---- Desktop also gets smooth scrolling; touch screens keep their own ---- */
      media.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        travel(true);

        const lenis = new Lenis({ lerp: 0.12, anchors: true });
        const raf = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);
        return () => {
          gsap.ticker.remove(raf);
          gsap.ticker.lagSmoothing(500, 33);
          lenis.destroy();
        };
      });

      /* ---- Mouse: only where there is a real pointer ---- */
      media.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        () => {
          const cleanups: (() => void)[] = [];
          const listen = <K extends keyof HTMLElementEventMap>(
            el: HTMLElement,
            type: K,
            handler: (event: HTMLElementEventMap[K]) => void,
          ) => {
            const safe = contextSafe!(handler);
            el.addEventListener(type, safe);
            cleanups.push(() => el.removeEventListener(type, safe));
          };

          const hero = root.querySelector<HTMLElement>("[data-hero]")!;
          const tilt = hero.querySelector<HTMLElement>("[data-can-tilt]")!;
          gsap.set(tilt, { transformPerspective: 1100 });
          const options = { duration: 0.8, ease: "power3.out" };
          const turnX = gsap.quickTo(tilt, "rotationX", options);
          const turnY = gsap.quickTo(tilt, "rotationY", options);
          const layers = gsap.utils.toArray<HTMLElement>("[data-pointer]", hero).map((el) => ({
            depth: Number(el.dataset.pointer),
            x: gsap.quickTo(el, "x", options),
            y: gsap.quickTo(el, "y", options),
          }));
          const lean = (x: number, y: number) => {
            // The 3D can really turns; the still image is only tilted.
            turnY(canPose.live ? 0 : x * 14);
            turnX(canPose.live ? 0 : y * -8);
            gsap.to(canPose, {
              leanY: x * 0.9,
              leanX: y * 0.3,
              ...options,
              overwrite: "auto",
              onUpdate: drawCan,
            });
            layers.forEach((layer) => {
              layer.x(x * layer.depth);
              layer.y(y * layer.depth);
            });
          };
          listen(hero, "pointermove", (event) => {
            const box = hero.getBoundingClientRect();
            lean(
              (event.clientX - box.left) / box.width - 0.5,
              (event.clientY - box.top) / box.height - 0.5,
            );
          });
          listen(hero, "pointerleave", () => lean(0, 0));

          all("[data-magnetic]").forEach((el) => {
            const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
            const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
            listen(el, "pointermove", (event) => {
              // Subtract the current offset so the button does not chase itself.
              const box = el.getBoundingClientRect();
              const left = box.left - Number(gsap.getProperty(el, "x"));
              const top = box.top - Number(gsap.getProperty(el, "y"));
              x((event.clientX - left - box.width / 2) * 0.35);
              y((event.clientY - top - box.height / 2) * 0.35);
            });
            listen(el, "pointerleave", () => {
              x(0);
              y(0);
            });
          });

          return () => {
            cleanups.forEach((cleanup) => cleanup());
            canPose.leanX = canPose.leanY = 0;
          };
        },
      );
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}

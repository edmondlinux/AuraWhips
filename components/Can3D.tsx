"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SiteImage } from "@/content/site";
import { canPose, onDrawCan } from "@/lib/canPose";

/** Whether this visitor should get the 3D can: motion allowed and data not limited. */
function wantsCan() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return matchMedia("(prefers-reduced-motion: no-preference)").matches && !connection?.saveData;
}

/*
 * A still image of the can that becomes a real 3D one once the page has settled.
 * Both are drawn from the same model, so the swap cannot be seen. The still image
 * stays for reduced motion, data saver, no JavaScript, or a device without 3D.
 */
export function Can3D({ image, label }: { image: SiteImage; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const element = canvas.current!;
    if (!wantsCan()) return;
    let stopped = false;
    let cleanup = () => {};

    const start = async () => {
      const { createCanScene } = await import("@/lib/canScene");
      const scene = await createCanScene(element, label);
      if (stopped) return scene.dispose();

      const turn = { hello: 0 };
      let queued = false;
      const render = () => {
        queued = false;
        const { spin, tip, leanX, leanY } = canPose;
        scene.render(spin + leanY + turn.hello, tip + leanX);
      };
      const draw = () => {
        if (queued) return;
        queued = true;
        // After GSAP has finished this frame, so position and spin stay together.
        gsap.ticker.add(render, true);
      };
      const resize = () => {
        scene.resize(element.offsetWidth, element.offsetHeight);
        render();
      };
      const observer = new ResizeObserver(resize);
      observer.observe(element);
      const lost = (event: Event) => {
        event.preventDefault();
        canPose.live = false;
        setLive(false);
      };
      const restored = () => {
        scene.relight();
        resize();
        canPose.live = true;
        setLive(true);
      };
      element.addEventListener("webglcontextlost", lost);
      element.addEventListener("webglcontextrestored", restored);

      resize();
      onDrawCan(draw);
      canPose.live = true;
      setLive(true);
      // One slow turn to show that it is real, if the visitor is still at the top.
      const hello =
        window.scrollY < 80
          ? gsap.to(turn, {
              hello: Math.PI * 2,
              duration: 2.4,
              delay: 0.3,
              ease: "power2.inOut",
              onUpdate: draw,
            })
          : null;

      cleanup = () => {
        hello?.kill();
        gsap.ticker.remove(render);
        observer.disconnect();
        element.removeEventListener("webglcontextlost", lost);
        element.removeEventListener("webglcontextrestored", restored);
        onDrawCan(null);
        canPose.live = false;
        scene.dispose();
      };
    };

    // Let the opening sequence play first: setting up 3D takes a moment.
    const timer = setTimeout(() => start().catch(() => {}), 1500);
    return () => {
      stopped = true;
      clearTimeout(timer);
      cleanup();
    };
  }, [label]);

  const place = "absolute top-242 left-176 h-620 w-340 max-w-none";
  return (
    <>
      <Image
        src={image.src}
        alt={image.alt}
        width={680}
        height={1240}
        preload
        sizes="(min-width: 768px) 340px, 61vw"
        className={`${place} ${live ? "opacity-0" : ""}`}
      />
      <canvas ref={canvas} aria-hidden className={`${place} ${live ? "" : "opacity-0"}`} />
    </>
  );
}

"use client";

import * as React from "react";

/**
 * Seasonal Christmas touches — string lights under the navbar and a light
 * snowfall. Only active 1 Dec → 6 Jan (checked in the visitor's browser,
 * so it switches itself on and off without a deploy). Purely decorative:
 * aria-hidden, pointer-events none, and skipped for reduced-motion users.
 */
function isChristmasSeason(now = new Date()) {
  const month = now.getMonth(); // 0 = Jan, 11 = Dec
  const day = now.getDate();
  return month === 11 || (month === 0 && day <= 6);
}

function useChristmasSeason() {
  const [active, setActive] = React.useState(false);
  React.useEffect(() => {
    // Client-only: the server-rendered page is cached, so the date has to
    // be read in the browser to switch on/off on the right day.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the visitor's clock after hydration
    setActive(isChristmasSeason());
  }, []);
  return active;
}

const BULB_COLORS = ["#e5484d", "#f5c542", "#ffffff", "#3fbf5f"];

/** A row of small twinkling bulbs hanging from the bottom of the nav bar. */
function FestiveLights() {
  const active = useChristmasSeason();
  if (!active) return null;

  return (
    <div
      aria-hidden
      className="festive-lights pointer-events-none absolute inset-x-0 -bottom-[7px] h-3 overflow-hidden"
    >
      <div className="flex h-full w-max items-start gap-9 pl-4">
        {Array.from({ length: 80 }, (_, i) => (
          <span
            key={i}
            className="festive-bulb"
            style={
              {
                "--bulb": BULB_COLORS[i % BULB_COLORS.length],
                "--delay": `${(i * 0.37) % 3}s`,
                marginTop: i % 2 ? "3px" : "0px",
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
}

/** Sparse, slow snowfall drawn on one fixed canvas. */
function Snowfall() {
  const active = useChristmasSeason();
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;

    const makeFlake = (randomY: boolean): Flake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      r: 1.2 + Math.random() * 2.3,
      speed: 0.25 + Math.random() * 0.55,
      drift: 0.3 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.55 + Math.random() * 0.4,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Sparse on purpose — a hint of snow, not a blizzard.
      const count = width < 640 ? 18 : 40;
      flakes = Array.from({ length: count }, () => makeFlake(true));
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.phase += 0.01;
        f.y += f.speed;
        f.x += Math.sin(f.phase) * f.drift * 0.4;
        if (f.y > height + 10) Object.assign(f, makeFlake(false));
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
        // Faint edge so flakes still read on the light page background.
        ctx.shadowColor = "rgba(0,0,0,0.18)";
        ctx.shadowBlur = 2;
        ctx.fill();
      }
      frame = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(tick);
    };

    resize();
    frame = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 motion-reduce:hidden"
    />
  );
}

/**
 * Swaps the tab icon (and the iOS home-screen icon) for the Santa-hat
 * camera during the season. The <link> tags come from the root layout's
 * metadata, which is cached server-side, so the swap happens here in the
 * browser instead — same date rule as everything else in this file.
 */
function ChristmasFavicon() {
  const active = useChristmasSeason();
  React.useEffect(() => {
    if (!active) return;
    const swapped: { el: HTMLLinkElement; href: string; type: string | null }[] = [];
    const done = new WeakSet<HTMLLinkElement>();
    const swap = (selector: string, href: string) => {
      document.head.querySelectorAll<HTMLLinkElement>(selector).forEach((el) => {
        if (done.has(el)) return;
        done.add(el);
        swapped.push({ el, href: el.getAttribute("href") ?? "", type: el.getAttribute("type") });
        el.setAttribute("href", href);
        el.setAttribute("type", "image/png");
      });
    };
    const swapAll = () => {
      swap('link[rel="icon"], link[rel="shortcut icon"]', "/brand/outta-favicon-christmas.png");
      swap('link[rel="apple-touch-icon"]', "/brand/outta-apple-touch-christmas.png");
    };
    swapAll();
    // Next.js can insert its metadata <link>s again after hydration (and on
    // some navigations) — catch those too, or the plain icon wins.
    const observer = new MutationObserver(swapAll);
    observer.observe(document.head, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      for (const { el, href, type } of swapped) {
        el.setAttribute("href", href);
        if (type) el.setAttribute("type", type);
        else el.removeAttribute("type");
      }
    };
  }, [active]);
  return null;
}

export { ChristmasFavicon, FestiveLights, Snowfall, isChristmasSeason, useChristmasSeason };

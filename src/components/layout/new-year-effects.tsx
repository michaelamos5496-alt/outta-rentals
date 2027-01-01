"use client";

import * as React from "react";

const GOLDS = ["#d99a1c", "#f2c14e", "#f7dc94", "#16a81a"];

type Draw = (ctx: CanvasRenderingContext2D, width: number, height: number, dt: number) => void;

/**
 * Runs `createDraw()`'s function every frame on a canvas that fills its box.
 * `dt` is in 60fps frames, so motion is the same speed on any display.
 * Idles while the canvas is off screen or the tab is hidden, and never
 * starts for reduced-motion users.
 */
function useCanvasLoop(createDraw: () => Draw) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const draw = createDraw();
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / (1000 / 60), 3) : 1;
      last = now;
      ctx.clearRect(0, 0, width, height);
      draw(ctx, width, height, dt);
      frame = requestAnimationFrame(tick);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    };

    resize();
    restart();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    visibilityObserver.observe(canvas);
    document.addEventListener("visibilitychange", restart);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", restart);
    };
  }, [createDraw]);

  return canvasRef;
}

/** Sparse paper confetti, tumbling slowly down the whole page. */
function createConfetti(): Draw {
  const makePiece = () => ({
    // Fractions of the viewport, so a resize keeps them spread out.
    x: Math.random(),
    y: Math.random(),
    w: 4 + Math.random() * 4,
    h: 7 + Math.random() * 5,
    speed: 0.4 + Math.random() * 0.6,
    sway: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.04,
    flip: Math.random() * Math.PI * 2,
    color: GOLDS[Math.floor(Math.random() * GOLDS.length)],
  });
  const pieces = Array.from({ length: 36 }, makePiece);

  return (ctx, width, height, dt) => {
    const count = width < 640 ? 16 : pieces.length;
    for (const p of pieces.slice(0, count)) {
      p.y += (p.speed * dt) / height;
      p.sway += 0.015 * dt;
      p.angle += p.spin * dt;
      p.flip += 0.04 * dt;
      if (p.y * height > height + 15) {
        p.y = -15 / height;
        p.x = Math.random();
      }
      ctx.save();
      ctx.translate(p.x * width + Math.sin(p.sway) * 14, p.y * height);
      ctx.rotate(p.angle);
      ctx.scale(1, Math.cos(p.flip)); // turning over in the air
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
  };
}

function Confetti() {
  const canvasRef = useCanvasLoop(createConfetti);
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 size-full motion-reduce:hidden"
    />
  );
}

const FIREWORK_COLORS = ["#f2c14e", "#ffe7ad", "#ffffff", "#4fd65a"];

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  fade: number;
  color: string;
}

/** Slow firework bursts, kept to the upper half so the product stays clear. */
function createFireworks(): Draw {
  let sparks: Spark[] = [];
  let untilNext = 20;

  return (ctx, width, height, dt) => {
    untilNext -= dt;
    if (untilNext <= 0) {
      untilNext = 70 + Math.random() * 70;
      const x = width * (0.08 + Math.random() * 0.84);
      const y = height * (0.12 + Math.random() * 0.33);
      const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const power = (width < 640 ? 1.7 : 2.8) * (0.8 + Math.random() * 0.5);
      for (let i = 0; i < 54; i++) {
        const angle = (i / 54) * Math.PI * 2;
        const speed = power * (i % 3 === 0 ? 0.55 : 0.85 + Math.random() * 0.25);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          fade: 0.009 + Math.random() * 0.006,
          color,
        });
      }
    }

    const drag = Math.pow(0.975, dt);
    ctx.lineCap = "round";
    for (const s of sparks) {
      s.vx *= drag;
      s.vy = s.vy * drag + 0.014 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= s.fade * dt;
      if (s.life <= 0) continue;
      ctx.globalAlpha = s.life * 0.9;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(s.x - s.vx * 7, s.y - s.vy * 7);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    sparks = sparks.filter((s) => s.life > 0);
  };
}

/** Fills its positioned parent — used over the dark hero photography. */
function Fireworks() {
  const canvasRef = useCanvasLoop(createFireworks);
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 size-full motion-reduce:hidden"
    />
  );
}

export { Confetti, Fireworks };

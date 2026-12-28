"use client";

import { createElement, useEffect, useRef, type CSSProperties } from "react";

type OrderInComplexityProps = {
  className?: string;
  style?: CSSProperties;
};

// Milliseconds the dots take to gather on load. Each has its own start, up to "stagger" later.
const GATHER = { length: 2000, stagger: 600 };

// Milliseconds after gathering starts: when the first shake starts, the shortest and longest wait between shakes,
// and how long each one lasts.
const SHAKE = { first: 6000, minWait: 4000, maxWait: 10000, length: 900 };

// On touch screens: how long a tap holds the dots apart, in milliseconds, how far it reaches, in sphere radii,
// and how long and how far, in pixels, a finger can stay or drift and still count as a tap, not a swipe.
const TAP = { hold: 320, reach: 1.15, maxPress: 400, maxDrift: 10 };

type Particle = {
  x: number; y: number; // its place on the sphere, in sphere radii
  sx: number; sy: number; // where it scatters to, in sphere radii
  ox: number; oy: number; vx: number; vy: number; // pushed aside by the cursor, in pixels
  depth: number; alpha: number; color: string; size: number; delay: number;
};

/** Starts and stops gently: 0 to 1 in, 0 to 1 out. */
const ease = (k: number) => (k <= 0 ? 0 : k >= 1 ? 1 : k * k * k * (k * (k * 6 - 15) + 10));

/**
 * Decorative chaos-to-order particle sculpture.
 * The canvas fills its parent and crops the sphere at the edges. The parent must
 * hold a ".sphere-frame" element, sized and placed in CSS, which sets how big the
 * sphere is and where it sits. After it forms, the dots quiver very faintly in place,
 * with a brief shake now and then at random.
 */
export default function OrderInComplexity({ className, style }: OrderInComplexityProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const scene = containerRef.current;
    const canvas = canvasRef.current;
    const area = scene?.parentElement;
    const frame = area?.querySelector<HTMLElement>(".sphere-frame");
    if (!scene || !canvas || !frame || !area) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, dpr = 1;
    let cx = 0, cy = 0, rad = 0;
    let start = performance.now(), last = start;
    let nextShake = start + SHAKE.first;
    let mx = -1000, my = -1000;
    let pressX = 0, pressY = 0, pressedAt = -1;
    let tapX = 0, tapY = 0, tapEnd = 0;
    let raf = 0, visible = true, disposed = false;
    let seed = 615;
    const points: Particle[] = [];
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    // Consistent spherical lattice: every chaotic particle has its own home.
    // A bigger sphere gets more rows, so the gaps between dots stay small on every screen.
    const rows = Math.min(70, Math.round(10 + frame.getBoundingClientRect().width / 11));
    const ca = Math.cos(.6), sa = Math.sin(.6), ct = Math.cos(.30), st = Math.sin(.30);
    for (let j = 1; j < rows; j++) {
      const a = Math.PI * j / rows;
      const n = Math.max(5, Math.round(1.957 * rows * Math.sin(a)));
      for (let k = 0; k < n; k++) {
        const b = k / n * Math.PI * 2;
        const c = rnd();
        rnd(); rnd(); // preserve the reference prototype's seeded distribution
        const x = Math.sin(a) * Math.cos(b), y = Math.cos(a), z = Math.sin(a) * Math.sin(b);
        const turned = x * sa + z * ca;
        const depth = y * st + turned * ct;
        const perspective = 2.9 / (2.9 - depth * .5);
        points.push({
          x: (x * ca - z * sa) * perspective,
          y: (y * ct - turned * st) * perspective,
          sx: 0, sy: 0, ox: 0, oy: 0, vx: 0, vy: 0,
          depth,
          alpha: .10 + .90 * Math.pow((depth + 1) / 2, 1.5),
          color: c < .24 ? "232,224,244" : "181,151,224",
          delay: rnd(),
          size: (.65 + rnd() * .55) * (.78 + .50 * (depth + 1) / 2),
        });
      }
    }
    // The sphere doesn't turn, so the back-to-front order never changes: sort it once.
    points.sort((a, b) => a.depth - b.depth);

    function scatter() {
      start = performance.now();
      nextShake = start + SHAKE.first;
      // Side by side with the text, the spread stops short of it.
      const wide = w < 832 ? 1.55 : Math.max(1.33, Math.min(1.55, (cx - w * .45) / rad));
      for (const p of points) {
        const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd());
        p.sx = Math.cos(a) * r * wide;
        p.sy = Math.sin(a) * r * 1.45;
      }
    }

    /** How far through the current shake we are, from 0 to 1, or -1 between shakes. */
    function shakeProgress(now: number) {
      if (now > nextShake + SHAKE.length) {
        nextShake = now + SHAKE.minWait + Math.random() * (SHAKE.maxWait - SHAKE.minWait);
      }
      return now < nextShake ? -1 : (now - nextShake) / SHAKE.length;
    }

    function draw(now: number) {
      if (!w || !h) return;
      const dt = Math.max(.2, Math.min(2.2, (now - last) / 16.67));
      last = now;
      const ordered = reduced.matches;
      // Each shake swells and fades, so it never starts or stops with a jump.
      const at = ordered ? -1 : shakeProgress(now);
      const shake = at < 0 ? 0 : Math.sin(Math.PI * at) ** 2;
      const sec = now / 1000;
      ctx.clearRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad * 1.45);
      glow.addColorStop(0, "rgba(151,116,204,.07)");
      glow.addColorStop(1, "rgba(151,116,204,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const tapped = now < tapEnd;
      const reach = rad * (tapped ? TAP.reach : .56);
      const fromX = tapped ? tapX : mx, fromY = tapped ? tapY : my;
      const dot = Math.max(1, Math.min(1.45, rad / 280));
      const push = 1 - Math.pow(.93, dt), keep = Math.pow(.83, dt);
      let style = "";

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        // 1 when the dot is home on the sphere, 0 when it is fully scattered.
        const home = ordered ? 1 : ease((now - start - p.delay * GATHER.stagger) / (GATHER.length - GATHER.stagger));
        let x = cx + (p.sx + (p.x - p.sx) * home) * rad;
        let y = cy + (p.sy + (p.y - p.sy) * home) * rad;

        if (!ordered) {
          // Every dot has its own rhythm, so they never move together: a slow float while
          // scattered, a very faint quiver once home, and the shake on top.
          const phase = i * 2.4, own = (i * .618) % 1;
          const slow = sec * (2 + own * 1.6) + phase, fast = sec * (26 + own * 10) + phase;
          const float = dot * (.35 + 4 * (1 - home)), jolt = dot * .8 * shake * home;
          x += Math.sin(slow) * float + Math.sin(fast) * jolt;
          y += Math.cos(slow * 1.27) * float + Math.cos(fast * 1.27) * jolt;

          const dx = x + p.ox - fromX, dy = y + p.oy - fromY;
          const dist = Math.hypot(dx, dy);
          let tx = 0, ty = 0;
          if (dist < reach && dist > .1) {
            const weight = (1 - dist / reach) ** 2;
            tx = dx / dist * reach * .85 * weight;
            ty = dy / dist * reach * .85 * weight;
          }
          p.vx = (p.vx + (tx - p.ox) * push) * keep;
          p.vy = (p.vy + (ty - p.oy) * push) * keep;
          p.ox += p.vx * dt;
          p.oy += p.vy * dt;
          x += p.ox;
          y += p.oy;
        }

        if (x < -4 || y < -4 || x > w + 4 || y > h + 4) continue; // cropped away
        // Dots at the back brighten while scattered. Neighbours that look the same are drawn together.
        const alpha = Math.max(p.alpha, .52 * (1 - home));
        const next = `rgba(${p.color},${(Math.round(alpha * 40) / 40).toFixed(3)})`;
        if (next !== style) {
          if (style) ctx.fill();
          ctx.beginPath();
          ctx.fillStyle = style = next;
        }
        const radius = p.size * dot;
        ctx.moveTo(x + radius, y);
        ctx.arc(x, y, radius, 0, Math.PI * 2);
      }
      if (style) ctx.fill();
    }

    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
    function loop(now: number) {
      raf = 0;
      if (disposed || !visible || document.hidden) return;
      draw(now);
      raf = requestAnimationFrame(loop);
    }
    function wake() {
      if (disposed || !visible || document.hidden) return;
      if (reduced.matches) {
        stop();
        draw(performance.now());
      } else if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    }

    function resize() {
      const { width: nextW, height: nextH } = scene!.getBoundingClientRect();
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const areaRect = area!.getBoundingClientRect(), frameRect = frame!.getBoundingClientRect();
      const nextRad = frameRect.width / 2;
      const nextCx = frameRect.left - areaRect.left + nextRad;
      const nextCy = frameRect.top - areaRect.top + nextRad;
      if (!nextW || !nextH) return;
      if (nextW === w && nextH === h && nextDpr === dpr && nextRad === rad && nextCx === cx && nextCy === cy) return;
      const first = !w;
      rad = nextRad;
      cx = nextCx;
      cy = nextCy;
      w = nextW; h = nextH; dpr = nextDpr;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      // Shown at exactly the size it is drawn, so the browser never stretches and blurs it.
      canvas!.style.width = `${canvas!.width / dpr}px`;
      canvas!.style.height = `${canvas!.height / dpr}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (first) scatter();
      draw(performance.now());
      wake();
    }

    function onPointerMove(e: PointerEvent) {
      if (e.pointerType === "touch" || reduced.matches) return;
      const rect = canvas!.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
      wake();
    }
    function onPointerLeave() {
      mx = -1000; my = -1000;
      wake();
    }
    // Taps never block the page: a swipe still scrolls, and the browser then cancels the press.
    function onPointerDown(e: PointerEvent) {
      pressedAt = e.pointerType === "touch" && e.isPrimary ? e.timeStamp : -1;
      pressX = e.clientX; pressY = e.clientY;
    }
    function onPointerCancel() {
      pressedAt = -1;
    }
    function onPointerUp(e: PointerEvent) {
      const quick = pressedAt >= 0 && e.timeStamp - pressedAt < TAP.maxPress;
      pressedAt = -1;
      if (!quick || reduced.matches || Math.hypot(e.clientX - pressX, e.clientY - pressY) > TAP.maxDrift) return;
      const rect = canvas!.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      if (Math.hypot(x - cx, y - cy) > rad * 1.1) return;
      tapX = x; tapY = y;
      tapEnd = performance.now() + TAP.hold;
      wake();
    }
    function onMotionPreferenceChange() {
      wake();
    }
    function onVisibilityChange() {
      if (document.hidden) stop();
      else wake();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(scene);
    if (frame.parentElement) resizeObserver.observe(frame.parentElement); // the text can push the frame
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) stop();
      else wake();
    });
    intersectionObserver.observe(scene);
    area.addEventListener("pointermove", onPointerMove);
    area.addEventListener("pointerleave", onPointerLeave);
    area.addEventListener("pointerdown", onPointerDown);
    area.addEventListener("pointerup", onPointerUp);
    area.addEventListener("pointercancel", onPointerCancel);
    reduced.addEventListener("change", onMotionPreferenceChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    resize();

    return () => {
      disposed = true;
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      area.removeEventListener("pointermove", onPointerMove);
      area.removeEventListener("pointerleave", onPointerLeave);
      area.removeEventListener("pointerdown", onPointerDown);
      area.removeEventListener("pointerup", onPointerUp);
      area.removeEventListener("pointercancel", onPointerCancel);
      reduced.removeEventListener("change", onMotionPreferenceChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return createElement("div", {
    ref: containerRef,
    className,
    "aria-hidden": true,
    style: { position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", ...style }
  }, createElement("canvas", {
    ref: canvasRef,
    style: { display: "block", width: "100%", height: "100%" }
  }));
}

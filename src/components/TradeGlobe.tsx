"use client";

import { useEffect, useRef } from "react";
import { tradeRoutes } from "@/lib/site";

/**
 * A dotted 3D globe drawn on <canvas>, with animated trade lanes
 * flying out from China to destinations around the world.
 * No external libraries or map data required.
 */

type LatLng = { lat: number; lng: number };
type Vec3 = [number, number, number];

const DEG = Math.PI / 180;
const TILT = 18 * DEG; // view latitude, shows more of the northern hemisphere

function toVec({ lat, lng }: LatLng): Vec3 {
  const p = lat * DEG;
  const l = lng * DEG;
  return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)];
}

function toLatLng([x, y, z]: Vec3): LatLng {
  return { lat: Math.asin(Math.max(-1, Math.min(1, z))) / DEG, lng: Math.atan2(y, x) / DEG };
}

function slerp(a: Vec3, b: Vec3, t: number): Vec3 {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  if (omega < 1e-6) return a;
  const s = Math.sin(omega);
  const k1 = Math.sin((1 - t) * omega) / s;
  const k2 = Math.sin(t * omega) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}

/** Orthographic projection. Returns x/y in units of the globe radius and z (depth, >0 = front). */
function project(lat: number, lng: number, centerLng: number, r = 1) {
  const p = lat * DEG;
  const d = (lng - centerLng) * DEG;
  const cosP = Math.cos(p);
  const x = cosP * Math.sin(d);
  const y = Math.cos(TILT) * Math.sin(p) - Math.sin(TILT) * cosP * Math.cos(d);
  const z = Math.sin(TILT) * Math.sin(p) + Math.cos(TILT) * cosP * Math.cos(d);
  return { x: x * r, y: y * r, z: z * r };
}

type GlobeLabels = {
  origin: string;
  cities: Record<string, string>;
  aria: string;
};

type Route = {
  name: string;
  dest: LatLng;
  path: LatLng[];
  lift: number[];
  delay: number;
};

function buildRoutes(cities: Record<string, string>): Route[] {
  const o = toVec(tradeRoutes.origin);
  return tradeRoutes.destinations.map((d, i) => {
    const v = toVec(d);
    const steps = 80;
    const angle = Math.acos(Math.max(-1, Math.min(1, o[0] * v[0] + o[1] * v[1] + o[2] * v[2])));
    const height = 0.08 + angle * 0.12;
    const path: LatLng[] = [];
    const lift: number[] = [];
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      path.push(toLatLng(slerp(o, v, t)));
      lift.push(1 + Math.sin(Math.PI * t) * height);
    }
    return { name: cities[d.key] ?? d.key, dest: d, path, lift, delay: i * 0.55 };
  });
}

function buildDots(count: number) {
  const dots: LatLng[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const theta = golden * i;
    dots.push({ lat: Math.asin(y) / DEG, lng: ((theta / DEG) % 360) - 180 });
  }
  return dots;
}

export default function TradeGlobe({
  className = "",
  labels,
}: {
  className?: string;
  labels: GlobeLabels;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fewer dots on small or low-power devices
    const small = Math.min(window.innerWidth, window.innerHeight) < 700;
    const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4;
    const dots = buildDots(small || lowPower ? 1100 : 1800);
    const routes = buildRoutes(labels.cities);
    const originName = labels.origin;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(document.body).fontFamily;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const draw = (now: number) => {
      const t = reduceMotion ? 30 : (now - start) / 1000;
      // Gently sway between Africa/Europe and Asia so the main lanes stay in view
      const centerLng = 62 + Math.sin(t * 0.12) * 38;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.direction = "ltr";
      ctx.textAlign = "left";
      ctx.clearRect(0, 0, width, height);

      const R = Math.min(width, height) * 0.42;
      const cx = width / 2;
      const cy = height / 2;

      // Atmosphere glow
      const glow = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.18);
      glow.addColorStop(0, "rgba(34,181,58,0.20)");
      glow.addColorStop(1, "rgba(34,181,58,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Globe body
      const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      body.addColorStop(0, "#0f1a12");
      body.addColorStop(1, "#030504");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Dots
      for (const d of dots) {
        const p = project(d.lat, d.lng, centerLng);
        if (p.z <= 0) continue;
        const a = 0.08 + p.z * 0.5;
        ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
        const s = 0.5 + p.z * 0.9;
        ctx.fillRect(cx + p.x * R - s / 2, cy - p.y * R - s / 2, s, s);
      }

      // Routes
      const cycle = 7; // seconds per lane animation
      for (const route of routes) {
        const local = reduceMotion ? 1 : ((t - route.delay) % cycle + cycle) % cycle / cycle;
        if (!reduceMotion && t < route.delay) continue;
        const drawn = Math.min(1, local / 0.45); // grow the arc during the first part of the cycle
        const n = route.path.length - 1;
        const upto = Math.max(1, Math.floor(n * drawn));

        // Arc
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        for (let i = 1; i <= upto; i++) {
          const a = route.path[i - 1];
          const b = route.path[i];
          const pa = project(a.lat, a.lng, centerLng, route.lift[i - 1]);
          const pb = project(b.lat, b.lng, centerLng, route.lift[i]);
          const hidden = pb.z < 0 && Math.hypot(pb.x, pb.y) < 1;
          const fade = reduceMotion ? 0.75 : 0.9 - Math.max(0, local - 0.75) * 3.2; // fade out near end of cycle
          const alpha = Math.max(0, (hidden ? 0.08 : 0.85) * fade);
          if (alpha <= 0.01) continue;
          ctx.strokeStyle = `rgba(34,181,58,${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(cx + pa.x * R, cy - pa.y * R);
          ctx.lineTo(cx + pb.x * R, cy - pb.y * R);
          ctx.stroke();
        }

        // Travelling pulse at the head of the arc
        if (!reduceMotion && drawn < 1) {
          const h = route.path[upto];
          const ph = project(h.lat, h.lng, centerLng, route.lift[upto]);
          const hidden = ph.z < 0 && Math.hypot(ph.x, ph.y) < 1;
          if (!hidden) {
            const hx = cx + ph.x * R;
            const hy = cy - ph.y * R;
            const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, 10);
            g.addColorStop(0, "rgba(160,255,175,0.95)");
            g.addColorStop(1, "rgba(34,181,58,0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(hx, hy, 10, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Destination marker + label once arrived
        const pd = project(route.dest.lat, route.dest.lng, centerLng);
        if (pd.z > 0.05 && (drawn >= 1 || reduceMotion)) {
          const dx = cx + pd.x * R;
          const dy = cy - pd.y * R;
          const since = reduceMotion ? 1 : Math.min(1, (local - 0.45) / 0.1);
          const out = reduceMotion ? 1 : Math.max(0, 1 - Math.max(0, local - 0.8) * 5);
          const alpha = since * out * Math.min(1, pd.z * 2);
          if (alpha > 0.02) {
            const ring = reduceMotion ? 0 : ((t * 1.2 + route.delay) % 1);
            ctx.strokeStyle = `rgba(34,181,58,${(alpha * (1 - ring)).toFixed(3)})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(dx, dy, 3 + ring * 9, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(dx, dy, 2.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = `600 ${Math.max(10, R * 0.04)}px ${font}`;
            ctx.fillStyle = `rgba(255,255,255,${(alpha * 0.85).toFixed(3)})`;
            ctx.fillText(route.name.toLocaleUpperCase(), dx + 7, dy - 6);
          }
        }
      }

      // Origin (China)
      const po = project(tradeRoutes.origin.lat, tradeRoutes.origin.lng, centerLng);
      if (po.z > 0) {
        const ox = cx + po.x * R;
        const oy = cy - po.y * R;
        const ring = reduceMotion ? 0.3 : (t * 0.8) % 1;
        ctx.strokeStyle = `rgba(34,181,58,${(0.9 * (1 - ring)).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(ox, oy, 5 + ring * 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#22b53a";
        ctx.beginPath();
        ctx.arc(ox, oy, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(ox, oy, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `700 ${Math.max(11, R * 0.046)}px ${font}`;
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.fillText(originName.toLocaleUpperCase(), ox + 10, oy + 4);
      }
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return; // paused: restarted by the observers below
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const start_ = () => {
      if (!reduceMotion && !raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const onVisibility = () => start_();
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start_();
    });
    io.observe(canvas);

    if (reduceMotion) {
      draw(performance.now());
    } else {
      start_();
    }

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
      io.disconnect();
    };
  }, [labels]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role="img"
      aria-label={labels.aria}
    />
  );
}

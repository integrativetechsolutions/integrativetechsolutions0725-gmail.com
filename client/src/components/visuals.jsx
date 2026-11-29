import { useEffect, useRef } from "react";
import { ACCENTS } from "../data";
import { rgba } from "../lib/utils";

export function ecg(p) {
  const g = (c, w, a) => a * Math.exp(-((p - c) ** 2) / (2 * w * w));
  return g(.18, .025, .12) + g(.36, .008, -.12) + g(.40, .012, 1) + g(.44, .01, -.28) + g(.66, .045, .25);
}
export function eggPath(ctx, cx, cy, r) {
  ctx.beginPath(); ctx.moveTo(cx, cy - r * 1.3);
  ctx.bezierCurveTo(cx + r * .98, cy - r * 1.3, cx + r * 1.08, cy + r * .95, cx, cy + r * .95);
  ctx.bezierCurveTo(cx - r * 1.08, cy + r * .95, cx - r * .98, cy - r * 1.3, cx, cy - r * 1.3); ctx.closePath();
}
export function grid(ctx, w, h, color, step = 32) {
  ctx.strokeStyle = rgba(color, .06); ctx.lineWidth = 1; ctx.beginPath();
  for (let x = 0; x < w; x += step) { ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, h); }
  for (let y = 0; y < h; y += step) { ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); }
  ctx.stroke();
}
export const DRAW = {
  heart(ctx, w, h, t, c) {
    const bg = ctx.createRadialGradient(w * .7, h * .45, 0, w * .7, h * .45, Math.max(w, h) * .8);
    bg.addColorStop(0, rgba(c, .16)); bg.addColorStop(1, "rgba(5,7,13,0)"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    grid(ctx, w, h, c);
    const beat = (t * 1.0) % 1, pulse = Math.exp(-beat * 6);
    const cx = w * .7, cy = h * .45;
    for (let k = 0; k < 3; k++) {
      const p = (beat + k / 3) % 1; ctx.beginPath(); ctx.arc(cx, cy, 30 + p * Math.min(w, h) * .45, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(c, (1 - p) * .35); ctx.lineWidth = 1.5; ctx.stroke();
    }
    // heart glyph
    const s = Math.min(w, h) * .085 * (1 + pulse * .14);
    ctx.save(); ctx.translate(cx, cy); ctx.beginPath(); ctx.moveTo(0, s * .9);
    ctx.bezierCurveTo(-s * 1.6, -s * .2, -s * .7, -s * 1.3, 0, -s * .45); ctx.bezierCurveTo(s * .7, -s * 1.3, s * 1.6, -s * .2, 0, s * .9);
    ctx.fillStyle = rgba(c, .85); ctx.shadowColor = c; ctx.shadowBlur = 30 + pulse * 30; ctx.fill(); ctx.restore();
    // trace
    ctx.beginPath(); const span = Math.max(w / 2.4, 180);
    for (let x = 0; x <= w; x += 2) { const ph = (((x / span) - t * 1.0) % 1 + 1) % 1; const y = h * .74 - ecg(ph) * h * .3; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = c; ctx.lineWidth = 2.2; ctx.shadowColor = c; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = rgba("#e9edf7", .9); ctx.font = "600 13px Manrope, sans-serif"; ctx.fillText(`${72 + Math.round(Math.sin(t * .3) * 3)} bpm`, 18, 28);
    ctx.fillStyle = rgba(c, .9); ctx.fillText("● LIVE ECG", 18, 48);
  },
  neuro(ctx, w, h, t, c, st) {
    const bg = ctx.createRadialGradient(w * .5, h * .4, 0, w * .5, h * .4, Math.max(w, h) * .7);
    bg.addColorStop(0, rgba(c, .18)); bg.addColorStop(1, "rgba(5,7,13,0)"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    const N = st.nodes;
    for (const n of N) { n.x += n.vx; n.y += n.vy; if (n.x < 0 || n.x > 1) n.vx *= -1; if (n.y < 0 || n.y > .82) n.vy *= -1; }
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) {
      const a = N[i], b = N[j], dx = (a.x - b.x) * w, dy = (a.y - b.y) * h, d = Math.hypot(dx, dy), lim = Math.min(w, h) * .26;
      if (d < lim) {
        const fire = Math.max(0, Math.sin(t * 1.1 + a.p * 9 + b.p * 7)) ** 8;
        ctx.strokeStyle = rgba(c, (1 - d / lim) * (.18 + fire * .7)); ctx.lineWidth = 1 + fire * 1.5;
        ctx.beginPath(); ctx.moveTo(a.x * w, a.y * h); ctx.lineTo(b.x * w, b.y * h); ctx.stroke();
      }
    }
    for (const n of N) { const g = .5 + .5 * Math.sin(t * 3 + n.p * 12); ctx.beginPath(); ctx.arc(n.x * w, n.y * h, 2 + g * 2.5, 0, 7); ctx.fillStyle = rgba(c, .5 + g * .5); ctx.shadowColor = c; ctx.shadowBlur = 10 * g; ctx.fill(); }
    ctx.shadowBlur = 0;
    for (let k = 0; k < 3; k++) {
      ctx.beginPath(); const base = h * (.86 + k * .045);
      for (let x = 0; x <= w; x += 3) { const y = base + Math.sin(x * .03 + t * (1.4 + k * .4)) * 5 + Math.sin(x * .011 - t * .9 + k) * 7 + Math.sin(x * .07 + t * 2.5) * 2; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.strokeStyle = rgba(c, .55 - k * .14); ctx.lineWidth = 1.4; ctx.stroke();
    }
    if (!st.noLabels) { ctx.fillStyle = rgba("#e9edf7", .9); ctx.font = "600 13px Manrope, sans-serif"; ctx.fillText(`Focus ${Math.round(68 + Math.sin(t * .4) * 9)}%`, 18, 28);
    ctx.fillStyle = rgba(c, .9); ctx.fillText("● EEG · 8 channels", 18, 48); }
  },
  egg(ctx, w, h, t, c) {
    const cx = w / 2, cy = h * .52, r = Math.min(w, h) * .2;
    const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * .7);
    bg.addColorStop(0, rgba(c, .22)); bg.addColorStop(1, "rgba(5,7,13,0)"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    for (let k = 0; k < 7; k++) {
      const x = w * (.12 + k * .13), off = (t * 14 + k * 40) % (h * .9);
      ctx.beginPath(); for (let y = h; y > h - off; y -= 4) { const xx = x + Math.sin(y * .04 + t * 2 + k) * 6; y === h ? ctx.moveTo(xx, y) : ctx.lineTo(xx, y); }
      ctx.strokeStyle = rgba(c, .1); ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.sin(t * .25) * .3); ctx.translate(-cx, -cy);
    eggPath(ctx, cx, cy, r);
    const g = ctx.createRadialGradient(cx - r * .3, cy - r * .5, r * .1, cx, cy, r * 1.4);
    g.addColorStop(0, "#fff4df"); g.addColorStop(.55, rgba(c, .95)); g.addColorStop(1, "#7a3f05");
    ctx.fillStyle = g; ctx.shadowColor = c; ctx.shadowBlur = 50 + Math.sin(t * 2) * 15; ctx.fill(); ctx.restore(); ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.arc(cx, cy - r * .15, r * 1.75, t * .8, t * .8 + Math.PI * 1.2); ctx.strokeStyle = rgba(c, .6); ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - r * .15, r * 1.95, -t * .5, -t * .5 + Math.PI * .5); ctx.strokeStyle = rgba("#e9edf7", .25); ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = rgba("#e9edf7", .9); ctx.font = "600 13px Manrope, sans-serif";
    ctx.fillText(`${(37.5 + Math.sin(t * .7) * .05).toFixed(2)} °C`, 18, 28); ctx.fillText(`${Math.round(55 + Math.sin(t * .3) * 2)}% RH`, 18, 48);
    ctx.fillStyle = rgba(c, .9); ctx.fillText("● Auto-turn on", 18, 68);
  },
  orbit(ctx, w, h, t, c) {
    const cx = w / 2, cy = h / 2, R = Math.min(w, h) * .38;
    const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 2); bg.addColorStop(0, rgba(c, .16)); bg.addColorStop(1, "rgba(5,7,13,0)"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    for (let k = 1; k <= 4; k++) {
      const rr = R * k / 4; ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * .42, -.35, 0, 7); ctx.strokeStyle = rgba(c, .16); ctx.lineWidth = 1; ctx.stroke();
      const a = t * (1.4 / k) + k; const x = cx + Math.cos(a) * rr * Math.cos(-.35) - Math.sin(a) * rr * .42 * Math.sin(-.35); const y = cy + Math.cos(a) * rr * Math.sin(-.35) + Math.sin(a) * rr * .42 * Math.cos(-.35);
      ctx.beginPath(); ctx.arc(x, y, 4 + k, 0, 7); ctx.fillStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 16; ctx.fill(); ctx.shadowBlur = 0;
    }
    ctx.beginPath(); ctx.arc(cx, cy, R * .14, 0, 7); ctx.fillStyle = rgba(c, .9); ctx.shadowColor = c; ctx.shadowBlur = 40; ctx.fill(); ctx.shadowBlur = 0;
  },
};

export function useCanvasLoop(draw, deps) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const ctx = cv.getContext("2d");
    let w = 0, h = 0, raf, visible = true; const t0 = performance.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = { nodes: Array.from({ length: 38 }, () => ({ x: Math.random(), y: Math.random() * .8, vx: (Math.random() - .5) * .0004, vy: (Math.random() - .5) * .0004, p: Math.random() })) };
    const size = () => { const r = cv.getBoundingClientRect(); const d = Math.min(window.devicePixelRatio || 1, 2); w = r.width; h = r.height; cv.width = Math.max(1, w * d); cv.height = Math.max(1, h * d); ctx.setTransform(d, 0, 0, d, 0, 0); };
    const ro = new ResizeObserver(size); ro.observe(cv); size();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(cv);
    let drewStill = false;
    const frame = now => {
      raf = requestAnimationFrame(frame);
      if (!visible || !w) return;
      if (reduce && drewStill) return;
      ctx.clearRect(0, 0, w, h); draw(ctx, w, h, reduce ? 1.3 : Math.max(0, now - t0) / 1000, st); drewStill = true;
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, deps);
  return ref;
}

export function Visual({ kind = "orbit", color = ACCENTS.signal, labels = true }) {
  const fn = DRAW[kind] || DRAW.orbit;
  const ref = useCanvasLoop((ctx, w, h, t, st) => { st.noLabels = !labels; fn(ctx, w, h, t, color, st); }, [kind, color, labels]);
  return <canvas ref={ref} aria-hidden="true" />;
}

export const MODES = [
  { key: "heart", label: "Heart Sync", sub: "ECG trace", color: ACCENTS.heart },
  { key: "neuro", label: "Neuro Sync", sub: "EEG activity", color: ACCENTS.neuro },
  { key: "egg", label: "Smart Egg Incubator", sub: "Incubation climate", color: ACCENTS.egg },
];
export function HeroTrace({ onMode }) {
  const last = useRef(-1);
  const ref = useCanvasLoop((ctx, w, h, t) => {
    const period = 8, idx = Math.floor(t / period) % 3, local = (t % period) / period;
    const nxt = (idx + 1) % 3; const blend = local > .82 ? (local - .82) / .18 : 0; const b = blend * blend * (3 - 2 * blend);
    if (idx !== last.current) { last.current = idx; onMode(idx); }
    const fns = [
      x => ecg((((x / 300) - t * .45) % 1 + 1) % 1) * 1.0 - .1,
      x => (Math.sin(x * .025 + t * 1.2) * .18 + Math.sin(x * .061 - t * 1.8) * .1 + Math.sin(x * .009 + t * .5) * .12),
      x => (Math.sin(x * .006 - t * .4) * .08 + Math.sin(x * .05 + t * .9) * .015),
    ];
    const A = MODES[idx].color, B = MODES[nxt].color;
    grid(ctx, w, h, "#8ca0d0", 48);
    for (let layer = 0; layer < 3; layer++) {
      ctx.beginPath(); const base = h * (.6 + layer * .07), amp = h * (.26 - layer * .07);
      for (let x = 0; x <= w; x += 2) { const y = base - ((1 - b) * fns[idx](x + layer * 90) + b * fns[nxt](x + layer * 90)) * amp; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.strokeStyle = rgba(b > .5 ? B : A, layer ? .22 / layer : .95); ctx.lineWidth = layer ? 1.2 : 2.4;
      ctx.shadowColor = b > .5 ? B : A; ctx.shadowBlur = layer ? 0 : 18; ctx.stroke();
    }
    ctx.shadowBlur = 0;
    const sx = (t * 38) % w; const g = ctx.createLinearGradient(sx - 160, 0, sx, 0);
    g.addColorStop(0, "rgba(5,7,13,0)"); g.addColorStop(1, rgba(A, .08)); ctx.fillStyle = g; ctx.fillRect(sx - 160, 0, 160, h);
  }, []);
  return <canvas className="trace" ref={ref} aria-hidden="true" />;
}


export function Media({ p }) {
  if (p.mediaUrl && p.mediaType === "video") return <video src={p.mediaUrl} autoPlay muted loop playsInline />;
  if (p.mediaUrl && p.mediaType === "image") return <img src={p.mediaUrl} alt={p.title} />;
  return <Visual kind={p.visual} color={p.accent} />;
}

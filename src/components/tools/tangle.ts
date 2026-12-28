// Геометрия «Line Tracing»: порт lib/screens/brain_training/services/line_tracing_geometry.dart
// (репо приложения). Линия — центростремительный Catmull-Rom через якоря по всему полю;
// решаемость держит отбор: из многих раскладок берём ту, где линии не идут рядом под острым углом.

export type Pt = { x: number; y: number };
type Rng = () => number;

export const W = 280;
export const H = 340;

const sub = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
const len = (p: Pt) => Math.hypot(p.x, p.y);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function spline(anchors: Pt[], tension: number): Pt[] {
  const soft = (p: Pt): Pt => ({ x: clamp(p.x, -0.06, 1.06), y: clamp(p.y, -0.04, 1.04) });
  const knot = (u: Pt, w: Pt) => Math.sqrt(Math.max(1e-5, len(sub(u, w))));
  const n = anchors.length;
  const pts: Pt[] = [anchors[0]];
  for (let s = 0; s < n - 1; s++) {
    const a = anchors[s];
    const b = anchors[s + 1];
    const pv = s > 0 ? anchors[s - 1] : a;
    const nx = s + 2 < n ? anchors[s + 2] : b;
    const t01 = knot(a, pv);
    const t12 = knot(b, a);
    const t23 = knot(nx, b);
    const tangent = (p: Pt, q: Pt, r: Pt, t1: number, t2: number): Pt => {
      // производная в q для точек p→q→r с узлами t1, t2, приведённая к отрезку a–b
      const f = (k: "x" | "y") => ((q[k] - p[k]) / t1 - (r[k] - p[k]) / (t1 + t2) + (r[k] - q[k]) / t2) * t12;
      return { x: f("x"), y: f("y") };
    };
    const ma = s === 0 ? sub(b, a) : tangent(pv, a, b, t01, t12);
    const mb = s === n - 2 ? sub(b, a) : tangent(a, b, nx, t12, t23);
    pts.push(
      soft({ x: a.x + (ma.x * tension) / 3, y: a.y + (ma.y * tension) / 3 }),
      soft({ x: b.x - (mb.x * tension) / 3, y: b.y - (mb.y * tension) / 3 }),
      b,
    );
  }
  return pts;
}

function sample(pts: Pt[], perSeg: number): Pt[] {
  const out: Pt[] = [{ x: pts[0].x * W, y: pts[0].y * H }];
  for (let i = 1; i + 2 < pts.length; i += 3) {
    const [p0, c1, c2, e] = [pts[i - 1], pts[i], pts[i + 1], pts[i + 2]];
    for (let s = 1; s <= perSeg; s++) {
      const t = s / perSeg;
      const u = 1 - t;
      const f = (k: "x" | "y") => u * u * u * p0[k] + 3 * u * u * t * c1[k] + 3 * u * t * t * c2[k] + t * t * t * e[k];
      out.push({ x: f("x") * W, y: f("y") * H });
    }
  }
  return out;
}

function distSeg(p: Pt, a: Pt, b: Pt) {
  const ab = sub(b, a);
  const l2 = ab.x * ab.x + ab.y * ab.y;
  if (l2 < 1e-9) return len(sub(p, a));
  const t = clamp(((p.x - a.x) * ab.x + (p.y - a.y) * ab.y) / l2, 0, 1);
  return Math.hypot(p.x - a.x - ab.x * t, p.y - a.y - ab.y * t);
}

function angle(u: Pt, v: Pt) {
  const l = len(u) * len(v);
  if (l < 1e-9) return 90;
  return (Math.acos(clamp((u.x * v.x + u.y * v.y) / l, -1, 1)) * 180) / Math.PI;
}

/** Нечитаемые места × 100 + острые петли. 0 — идеально прослеживается. */
export function tangleCost(paths: Pt[][]): number {
  const polys = paths.map((p) => sample(p, 10));
  let bad = 0;
  for (let a = 0; a < polys.length; a++) {
    for (let b = a + 1; b < polys.length; b++) {
      let minD = Infinity;
      let shallow = false;
      const [pa, pb] = [polys[a], polys[b]];
      for (let i = 0; i < pa.length; i++) {
        for (let j = 1; j < pb.length; j++) {
          const d = distSeg(pa[i], pb[j - 1], pb[j]);
          if (d >= minD) continue;
          minD = d;
          const ang = angle(i === 0 ? sub(pa[1], pa[0]) : sub(pa[i], pa[i - 1]), sub(pb[j], pb[j - 1]));
          shallow = d < 13 && (ang > 90 ? 180 - ang : ang) < 24;
        }
      }
      if (shallow) bad++;
    }
    for (let b = 0; b < polys.length; b++) {
      if (b === a) continue;
      for (const e of [polys[a][0], polys[a][polys[a].length - 1]]) {
        if (polys[b].some((q, j) => j > 0 && distSeg(e, polys[b][j - 1], q) < 16)) bad++;
      }
    }
  }
  const pointy = paths.filter((p) => {
    const poly = sample(p, 18);
    return poly.some((q, i) => i > 0 && i < poly.length - 1 && angle(sub(q, poly[i - 1]), sub(poly[i + 1], q)) > 150);
  }).length;
  return bad * 100 + pointy;
}

/** `ends[i]` — номер правого конца линии i. Лучшая из ≤ 96 раскладок. */
export function makeTangle(ends: number[], rng: Rng): Pt[][] {
  const n = ends.length;
  const rand = () => ({ x: 0.1 + rng() * 0.8, y: 0.1 + rng() * 0.8 });
  let best: Pt[][] = [];
  let bestCost = Infinity;
  for (let k = 0; k < 96 && bestCost > 0; k++) {
    const paths = ends.map((end, i) => {
      const anchors: Pt[] = [{ x: 0, y: (i + 0.5) / n }];
      for (let w = 0; w < 2; w++) {
        let c = rand();
        for (let t = 0; t < 10 && len(sub(c, anchors[anchors.length - 1])) < 0.18; t++) c = rand();
        anchors.push(c);
      }
      anchors.push({ x: 1, y: (end + 0.5) / n });
      return spline(anchors, 1.06);
    });
    const cost = tangleCost(paths);
    if (cost < bestCost) {
      bestCost = cost;
      best = paths;
    }
  }
  return best;
}

/** Атрибут d для <path>. */
export function toPath(pts: Pt[]): string {
  const f = (p: Pt) => `${(p.x * W).toFixed(1)},${(p.y * H).toFixed(1)}`;
  let d = `M${f(pts[0])}`;
  for (let i = 1; i + 2 < pts.length; i += 3) d += ` C${f(pts[i])} ${f(pts[i + 1])} ${f(pts[i + 2])}`;
  return d;
}

import { contrastRatio, parseHex, toHex } from "./utils.mjs";

/**
 * Paint `fg` (maybe translucent) over an opaque `bg`.
 * @param {string} fg
 * @param {string} bg
 * @returns {string}
 */
export function over(fg, bg) {
  const f = parseHex(fg);
  const b = parseHex(bg);
  const a = f.a ?? 1;
  return toHex({
    r: f.r * a + b.r * (1 - a),
    g: f.g * a + b.g * (1 - a),
    b: f.b * a + b.b * (1 - a),
  });
}

/** @typedef {[number, number, number]} Triple */

/** @param {string} hex @returns {Triple} linear sRGB, 0-1 */
function toLinear(hex) {
  const { r, g, b } = parseHex(hex);
  const channel = (c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return [channel(r), channel(g), channel(b)];
}

/** @param {Triple} rgb linear sRGB @returns {Triple} CIELAB, D65 */
function toLab([r, g, b]) {
  const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (t * (24389 / 27) + 16) / 116);
  const x = f((0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047);
  const y = f(0.2126729 * r + 0.7151522 * g + 0.072175 * b);
  const z = f((0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

/** @param {Triple} lab @returns {string} nearest sRGB hex */
function labToHex([L, a, b]) {
  const inverse = (t) => (t ** 3 > 216 / 24389 ? t ** 3 : (116 * t - 16) / (24389 / 27));
  const fy = (L + 16) / 116;
  const x = inverse(fy + a / 500) * 0.95047;
  const y = inverse(fy);
  const z = inverse(fy - b / 200) * 1.08883;
  const channel = (c) => {
    const v = Math.min(1, Math.max(0, c));
    return 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
  };
  return toHex({
    r: channel(3.2404542 * x - 1.5371385 * y - 0.4985314 * z),
    g: channel(-0.969266 * x + 1.8760108 * y + 0.041556 * z),
    b: channel(0.0556434 * x - 0.2040259 * y + 1.0572252 * z),
  });
}

/**
 * Smallest lightness change that gives `color` at least `min` contrast on `bg`.
 * Hue stays the same. A color that is readable already comes back unchanged.
 * @param {string} color opaque
 * @param {string} bg opaque
 * @param {number} min
 */
export function readable(color, bg, min) {
  if (contrastRatio(color, bg) >= min) return color;
  const [L, a, b] = toLab(toLinear(color));
  const step = contrastRatio("#FFFFFF", bg) > contrastRatio("#000000", bg) ? 0.25 : -0.25;
  for (let l = L + step; l > 0 && l < 100; l += step) {
    const out = labToHex([l, a, b]);
    if (contrastRatio(out, bg) >= min) return out;
  }
  return step > 0 ? "#ffffff" : "#000000";
}

const rad = (deg) => (deg * Math.PI) / 180;
const deg = (radians) => ((radians * 180) / Math.PI + 360) % 360;

/**
 * CIEDE2000 difference of two CIELAB colours.
 * @param {Triple} lab1
 * @param {Triple} lab2
 */
export function deltaELab([L1, a1, b1], [L2, a2, b2]) {
  const cMean = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2;
  const g = 0.5 * (1 - Math.sqrt(cMean ** 7 / (cMean ** 7 + 25 ** 7)));
  const ap1 = a1 * (1 + g);
  const ap2 = a2 * (1 + g);
  const c1 = Math.hypot(ap1, b1);
  const c2 = Math.hypot(ap2, b2);
  const h1 = c1 === 0 ? 0 : deg(Math.atan2(b1, ap1));
  const h2 = c2 === 0 ? 0 : deg(Math.atan2(b2, ap2));

  let dh = 0;
  if (c1 * c2 !== 0) {
    dh = h2 - h1;
    if (dh > 180) dh -= 360;
    if (dh < -180) dh += 360;
  }
  const dL = L2 - L1;
  const dC = c2 - c1;
  const dH = 2 * Math.sqrt(c1 * c2) * Math.sin(rad(dh / 2));

  const L = (L1 + L2) / 2;
  const C = (c1 + c2) / 2;
  let H = h1 + h2;
  if (c1 * c2 !== 0) {
    if (Math.abs(h1 - h2) <= 180) H = (h1 + h2) / 2;
    else H = h1 + h2 < 360 ? (h1 + h2 + 360) / 2 : (h1 + h2 - 360) / 2;
  }
  const t =
    1 -
    0.17 * Math.cos(rad(H - 30)) +
    0.24 * Math.cos(rad(2 * H)) +
    0.32 * Math.cos(rad(3 * H + 6)) -
    0.2 * Math.cos(rad(4 * H - 63));
  const sL = 1 + (0.015 * (L - 50) ** 2) / Math.sqrt(20 + (L - 50) ** 2);
  const sC = 1 + 0.045 * C;
  const sH = 1 + 0.015 * C * t;
  const rT =
    -Math.sin(rad(60 * Math.exp(-(((H - 275) / 25) ** 2)))) * 2 * Math.sqrt(C ** 7 / (C ** 7 + 25 ** 7));
  return Math.sqrt(
    (dL / sL) ** 2 + (dC / sC) ** 2 + (dH / sH) ** 2 + rT * (dC / sC) * (dH / sH),
  );
}

/** @param {string} a @param {string} b */
export function deltaE(a, b) {
  return deltaELab(toLab(toLinear(a)), toLab(toLinear(b)));
}

/** Machado et al. 2009, full severity, applied to linear sRGB. */
const VISION = {
  protan: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deutan: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritan: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
};

/** Lowest CIEDE2000 difference over normal, protan, deutan and tritan vision. */
export function worstDeltaE(a, b) {
  const la = toLinear(a);
  const lb = toLinear(b);
  let worst = deltaELab(toLab(la), toLab(lb));
  for (const m of Object.values(VISION)) {
    const see = (rgb) =>
      /** @type {Triple} */ (
        m.map((row) => Math.min(1, Math.max(0, row[0] * rgb[0] + row[1] * rgb[1] + row[2] * rgb[2])))
      );
    worst = Math.min(worst, deltaELab(toLab(see(la)), toLab(see(lb))));
  }
  return worst;
}

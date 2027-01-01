"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Mesh, Plane, Program, Renderer, Texture } from "ogl";
import { FluidButton } from "@/components/blocks/glass-button";
import { cn } from "@/lib/cn";
import styles from "./SpiralCarousel.module.css";

export interface SpiralItem {
  title: string;
  headline: string;
  color: string;
  /** Optional photo URL. Without it, procedural artwork is generated. */
  src?: string;
  tags?: string[];
  year?: number;
  description?: string;
  overview?: string;
  outcome?: string;
}

export interface SpiralCarouselProps {
  items?: SpiralItem[];
  /** Card width-to-height aspect ratio (e.g. 1.333 for 4:3, 1.777 for 16:9). */
  aspectRatio?: number;
  /** Show the index counter in the bottom-right corner. */
  showCounter?: boolean;
  /** Degrees between neighbouring cards on the spiral. */
  angleStep?: number;
  /** Twist angle in degrees for the FlyingPosters curve. */
  rotation?: number;
  /** Distortion factor for the per-vertex curve wave. */
  distortion?: number;
  /** Velocity-based lean intensity. */
  lean?: number;
  /** Label for the detail panel action button. */
  actionLabel?: string;
  /** Called when the user clicks the detail panel action button. */
  onSelectItem?: (index: number, item: SpiralItem) => void;
  className?: string;
  /** Let the containing page control this carousel with a scroll timeline. */
  pageControlled?: boolean;
  onScrollSyncReady?: (sync: (progress: number) => void) => void;
  onManualProgress?: (progress: number) => void;
}

const make = (
  title: string,
  headline: string,
  color: string,
  tags: string[],
  year: number,
  description: string,
  src: string,
): SpiralItem => ({
  title,
  headline,
  color,
  tags,
  year,
  description,
  src,
});

const photo = (index: number) =>
  `/images/gallery/photo-${String(((index - 1) % 9) + 1).padStart(2, "0")}.jpg`;

export const DEFAULT_SPIRAL_ITEMS: SpiralItem[] = [
  make(
    "Frost Bar",
    "Summer, on\na stick",
    "#f26d9d",
    ["Packaging", "OOH"],
    2024,
    "A wrapper system where every flavour gets its own stripe rhythm.",
    photo(1),
  ),
  make(
    "Blue Lagoon",
    "Dive into\nsummer",
    "#1d63d8",
    ["OOH", "Print", "Social"],
    2024,
    "Swimwear shot from above, turning every pool lane into a layout grid.",
    photo(2),
  ),
  make(
    "Night Drive",
    "After dark,\nelectric",
    "#3a3f55",
    ["TV", "Cinema", "Digital"],
    2024,
    "A launch film lit only by the city the car drives through.",
    photo(3),
  ),
  make(
    "Court Kings",
    "Hustle is\na sound",
    "#57c22d",
    ["Film", "OOH", "Social"],
    2023,
    "Street basketball cut to the noise of the court, with no music.",
    photo(4),
  ),
  make(
    "Match Point",
    "Serve some\njoy",
    "#c81e45",
    ["Print", "Retail"],
    2023,
    "A tennis club rebrand built around the face you make after an ace.",
    photo(5),
  ),
  make(
    "Fizz Co",
    "Crack one\nopen",
    "#e0261c",
    ["OOH", "Retail"],
    2022,
    "Macro photography of the half second when a can opens.",
    photo(6),
  ),
  make(
    "North Brew",
    "Last round is\non the moon",
    "#10894e",
    ["Social", "Events"],
    2022,
    "A late-night lager series told through group photos.",
    photo(7),
  ),
  make(
    "Stride",
    "Run\ngolden",
    "#f2c712",
    ["Film", "Digital"],
    2024,
    "A running line shot entirely in the first hour after sunrise.",
    photo(8),
  ),
  make(
    "Slow Roast",
    "Slow mornings,\nstrong coffee",
    "#6d5f4b",
    ["Print", "Packaging"],
    2021,
    "Quiet portraits and heavy paper for a small roastery.",
    photo(9),
  ),
  make(
    "Echo Audio",
    "Hear in\ncolour",
    "#7342e6",
    ["Digital", "Social"],
    2024,
    "Each headphone colourway gets its own soundtrack.",
    photo(2),
  ),
  make(
    "Clear Skin",
    "Lift the\nwinter blues",
    "#35c3cf",
    ["Retail", "Print"],
    2023,
    "A skincare range that swaps studio gloss for daylight.",
    photo(5),
  ),
  make(
    "Velvet",
    "Wear the\nred",
    "#d98a93",
    ["OOH", "Social"],
    2022,
    "One shade, one crop, repeated across a whole station.",
    photo(8),
  ),
];

const DEG = Math.PI / 180;
const CARD_ASPECT = 4 / 3;
const BG = [0.0, 0.0, 0.0];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const vertex = `#version 300 es
in vec3 position;
in vec2 uv;
uniform vec2 uResolution;
uniform vec2 uCenter;
uniform vec2 uSize;
uniform float uRoll;
uniform float uYaw;
uniform float uRotation;
uniform float uDistortion;
uniform float uLean;
uniform float uFocus;
uniform float uFold;
out vec2 vUv;

mat4 rotationMatrix(vec3 axis, float angle) {
  axis = normalize(axis);
  float s = sin(angle);
  float c = cos(angle);
  float oc = 1.0 - c;
  return mat4(
    oc * axis.x * axis.x + c, oc * axis.x * axis.y - axis.z * s, oc * axis.z * axis.x + axis.y * s, 0.0,
    oc * axis.x * axis.y + axis.z * s, oc * axis.y * axis.y + c, oc * axis.y * axis.z - axis.x * s, 0.0,
    oc * axis.z * axis.x - axis.y * s, oc * axis.y * axis.z + axis.x * s, oc * axis.z * axis.z + c, 0.0,
    0.0, 0.0, 0.0, 1.0
  );
}

vec3 rotate(vec3 v, vec3 axis, float angle) {
  return (rotationMatrix(axis, angle) * vec4(v, 1.0)).xyz;
}

float qinticInOut(float t) {
  return t < 0.5 ? 16.0 * pow(t, 5.0) : -0.5 * abs(pow(2.0 * t - 2.0, 5.0)) + 1.0;
}

void main() {
  vUv = uv;
  float y = uResolution.y * 0.5 - uCenter.y;
  float posVal = 5.0 + (y + uResolution.y) / (2.0 * uResolution.y) * 10.0;
  float offset = (dot(vec2(1.0, 1.0), position.xy) + 0.25) / 0.5;
  float progress = clamp(
    (clamp(posVal * 0.05, 0.0, 1.0) - 0.01 * uDistortion * offset) / max(0.05, 1.0 - 0.01 * uDistortion),
    0.0,
    2.0
  );
  float angle = (qinticInOut(progress) - 0.5) * uRotation * uFold * (1.0 - uFocus);
  vec3 local = rotate(vec3(position.x * uSize.x, position.y * uSize.y, 0.0), vec3(0.0, 1.0, 0.0), angle);
  float u = position.x * 2.0;
  local.y *= 1.0 + uYaw * u;
  local = rotate(local, vec3(0.0, 0.0, 1.0), -uRoll);
  vec3 world = local + vec3(uCenter.x - uResolution.x * 0.5, y, 0.0);
  float camZ = max(uResolution.y * 1.207, 300.0);
  float persp = camZ / max(80.0, camZ - world.z);
  vec2 ndc = (world.xy * persp) / (uResolution * 0.5);
  gl_Position = vec4(ndc, 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D tMap;
uniform float uAlpha;
uniform float uFog;
uniform float uSplit;
uniform vec3 uFogColor;
in vec2 vUv;
out vec4 fragColor;
void main() {
  vec4 c = texture(tMap, vUv);
  c.r = texture(tMap, vUv + vec2(uSplit, 0.0)).r;
  c.b = texture(tMap, vUv - vec2(uSplit, 0.0)).b;
  c.rgb = mix(c.rgb, uFogColor * c.a, uFog);
  fragColor = c * uAlpha;
}`;

function drawArt(
  ctx: CanvasRenderingContext2D,
  i: number,
  color: string,
  w: number,
  h: number,
) {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, color);
  bg.addColorStop(1, "#17151c");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  let seed = i * 97 + 13;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const kind = i % 4;
  for (let k = 0; k < (kind === 1 ? 46 : 14); k++) {
    ctx.fillStyle = ctx.strokeStyle = `hsla(${rnd() * 60 + i * 47}, 85%, ${55 + rnd() * 35}%, ${0.25 + rnd() * 0.5})`;
    ctx.beginPath();
    if (kind === 0) {
      ctx.save();
      ctx.translate(w * (0.15 + k * 0.062), h * 0.5);
      ctx.rotate(0.16);
      ctx.roundRect(-18, -h * 0.4, 36 + rnd() * 20, h * 0.8, 24);
      ctx.fill();
      ctx.restore();
    } else if (kind === 1) {
      ctx.arc(rnd() * w, rnd() * h, 6 + rnd() * rnd() * 90, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 2) {
      ctx.lineWidth = 6 + rnd() * 14;
      ctx.arc(w * 0.68, h * 0.46, 30 + k * 34, rnd() * 6, rnd() * 6 + 4);
      ctx.stroke();
    } else {
      const y = h * 0.2 + k * h * 0.065;
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(
        w * 0.3,
        y - rnd() * 200,
        w * 0.7,
        y + rnd() * 200,
        w,
        y,
      );
      ctx.lineWidth = 4 + rnd() * 22;
      ctx.stroke();
    }
  }
}

function paintPoster(
  item: SpiralItem,
  i: number,
  aspectRatio: number,
  photo?: HTMLImageElement,
) {
  const W = 1044;
  const H = Math.round(W / aspectRatio);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.beginPath();
  ctx.roundRect(4, 4, W - 8, H - 8, 46);
  ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(22, 22, W - 44, H - 44, 30);
  ctx.clip();
  if (photo) {
    const s = Math.max(
      (W - 44) / photo.naturalWidth,
      (H - 44) / photo.naturalHeight,
    );
    const pw = photo.naturalWidth * s;
    const ph = photo.naturalHeight * s;
    ctx.drawImage(photo, (W - pw) / 2, (H - ph) / 2, pw, ph);
  } else {
    drawArt(ctx, i, item.color, W, H);
  }
  const shade = ctx.createLinearGradient(0, H * 0.45, 0, H);
  shade.addColorStop(0, "rgba(0,0,0,0)");
  shade.addColorStop(1, "rgba(0,0,0,0.6)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  return canvas;
}

function paintTitle(item: SpiralItem, font: string, aspectRatio: number) {
  const W = 1044;
  const H = Math.round(W / aspectRatio);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.font = `700 64px ${font}`;
  ctx.fillText(item.title, 66, H - 72, W - 132);
  return canvas;
}

interface Engine {
  goTo: (i: number) => void;
  step: (d: number) => void;
  open: (i: number) => void;
  close: () => void;
  sync: (progress: number) => void;
}

export function SpiralCarousel({
  items = DEFAULT_SPIRAL_ITEMS,
  aspectRatio = CARD_ASPECT,
  showCounter = true,
  angleStep = 43,
  rotation = 180,
  distortion = 3,
  lean = 0.35,
  actionLabel = "Explore project",
  onSelectItem,
  className,
  pageControlled = false,
  onScrollSyncReady,
  onManualProgress,
}: SpiralCarouselProps) {
  const cardAspect = Math.min(3, Math.max(0.5, aspectRatio));
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const optsRef = useRef({ angleStep, rotation, distortion, lean });
  const callbacksRef = useRef({ onScrollSyncReady, onManualProgress });

  optsRef.current = { angleStep, rotation, distortion, lean };
  callbacksRef.current = { onScrollSyncReady, onManualProgress };

  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(-1);
  const [open, setOpen] = useState(false);

  const item = items[active] || items[0];
  const prev = previous >= 0 ? items[previous] : undefined;
  const itemsKey = useMemo(
    () => items.map((i) => i.src || i.title).join("|"),
    [items],
  );

  useEffect(() => {
    const currentItems = items;
    const root = rootRef.current;
    const host = canvasHostRef.current;
    const n = currentItems.length;
    if (!root || !host || n === 0) return;

    const count = n;
    const maxIndex = count - 1;

    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      alpha: true,
      premultipliedAlpha: true,
      depth: false,
    });
    const gl = renderer.gl;
    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    const blank = new Texture(gl);
    const program = new Program(gl, {
      vertex,
      fragment,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      cullFace: false,
      uniforms: {
        tMap: { value: blank },
        uResolution: { value: [1, 1] },
        uCenter: { value: [0, 0] },
        uSize: { value: [1, 1] },
        uRoll: { value: 0 },
        uYaw: { value: 0 },
        uRotation: { value: 0.66 },
        uDistortion: { value: 3 },
        uLean: { value: 0 },
        uFocus: { value: 0 },
        uFold: { value: 0 },
        uAlpha: { value: 1 },
        uFog: { value: 0 },
        uSplit: { value: 0 },
        uFogColor: { value: BG },
      },
    });
    program.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const mesh = new Mesh(gl, {
      geometry: new Plane(gl, { widthSegments: 64, heightSegments: 16 }),
      program,
    });

    let alive = true;
    let dirty = true;
    const font = getComputedStyle(root).fontFamily;
    const textures = currentItems.map(
      () =>
        new Texture(gl, {
          premultiplyAlpha: true,
          generateMipmaps: true,
          minFilter: gl.LINEAR_MIPMAP_LINEAR,
          anisotropy: 8,
        }),
    );
    const titleTextures = currentItems.map(
      () =>
        new Texture(gl, {
          premultiplyAlpha: true,
          generateMipmaps: true,
          minFilter: gl.LINEAR_MIPMAP_LINEAR,
          anisotropy: 8,
        }),
    );
    const loadedPhotos: (HTMLImageElement | undefined)[] = new Array(n);
    const paint = (i: number, photo?: HTMLImageElement) => {
      if (!alive) return;
      if (photo) loadedPhotos[i] = photo;
      textures[i].image = paintPoster(currentItems[i], i, cardAspect, loadedPhotos[i]);
      textures[i].needsUpdate = true;
      titleTextures[i].image = paintTitle(currentItems[i], font, cardAspect);
      titleTextures[i].needsUpdate = true;
      dirty = true;
    };

    currentItems.forEach((it, i) => {
      paint(i);
      if (!it.src) return;
      const img = new Image();
      if (/^https?:\/\//.test(it.src)) {
        img.crossOrigin = "anonymous";
      }
      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().then(
            () => paint(i, img),
            () => paint(i, img),
          );
        } else {
          paint(i, img);
        }
      };
      img.src = it.src;
    });

    document.fonts?.ready.then(
      () => currentItems.forEach((_, i) => paint(i)),
      () => {},
    );

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let width = 1;
    let height = 1;
    let pos = reduced ? 0 : -3.5;
    let goal = 0;
    let vel = 0;
    let wheelAt = 0;
    let wheeling = false;
    let wheelDir = 1;
    let raf = 0;
    let last = performance.now();
    let current = 0;
    let focusIndex = -1;
    let pending = -1;
    let dim = 0;
    let leanState = 0;
    const focus = new Array<number>(count).fill(0);
    const pointer = {
      x: -1,
      y: -1,
      down: false,
      dragging: false,
      startX: 0,
      startY: 0,
      startPos: 0,
      samples: [] as { p: number; t: number }[],
    };
    let pillRotation = 0;
    let pillRotationTarget = 0;
    let hits: {
      i: number;
      x: number;
      y: number;
      w: number;
      h: number;
      roll: number;
      alpha: number;
    }[] = [];

    const clampGoal = (val: number) => clamp(val, 0, maxIndex);

    const setFocus = (i: number) => {
      focusIndex = i >= 0 ? clamp(i, 0, maxIndex) : -1;
      pending = -1;
      dirty = true;
      setOpen(focusIndex >= 0);
    };
    const goTo = (slot: number) => {
      goal = clampGoal(slot);
      wheeling = false;
    };
    const step = (d: number) => {
      goal = clampGoal(Math.round(goal) + d);
      wheeling = false;
      if (focusIndex >= 0) setFocus(goal);
    };
    const request = (slot: number) => {
      const target = clampGoal(slot);
      goTo(target);
      pending = target;
    };
    const sync = (progress: number) => {
      pos = goal = clamp(progress * maxIndex, 0, maxIndex);
      vel = 0;
      pending = -1;
      wheeling = false;
      dirty = true;
    };

    const nextEngine: Engine = {
      goTo,
      step,
      open: request,
      close: () => setFocus(-1),
      sync,
    };
    engineRef.current = nextEngine;
    callbacksRef.current.onScrollSyncReady?.(sync);

    const hitTest = (x: number, y: number) => {
      for (let k = hits.length - 1; k >= 0; k--) {
        const h = hits[k];
        const c = Math.cos(-h.roll);
        const s = Math.sin(-h.roll);
        const dx = x - h.x;
        const dy = y - h.y;
        if (
          h.alpha > 0.35 &&
          Math.abs(c * dx - s * dy) <= h.w / 2 &&
          Math.abs(s * dx + c * dy) <= h.h / 2
        ) {
          return h.i;
        }
      }
      return -1;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const {
        angleStep: turn,
        rotation: rotDeg,
        distortion: dist,
        lean: leanAmt,
      } = optsRef.current;

      if (wheeling && now - wheelAt > 140) {
        goal = clampGoal(
          wheelDir > 0 ? Math.ceil(goal - 0.15) : Math.floor(goal + 0.15),
        );
        wheeling = false;
      }
      const prevPos = pos;
      if (!pointer.dragging) {
        const stiffness = wheeling ? 80 : 45;
        const damping = 2 * Math.sqrt(stiffness);
        for (let s = 0; s < 4; s++) {
          vel += (stiffness * (goal - pos) - damping * vel) * (dt / 4);
          pos += vel * (dt / 4);
        }
        if (Math.abs(goal - pos) < 0.0005 && Math.abs(vel) < 0.005) {
          pos = goal;
          vel = 0;
        }
      }
      const instVel = pointer.dragging ? (pos - prevPos) / dt : vel;
      const leanTarget = reduced
        ? 0
        : clamp(-instVel * leanAmt * 0.06, -0.35, 0.35);
      leanState += (leanTarget - leanState) * (1 - Math.exp(-dt * 8));
      if (Math.abs(leanState) < 0.0005 && leanTarget === 0) leanState = 0;
      let moving =
        pos !== prevPos || pointer.dragging || Math.abs(leanState) > 0.0005;

      const next = clamp(Math.round(pos), 0, maxIndex);
      if (next !== current) {
        const was = current;
        current = next;
        setPrevious(was);
        setActive(next);
      }
      if (pending >= 0 && Math.abs(goal - pos) < 0.15) setFocus(pending);

      const k = reduced ? 1 : 1 - Math.exp(-dt * 7);
      const approach = (from: number, to: number) => {
        if (Math.abs(to - from) < 0.001) return to;
        moving = true;
        return from + (to - from) * k;
      };
      dim = approach(dim, focusIndex >= 0 ? 1 : 0);
      for (let i = 0; i < count; i++) {
        focus[i] = approach(focus[i], i === focusIndex ? 1 : 0);
      }

      const cx = width * 0.51;
      const cy = height * 0.53;
      if (moving || dirty) {
        dirty = false;
        const U = Math.max(
          Math.min(width / 1400, height / 900),
          Math.min(width / 900, height / 1100),
        );
        const narrow = width <= 760;
        const compact = width <= 1080;
        const W0 = 440 * U * (narrow ? 0.82 : compact ? 0.92 : 1);
        const R0 = 450 * U * (narrow ? 0.54 : compact ? 0.76 : 1);
        const cxPos = narrow ? width * 0.5 : cx;
        const cyPos = narrow ? height * 0.45 : cy;
        program.uniforms.uResolution.value = [width, height];

        const cards = [];
        for (let i = 0; i < count; i++) {
          const d = i - pos;
          if (d < -1.5 || d > 12) continue;
          const far = Math.max(d, 0);
          const near = Math.min(d, 0);
          const theta = (155 + turn * d) * DEG;
          const r =
            (R0 / (1 + 0.03 * far + 0.012 * far * far)) * (1 - 0.03 * near);
          let w = (W0 / (1 + 0.3 * far)) * (1 - 0.22 * near);
          let x = cxPos + r * Math.cos(theta);
          let y = cyPos - r * Math.sin(theta);
          let roll = -11 * DEG * Math.sin(2 * theta);
          let yaw = 0.13 * Math.cos(theta);
          let alpha = clamp(1 + near) * clamp((11.8 - d) / 5.5);
          let fog = clamp((d - 4.5) / 6) * 0.65;
          const fold = ease(clamp(far / 2.5));

          const f = ease(focus[i]);
          alpha = mix(alpha * (1 - dim * (narrow ? 0.9 : 0.75)), 1, f);
          if (f > 0) {
            const fw = width;
            x = mix(x, width * 0.5, f);
            y = mix(y, height * 0.5, f);
            w = mix(w, fw, f);
            roll = mix(roll, 0, f);
            yaw = mix(yaw, 0, f);
            fog *= 1 - f;
          }
          if (alpha > 0.004) {
            cards.push({
              i,
              x,
              y,
              w,
              h: w / cardAspect,
              roll,
              yaw,
              fold,
              focus: f,
              alpha,
              fog,
              order: f * 100 - d,
            });
          }
        }
        cards.sort((a, b) => a.order - b.order);

        renderer.bindFramebuffer();
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        const split = reduced ? 0 : clamp(Math.abs(vel) * 0.0016, 0, 0.012);
        const rotRad = rotDeg * DEG;
        for (const c of cards) {
          const u = program.uniforms;
          u.tMap.value = textures[c.i];
          u.uCenter.value = [c.x, c.y];
          u.uSize.value = [c.w, c.h];
          u.uRoll.value = c.roll;
          u.uYaw.value = c.yaw;
          u.uRotation.value = rotRad;
          u.uDistortion.value = dist;
          u.uLean.value = leanState;
          u.uFocus.value = c.focus;
          u.uFold.value = c.fold;
          u.uAlpha.value = c.alpha;
          u.uFog.value = c.fog;
          u.uSplit.value = split;
          renderer.render({ scene: mesh, clear: false });

          if (c.focus < 0.999) {
            u.tMap.value = titleTextures[c.i];
            u.uAlpha.value = c.alpha * (1 - c.focus);
            renderer.render({ scene: mesh, clear: false });
          }
        }
        hits = cards;
      }

      const over =
        pointer.x >= 0 && !pointer.dragging
          ? hitTest(pointer.x, pointer.y)
          : -1;
      pillRotation +=
        (pillRotationTarget - pillRotation) * (1 - Math.exp(-dt * 20));
      if (over < 0) pillRotationTarget = 0;
      canvas.style.cursor = pointer.dragging
        ? "grabbing"
        : over >= 0
          ? "pointer"
          : "grab";
      const pill = pillRef.current;
      if (pill) {
        pill.style.opacity = over >= 0 && focusIndex < 0 ? "1" : "0";
        if (over >= 0) {
          pill.style.transform = `translate(${pointer.x + 14}px, ${pointer.y + 14}px) rotate(${pillRotation}deg)`;
          const span = pill.children[0];
          if (span) span.textContent = currentItems[over].title;
        }
      }
    };

    const resize = new ResizeObserver(() => {
      width = Math.max(1, root.clientWidth);
      height = Math.max(1, root.clientHeight);
      renderer.setSize(width, height);
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      dirty = true;
    });
    resize.observe(root);

    const local = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const down = (e: PointerEvent) => {
      if (e.button > 0) return;
      const [x, y] = local(e);
      canvas.setPointerCapture(e.pointerId);
      Object.assign(pointer, {
        down: true,
        dragging: false,
        x,
        y,
        startX: x,
        startY: y,
        startPos: pos,
        samples: [],
      });
      root.focus({ preventScroll: true });
    };
    const move = (e: PointerEvent) => {
      const [x, y] = local(e);
      if (pointer.y >= 0) {
        pillRotationTarget = clamp(-(y - pointer.y) * 0.6, -18, 18);
      }
      pointer.x = x;
      pointer.y = y;
      if (!pointer.down) return;
      const dx = x - pointer.startX;
      const dy = y - pointer.startY;
      if (!pointer.dragging && Math.hypot(dx, dy) > 7 && focusIndex < 0) {
        pointer.dragging = true;
      }
      if (pointer.dragging) {
        pos = goal = clamp(
          pointer.startPos - (dx + dy) / 260,
          -0.35,
          maxIndex + 0.35,
        );
        vel = 0;
        pointer.samples.push({ p: pos, t: performance.now() });
        if (pointer.samples.length > 6) pointer.samples.shift();
      }
    };
    const up = (e: PointerEvent) => {
      if (!pointer.down) return;
      pointer.down = false;
      if (e.pointerType === "touch") pointer.x = -1;
      if (pointer.dragging) {
        pointer.dragging = false;
        const a = pointer.samples[0];
        const b = pointer.samples[pointer.samples.length - 1];
        vel =
          a && b && b.t > a.t && performance.now() - b.t < 80
            ? clamp(((b.p - a.p) / (b.t - a.t)) * 1000, -12, 12)
            : 0;
        goal = clampGoal(Math.round(pos + vel * 0.25));
        if (pageControlled && maxIndex > 0) {
          callbacksRef.current.onManualProgress?.(goal / maxIndex);
        }
        return;
      }
      if (focusIndex >= 0) return setFocus(-1);
      const [x, y] = local(e);
      const hit = hitTest(x, y);
      if (hit >= 0) request(hit);
    };
    const cancel = () => {
      pointer.down = pointer.dragging = false;
      goal = clampGoal(Math.round(pos));
    };
    const leave = () => {
      pointer.x = -1;
    };
    const wheel = (e: WheelEvent) => {
      if (pageControlled) return;
      if (e.ctrlKey || (e.target as HTMLElement).closest(`.${styles.scPanel}`)) {
        return;
      }
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? height : 1;
      const delta =
        (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * unit;
      if (!delta) return;
      const atStart = pos <= 0.02 && goal <= 0.02;
      const atEnd = pos >= maxIndex - 0.02 && goal >= maxIndex - 0.02;
      if ((delta < 0 && atStart) || (delta > 0 && atEnd)) return;
      e.preventDefault();
      if (focusIndex >= 0) return setFocus(-1);
      wheelDir = Math.sign(delta);
      goal = clampGoal(goal + clamp(delta, -120, 120) / 300);
      pending = -1;
      wheeling = true;
      wheelAt = performance.now();
    };
    const keydown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") step(1);
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") step(-1);
      else if (e.key === "Escape") setFocus(-1);
      else if (e.key === "Enter" && e.target === root) request(current);
      else return;
      e.preventDefault();
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", cancel);
    canvas.addEventListener("pointerleave", leave);
    root.addEventListener("wheel", wheel, { passive: false });
    root.addEventListener("keydown", keydown);
    raf = requestAnimationFrame(frame);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      resize.disconnect();
      root.removeEventListener("wheel", wheel);
      root.removeEventListener("keydown", keydown);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemsKey, pageControlled, cardAspect]);

  if (!item) return null;

  return (
    <div
      ref={rootRef}
      className={cn(
        styles.sc,
        pageControlled && styles.scScrollControlled,
        className,
      )}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Spiral showcase"
    >
      <div ref={canvasHostRef} />

      <div
        className={cn(styles.scTitle, open && styles.scTitleOpen)}
        style={{ opacity: open ? 0 : 1 }}
        aria-hidden="true"
      >
        {prev ? (
          <div key={`out-${previous}`} className={styles.scOut}>
            <h2>{prev.title}</h2>
            {prev.description ? <p>{prev.description}</p> : null}
          </div>
        ) : null}
        <div key={`in-${active}`} className={styles.scIn}>
          <h2>{item.title}</h2>
          {item.description ? <p>{item.description}</p> : null}
        </div>
      </div>

      {!open ? (
        <div className={styles.scBottomRight}>
          {showCounter ? (
            <div className={styles.scCounter} aria-hidden="true">
              {String(active + 1).padStart(2, "0")}/
              {String(items.length).padStart(2, "0")}
            </div>
          ) : null}
          <div className={styles.scTicks}>
            {items.map((it, i) => (
              <button
                key={`${it.title}-${i}`}
                type="button"
                aria-label={it.title}
                onClick={() => engineRef.current?.goTo(i)}
              >
                <span
                  style={
                    i === active
                      ? { height: 24, width: 3, background: it.color }
                      : undefined
                  }
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {open ? (
        <aside key={active} className={styles.scPanel}>
          <div className={styles.scMeta}>
            <i
              style={{
                width: 8,
                height: 8,
                borderRadius: 8,
                background: item.color,
              }}
            />
            Item {active + 1} / {items.length}
            {item.year ? ` · ${item.year}` : ""}
          </div>
          <h3>{item.title}</h3>
          <h4>{item.headline.replace(/\n/g, " ")}</h4>
          {item.overview || item.description ? (
            <div className={styles.scDetailBlock}>
              <h5>Overview</h5>
              <p>{item.overview ?? item.description}</p>
            </div>
          ) : null}
          {item.outcome ? (
            <div className={styles.scDetailBlock}>
              <h5>Outcome</h5>
              <p>{item.outcome}</p>
            </div>
          ) : null}
          {onSelectItem ? (
            <div className={styles.scActions}>
              <FluidButton
                material="clear"
                interaction="follow"
                size="lg"
                color="#ffffff"
                className="w-full justify-center border border-white/25 bg-white/[0.07] !text-white"
                onClick={() => onSelectItem(active, item)}
              >
                {actionLabel}
              </FluidButton>
            </div>
          ) : null}
        </aside>
      ) : null}

      <div ref={pillRef} className={styles.scPill} aria-hidden="true">
        <span />
      </div>
      <div className={styles.scSr} aria-live="polite">
        {`${item.title}, ${active + 1} of ${items.length}`}
      </div>
    </div>
  );
}

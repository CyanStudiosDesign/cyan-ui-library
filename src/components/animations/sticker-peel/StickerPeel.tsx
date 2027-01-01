"use client";

import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

export type Finish = "gloss" | "matte" | "holo";
export type Point = { x: number; y: number };
export type StickerHandle = { peel(): void; reset(): void; moveTo(x: number, y: number): void };

export type ElasticStickerProps = {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  radius?: number;
  border?: number;
  borderColor?: string;
  backColor?: string;
  sheenColor?: string;
  finish?: Finish;
  sheen?: number;
  rotation?: number;
  lift?: number;
  tilt?: number;
  bend?: number;
  elasticity?: number;
  shadow?: number;
  hoverPeel?: number;
  idleHint?: boolean;
  draggable?: boolean;
  bounds?: "parent" | "none";
  snapBack?: boolean;
  raiseOnDrag?: boolean;
  autoplay?: boolean;
  autoplaySpeed?: number;
  idleDelay?: number; // seconds
  defaultPosition?: Point;
  onDragStart?: () => void;
  onDragEnd?: (position: Point) => void;
  className?: string;
  style?: React.CSSProperties;
};

export type StickerPeelProps = ElasticStickerProps;

const PAD = 32; // texture margin, leaves room for the shadow blur
const SEG = 90; // mesh subdivisions
let topZ = 1;

const VERT = `
attribute vec2 aUv;
uniform vec2 uSheet, uCanvas, uDir, uFlex, uOffset;
uniform mediump vec2 uTilt;
uniform float uFold, uRadius, uAngle, uScale, uZ;
uniform mediump float uShadow;
varying vec2 vUv;
varying float vCurl, vPast;
const float PI = 3.14159265;
void main() {
  vec2 p = (aUv - 0.5) * uSheet;
  vec2 n = p / (uSheet * 0.5);
  float z = 0.0, theta = 0.0;

  // wrap everything past the fold line around a cylinder
  float t = dot(p, uDir) - uFold;
  vPast = t;
  // the shadow stays flat (folding it leaves hard edges); it just fades under the lifted part
  if (t > 0.0 && uShadow < 0.5) {
    theta = min(t / uRadius, PI);
    float along = t < PI * uRadius ? uRadius * sin(theta) : -(t - PI * uRadius);
    p += uDir * (along - t);
    z = uRadius * (1.0 - cos(theta));
  }
  vCurl = theta;
  vUv = aUv;

  z += dot(uFlex, n * n);
  z *= 1.0 - uShadow;
  p *= uScale;

  // lean in 3D, then rotate on the page
  float cx = cos(uTilt.x), sx = sin(uTilt.x), cy = cos(uTilt.y), sy = sin(uTilt.y);
  vec3 q = vec3(p, z);
  q = vec3(q.x, q.y * cx - q.z * sx, q.y * sx + q.z * cx);
  q = vec3(q.x * cy + q.z * sy, q.y, -q.x * sy + q.z * cy);
  float c = cos(uAngle), s = sin(uAngle);
  q.xy = mat2(c, s, -s, c) * q.xy;

  float height = (q.z + uZ) * (1.0 - uShadow);
  float persp = 900.0 / (900.0 - min(height, 600.0));
  vec2 pos = (q.xy * persp + uOffset) / (uCanvas * 0.5);
  gl_Position = vec4(pos.x, -pos.y, -q.z / 2000.0, 1.0);
}`;

const FRAG = `
precision mediump float;
uniform sampler2D uTex, uShade;
uniform vec3 uBack, uSheenColor;
uniform mediump vec2 uTilt;
uniform mediump float uShadow;
uniform float uSheen, uFinish, uShadowAlpha, uSpread;
varying vec2 vUv;
varying float vCurl, vPast;

void main() {
  if (uShadow > 0.5) {
    float a = texture2D(uShade, vUv).a * 2.0;
    for (int i = 0; i < 8; i++) {
      float k = float(i) * 0.7854;
      a += texture2D(uShade, vUv + vec2(cos(k), sin(k)) * uSpread).a;
    }
    float fade = 1.0 - 0.8 * smoothstep(-12.0, 30.0, vPast);
    gl_FragColor = vec4(0.0, 0.0, 0.0, a / 10.0 * uShadowAlpha * fade);
    return;
  }

  vec4 tex = texture2D(uTex, vUv);
  if (tex.a < 0.02) discard;
  float light = 0.72 + 0.28 * abs(cos(vCurl));
  vec3 col;

  if (cos(vCurl) < 0.0) { // back of the sheet
    col = uBack * light + pow(sin(vCurl), 6.0) * 0.18;
  } else {
    col = tex.rgb * light;
    float d = vUv.x + vUv.y - 1.0 + uTilt.y * 2.2 - uTilt.x * 2.2;
    if (uFinish < 0.5) {          // gloss
      float band = exp(-pow((d + 0.35) * 4.0, 2.0));
      col += uSheenColor * (band * 0.55 + sin(vCurl) * 0.35) * uSheen;
    } else if (uFinish < 1.5) {   // matte
      float grain = fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      col += grain * 0.09 * uSheen;
    } else {                      // holo
      float phase = d * 1.6 + sin(vUv.x * 9.0 + uTilt.y * 5.0) * 0.12;
      vec3 rainbow = 0.5 + 0.5 * cos(6.2831 * (phase + vec3(0.0, 0.33, 0.67)));
      col = mix(col, 1.0 - (1.0 - col) * (1.0 - rainbow), uSheen * 0.55);
      col += uSheenColor * exp(-pow(d * 5.0, 2.0)) * uSheen * 0.3;
    }
  }
  gl_FragColor = vec4(col * tex.a, tex.a);
}`;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function toRgb(color: string): [number, number, number] {
  const ctx = document.createElement("canvas").getContext("2d")!;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

function makeCanvas(w: number, h: number, scale: number) {
  const c = document.createElement("canvas");
  c.width = Math.ceil(w * scale);
  c.height = Math.ceil(h * scale);
  const ctx = c.getContext("2d")!;
  ctx.scale(scale, scale);
  return [c, ctx] as const;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  r = clamp(r, 0, Math.min(w, h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Composes the printed sheet (image + border) and its blurred silhouette. */
function buildTextures(img: HTMLImageElement, w: number, h: number, border: number, radius: number, color: string) {
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const W = w + PAD * 2, H = h + PAD * 2;
  const x = PAD + border, y = PAD + border, iw = w - border * 2, ih = h - border * 2;

  const [probe, pctx] = makeCanvas(64, 64, 1);
  pctx.drawImage(img, 0, 0, 64, 64);
  const data = pctx.getImageData(0, 0, probe.width, probe.height).data;
  let dieCut = false;
  for (let i = 3; i < data.length; i += 4) if (data[i] < 250) { dieCut = true; break; }

  const [face, ctx] = makeCanvas(W, H, scale);
  const nw = img.naturalWidth || iw, nh = img.naturalHeight || ih;

  if (dieCut) {
    const k = Math.min(iw / nw, ih / nh);
    const dw = nw * k, dh = nh * k, dx = x + (iw - dw) / 2, dy = y + (ih - dh) / 2;
    for (let r = border; r > 0; r -= 3) {
      for (let i = 0; i < 40; i++) {
        const a = (i / 40) * Math.PI * 2;
        ctx.drawImage(img, dx + Math.cos(a) * r, dy + Math.sin(a) * r, dw, dh);
      }
    }
    ctx.globalCompositeOperation = "source-in";
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(img, dx, dy, dw, dh);
  } else {
    ctx.fillStyle = color;
    roundRect(ctx, PAD, PAD, w, h, radius);
    ctx.fill();
    roundRect(ctx, x, y, iw, ih, radius - border);
    ctx.clip();
    const k = Math.max(iw / nw, ih / nh); // cover
    ctx.drawImage(img, x + (iw - nw * k) / 2, y + (ih - nh * k) / 2, nw * k, nh * k);
  }

  // canvas shadows work everywhere, unlike ctx.filter
  const [shade, sctx] = makeCanvas(W, H, scale);
  sctx.shadowColor = "#000";
  sctx.shadowBlur = 14 * scale;
  sctx.shadowOffsetX = shade.width * 2;
  sctx.setTransform(1, 0, 0, 1, 0, 0);
  sctx.drawImage(face, -shade.width * 2, 0);

  // how far the visible shape reaches toward each corner, so die-cut curls start at its edge
  const gw = Math.ceil(W / 2), gh = Math.ceil(H / 2);
  const [, gctx] = makeCanvas(gw, gh, 1);
  gctx.drawImage(face, 0, 0, gw, gh);
  const alpha = gctx.getImageData(0, 0, gw, gh).data;
  const len = Math.hypot(w, h);
  const reach: Record<string, number> = {};
  for (const cx of [-1, 1]) for (const cy of [-1, 1]) {
    let max = 0;
    for (let j = 0; j < gh; j++)
      for (let i = 0; i < gw; i++)
        if (alpha[(j * gw + i) * 4 + 3] > 127)
          max = Math.max(max, (((i + 0.5) * 2 - W / 2) * cx * w + ((j + 0.5) * 2 - H / 2) * cy * h) / len);
    reach[`${cx},${cy}`] = max;
  }

  return { face, shade, reach };
}

export const ElasticSticker = forwardRef<StickerHandle, ElasticStickerProps>(function ElasticSticker(props, ref) {
  const {
    src, alt = "Sticker", width = 300, height, radius = 20, border = 8,
    borderColor = "#ffffff", draggable = true, defaultPosition, className, style,
  } = props;

  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const live = useRef(props);
  live.current = props;

  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const image = new Image();
    setImg(null);
    setFailed(false);
    image.crossOrigin = "anonymous";
    image.onload = () => setImg(image);
    image.onerror = () => setFailed(true);
    image.src = src;
    return () => { image.onload = image.onerror = null; };
  }, [src]);

  const h = height ?? (img?.naturalWidth ? Math.round((width * img.naturalHeight) / img.naturalWidth) : width);

  // Mutable physics state lives outside React so dragging never re-renders.
  const sim = useRef({
    x: defaultPosition?.x ?? 0, y: defaultPosition?.y ?? 0, vx: 0, vy: 0,
    tx: defaultPosition?.x ?? 0, ty: defaultPosition?.y ?? 0,
    z: 0, vz: 0, peel: 0, vpeel: 0, rx: 0, vrx: 0, ry: 0, vry: 0, rz: 0, vrz: 0,
    corner: { x: 1, y: 1 }, targetCorner: { x: 1, y: 1 }, hover: false, held: false,
    grab: { x: 0, y: 0, px: 0, py: 0 },
    limits: null as null | { minX: number; maxX: number; minY: number; maxY: number },
    peelUntil: 0, touched: 0,
  });

  const measureLimits = () => {
    const el = rootRef.current, parent = el?.parentElement, s = sim.current;
    if (!el || !parent || live.current.bounds !== "parent") return null;
    const a = el.getBoundingClientRect(), b = parent.getBoundingClientRect();
    const left = a.left - s.x, top = a.top - s.y; // untranslated position
    return { minX: b.left - left, maxX: b.right - left - a.width, minY: b.top - top, maxY: b.bottom - top - a.height };
  };

  const moveTo = (x: number, y: number) => {
    const s = sim.current, l = measureLimits();
    s.tx = l ? clamp(x, l.minX, l.maxX) : x;
    s.ty = l ? clamp(y, l.minY, l.maxY) : y;
  };

  useImperativeHandle(ref, () => ({
    peel() {
      sim.current.touched = performance.now();
      sim.current.peelUntil = performance.now() + 900;
    },
    reset() {
      sim.current.peelUntil = 0;
      moveTo(live.current.defaultPosition?.x ?? 0, live.current.defaultPosition?.y ?? 0);
    },
    moveTo,
  }));

  useEffect(() => {
    const canvas = canvasRef.current, root = rootRef.current;
    if (!img || !canvas || !root) return;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: true });
    let textures: ReturnType<typeof buildTextures>;
    try { textures = buildTextures(img, width, h, border, radius, borderColor); }
    catch { setFailed(true); return; }
    if (!gl) { setFailed(true); return; }

    const compile = (type: number, code: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, code);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
      return sh;
    };
    const program = gl.createProgram()!;
    const shaders = [compile(gl.VERTEX_SHADER, VERT), compile(gl.FRAGMENT_SHADER, FRAG)];
    shaders.forEach((sh) => gl.attachShader(program, sh));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      setFailed(true);
      return;
    }
    gl.useProgram(program);

    const verts: number[] = [], idx: number[] = [];
    for (let j = 0; j <= SEG; j++)
      for (let i = 0; i <= SEG; i++) verts.push(i / SEG, j / SEG);
    for (let j = 0; j < SEG; j++)
      for (let i = 0; i < SEG; i++) {
        const a = j * (SEG + 1) + i, b = a + SEG + 1;
        idx.push(a, b, a + 1, a + 1, b, b + 1);
      }
    const vbo = gl.createBuffer(), ibo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    const attr = gl.getAttribLocation(program, "aUv");
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);

    const makeTexture = (unit: number, source: HTMLCanvasElement) => {
      const tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      return tex;
    };
    const texA = makeTexture(0, textures.face), texB = makeTexture(1, textures.shade);

    const loc = (name: string) => gl.getUniformLocation(program, name);
    const u = Object.fromEntries(
      ["uSheet", "uCanvas", "uDir", "uTilt", "uFlex", "uOffset", "uFold", "uRadius", "uAngle", "uScale", "uZ",
        "uShadow", "uTex", "uShade", "uBack", "uSheenColor", "uSheen", "uFinish", "uShadowAlpha", "uSpread"]
        .map((n) => [n, loc(n)]),
    );

    const margin = Math.max(width, h) * 0.5 + 40;
    const cw = width + margin * 2, ch = h + margin * 2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = cw * dpr;
    canvas.height = ch * dpr;
    Object.assign(canvas.style, { width: `${cw}px`, height: `${ch}px`, left: `${-margin}px`, top: `${-margin}px` });

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform1i(u.uTex, 0);
    gl.uniform1i(u.uShade, 1);
    gl.uniform2f(u.uSheet, width + PAD * 2, h + PAD * 2);
    gl.uniform2f(u.uCanvas, cw, ch);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = sim.current;
    s.touched = performance.now();
    let frame = 0, last = performance.now(), nextHint = last + 3000;

    // damped spring, integrated in place
    const spring = (key: "x" | "y" | "z" | "peel" | "rx" | "ry" | "rz", target: number, stiff: number, ratio: number, dt: number) => {
      const vk = `v${key}` as const;
      s[vk] += ((target - s[key]) * stiff - s[vk] * 2 * ratio * Math.sqrt(stiff)) * dt;
      s[key] += s[vk] * dt;
    };

    const tick = (now: number) => {
      const p = live.current;
      const {
        lift = 80, tilt = 28, bend = 0.5, elasticity = 0.5, shadow = 0.5, hoverPeel = 0.5,
        rotation = 0, sheen = 0.5, finish = "gloss", backColor = "#e9e6df", sheenColor = "#ffffff",
        idleHint = false, autoplay = false, autoplaySpeed = 1, idleDelay = 2.5,
      } = p;
      const total = Math.min((now - last) / 1000, 1 / 20);
      last = now;

      const size = Math.min(width, h);
      const idle = !s.held && !s.hover && now - s.touched > idleDelay * 1000;
      let peelTarget = 0, tx = s.tx, ty = s.ty;

      if (s.held) peelTarget = size * 0.18;
      else if (s.hover) peelTarget = size * 0.5 * hoverPeel;
      if (now < s.peelUntil) peelTarget = size * 0.75;

      // Never snap a peeled flap between corners mid-peel; lay flat first, then switch.
      if (s.corner.x !== s.targetCorner.x || s.corner.y !== s.targetCorner.y) {
        if (s.peel <= 1.5) {
          s.corner = { ...s.targetCorner };
        } else {
          peelTarget = 0;
        }
      }

      if (!reduced && idle && autoplay) {
        const t = (now / 1000) * autoplaySpeed;
        tx += Math.sin(t * 1.3) * width * 0.12;
        ty += Math.sin(t * 2.1) * h * 0.06;
        peelTarget = size * 0.6 * Math.max(0, Math.sin(t * 1.1));
        if (peelTarget < 2) s.corner = { x: Math.sin(t * 0.37) > 0 ? 1 : -1, y: Math.cos(t * 0.53) > 0 ? 1 : -1 };
      } else if (!reduced && idle && idleHint) {
        if (now > nextHint + 800) nextHint = now + 3500 + Math.random() * 2000;
        else if (now > nextHint) peelTarget = size * 0.28;
      }

      const ratio = 0.9 - 0.7 * clamp(elasticity, 0, 1);
      const steps = Math.ceil(total / (1 / 240));
      for (let i = 0; i < steps; i++) {
        const dt = total / steps;
        spring("x", tx, s.held ? 700 : 170, s.held ? 0.85 : ratio + 0.15, dt);
        spring("y", ty, s.held ? 700 : 170, s.held ? 0.85 : ratio + 0.15, dt);
        spring("z", s.held ? lift : 0, 220, ratio + 0.1, dt);
        spring("peel", peelTarget, 160, 0.75, dt);
        if (s.peel < 0) { s.peel = 0; s.vpeel = 0; }
        const max = (tilt * Math.PI) / 180;
        spring("rx", clamp(-s.vy * 0.0006, -max, max), 160, ratio, dt);
        spring("ry", clamp(s.vx * 0.0006, -max, max), 160, ratio, dt);
        spring("rz", clamp(s.vx * 0.00012, -0.25, 0.25), 140, ratio, dt);
      }

      root.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;

      const dl = Math.hypot(s.corner.x * width, s.corner.y * h);
      const dx = (s.corner.x * width) / dl, dy = (s.corner.y * h) / dl;
      const extent = textures.reach[`${s.corner.x},${s.corner.y}`];
      const peel = Math.max(0, s.peel);
      const lifted = clamp(s.z / Math.max(lift, 1), 0, 1.3);
      const flex = (v: number) => clamp(v * 0.03, -45, 45) * bend;

      gl.uniform2f(u.uDir, dx, dy);
      // park the fold far outside the sheet when flat
      gl.uniform1f(u.uFold, peel < 0.5 ? 1e5 : extent - peel);
      gl.uniform1f(u.uRadius, clamp(peel * 0.22, 4, 30));
      gl.uniform2f(u.uTilt, s.rx, s.ry);
      gl.uniform2f(u.uFlex, flex(Math.abs(s.vx)), flex(Math.abs(s.vy)));
      gl.uniform1f(u.uAngle, (rotation * Math.PI) / 180 + s.rz);
      gl.uniform1f(u.uScale, 1 + lifted * 0.03);
      gl.uniform1f(u.uZ, s.z);
      gl.uniform3f(u.uBack, ...toBack(backColor));
      gl.uniform3f(u.uSheenColor, ...toSheen(sheenColor));
      gl.uniform1f(u.uSheen, sheen);
      gl.uniform1f(u.uFinish, finish === "gloss" ? 0 : finish === "matte" ? 1 : 2);

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.disable(gl.DEPTH_TEST);
      gl.uniform1f(u.uShadow, 1);
      gl.uniform2f(u.uOffset, 0, 5 + lifted * lift * 0.4);
      gl.uniform1f(u.uShadowAlpha, shadow * (0.7 - clamp(lifted, 0, 1) * 0.3));
      gl.uniform1f(u.uSpread, (1 + lifted * 14) / (width + PAD * 2));
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);

      gl.enable(gl.DEPTH_TEST);
      gl.uniform1f(u.uShadow, 0);
      gl.uniform2f(u.uOffset, 0, 0);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);

      frame = requestAnimationFrame(tick);
    };

    // parse each colour only when it changes
    const cached = () => {
      let key = "", val: [number, number, number] = [0, 0, 0];
      return (c: string) => (c === key ? val : ((key = c), (val = toRgb(c))));
    };
    const toBack = cached(), toSheen = cached();

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      gl.deleteTexture(texA);
      gl.deleteTexture(texB);
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ibo);
      shaders.forEach((sh) => gl.deleteShader(sh));
      gl.deleteProgram(program);
    };
  }, [img, width, h, border, radius, borderColor]);

  // pointer position relative to the sticker centre, with its rotation undone
  const pickCorner = (e: React.PointerEvent) => {
    const r = rootRef.current!.getBoundingClientRect();
    const px = e.clientX - r.left - r.width / 2, py = e.clientY - r.top - r.height / 2;
    const a = (-(live.current.rotation ?? 0) * Math.PI) / 180;
    const lx = px * Math.cos(a) - py * Math.sin(a);
    const ly = px * Math.sin(a) + py * Math.cos(a);
    const deadzone = 8;
    const nx = Math.abs(lx) > deadzone ? (lx >= 0 ? 1 : -1) : sim.current.targetCorner.x;
    const ny = Math.abs(ly) > deadzone ? (ly >= 0 ? 1 : -1) : sim.current.targetCorner.y;
    sim.current.targetCorner = { x: nx, y: ny };
    if (sim.current.peel <= 1.5) {
      sim.current.corner = { x: nx, y: ny };
    }
  };

  const release = () => {
    const s = sim.current, p = live.current;
    if (!s.held) return;
    s.held = false;
    s.touched = performance.now();
    if (p.snapBack) {
      s.tx = p.defaultPosition?.x ?? 0;
      s.ty = p.defaultPosition?.y ?? 0;
    } else if (s.limits) {
      s.tx = clamp(s.tx, s.limits.minX, s.limits.maxX);
      s.ty = clamp(s.ty, s.limits.minY, s.limits.maxY);
    }
    p.onDragEnd?.({ x: s.tx, y: s.ty });
  };

  const raise = () => {
    if (live.current.raiseOnDrag !== false) rootRef.current!.style.zIndex = String(++topZ);
  };

  return (
    <div
      ref={rootRef}
      className={className}
      role="img"
      aria-label={alt}
      tabIndex={draggable ? 0 : -1}
      style={{
        position: "relative", width, height: h, display: "inline-block",
        cursor: draggable ? "grab" : "default", touchAction: draggable ? "none" : "auto",
        userSelect: "none", ...style,
      }}
      onPointerEnter={(e) => { sim.current.hover = e.pointerType === "mouse"; pickCorner(e); }}
      onPointerLeave={() => { sim.current.hover = false; sim.current.touched = performance.now(); }}
      onPointerDown={(e) => {
        pickCorner(e);
        if (!draggable || e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        const s = sim.current;
        s.held = true;
        s.limits = measureLimits();
        s.grab = { x: s.x, y: s.y, px: e.clientX, py: e.clientY };
        s.tx = s.x;
        s.ty = s.y;
        raise();
        live.current.onDragStart?.();
      }}
      onPointerMove={(e) => {
        const s = sim.current;
        if (!s.held) { pickCorner(e); return; }
        let x = s.grab.x + e.clientX - s.grab.px, y = s.grab.y + e.clientY - s.grab.py;
        const l = s.limits;
        if (l) { // rubber band past the edges
          const soft = (v: number, a: number, b: number) => (v < a ? a + (v - a) * 0.25 : v > b ? b + (v - b) * 0.25 : v);
          x = soft(x, l.minX, l.maxX);
          y = soft(y, l.minY, l.maxY);
        }
        s.tx = x;
        s.ty = y;
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onKeyDown={(e) => {
        const dirs: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
        const d = dirs[e.key];
        if (!d || !draggable) return;
        e.preventDefault();
        const step = e.shiftKey ? 64 : 16, s = sim.current;
        s.touched = performance.now();
        raise();
        moveTo(s.tx + d[0] * step, s.ty + d[1] * step);
        live.current.onDragEnd?.({ x: s.tx, y: s.ty });
      }}
    >
      {failed && <img src={src} alt="" draggable={false} style={{ width: "100%", height: "100%", objectFit: "contain" }} />}
      <canvas ref={canvasRef} aria-hidden style={{ position: "absolute", pointerEvents: "none", maxWidth: "none", display: failed ? "none" : "block" }} />
    </div>
  );
});

export const StickerPeel = ElasticSticker;
export default ElasticSticker;

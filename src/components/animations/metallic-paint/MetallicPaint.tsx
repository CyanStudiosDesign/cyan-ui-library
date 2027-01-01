"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

export interface MetallicPaintProps {
  /** Text or label rendered inside the metallic mask when no imageSrc is given. */
  label?: string;
  /** Optional SVG/PNG URL to use as the metallic mask. */
  imageSrc?: string;
  /** Animation speed multiplier. */
  speed?: number;
  /** Scale of the metallic refraction pattern. */
  patternScale?: number;
  /** Edge specular sharpness (0.1–2). */
  edge?: number;
  /** Liquid flow intensity (0–1). */
  liquid?: number;
  className?: string;
}

const VERT = `attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG = `precision highp float;
varying vec2 v_uv;
uniform sampler2D u_mask;
uniform float u_time;
uniform float u_scale;
uniform float u_edge;
uniform float u_liquid;

float wave(vec2 p, float t) {
  float a = sin(p.x * 3.1 + t) * cos(p.y * 2.7 - t * 0.8);
  float b = sin((p.x + p.y) * 4.3 - t * 1.2);
  float c = cos(length(p - 0.5) * 8.0 - t * 1.5);
  return (a + b * 0.7 + c * 0.5) * 0.45;
}

void main() {
  vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);
  float alpha = texture2D(u_mask, uv).a;
  if (alpha < 0.05) discard;

  vec2 p = uv * u_scale;
  float w1 = wave(p, u_time);
  float w2 = wave(p + vec2(0.02, -0.02), u_time + 0.4);
  float slope = (w2 - w1) * (1.0 + u_liquid * 2.5);

  // Chromatic metallic bands
  float band = fract(w1 * 1.4 + uv.x * 0.65 - uv.y * 0.45 + slope * 0.35);
  vec3 silver = mix(vec3(0.18, 0.20, 0.24), vec3(0.96, 0.98, 1.0), smoothstep(0.1, 0.55, band));
  silver = mix(silver, vec3(0.45, 0.78, 1.0), smoothstep(0.55, 0.8, band) * 0.25);
  silver += vec3(0.95) * pow(max(0.0, 1.0 - abs(band - 0.5) * 4.0), 3.0) * u_edge;

  // Rim highlight from mask gradient
  float dx = texture2D(u_mask, uv + vec2(0.004, 0.0)).a - alpha;
  float dy = texture2D(u_mask, uv + vec2(0.0, 0.004)).a - alpha;
  float rim = clamp(length(vec2(dx, dy)) * 6.0 * u_edge, 0.0, 1.0);
  vec3 color = mix(silver, vec3(1.0), rim * 0.65);

  gl_FragColor = vec4(color * alpha, alpha);
}`;

function buildMaskCanvas(label: string, width = 512, height = 512) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";

  if (label) {
    ctx.font = "700 108px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, width / 2, height / 2, width - 64);
  } else {
    // Default Cyan geometric mark
    ctx.beginPath();
    ctx.roundRect(120, 130, 272, 72, 16);
    ctx.roundRect(120, 220, 190, 72, 16);
    ctx.roundRect(120, 310, 96, 72, 16);
    ctx.roundRect(296, 310, 96, 72, 16);
    ctx.fill();
  }
  return canvas;
}

export function MetallicPaint({
  label = "",
  imageSrc,
  speed = 0.6,
  patternScale = 2.4,
  edge = 1,
  liquid = 0.35,
  className,
}: MetallicPaintProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef({ speed, patternScale, edge, liquid });
  paramsRef.current = { speed, patternScale, edge, liquid };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const uploadMask = (source: TexImageSource) => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    };

    uploadMask(buildMaskCanvas(label));

    if (imageSrc) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => uploadMask(img);
      img.src = imageSrc;
    }

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uScale = gl.getUniformLocation(prog, "u_scale");
    const uEdge = gl.getUniformLocation(prog, "u_edge");
    const uLiquid = gl.getUniformLocation(prog, "u_liquid");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let t = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduced) {
        t += dt * paramsRef.current.speed * 1.4;
      }
      resize();
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uScale, paramsRef.current.patternScale);
      gl.uniform1f(uEdge, paramsRef.current.edge);
      gl.uniform1f(uLiquid, paramsRef.current.liquid);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [label, imageSrc]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={label || "Metallic paint artwork"}
      className={cn("block h-64 w-64", className)}
    />
  );
}

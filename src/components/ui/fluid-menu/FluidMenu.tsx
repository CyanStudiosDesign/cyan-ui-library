"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";

export type FluidMenuCorner =
  | "center"
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export type FluidMenuDirection =
  | "circle"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "top"
  | "bottom"
  | "left"
  | "right";

export type FluidMenuOption = {
  label: string;
  color: string;
  emoji?: string;
  text?: string;
  icon?: ReactNode;
  onClick?: (option: FluidMenuOption) => void;
};
export type Reaction = FluidMenuOption;

export type FluidMenuProps = {
  /** Up to 7 options. */
  options?: FluidMenuOption[];
  /** Number of blobs to display (1-7). */
  blobCount?: number;
  /** Diameter in px of the center trigger blob. */
  centerSize?: number;
  /** Hex color of the center trigger blob when closed/idle. */
  centerColor?: string;
  /** Custom icon or element rendered inside the center trigger blob. */
  triggerIcon?: ReactNode;
  /** Diameter in px of the surrounding option blobs. */
  blobSize?: number;
  /** Orbit radius in px from the center trigger blob to the first ring. */
  radius?: number;
  /** Arc angle in degrees for directional fan-out (e.g. 135 for bottom/right/left). */
  angle?: number;
  /** Wrap overflowing blobs into larger outer electron-style rings positioned in the gaps of the inner ring. */
  multiRings?: boolean;
  /** Anchor position of the trigger blob inside the container. */
  corner?: FluidMenuCorner;
  /** Direction the option blobs fan out toward. Defaults to the inward quadrant for corners, or "circle" for center. */
  direction?: FluidMenuDirection;
  /** Render a full-screen darkened blur backdrop when open that blocks clicks to other elements. */
  backdrop?: boolean;
  /** Always show option labels while open instead of only on hover. */
  alwaysShowLabels?: boolean;
  onSelect?: (option: FluidMenuOption) => void;
  triggerLabel?: string;
  className?: string;
};

const DEFAULTS: FluidMenuOption[] = [
  { emoji: "🚀", label: "Ship it", color: "#3b82f6" },
  { emoji: "🤔", label: "Not quite", color: "#f59e0b" },
  { emoji: "🌙", label: "Sleep on it", color: "#8b5cf6" },
  { emoji: "❤️", label: "Love it", color: "#f43f5e" },
  { emoji: "😂", label: "Ha!", color: "#10b981" },
  { emoji: "👏", label: "Bravo", color: "#06b6d4" },
  { emoji: "✨", label: "Magic", color: "#ec4899" },
];

const CORNER_DEFAULT_DIRECTION: Record<FluidMenuCorner, FluidMenuDirection> = {
  center: "circle",
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
  "top-left": "bottom-right",
  "top-right": "bottom-left",
  "bottom-left": "top-right",
  "bottom-right": "top-left",
};

const DIRECTION_MID_ANGLES: Record<Exclude<FluidMenuDirection, "circle">, number> = {
  right: 0,
  "bottom-right": Math.PI / 4,
  bottom: Math.PI / 2,
  "bottom-left": (3 * Math.PI) / 4,
  left: Math.PI,
  "top-left": (-3 * Math.PI) / 4,
  top: -Math.PI / 2,
  "top-right": -Math.PI / 4,
};

function getAnchor(corner: FluidMenuCorner, W: number, H: number, centerSize: number): { x: number; y: number } {
  const pad = Math.max(48, centerSize / 2 + 16);
  switch (corner) {
    case "top":
      return { x: W / 2, y: pad };
    case "bottom":
      return { x: W / 2, y: Math.max(pad, H - pad) };
    case "left":
      return { x: pad, y: H / 2 };
    case "right":
      return { x: Math.max(pad, W - pad), y: H / 2 };
    case "top-left":
      return { x: pad, y: pad };
    case "top-right":
      return { x: Math.max(pad, W - pad), y: pad };
    case "bottom-left":
      return { x: pad, y: Math.max(pad, H - pad) };
    case "bottom-right":
      return { x: Math.max(pad, W - pad), y: Math.max(pad, H - pad) };
    default:
      return { x: W / 2, y: H / 2 };
  }
}

function getDefaultAngle(direction: FluidMenuDirection): number {
  if (direction === "circle") return 360;
  if (
    direction === "top-left" ||
    direction === "top-right" ||
    direction === "bottom-left" ||
    direction === "bottom-right"
  ) {
    return 90;
  }
  return 120;
}

function computeDropTargets(
  count: number,
  corner: FluidMenuCorner,
  direction: FluidMenuDirection,
  W: number,
  H: number,
  centerSize: number,
  blobSize: number,
  radius: number,
  angleDeg: number,
  multiRings: boolean,
): { x: number; y: number }[] {
  const { x: cx, y: cy } = getAnchor(corner, W, H, centerSize);
  const centerR = centerSize / 2;
  const sideR = blobSize / 2;
  const minSafeRadius = centerR + sideR + 12;
  const r0 = Math.max(minSafeRadius, radius);

  const isCircle = direction === "circle";
  const angleRad = ((isCircle ? 360 : Math.max(20, Math.min(360, angleDeg))) * Math.PI) / 180;
  const mid = isCircle ? 0 : DIRECTION_MID_ANGLES[direction];
  const start = isCircle ? -Math.PI / 2 : mid - angleRad / 2;
  const end = isCircle ? start + Math.PI * 2 : mid + angleRad / 2;

  const placeOrbit = (
    orbitCount: number,
    r: number,
    offsetIdx: number,
    orbitIdx: number,
    prevCount: number,
    out: { x: number; y: number }[],
  ) => {
    const isStaggered = orbitIdx % 2 === 1;
    for (let j = 0; j < orbitCount; j++) {
      let theta: number;
      if (isCircle) {
        const phase = isStaggered ? Math.PI / orbitCount : 0;
        theta = start + phase + (j * Math.PI * 2) / orbitCount;
      } else if (isStaggered && prevCount > 1 && orbitCount <= prevCount - 1) {
        // Place outer-ring orbs in the exact angular gaps of the inner ring.
        const step = (end - start) / (prevCount - 1);
        const centerShift = (prevCount - 1 - orbitCount) / 2;
        theta = start + (j + 0.5 + centerShift) * step;
      } else if (orbitCount <= 1) {
        theta = mid;
      } else {
        theta = start + (j / (orbitCount - 1)) * (end - start);
      }
      out[offsetIdx + j] = {
        x: cx + Math.cos(theta) * r,
        y: cy + Math.sin(theta) * r,
      };
    }
  };

  const targets: { x: number; y: number }[] = new Array(count);
  if (!multiRings) {
    placeOrbit(count, r0, 0, 0, 0, targets);
    return targets;
  }

  // Electron-ring wrapping: each orbit holds as many blobs as fit without touching;
  // overflow steps out to the next larger orbit ring, staggered in the inner ring's gaps.
  const minChord = blobSize + 14;
  const orbitStep = blobSize + 16;
  let remaining = count;
  let offset = 0;
  let orbitIdx = 0;
  let prevCount = 0;

  while (remaining > 0) {
    const r = r0 + orbitIdx * orbitStep;
    const arcLen = isCircle ? 2 * Math.PI * r : r * angleRad;
    const cap = isCircle
      ? Math.max(1, Math.floor(arcLen / minChord))
      : Math.max(1, Math.floor(arcLen / minChord) + 1);
    const take = Math.min(remaining, cap);
    placeOrbit(take, r, offset, orbitIdx, prevCount, targets);
    prevCount = take;
    offset += take;
    remaining -= take;
    orbitIdx += 1;
  }

  return targets;
}

const MAX = 7;
const BALLS = MAX + 5; // trigger, options and four trailing drops
const IDLE = "#64748b";

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const isLightHex = (hex: string) => {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return false;
  const [r, g, b] = rgb(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55;
};
const node = (r = 0) => ({ x: 0, y: 0, r, vx: 0, vy: 0, vr: 0 });

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision highp float;
uniform vec2 res;uniform float dpr;
uniform vec3 balls[${BALLS}],tints[${BALLS}];
// Melts every drop into one signed distance, and blends their colours.
float field(vec2 p,out vec3 color){
  float d=1e4,total=0.;color=vec3(0.);
  for(int i=0;i<${BALLS};i++){
    if(balls[i].z<1.)continue;
    float e=length(p-balls[i].xy)-balls[i].z;
    float h=clamp(.5+.5*(d-e)/30.,0.,1.);
    d=mix(d,e,h)-30.*h*(1.-h);
    float w=exp(-clamp(e,-20.,200.)/11.);
    color+=tints[i]*w;total+=w;
  }
  color/=max(total,1e-6);
  return d;
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,res.y*dpr-gl_FragCoord.y)/dpr;
  vec3 tint,skip;
  float d=field(p,tint);
  float shadow=.025*exp(-max(field(p-vec2(0.,3.),skip),0.)/6.);
  if(d>1.5){gl_FragColor=vec4(0.,0.,0.,shadow);return;}
  vec2 n=normalize(vec2(field(p+vec2(1,0),skip)-d,field(p+vec2(0,1),skip)-d)+1e-5);
  float edge=1.-clamp(-d/20.,0.,1.);
  vec3 normal=normalize(vec3(n*edge,1.-edge*.9));
  float spec=pow(max(dot(normal,normalize(vec3(-.5,-.7,.5))),0.),22.);
  float back=pow(max(dot(normal,normalize(vec3(.5,.75,.4))),0.),14.);
  vec3 col=tint+spec*.85+back*.35+pow(edge,5.)*.35;
  // Clearer in the middle, denser at the rim.
  float alpha=clamp(.66+.3*edge*edge+spec,0.,1.);
  float inside=1.-smoothstep(-.8,1.2,d);
  float a=alpha*inside+shadow*(1.-inside);
  gl_FragColor=vec4(min(col,1.)*alpha*inside,a);
}`;

export function FluidMenu({
  options = DEFAULTS,
  blobCount,
  centerSize = 72,
  centerColor = IDLE,
  triggerIcon,
  blobSize = 60,
  radius = 128,
  angle,
  multiRings = true,
  corner = "center",
  direction,
  backdrop = false,
  alwaysShowLabels = false,
  onSelect,
  triggerLabel = "Menu",
  className,
}: FluidMenuProps) {
  const resolvedDirection = direction ?? CORNER_DEFAULT_DIRECTION[corner];
  const resolvedAngle = angle ?? getDefaultAngle(resolvedDirection);
  const count = Math.min(MAX, Math.max(1, blobCount ?? options.length));
  const list = options.slice(0, count);
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<FluidMenuOption>();
  const [plain, setPlain] = useState(false); // true without WebGL

  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  // The animation loop reads the latest values without restarting.
  const live = useRef({
    open,
    list,
    color: picked?.color ?? centerColor,
    corner,
    direction: resolvedDirection,
    centerSize,
    blobSize,
    radius,
    angle: resolvedAngle,
    multiRings,
  });
  useEffect(() => {
    live.current = {
      open,
      list,
      color: picked?.color ?? centerColor,
      corner,
      direction: resolvedDirection,
      centerSize,
      blobSize,
      radius,
      angle: resolvedAngle,
      multiRings,
    };
  });

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const gl = canvas.getContext("webgl");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const program = gl?.createProgram() ?? null;
    const buffer = gl?.createBuffer() ?? null;
    if (gl && program) {
      for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      }
      gl.bindAttribLocation(program, 0, "p");
      gl.linkProgram(program);
    }
    const ok = !!gl && !!program && gl.getProgramParameter(program, gl.LINK_STATUS);
    if (gl && ok) {
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    }
    const uniform = (name: string) => (gl && ok ? gl.getUniformLocation(program!, name) : null);
    const uRes = uniform("res");
    const uDpr = uniform("dpr");
    const uBalls = uniform("balls");
    const uTints = uniform("tints");

    let W = 0, H = 0, dpr = 1, frame = 0, visible = true;
    let last = performance.now();
    const core = node();
    const drops = Array.from({ length: MAX }, () => node());
    const trail = Array.from({ length: 4 }, () => node());
    const balls = new Float32Array(BALLS * 3);
    const tints = new Float32Array(BALLS * 3);
    let shown = rgb(IDLE);
    let carried = [1, 1, 1];
    let placed = false;

    const resize = () => {
      W = root.clientWidth;
      H = root.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      gl?.viewport(0, 0, canvas.width, canvas.height);
      if (!placed) {
        const startAnchor = getAnchor(live.current.corner, W, H, live.current.centerSize);
        for (const n of [core, ...drops, ...trail]) Object.assign(n, startAnchor);
        placed = true;
      }
    };
    const resizer = new ResizeObserver(resize);
    resizer.observe(root);
    resize();

    const spring = (o: ReturnType<typeof node>, key: "x" | "y" | "r", to: number, dt: number, k: number, c: number) => {
      const v = `v${key}` as const;
      if (still) {
        o[key] = to;
        return;
      }
      o[v] += ((to - o[key]) * k - o[v] * c) * dt;
      o[key] += o[v] * dt;
    };
    const ease = (from: number[], to: number[], t: number) => from.map((v, i) => v + (to[i] - v) * t);

    const tick = (now: number) => {
      const dt = Math.min(0.025, (now - last) / 1000);
      last = now;
      const {
        open,
        list,
        color,
        corner: activeCorner,
        direction: activeDir,
        centerSize: activeCenterSize,
        blobSize: activeBlobSize,
        radius: activeRadius,
        angle: activeAngle,
        multiRings: activeMultiRings,
      } = live.current;
      const { x: cx, y: cy } = getAnchor(activeCorner, W, H, activeCenterSize);
      const centerR = activeCenterSize / 2;
      const sideR = activeBlobSize / 2;
      const at = pointer.current;

      let hot = -1;
      let best = sideR + 30;
      if (open && at) {
        list.forEach((_, i) => {
          const gapDist = Math.hypot(at.x - drops[i].x, at.y - drops[i].y);
          if (gapDist < best) {
            best = gapDist;
            hot = i;
          }
        });
      }

      spring(core, "x", cx, dt, 200, 14);
      spring(core, "y", cy, dt, 200, 14);
      spring(core, "r", open ? centerR : centerR + 8, dt, 240, 13);

      const dropTargets = computeDropTargets(
        list.length,
        activeCorner,
        activeDir,
        W,
        H,
        activeCenterSize,
        activeBlobSize,
        activeRadius,
        activeAngle,
        activeMultiRings,
      );

      list.forEach((_, i) => {
        const d = drops[i];
        const target = dropTargets[i] ?? { x: cx, y: cy };
        const k = open ? 90 + (list.length - 1 - i) * 14 : 170;
        spring(d, "x", open ? target.x : cx, dt, k, 11);
        spring(d, "y", open ? target.y : cy, dt, k, 11);
        spring(d, "r", open ? (hot === i ? sideR + 8 : sideR) : 0, dt, 220, 15);
        const el = optionRefs.current[i];
        if (el) {
          el.style.transform = `translate(${d.x}px, ${d.y}px)`;
          el.dataset.hot = String(hot === i);
        }
      });

      if (hot >= 0) carried = ease(carried, rgb(list[hot].color), Math.min(1, dt * 9));
      const goal = at && open ? at : { x: cx, y: cy };
      trail.forEach((t, i) => {
        const lead = i ? trail[i - 1] : goal;
        spring(t, "x", lead.x, dt, i ? 420 : 330, i ? 30 : 25);
        spring(t, "y", lead.y, dt, i ? 420 : 330, i ? 30 : 25);
        spring(t, "r", open && at ? 22 - i * 4 : 0, dt, 180, 20);
      });

      shown = ease(shown, rgb(color), Math.min(1, dt * 7));
      if (triggerRef.current) triggerRef.current.style.transform = `translate(${core.x}px, ${core.y}px)`;

      if (gl && ok) {
        balls.fill(0);
        [
          [core, shown] as const,
          ...list.map((option, i) => [drops[i], rgb(option.color)] as const),
          ...trail.map((t) => [t, carried] as const),
        ].forEach(([b, c], i) => {
          balls.set([b.x, b.y, Math.max(0, b.r)], i * 3);
          tints.set(c, i * 3);
        });
        gl.uniform2f(uRes, W, H);
        gl.uniform1f(uDpr, dpr);
        gl.uniform3fv(uBalls, balls);
        gl.uniform3fv(uTints, tints);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    // Stop drawing while scrolled out of view.
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    watcher.observe(root);
    frame = requestAnimationFrame((now) => {
      if (!ok) setPlain(true);
      tick(now);
    });

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      gl?.deleteProgram(program);
      gl?.deleteBuffer(buffer);
    };
  }, []);

  const track = (event: React.PointerEvent) => {
    const box = event.currentTarget.getBoundingClientRect();
    pointer.current = { x: event.clientX - box.left, y: event.clientY - box.top };
  };

  const button =
    "absolute left-0 top-0 rounded-full text-2xl text-white focus-ring-visible [text-shadow:0_1px_4px_#0008]";
  const triggerBoxStyle = {
    width: centerSize,
    height: centerSize,
    marginLeft: -centerSize / 2,
    marginTop: -centerSize / 2,
    ...(plain ? { backgroundColor: picked?.color ?? centerColor } : {}),
  };
  const optionBoxStyle = (color: string) => ({
    width: blobSize,
    height: blobSize,
    marginLeft: -blobSize / 2,
    marginTop: -blobSize / 2,
    ...(plain ? { backgroundColor: color } : {}),
  });

  return (
    <>
      {backdrop &&
        open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-md transition-opacity duration-200 pointer-events-auto"
          />,
          document.body,
        )}
      <div
        ref={rootRef}
        onPointerMove={track}
        onPointerDown={track}
        onPointerLeave={(event) => {
          if (event.pointerType !== "touch") pointer.current = null;
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            triggerRef.current?.focus();
          }
        }}
        className={cn(
          "relative h-96 w-full overflow-hidden",
          open ? "z-50 touch-none pointer-events-auto" : "pointer-events-none",
          className,
        )}
      >
        <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          aria-label={picked ? `Selected ${picked.label}` : triggerLabel}
          onClick={() => setOpen(!open)}
          style={triggerBoxStyle}
          className={cn(
            button,
            "pointer-events-auto flex items-center justify-center border",
            isLightHex(picked?.color ?? centerColor)
              ? "border-black/10 text-neutral-900 [text-shadow:none]"
              : "border-white/15 text-white",
            !picked && !triggerIcon && "text-sm font-semibold",
          )}
        >
          {picked
            ? (picked.icon ?? picked.text ?? picked.emoji ?? picked.label)
            : (triggerIcon ?? triggerLabel)}
        </button>
        {list.map((option, i) => (
          <button
            key={option.label}
            ref={(el) => {
              optionRefs.current[i] = el;
            }}
            type="button"
            aria-label={option.label}
            tabIndex={open ? 0 : -1}
            onFocus={(event) => {
              const box = event.currentTarget.getBoundingClientRect();
              const root = rootRef.current!.getBoundingClientRect();
              pointer.current = {
                x: box.left + blobSize / 2 - root.left,
                y: box.top + blobSize / 2 - root.top,
              };
            }}
            onClick={() => {
              setPicked(option);
              setOpen(false);
              option.onClick?.(option);
              onSelect?.(option);
              triggerRef.current?.focus();
            }}
            style={optionBoxStyle(option.color)}
            className={cn(button, "group flex items-center justify-center", !open && "invisible")}
          >
            {option.icon ?? option.text ?? option.emoji ?? (
              <span className="text-xs font-semibold [text-shadow:none]">{option.label.slice(0, 2)}</span>
            )}
            <span
              className={cn(
                "pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium [text-shadow:none] transition-opacity duration-150",
                backdrop ? "text-white" : "text-fg",
                alwaysShowLabels
                  ? "opacity-100"
                  : "opacity-0 group-data-[hot=true]:opacity-100",
              )}
            >
              {option.label}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

import styles from "./ActionButton.module.css";

export type SweepFrom = "top" | "bottom" | "left" | "right" | "center";

export const SWEEP = {
  duration: 1320,
  lead: 120,
  band: 2.4,
  lean: 0,
  easing: "cubic-bezier(.2,.65,.3,1)",
};

export type SweepOptions = {
  change?: () => unknown;
  from?: SweepFrom;
  colors?: string[] | null;
  tune?: Partial<typeof SWEEP>;
};

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function originFor(from: SweepFrom, button: DOMRect, width: number, height: number) {
  switch (from) {
    case "top": return [width / 2, 0];
    case "bottom": return [width / 2, height];
    case "left": return [0, height / 2];
    case "right": return [width, height / 2];
    case "center": return [clamp(button.x + button.width / 2, 0, width), clamp(button.y + button.height / 2, 0, height)];
  }
}

function makeRefraction(id: string) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.style.position = "absolute";
  const filter = document.createElementNS(ns, "filter");
  filter.id = id;
  filter.setAttribute("color-interpolation-filters", "sRGB");
  const noise = document.createElementNS(ns, "feTurbulence");
  noise.setAttribute("type", "fractalNoise");
  noise.setAttribute("baseFrequency", ".008 .016");
  noise.setAttribute("numOctaves", "2");
  noise.setAttribute("result", "wave-noise");
  const displacement = document.createElementNS(ns, "feDisplacementMap");
  displacement.setAttribute("in", "SourceGraphic");
  displacement.setAttribute("in2", "wave-noise");
  displacement.setAttribute("xChannelSelector", "R");
  displacement.setAttribute("yChannelSelector", "G");
  filter.append(noise, displacement);
  svg.append(filter);
  return { svg, displacement };
}

/** Draws a temporary lens and sparkles over the current page. The page remains interactive. */
export async function runSweep(
  button: HTMLElement,
  options: SweepOptions,
  fallbackColor: string,
  id: string,
  signal: AbortSignal,
) {
  if (signal.aborted) return;
  const tune = { ...SWEEP, ...options.tune };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || tune.duration <= 0) {
    await options.change?.();
    return;
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const [x, y] = originFor(options.from ?? "center", button.getBoundingClientRect(), width, height);
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  const band = clamp(tune.band * 24, 20, 130);
  const duration = Math.max(160, tune.duration);

  const overlay = document.createElement("div");
  overlay.className = styles.sweep;
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.setProperty("--sweep-x", `${x}px`);
  overlay.style.setProperty("--sweep-y", `${y}px`);
  overlay.style.setProperty("--sweep-band", `${band}px`);

  const colors = options.colors?.filter((color) => CSS.supports("color", color));
  const palette = colors?.length ? colors : [
    `color-mix(in srgb, ${fallbackColor} 45%, white)`,
    fallbackColor,
    "var(--color-info)",
    "var(--color-secondary)",
  ];
  const lens = document.createElement("div");
  lens.className = styles.sweepLens;
  lens.style.setProperty("--sweep-colors", (palette.length === 1 ? [...palette, ...palette] : palette).join(", "));
  const canvas = document.createElement("canvas");
  canvas.className = styles.sweepCanvas;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext("2d");
  ctx?.scale(scale, scale);

  // URL backdrop filters can displace the page in Chromium. The moving
  // blur and saturation lens still works where URL filters are unavailable.
  let displacement: SVGFEDisplacementMapElement | undefined;
  let backdrop = "blur(6px) saturate(1.65)";
  if (/Chrome\//.test(navigator.userAgent)) {
    const filter = makeRefraction(id);
    overlay.append(filter.svg);
    displacement = filter.displacement;
    backdrop = `url("#${id}") blur(1.25px) saturate(1.5)`;
  }
  lens.style.setProperty("-webkit-backdrop-filter", backdrop);
  lens.style.backdropFilter = backdrop;
  overlay.append(lens, canvas);
  document.body.append(overlay);

  const particles = Array.from({ length: Math.min(230, Math.max(72, Math.round(width * height / 6500))) }, () => {
    const px = Math.random() * width;
    const py = Math.random() * height;
    return { x: px, y: py, distance: Math.hypot(px - x, py - y), size: 0.55 + Math.random() * 2, drift: (Math.random() - 0.5) * 19 };
  });

  await new Promise<void>((resolve, reject) => {
    let frame = 0;
    let changed = false;
    let changeResult: Promise<unknown> = Promise.resolve();
    const start = performance.now();
    let sheen: Animation | undefined;
    try {
      sheen = canvas.animate([{ opacity: 0.55 }, { opacity: 1, offset: 0.25 }, { opacity: 0.75 }], {
        duration,
        easing: tune.easing,
      });
    } catch {
      // The radial lens still runs if a custom easing is invalid.
    }

    function finish() {
      cancelAnimationFrame(frame);
      sheen?.cancel();
      signal.removeEventListener("abort", finish);
      overlay.remove();
      if (signal.aborted) resolve();
      else changeResult.then(() => resolve(), reject);
    }

    function draw(now: number) {
      const time = clamp((now - start) / duration);
      const travel = time * time * (3 - 2 * time);
      const radius = travel * (reach + band * 1.7);
      const energy = clamp(time * 9) * clamp((1 - time) * 5);
      overlay.style.setProperty("--sweep-radius", `${radius}px`);
      overlay.style.setProperty("--sweep-energy", String(energy));
      displacement?.setAttribute("scale", String((23 + Math.max(0, tune.lean)) * energy));

      if (!changed && radius >= reach) {
        changed = true;
        changeResult = Promise.resolve().then(() => {
          if (!signal.aborted) return options.change?.();
        });
        void changeResult.catch(() => {});
      }

      ctx?.clearRect(0, 0, width, height);
      if (ctx) {
        for (const particle of particles) {
          const age = (radius - particle.distance + band * 0.3) / (band * 2.1);
          if (age <= 0 || age >= 1) continue;
          const opacity = Math.sin(age * Math.PI) * energy;
          const px = particle.x + particle.drift * age;
          const py = particle.y - age * particle.size * 5;
          const size = particle.size * (0.58 + opacity * 0.7);
          ctx.globalAlpha = opacity;
          ctx.fillStyle = "#effcff";
          ctx.beginPath();
          ctx.arc(px, py, size * 0.45, 0, Math.PI * 2);
          ctx.fill();
          if (particle.size > 1.9) {
            ctx.strokeStyle = "#c9efff";
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(px - size, py);
            ctx.lineTo(px + size, py);
            ctx.moveTo(px, py - size * 1.4);
            ctx.lineTo(px, py + size * 1.4);
            ctx.stroke();
          }
        }
      }

      if (time < 1) frame = requestAnimationFrame(draw);
      else finish();
    }

    signal.addEventListener("abort", finish, { once: true });
    frame = requestAnimationFrame(draw);
  });
}

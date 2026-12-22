import { useEffect, useRef, type KeyboardEvent, type PointerEvent, type RefObject } from "react";

export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export function advanceGlassSpring(
  value: number, velocity: number, target: number, frequency: number, damping: number, elapsed: number,
) {
  const speed = velocity + (frequency ** 2 * (target - value) - 2 * damping * frequency * velocity) * elapsed;
  return { value: value + speed * elapsed, velocity: speed };
}

const neutral = [0, 0, 1, 0, 50, 38, 0];
const tolerance = [.025, .025, .0003, .0003, .12, .12, .002];

function createMotion() {
  return {
    values: [...neutral],
    goals: [...neutral],
    velocity: neutral.map(() => 0),
    angle: 0,
    pressing: false,
    keyPress: false,
    hovering: false,
    pointer: null as number | null,
    moved: false,
    startX: 0,
    startY: 0,
    frame: 0,
    last: 0,
  };
}

export function useGlassMotion(
  root: RefObject<HTMLElement | null>,
  redraw: RefObject<(() => void) | null>,
  { enabled, canPress = enabled, pull, follow, smoothness, wobble }: {
    enabled: boolean;
    canPress?: boolean;
    pull: boolean;
    follow: boolean;
    smoothness: number;
    wobble: number;
  },
) {
  const motion = useRef(createMotion());

  useEffect(() => {
    const state = motion.current;
    const element = root.current;
    const refreshLens = () => redraw.current?.();
    return () => {
      cancelAnimationFrame(state.frame);
      Object.assign(state, createMotion());
      for (const name of ["transform", "light-x", "light-y", "light-energy"]) {
        element?.style.removeProperty(`--gb-${name}`);
      }
      element?.removeAttribute("data-glass-held");
      refreshLens();
    };
  }, [enabled, canPress, pull, follow, smoothness, wobble, root, redraw]);

  function frame(now: number) {
    const state = motion.current;
    const elapsed = clamp((now - state.last) / 1000, 0, .04);
    const steps = Math.max(1, Math.ceil(elapsed * 180));
    const dt = elapsed / steps;
    state.last = now;
    const frequency = 30 - 16 * smoothness;

    for (let step = 0; step < steps; step++) {
      for (let i = 0; i < state.values.length; i++) {
        const scale = i === 2;
        const omega = scale ? 19 - 8 * smoothness : i === 3 ? frequency * .7 : frequency;
        const damping = scale ? .47 - .22 * wobble : i <= 3 ? .76 : 1;
        const next = advanceGlassSpring(state.values[i], state.velocity[i], state.goals[i], omega, damping, dt);
        state.values[i] = next.value;
        state.velocity[i] = next.velocity;
      }
      const speed = Math.hypot(state.velocity[0], state.velocity[1]);
      if (speed > 12) state.angle = Math.atan2(state.velocity[1], state.velocity[0]);
      state.goals[3] = clamp(speed / 950, 0, .24) * wobble;
    }

    const settled = state.values.every((value, i) =>
      Math.abs(value - state.goals[i]) < tolerance[i] &&
      Math.abs(state.velocity[i]) < tolerance[i] * 10,
    );
    if (settled) {
      state.values = [...state.goals];
      state.velocity.fill(0);
    }
    const [x, y, scale, stretch, lx, ly, energy] = state.values;
    const element = root.current;
    if (element) {
      const ripple = clamp(state.velocity[2] * .015, -.012, .012) * wobble;
      const along = (scale - ripple) * (1 + stretch);
      const across = (scale + ripple) * (1 - .63 * stretch);
      element.style.setProperty("--gb-transform",
        `translate(${x}px, ${y}px) rotate(${state.angle}rad) scale(${along}, ${across}) rotate(${-state.angle}rad)`);
      element.style.setProperty("--gb-light-x", `${lx}%`);
      element.style.setProperty("--gb-light-y", `${ly}%`);
      element.style.setProperty("--gb-light-energy", String(clamp(energy)));
      redraw.current?.();
      if (element.closest("[data-glass-merge-group]")) {
        element.dispatchEvent(new Event("cyan-glass-motion", { bubbles: true }));
      }
    }

    state.frame = !settled && element ? requestAnimationFrame(frame) : 0;
  }

  function wake() {
    const state = motion.current;
    if (!enabled || state.frame) return;
    state.last = performance.now();
    state.frame = requestAnimationFrame(frame);
  }

  function showHeldTint() {
    const state = motion.current;
    root.current?.toggleAttribute("data-glass-held", state.pressing || state.keyPress);
  }

  function updateScale() {
    const state = motion.current;
    showHeldTint();
    state.goals[2] = state.pressing ? .967 : state.hovering ? 1.038 : 1;
    wake();
  }

  function illuminate(event: PointerEvent<HTMLElement>) {
    if (!follow || event.pointerType === "touch") return;
    const bounds = root.current?.getBoundingClientRect();
    if (!bounds) return;
    const { left, top, width, height } = bounds;
    const state = motion.current;
    state.goals[4] = width ? clamp((event.clientX - left) / width) * 100 : 50;
    state.goals[5] = height ? clamp((event.clientY - top) / height) * 100 : 38;
    state.goals[6] = 1;
  }

  return {
    enter(event: PointerEvent<HTMLElement>) {
      if (!enabled || event.pointerType === "touch") return;
      motion.current.hovering = true;
      illuminate(event);
      updateScale();
    },
    leave() {
      const state = motion.current;
      state.hovering = false;
      state.goals[4] = neutral[4];
      state.goals[5] = neutral[5];
      state.goals[6] = 0;
      if (state.pointer === null) state.pressing = false;
      updateScale();
    },
    down(event: PointerEvent<HTMLElement>, capturePointer = true) {
      if (!canPress || !event.isPrimary || event.button !== 0) return;
      const state = motion.current;
      state.pressing = true;
      state.moved = false;
      state.startX = event.clientX;
      state.startY = event.clientY;
      if (enabled && pull && capturePointer) {
        state.pointer = event.pointerId;
        root.current?.setPointerCapture(event.pointerId);
      }
      updateScale();
    },
    move(event: PointerEvent<HTMLElement>) {
      if (!enabled || !event.isPrimary) return;
      const state = motion.current;
      if (state.hovering) illuminate(event);
      if (state.pointer === event.pointerId) {
        const x = event.clientX - state.startX;
        const y = event.clientY - state.startY;
        const distance = Math.hypot(x, y);
        const travel = distance ? 16 * Math.tanh(distance / 44) / distance : 0;
        state.moved ||= distance > 4;
        state.goals[0] = x * travel;
        state.goals[1] = y * travel;
      }
      wake();
    },
    release(event: PointerEvent<HTMLElement>) {
      const state = motion.current;
      if (!event.isPrimary || (state.pointer !== null && state.pointer !== event.pointerId)) return;
      state.pointer = null;
      state.pressing = false;
      state.goals[0] = state.goals[1] = 0;
      updateScale();
    },
    keyDown(event: KeyboardEvent<HTMLElement>) {
      if (!canPress || (event.key !== " " && event.key !== "Enter")) return;
      motion.current.keyPress = true;
      showHeldTint();
    },
    keyUp(event: KeyboardEvent<HTMLElement>) {
      if (event.key !== " " && event.key !== "Enter") return;
      motion.current.keyPress = false;
      showHeldTint();
    },
    blur() {
      motion.current.keyPress = false;
      showHeldTint();
    },
    consumeDrag() {
      const state = motion.current;
      const moved = state.moved;
      state.moved = false;
      return moved;
    },
  };
}

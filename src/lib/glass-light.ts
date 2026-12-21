type GlassPointer = Pick<PointerEvent, "clientX" | "clientY" | "pointerType">;

export function moveGlassLight(element: HTMLElement, pointer: GlassPointer) {
  if (pointer.pointerType === "touch") return;
  const bounds = element.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;

  const x = Math.max(0, Math.min(1, (pointer.clientX - bounds.left) / bounds.width));
  const y = Math.max(0, Math.min(1, (pointer.clientY - bounds.top) / bounds.height));
  element.style.setProperty("--cyan-glass-x", `${x * element.offsetWidth}px`);
  element.style.setProperty("--cyan-glass-y", `${y * element.offsetHeight}px`);
  element.dataset.glassActive = "true";
}

export function resetGlassLight(element: HTMLElement) {
  delete element.dataset.glassActive;
}

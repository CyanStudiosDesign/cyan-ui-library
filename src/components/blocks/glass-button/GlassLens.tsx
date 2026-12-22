import { useEffect, useRef, type RefObject } from "react";
import styles from "./GlassButton.module.css";

const vertex = `#version 300 es
const vec2 corners[3] = vec2[](vec2(-1,-1), vec2(3,-1), vec2(-1,3));
out vec2 uv;
void main() {
  vec2 position = corners[gl_VertexID];
  gl_Position = vec4(position, 0, 1);
  uv = vec2(position.x + 1.0, 1.0 - position.y) * 0.5;
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 pixel;
uniform sampler2D scene;
uniform vec2 size;
uniform vec2 center;
uniform mat2 pose;
uniform vec4 imageRect;
uniform vec4 optics;
uniform float reflectivity;

vec4 sampleScene(vec2 world) {
  vec2 point = (world - imageRect.xy) / imageRect.zw;
  if (any(lessThan(point, vec2(0))) || any(greaterThan(point, vec2(1)))) return vec4(0);
  return texture(scene, point);
}

vec4 frosted(vec2 world, float frost) {
  vec4 sampleColor = sampleScene(world);
  if (frost == 0.0) return sampleColor;
  return sampleColor * .4 + .15 * (
    sampleScene(world + vec2(frost, 0)) + sampleScene(world - vec2(frost, 0)) +
    sampleScene(world + vec2(0, frost)) + sampleScene(world - vec2(0, frost)));
}

void main() {
  vec2 local = (uv - .5) * size;
  float radius = min(size.x, size.y) * .5;
  vec2 spine = max(size * .5 - radius, vec2(0));
  vec2 fromSpine = local - clamp(local, -spine, spine);
  float distanceToSpine = length(fromSpine);
  float edgeDepth = radius - distanceToSpine;
  float coverage = smoothstep(0.0, max(fwidth(edgeDepth), .25), edgeDepth);
  if (coverage <= 0.0) discard;

  // Only the rounded bevel tilts the normal. Keep the flat center optically quiet.
  float bevel = clamp(radius * .58, 4.0, 20.0);
  float curved = pow(clamp(1.0 - edgeDepth / bevel, 0.0, 1.0), 1.55);
  vec2 outward = fromSpine / max(distanceToSpine, .01);
  float sine = curved * .96;
  float cosine = sqrt(1.0 - sine * sine);
  vec3 normal = vec3(outward * sine, cosine);
  float ior = 1.0 + .46 * optics.x;
  vec3 bent = refract(vec3(0,0,-1), normal, 1.0 / ior);
  // Project the bent ray through an effective glass depth onto the backdrop plane.
  float depth = bevel * (1.35 + optics.w);
  vec2 shift = pose * (bent.xy * depth / max(-bent.z, .2));
  vec2 world = center + pose * local;
  vec4 color = frosted(world + shift, optics.z);
  if (optics.y > 0.0) {
    vec2 fringe = shift * optics.y * .18;
    color.r = frosted(world + shift + fringe, optics.z).r;
    color.b = frosted(world + shift - fringe, optics.z).b;
  }
  float fresnelBase = pow((ior - 1.0) / (ior + 1.0), 2.0);
  float fresnel = fresnelBase + (1.0 - fresnelBase) * pow(1.0 - cosine, 5.0);
  float key = .14 + .58 * max(dot(outward, normalize(vec2(-.55, -.8))), 0.0);
  color.rgb = mix(color.rgb, vec3(1), reflectivity * fresnel * key);
  pixel = vec4(color.rgb, color.a * coverage);
}`;

function createLens(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;

  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(kind);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }

  gl.linkProgram(program);
  const texture = gl.createTexture();
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) || !texture) {
    gl.deleteProgram(program);
    gl.deleteTexture(texture);
    return null;
  }

  gl.useProgram(program);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return { program, texture };
}

export function GlassLens({
  root, backdropRef, redraw, src, fit, refraction, dispersion, reflection, frost, elevation, pixelRatio,
}: {
  root: RefObject<HTMLElement | null>;
  backdropRef?: RefObject<HTMLElement | null>;
  redraw: RefObject<(() => void) | null>;
  src: string;
  fit: "cover" | "contain";
  refraction: number;
  dispersion: number;
  reflection: number;
  frost: number;
  elevation: number;
  pixelRatio: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const settings = useRef({ fit, refraction, dispersion, reflection, frost, elevation, pixelRatio });

  useEffect(() => {
    settings.current = { fit, refraction, dispersion, reflection, frost, elevation, pixelRatio };
    redraw.current?.();
  }, [fit, refraction, dispersion, reflection, frost, elevation, pixelRatio, redraw]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const button = root.current;
    const anchor = backdropRef?.current ?? button?.parentElement;
    if (!canvas || !button || !anchor) return;

    const gl = canvas.getContext("webgl2", { premultipliedAlpha: false });
    if (!gl) return;

    const image = new Image();
    image.crossOrigin = "anonymous";
    image.decoding = "async";
    let lens: ReturnType<typeof createLens> = null;

    const upload = () => {
      if (!image.naturalWidth || !image.naturalHeight) return;
      lens = createLens(gl);
      if (!lens) return;

      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      } catch {
        return;
      }
      if (gl.getError() !== gl.NO_ERROR) return;

      const { program } = lens;
      const size = gl.getUniformLocation(program, "size");
      const center = gl.getUniformLocation(program, "center");
      const pose = gl.getUniformLocation(program, "pose");
      const imageRect = gl.getUniformLocation(program, "imageRect");
      const optics = gl.getUniformLocation(program, "optics");
      const reflectivity = gl.getUniformLocation(program, "reflectivity");

      redraw.current = () => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        const backdrop = anchor.getBoundingClientRect();
        if (!width || !height || !backdrop.width || !backdrop.height) return;
        const config = settings.current;
        const ratio = Math.min(window.devicePixelRatio, config.pixelRatio);
        const pixelWidth = Math.max(1, Math.round(width * ratio));
        const pixelHeight = Math.max(1, Math.round(height * ratio));
        if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
        if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
        gl.viewport(0, 0, pixelWidth, pixelHeight);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        const bounds = canvas.getBoundingClientRect();
        const matrix = new DOMMatrixReadOnly(getComputedStyle(button).transform);
        const fitScale = (config.fit === "cover" ? Math.max : Math.min)(
          backdrop.width / image.naturalWidth, backdrop.height / image.naturalHeight,
        );
        const imageWidth = image.naturalWidth * fitScale;
        const imageHeight = image.naturalHeight * fitScale;
        gl.uniform2f(size, width, height);
        gl.uniform2f(center, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
        gl.uniformMatrix2fv(pose, false, [matrix.a, matrix.b, matrix.c, matrix.d]);
        gl.uniform4f(imageRect, backdrop.left + (backdrop.width - imageWidth) / 2,
          backdrop.top + (backdrop.height - imageHeight) / 2, imageWidth, imageHeight);
        gl.uniform4f(optics, config.refraction, config.dispersion, config.frost * 5, config.elevation);
        gl.uniform1f(reflectivity, config.reflection);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        canvas.dataset.ready = "";
      };
      redraw.current();
    };

    const draw = () => redraw.current?.();
    const observer = new ResizeObserver(draw);
    observer.observe(anchor);
    observer.observe(button);
    window.addEventListener("scroll", draw, { capture: true, passive: true });
    window.addEventListener("resize", draw);
    const onContextLost = (event: Event) => {
      event.preventDefault();
      redraw.current = null;
      delete canvas.dataset.ready;
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", upload);
    image.onload = upload;
    image.src = src;

    return () => {
      image.onload = null;
      redraw.current = null;
      delete canvas.dataset.ready;
      observer.disconnect();
      window.removeEventListener("scroll", draw, true);
      window.removeEventListener("resize", draw);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", upload);
      if (lens) {
        gl.deleteTexture(lens.texture);
        gl.deleteProgram(lens.program);
      }
    };
  }, [src, backdropRef, redraw, root]);

  return <canvas aria-hidden className={styles.lens} ref={canvasRef} />;
}

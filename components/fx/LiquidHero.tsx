"use client";

import { useEffect, useRef } from "react";
import { isLowPower, prefersReducedMotion } from "@/lib/hooks";

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uPoints[24];
uniform sampler2D uTex;
uniform vec2 uCover;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 px = gl_FragCoord.xy;

  // Liquid displacement + reveal from pointer trail ripples
  vec2 disp = vec2(0.0);
  float reveal = 0.0;
  for (int i = 0; i < 24; i++) {
    vec3 pt = uPoints[i];
    if (pt.z < 0.0) continue;
    vec2 d = px - pt.xy;
    float dist = length(d);
    float age = pt.z;
    float w = dist - age * 340.0;
    float influence = exp(-(w * w) / 16200.0) * exp(-age * 1.6);
    disp += normalize(d + 0.0001) * influence * 14.0;
    reveal += influence;
  }

  // Ambient drift + gentle reveal near the cursor
  float drift = fbm(uv * 3.0 + uTime * 0.06);
  reveal += smoothstep(320.0, 0.0, length(px - uMouse)) * 0.5;

  // Autonomous scan band so touch devices see the layer too
  float scan = fract(uTime * 0.045);
  reveal += smoothstep(0.18, 0.0, abs(uv.x - scan * 1.5 + 0.25)) * 0.28;

  vec2 duv = uv + (disp / uRes) * vec2(1.0, -1.0);

  // Base layer: breathing ink
  float n = fbm(duv * 2.0 + uTime * 0.03);
  vec3 base = vec3(0.039, 0.039, 0.047) + n * 0.014;

  // Glyph layer (cover-fit)
  vec2 tuv = clamp((duv - 0.5) * uCover + 0.5, 0.002, 0.998);
  vec3 glyph = texture2D(uTex, tuv).rgb;

  float m = smoothstep(0.06, 0.72, clamp(reveal, 0.0, 1.0) + drift * 0.1);
  vec3 col = mix(base, glyph, m);

  // Faint amber fringe at the reveal edge
  float edge = smoothstep(0.05, 0.45, m) * (1.0 - smoothstep(0.45, 0.9, m));
  col += vec3(0.91, 0.64, 0.24) * edge * 0.12;

  gl_FragColor = vec4(col, 1.0);
}
`;

const MAX_POINTS = 24;
const POINT_LIFE = 2.4; // seconds
const GLYPH_W = 1600;
const GLYPH_H = 800;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.error("Shader error:", gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

/** Draws the alternate-layer artwork the cursor reveals. */
function paintGlyphLayer(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  // Canvas 2D can't resolve CSS variables in `font` — read the generated
  // next/font family names from the root element.
  const rootStyles = getComputedStyle(document.documentElement);
  const displayFamily = rootStyles.getPropertyValue("--font-unbounded").trim() || "sans-serif";
  const monoFamily = rootStyles.getPropertyValue("--font-geist-mono").trim() || "monospace";

  ctx.fillStyle = "#0c0c10";
  ctx.fillRect(0, 0, w, h);

  // Fine grid
  ctx.strokeStyle = "rgba(232,163,61,0.07)";
  ctx.lineWidth = 1;
  const step = 72;
  for (let x = step; x < w; x += step) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = step; y < h; y += step) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  // Scan lines
  ctx.fillStyle = "rgba(236,234,228,0.03)";
  for (let y = 0; y < h; y += 6) ctx.fillRect(0, y, w, 1);

  // Monogram
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#E8A33D";
  ctx.font = `700 ${h * 0.52}px ${displayFamily}, sans-serif`;
  ctx.fillText("AK", w / 2, h * 0.44);

  // Caption
  ctx.fillStyle = "rgba(236,234,228,0.55)";
  ctx.font = `500 ${h * 0.032}px ${monoFamily}, monospace`;
  const label = "SOFTWARE ENGINEER — NEW DELHI";
  ctx.letterSpacing = `${h * 0.012}px`;
  ctx.fillText(label, w / 2, h * 0.82);

  return c;
}

export default function LiquidHero({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) return; // CSS fallback stays visible underneath

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error("Link error:", gl.getProgramInfoLog(prog));
      return;
    }
    gl.useProgram(prog);

    // Fullscreen quad
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uPoints = gl.getUniformLocation(prog, "uPoints");
    const uCover = gl.getUniformLocation(prog, "uCover");

    let disposed = false;

    // Glyph texture
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    // Canvas 2D draws top-down; WebGL samples bottom-up. Without this the
    // monogram renders upside down and the caption is mirrored.
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const glyph = paintGlyphLayer(GLYPH_W, GLYPH_H);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, glyph);
    // Repaint once webfonts are ready so the monogram uses the display face
    document.fonts?.ready.then(() => {
      if (disposed) return;
      const repainted = paintGlyphLayer(GLYPH_W, GLYPH_H);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, repainted);
    });

    const TEX_ASPECT = 2.0;
    const points: { x: number; y: number; t: number }[] = [];
    const mouse = { x: -9999, y: -9999 };
    const pointData = new Float32Array(MAX_POINTS * 3);
    let raf = 0;
    let running = false;
    let onScreen = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, isLowPower() ? 1 : 1.5);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (w === 0 || h === 0) return;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
      const screenAspect = w / h;
      gl.uniform2f(
        uCover,
        screenAspect > TEX_ASPECT ? 1.0 : screenAspect / TEX_ASPECT,
        screenAspect > TEX_ASPECT ? TEX_ASPECT / screenAspect : 1.0,
      );
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (canvas.width / rect.width);
      const y = (1 - (e.clientY - rect.top) / rect.height) * canvas.height;
      mouse.x = x;
      mouse.y = y;
      points.push({ x, y, t: performance.now() });
      if (points.length > MAX_POINTS) points.shift();
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const frame = () => {
      if (disposed) return;
      raf = requestAnimationFrame(frame);
      if (!onScreen || document.hidden) return;

      const now = performance.now();
      for (let i = 0; i < MAX_POINTS; i++) {
        const p = points[points.length - 1 - i];
        if (!p) {
          pointData[i * 3 + 2] = -1;
          continue;
        }
        const age = (now - p.t) / 1000;
        if (age > POINT_LIFE) {
          pointData[i * 3 + 2] = -1;
        } else {
          pointData[i * 3] = p.x;
          pointData[i * 3 + 1] = p.y;
          pointData[i * 3 + 2] = age;
        }
      }
      gl.uniform3fv(uPoints, pointData);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uTime, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const start = () => {
      if (!running) { running = true; raf = requestAnimationFrame(frame); }
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start(); else stop();
    }, { threshold: 0.02 });
    io.observe(canvas);

    const onVis = () => { if (document.hidden) stop(); else if (onScreen) start(); };
    document.addEventListener("visibilitychange", onVis);

    start();

    return () => {
      disposed = true;
      stop();
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
      gl.deleteTexture(tex);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`h-full w-full ${className}`}
      aria-hidden
    />
  );
}

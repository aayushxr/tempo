"use client";

import { useEffect, useRef } from "react";

/*
 * The film's file: the kitchen on top, and under it the chef's outline in white on black. The outline covers only the
 * part of the picture the name can reach (`PART`), at the picture's own size. Both come from the same frame, so the
 * outline always fits him.
 */
const SRC = "/video/hero-kitchen-film-2.mp4";
const FULL = [1600, 830] as const;
const FRAME_H = 1246;
const PART = { x: 186, y: 200, w: 800, h: 415 };

/** The shadow is blurred anyway, so it is drawn small. */
const SHADE = [200, 104] as const;

const VERTEX = `
attribute vec2 p;
varying vec2 uv;
void main() { uv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;
/** The chef's colours, see-through everywhere the outline is black. */
const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D film;
const vec2 FRAME = vec2(${FULL[0]}., ${FRAME_H}.);
void main() {
  vec2 at = uv * vec2(${PART.w}., ${PART.h}.);
  vec3 c = texture2D(film, (vec2(${PART.x}., ${PART.y}.) + at) / FRAME).rgb;
  float a = texture2D(film, (vec2(0., ${FULL[1]}.) + at) / FRAME).r;
  a = smoothstep(.24, .84, a);
  gl_FragColor = vec4(c * a, a);
}`;

/** Draws the chef alone from the film's current frame. Null without WebGL, or where it has no graphics chip to run on: the film would stutter there. */
function chefPainter(canvas: HTMLCanvasElement, video: HTMLVideoElement) {
  const gl = canvas.getContext("webgl", {
    premultipliedAlpha: true,
    antialias: false,
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [name, value] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
  ])
    gl.texParameteri(gl.TEXTURE_2D, name, value);
  return () => {
    if (gl.isContextLost()) return false;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  };
}

/**
 * The hero's moving picture, in the same place as the still one: the kitchen, then the name with the chef's soft
 * shadow on it, then the chef again on his own in front (`children` is the still one). The still photo and its cut-out show until the film's first frame is drawn,
 * and stay for good when motion is reduced, when the phone won't autoplay (low power mode) or without a graphics chip.
 */
export function HeroFilm({ children }: { children: React.ReactNode }) {
  const video = useRef<HTMLVideoElement>(null);
  const kitchen = useRef<HTMLCanvasElement>(null);
  const shade = useRef<HTMLCanvasElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const film = video.current;
    const chef = canvas.current;
    const stage = chef?.parentElement;
    const back = kitchen.current?.getContext("2d", { alpha: false });
    const shadow = shade.current?.getContext("2d", { alpha: false });
    if (!film || !chef || !stage || !back || !shadow) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("requestVideoFrameCallback" in film)) return;
    const paint = chefPainter(chef, film);
    if (!paint) return;

    let handle = 0;
    const frame = () => {
      // Without the chef in front the name would cover him, so a lost drawing goes back to the still.
      if (paint()) {
        back.drawImage(film, 0, 0, ...FULL, 0, 0, ...FULL);
        shadow.drawImage(film, 0, FULL[1], PART.w, PART.h, 0, 0, SHADE[0], SHADE[1]);
        stage.dataset.film = "on";
      } else delete stage.dataset.film;
      handle = film.requestVideoFrameCallback(frame);
    };
    handle = film.requestVideoFrameCallback(frame);
    // It plays only while on screen.
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) film.play().catch(() => {});
      else film.pause();
    });
    seen.observe(chef);
    return () => {
      seen.disconnect();
      film.cancelVideoFrameCallback(handle);
      film.pause();
      delete stage.dataset.film;
    };
  }, []);

  return (
    <>
      {/* Never seen itself: both layers are painted from it, so they always show the same frame. Shown directly, it
          runs a frame or two apart from the chef and he appears twice. Nothing is downloaded until it plays. */}
      <video ref={video} aria-hidden src={SRC} muted loop playsInline preload="none" className="hero-film-source" />
      <canvas ref={kitchen} aria-hidden width={FULL[0]} height={FULL[1]} className="hero-film" />
      {/* Decorative here: the bar above already says the name. */}
      <div aria-hidden className="hero-word">
        <div className="hero-shade">
          <canvas ref={shade} width={SHADE[0]} height={SHADE[1]} />
        </div>
      </div>
      {children}
      <canvas ref={canvas} aria-hidden width={PART.w} height={PART.h} className="hero-film hero-part" />
    </>
  );
}

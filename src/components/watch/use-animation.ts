"use client";

import { useEffect, useRef, type RefObject } from "react";

type Drawable = {
  resize(width: number, height: number, pixelRatio: number): void;
  dispose(): void;
};

export type Tick = {
  /** Seconds since the animation started. Stays at 0 when motion is reduced. */
  seconds: number;
  /** Seconds since the previous frame, capped so a background tab doesn't jump. */
  delta: number;
  reduced: boolean;
};

/**
 * Runs `frame` on every animation frame while `target` is on screen, and stops
 * when it scrolls away. With reduced motion it draws once and holds still.
 *
 * If `load` is given, it is imported after the page is interactive (three.js is
 * heavy) and the scene it builds is passed to `frame`; until then `frame` gets null.
 */
export function useAnimation<T extends Drawable>(
  target: RefObject<HTMLElement | null>,
  frame: (tick: Tick, scene: T | null) => void,
  load?: { canvas: RefObject<HTMLCanvasElement | null>; create: () => Promise<(canvas: HTMLCanvasElement) => T> },
) {
  const frameRef = useRef(frame);
  const loadRef = useRef(load);
  useEffect(() => {
    frameRef.current = frame;
  });

  useEffect(() => {
    const el = target.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = loadRef.current?.canvas.current ?? null;
    let scene: T | null = null;
    let cancelled = false;
    let raf = 0;
    let visible = false;
    let seconds = 0;
    let last = performance.now();

    const draw = (delta: number) => frameRef.current({ seconds, delta, reduced: reduced.matches }, scene);

    const loop = () => {
      raf = 0;
      if (!visible) return;
      const now = performance.now();
      const delta = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (reduced.matches) {
        seconds = 0;
        draw(0);
        return;
      }
      seconds += delta;
      draw(delta);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      if (!canvas || !scene) return;
      const { clientWidth: width, clientHeight: height } = canvas;
      if (!width || !height) return;
      scene.resize(width, height, Math.min(window.devicePixelRatio || 1, width < height ? 1.75 : 2));
      if (reduced.matches) draw(0);
    };
    const sizes = new ResizeObserver(resize);
    if (canvas) sizes.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    visibility.observe(el);
    reduced.addEventListener("change", start);

    if (canvas && loadRef.current) {
      loadRef.current
        .create()
        .then((create) => {
          if (cancelled) return;
          scene = create(canvas);
          resize();
          canvas.dataset.ready = "true";
          start();
        })
        .catch(() => {
          // No WebGL: the page reads the same without the model.
        });
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      sizes.disconnect();
      visibility.disconnect();
      reduced.removeEventListener("change", start);
      scene?.dispose();
    };
  }, [target]);
}

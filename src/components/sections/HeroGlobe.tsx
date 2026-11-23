"use client";

import { useEffect, useRef } from "react";
import type { Globe } from "cobe";
import { Bot, Cloud, Code2, Smartphone, Workflow } from "lucide-react";
import styles from "./HeroGlobe.module.css";

type LatLng = [number, number];

const BENGALURU: LatLng = [12.9716, 77.5946];

const CONNECTIONS: LatLng[] = [
  [51.5072, -0.1276],
  [40.7128, -74.006],
  [25.2048, 55.2708],
  [1.3521, 103.8198],
  [-33.8688, 151.2093],
  [37.7749, -122.4194],
  [52.52, 13.405],
  [35.6762, 139.6503],
  [-1.2921, 36.8219],
];

const TECH_BADGES = [
  { label: "Web", icon: Code2, className: styles.badgeWeb },
  { label: "Cloud", icon: Cloud, className: styles.badgeCloud },
  { label: "AI", icon: Bot, className: styles.badgeAi },
  { label: "Mobile", icon: Smartphone, className: styles.badgeMobile },
  { label: "APIs", icon: Workflow, className: styles.badgeApi },
];

const START_PHI = Math.PI - ((BENGALURU[1] * Math.PI) / 180 - Math.PI / 2) + 0.6;
const AUTO_ROTATE_SPEED = 0.0028;

export default function HeroGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let destroyed = false;
    let frame = 0;
    let visible = true;
    let phi = START_PHI;
    let dragOffset = 0;
    let dragStartX: number | null = null;
    let dragStartOffset = 0;
    let globe: Globe | null = null;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => canvas.offsetWidth;

    const render = () => {
      if (destroyed || !globe) return;
      if (dragStartX === null && !reducedMotion.matches) phi += AUTO_ROTATE_SPEED;
      globe.update({ phi: phi + dragOffset, width: size(), height: size() });
      frame = visible ? requestAnimationFrame(render) : 0;
    };

    const resume = () => {
      if (!frame && visible && globe) frame = requestAnimationFrame(render);
    };

    const onPointerDown = (event: PointerEvent) => {
      dragStartX = event.clientX;
      dragStartOffset = dragOffset;
      canvas.setPointerCapture(event.pointerId);
      canvas.dataset.dragging = "true";
    };
    const onPointerMove = (event: PointerEvent) => {
      if (dragStartX === null) return;
      dragOffset = dragStartOffset + (event.clientX - dragStartX) / 160;
      resume();
    };
    const onPointerUp = (event: PointerEvent) => {
      dragStartX = null;
      if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
      delete canvas.dataset.dragging;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && document.visibilityState === "visible";
      resume();
    });
    observer.observe(canvas);

    const onVisibilityChange = () => {
      visible = document.visibilityState === "visible";
      resume();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    import("cobe").then(({ default: createGlobe }) => {
      if (destroyed) return;
      globe = createGlobe(canvas, {
        devicePixelRatio: pixelRatio,
        width: size(),
        height: size(),
        phi,
        theta: 0.22,
        dark: 1,
        diffuse: 1.2,
        mapSamples: 20000,
        mapBrightness: 7,
        mapBaseBrightness: 0,
        baseColor: [0.78, 0.88, 1],
        markerColor: [1, 1, 1],
        glowColor: [0.55, 0.78, 1],
        markers: [
          { location: BENGALURU, size: 0.09, id: "bengaluru" },
          ...CONNECTIONS.map((location) => ({ location, size: 0.035 })),
        ],
        arcs: CONNECTIONS.map((to) => ({ from: BENGALURU, to })),
        arcColor: [0.88, 0.95, 1],
        arcWidth: 0.6,
        arcHeight: 0.28,
        markerElevation: 0.015,
      });
      canvas.dataset.ready = "true";
      resume();
    });

    return () => {
      destroyed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      globe?.destroy();
    };
  }, []);

  return (
    <div className={styles.scene} aria-hidden="true">
      <span className={styles.glow} />
      <span className={`${styles.orbit} ${styles.orbitOuter}`} />
      <span className={`${styles.orbit} ${styles.orbitInner}`} />

      <div className={styles.globe}>
        <canvas ref={canvasRef} className={styles.canvas} />
        <span className={styles.hqLabel}>
          <span className={styles.hqPulse} />
          Bengaluru
        </span>
      </div>

      {TECH_BADGES.map(({ label, icon: Icon, className }) => (
        <span key={label} className={`${styles.badge} ${className}`}>
          <span className={styles.badgeIcon}>
            <Icon size={15} strokeWidth={1.9} />
          </span>
          {label}
        </span>
      ))}
    </div>
  );
}

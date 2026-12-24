"use client";

import { useEffect, useRef } from "react";

// Seasonal snow over the whole page. To turn it off, remove <Snowfall /> from app/page.jsx.
// The flake colour comes from --snow in app/themes.css, so it shows on light themes too.
const Snowfall = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let flakes = [];
    let width = 0;
    let height = 0;
    let color = "#fff";
    let frame = 0;

    const readColor = () => {
      color = getComputedStyle(document.documentElement).getPropertyValue("--snow").trim() || "#fff";
    };

    const makeFlake = (y) => ({
      x: Math.random() * width,
      y: y ?? Math.random() * height,
      r: 1 + Math.random() * 2.5,
      speed: 0.3 + Math.random() * 0.9,
      drift: Math.random() * Math.PI * 2,
      opacity: 0.4 + Math.random() * 0.5,
    });

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // About one flake per 12,000 px², capped so phones and big screens both stay light.
      const count = Math.min(160, Math.round((width * height) / 12000));
      flakes = Array.from({ length: count }, () => makeFlake());
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      for (const f of flakes) {
        f.drift += 0.01;
        f.y += f.speed;
        f.x += Math.sin(f.drift) * 0.4;
        if (f.y - f.r > height) Object.assign(f, makeFlake(-f.r));
        if (f.x > width + f.r) f.x = -f.r;
        if (f.x < -f.r) f.x = width + f.r;
        ctx.globalAlpha = f.opacity;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    // Pick up the new colour when the theme changes.
    const observer = new MutationObserver(readColor);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    readColor();
    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
};

export default Snowfall;

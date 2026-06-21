import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  life: number;
  color: string;
  wobble: number;
}

const COLORS = ["#e91e8c", "#ff6bae", "#ff91c4", "#ff4f9e", "#ffb3d9", "#c2185b", "#f48fb1"];

export function HeartParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: Particle[] = [];
    const count = 45;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight + window.innerHeight,
        size: Math.random() * 18 + 6,
        speedY: Math.random() * -1.2 - 0.4,
        speedX: Math.random() * 0.6 - 0.3,
        opacity: Math.random() * 0.45 + 0.12,
        life: Math.random() * 200,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        wobble: Math.random() * Math.PI * 2,
      });
    }

    const drawHeart = (x: number, y: number, s: number, opacity: number, color: string) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.beginPath();
      const h = s * 0.28;
      ctx.moveTo(x, y + h);
      ctx.bezierCurveTo(x, y, x - s / 2, y, x - s / 2, y + h);
      ctx.bezierCurveTo(x - s / 2, y + (s + h) / 2, x, y + (s + h) / 1.15, x, y + s);
      ctx.bezierCurveTo(x, y + (s + h) / 1.15, x + s / 2, y + (s + h) / 2, x + s / 2, y + h);
      ctx.bezierCurveTo(x + s / 2, y, x, y, x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let raf: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.life += 0.6;
        p.wobble += 0.03;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.wobble) * 0.3;

        if (p.y < -60) {
          p.y = canvas.height + 30;
          p.x = Math.random() * canvas.width;
          p.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        }
        if (p.x < -40) p.x = canvas.width + 20;
        if (p.x > canvas.width + 40) p.x = -20;

        const pulse = p.opacity + Math.sin(p.life * 0.04) * 0.08;
        drawHeart(p.x, p.y, p.size, Math.max(0.05, pulse), p.color);
      });
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: "multiply", opacity: 0.55 }}
    />
  );
}

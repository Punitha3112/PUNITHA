import { useEffect, useRef } from 'react';

interface StarNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: 'sky' | 'violet';
}

export function StarfieldCanvas({ intensity = 'welcome' }: { intensity?: 'welcome' | 'ambient' }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodeCount = intensity === 'welcome' ? 56 : 30;
    const connectionDistance = intensity === 'welcome' ? 145 : 120;

    const nodes: StarNode[] = Array.from({ length: nodeCount }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (intensity === 'welcome' ? 0.35 : 0.18),
      vy: (Math.random() - 0.5) * (intensity === 'welcome' ? 0.35 : 0.18),
      radius: Math.random() * 1.6 + 0.9,
      alpha: Math.random() * 0.45 + 0.25,
      hue: index % 2 === 0 ? 'sky' : 'violet',
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle radial nebula ambience in deep navy and violet
      const gradTop = ctx.createRadialGradient(
        width * 0.2,
        height * 0.15,
        0,
        width * 0.2,
        height * 0.15,
        width * 0.55
      );
      gradTop.addColorStop(0, 'rgba(56, 189, 248, 0.09)');
      gradTop.addColorStop(1, 'rgba(7, 11, 25, 0)');
      ctx.fillStyle = gradTop;
      ctx.fillRect(0, 0, width, height);

      const gradBottom = ctx.createRadialGradient(
        width * 0.82,
        height * 0.8,
        0,
        width * 0.82,
        height * 0.8,
        width * 0.5
      );
      gradBottom.addColorStop(0, 'rgba(139, 92, 246, 0.12)');
      gradBottom.addColorStop(1, 'rgba(7, 11, 25, 0)');
      ctx.fillStyle = gradBottom;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (!prefersReducedMotion) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.hypot(dx, dy);
          if (dist < connectionDistance) {
            const lineAlpha = (1 - dist / connectionDistance) * (intensity === 'welcome' ? 0.16 : 0.09);
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          node.hue === 'sky'
            ? `rgba(56, 189, 248, ${node.alpha})`
            : `rgba(167, 139, 250, ${node.alpha})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

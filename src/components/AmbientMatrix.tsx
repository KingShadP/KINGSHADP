import { useEffect, useRef } from 'react';

export function AmbientMatrix() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    const particleCount = Math.floor((width * height) / 15000); // Density

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
      });
    }

    let mouseX = -1000;
    let mouseY = -1000;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', onMove);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    let animationFrame: number;
    let time = 0;

    const render = () => {
      time += 0.005;
      ctx.clearRect(0, 0, width, height);

      // Subtle base hue shift over time (cycling around the brand gold)
      const baseHue = 40 + Math.sin(time * 0.5) * 5; 
      const brandGold = `hsl(${baseHue}, 27%, 69%)`;
      const brandGoldTransparent = (alpha: number) => `hsla(${baseHue}, 27%, 69%, ${alpha})`;

      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Mouse proximity for individual particle highlights
        const mdx = p.x - mouseX;
        const mdy = p.y - mouseY;
        const mDistSq = mdx * mdx + mdy * mdy;
        const isNearMouse = mDistSq < 40000;
        
        ctx.fillStyle = isNearMouse 
          ? `hsla(${baseHue + 20}, 50%, 80%, 0.6)` // Brighter/Whiter highlight near mouse
          : brandGoldTransparent(0.4);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect to neighbors
        for (let j = i + 1; j < particleCount; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = dx * dx + dy * dy;

          if (dist < 15000) {
            const alpha = (15000 - dist) / 15000 * 0.15;
            ctx.strokeStyle = brandGoldTransparent(alpha);
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Connect to mouse
        if (isNearMouse) {
          const alpha = (40000 - mDistSq) / 40000 * 0.3;
          // Tactical blue-ish shift for the mouse connection to distinguish it
          ctx.strokeStyle = `hsla(200, 40%, 80%, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.stroke();
        }
      }

      animationFrame = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 mix-blend-screen opacity-40" />;
}

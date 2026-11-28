import { useEffect, useRef } from 'react';

const W = 420;
const H = 420;
const NODE_COLORS = ['#a78bfa', '#2dd4bf', '#fb7185', '#fbbf24'];

/** Animated network-graph orb shown on the right of the hero. */
export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d');
    let t = 0;
    let raf;

    const nodes = Array.from({ length: 65 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 2.5 + 1,
      color: NODE_COLORS[Math.floor(Math.random() * 4)],
      alpha: Math.random() * 0.6 + 0.4,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 207, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(13,19,36,.85)';
      ctx.fill();

      const ringColors = ['rgba(167,139,250,.22)', 'rgba(45,212,191,.16)', 'rgba(251,113,133,.12)'];
      [182, 136, 96].forEach((r, i) => {
        ctx.beginPath();
        ctx.arc(W / 2, H / 2, r, 0, Math.PI * 2);
        ctx.strokeStyle = ringColors[i];
        ctx.lineWidth = 0.8;
        ctx.stroke();
        const ang = t * (0.55 + i * 0.35) * (i % 2 ? 1 : -1);
        ctx.beginPath();
        ctx.arc(W / 2 + Math.cos(ang) * r, H / 2 + Math.sin(ang) * r, 4.5 - i, 0, Math.PI * 2);
        ctx.fillStyle = ['#a78bfa', '#2dd4bf', '#fb7185'][i];
        ctx.fill();
      });

      nodes.forEach((n, i) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 5 || n.x > W - 5) n.vx *= -1;
        if (n.y < 5 || n.y > H - 5) n.vy *= -1;
        if (Math.hypot(n.x - W / 2, n.y - H / 2) > 200) {
          n.vx += (W / 2 - n.x) * 0.001;
          n.vy += (H / 2 - n.y) * 0.001;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 65) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(167,139,250,${(1 - d / 65) * 0.18})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.globalAlpha = n.alpha;
        ctx.fillStyle = n.color;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      ['const dev = {', '  think: "logic",', '  build: "impact"', '};'].forEach((line, i) => {
        ctx.font = 'bold 13px monospace';
        ctx.fillStyle = i === 0 || i === 3 ? 'rgba(45,212,191,.85)' : 'rgba(167,139,250,.85)';
        ctx.textAlign = 'center';
        ctx.fillText(line, W / 2, H / 2 - 28 + i * 22);
      });

      t += 0.016;
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas id="heroCanvas" ref={canvasRef} width={W} height={H} />;
}

import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const tau = 2 * Math.PI;
const radius = 184;

// Sample latitude rings with fewer points near the poles for even spacing.
const points = [];
for (let row = 1; row < 72; row++) {
  const angle = row * Math.PI / 72;
  const count = Math.round(144 * Math.sin(angle));
  for (let column = 0; column < count; column++) {
    const longitude = column * tau / count;
    points.push({
      x: radius * Math.sin(angle) * Math.cos(longitude),
      y: radius * Math.cos(angle),
      z: radius * Math.sin(angle) * Math.sin(longitude),
      bright: (row * 47 + column * 13) % 193 === 0,
    });
  }
}

function drawGlobe(ctx, spin, tilt, time) {
  ctx.clearRect(-300, -260, 600, 520);
  ctx.save();
  ctx.rotate(-0.32);
  const cos = Math.cos(spin);
  const sin = Math.sin(spin);
  const up = Math.cos(tilt);
  const forward = Math.sin(tilt);

  ctx.strokeStyle = '#56f4ec';
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, tau);
  ctx.stroke();
  ctx.lineWidth = 0.7;
  ctx.strokeStyle = '#50edda99';
  for (let i = 0; i < 12; i++) {
    const angle = spin + i * Math.PI / 12;
    ctx.save();
    // Project a vertical great circle through the tilted rotation axis.
    ctx.transform(Math.cos(angle), -Math.sin(angle) * forward, 0, up, 0, 0);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, tau);
    ctx.stroke();
    ctx.restore();
  }
  for (let i = 1; i < 12; i++) {
    const angle = i * Math.PI / 12;
    const r = radius * Math.sin(angle);
    ctx.beginPath();
    ctx.ellipse(0, radius * Math.cos(angle) * up, r, r * Math.abs(forward), 0, 0, tau);
    ctx.stroke();
  }

  ctx.fillStyle = '#82ffbd';
  for (const point of points) {
    const x = point.x * cos - point.z * sin;
    const z = point.x * sin + point.z * cos;
    const y = point.y * up - z * forward;
    const depth = (point.y * forward + z * up) / radius;
    if (depth < 0) continue;
    ctx.globalAlpha = 0.35 + depth * 0.6;
    if (point.bright) {
      drawLight(ctx, x, y);
    } else {
      ctx.fillRect(x - 2, y - 2, 4, 4);
    }
  }
  ctx.restore();

  for (const angle of [-0.45, 0.52]) {
    ctx.save();
    ctx.rotate(angle + tilt * 0.16);
    ctx.strokeStyle = '#64e6dc';
    ctx.beginPath();
    ctx.ellipse(0, 0, 272, 86, 0, 0, tau);
    ctx.stroke();
    const phase = time * angle + spin + angle * 5;
    drawLight(ctx, 272 * Math.cos(phase), 86 * Math.sin(phase));
    ctx.restore();
  }
}

function drawLight(ctx, x, y) {
  ctx.save();
  ctx.shadowBlur = 12;
  ctx.shadowColor = '#4cffb0';
  ctx.fillStyle = '#e3faff';
  ctx.beginPath();
  ctx.arc(x, y, 3, 0, tau);
  ctx.fill();
  ctx.restore();
}

export default function TechGlobe({ panel }) {
  const canvas = useRef(null);
  const visible = useInView(canvas);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const element = canvas.current;
    const area = panel.current;
    const ctx = element.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(2, 0, 0, 2, 600, 520);
    if (reducedMotion) {
      drawGlobe(ctx, 0, 0.3, 0);
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame;
    let last = performance.now();
    let time = 0;
    function animate(now) {
      frame = requestAnimationFrame(animate);
      if (now - last < 1000 / 45) return;
      time += Math.min(now - last, 50) / 1000;
      last = now;
      x += (targetX - x) * 0.13;
      y += (targetY - y) * 0.13;
      drawGlobe(ctx, time * 0.1 + x, 0.3 - y, time);
    }
    function move(event) {
      const bounds = area.getBoundingClientRect();
      targetX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
      targetY = (event.clientY - bounds.top) / bounds.height - 0.5;
    }
    function reset() {
      targetX = targetY = 0;
    }
    frame = requestAnimationFrame(animate);
    area.addEventListener('pointermove', move);
    area.addEventListener('pointerleave', reset);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerleave', reset);
    };
  }, [visible, reducedMotion, panel]);

  return (
    <canvas
      ref={canvas}
      width="1200"
      height="1040"
      aria-hidden="true"
      className="pointer-events-none w-[34%] shrink-0"
    />
  );
}

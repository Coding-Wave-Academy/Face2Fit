import { useEffect, useRef } from 'react';

/**
 * Animated mesh gradient background using Canvas.
 * Creates a fluid, organic color-shifting gradient.
 */
export default function MeshGradient({ className = '', intensity = 'normal' }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width, height;
    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Gradient blobs
    const blobs = [
      { x: 0.2, y: 0.3, r: 0.5, color: [13, 115, 119], speed: 0.0003, phase: 0 },
      { x: 0.8, y: 0.2, r: 0.45, color: [106, 5, 114], speed: 0.0004, phase: 1.5 },
      { x: 0.5, y: 0.7, r: 0.55, color: [15, 139, 144], speed: 0.00035, phase: 3 },
      { x: 0.3, y: 0.8, r: 0.4, color: [13, 27, 42], speed: 0.00025, phase: 4.5 },
      { x: 0.7, y: 0.5, r: 0.35, color: [17, 163, 168], speed: 0.00045, phase: 2 },
    ];

    const alphaBase = intensity === 'subtle' ? 0.06 : intensity === 'strong' ? 0.18 : 0.12;

    function animate(time) {
      ctx.fillStyle = '#0A0A0A';
      ctx.fillRect(0, 0, width, height);

      for (const blob of blobs) {
        const bx = (blob.x + Math.sin(time * blob.speed + blob.phase) * 0.15) * width;
        const by = (blob.y + Math.cos(time * blob.speed * 0.7 + blob.phase) * 0.12) * height;
        const br = blob.r * Math.min(width, height);

        const gradient = ctx.createRadialGradient(bx, by, 0, bx, by, br);
        gradient.addColorStop(0, `rgba(${blob.color[0]}, ${blob.color[1]}, ${blob.color[2]}, ${alphaBase * 1.5})`);
        gradient.addColorStop(0.4, `rgba(${blob.color[0]}, ${blob.color[1]}, ${blob.color[2]}, ${alphaBase})`);
        gradient.addColorStop(1, `rgba(${blob.color[0]}, ${blob.color[1]}, ${blob.color[2]}, 0)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
      }

      // Noise grain overlay
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 16) {
        const noise = (Math.random() - 0.5) * 8;
        data[i] += noise;
        data[i + 1] += noise;
        data[i + 2] += noise;
      }
      ctx.putImageData(imageData, 0, 0);

      animRef.current = requestAnimationFrame(animate);
    }

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={`mesh-gradient ${className}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        width: '100%',
        height: '100%',
      }}
    />
  );
}

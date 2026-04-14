'use client';

import { useEffect, useRef } from 'react';

/**
 * Fluid Cursor Effect
 * Creates a beautiful teal-colored fluid trail that follows the mouse cursor,
 * replicating the fluid canvas effect from automatezai.com
 */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  color: string;
}

export default function FluidCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: Particle[] = [];
    const MAX_PARTICLES = 300;
    let mouseX = width / 2;
    let mouseY = height / 2;
    let prevMouseX = mouseX;
    let prevMouseY = mouseY;
    let isMouseMoving = false;
    let mouseTimer: ReturnType<typeof setTimeout>;

    // Teal color palette
    const colors = [
      'rgba(13, 148, 136, ',   // teal-600
      'rgba(20, 184, 166, ',   // teal-500
      'rgba(45, 212, 191, ',   // teal-400
      'rgba(94, 234, 212, ',   // teal-300
      'rgba(15, 118, 110, ',   // teal-700
      'rgba(153, 246, 228, ',  // teal-200
    ];

    // Auto-ambient particles
    let time = 0;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width;
      canvas!.height = height;
    }
    window.addEventListener('resize', resize);

    function onMouseMove(e: MouseEvent) {
      prevMouseX = mouseX;
      prevMouseY = mouseY;
      mouseX = e.clientX;
      mouseY = e.clientY;
      isMouseMoving = true;

      clearTimeout(mouseTimer);
      mouseTimer = setTimeout(() => {
        isMouseMoving = false;
      }, 100);

      // Spawn particles based on mouse speed
      const dx = mouseX - prevMouseX;
      const dy = mouseY - prevMouseY;
      const speed = Math.sqrt(dx * dx + dy * dy);
      const count = Math.min(Math.floor(speed * 0.3), 8);

      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) break;
        const t = i / count;
        const x = prevMouseX + dx * t + (Math.random() - 0.5) * 30;
        const y = prevMouseY + dy * t + (Math.random() - 0.5) * 30;
        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.5;
        const vel = speed * 0.05 + Math.random() * 2;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * vel,
          vy: Math.sin(angle) * vel,
          life: 0,
          maxLife: 60 + Math.random() * 80,
          radius: 2 + Math.random() * 4 + speed * 0.05,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      // Large central particle
      if (speed > 5 && particles.length < MAX_PARTICLES) {
        particles.push({
          x: mouseX + (Math.random() - 0.5) * 10,
          y: mouseY + (Math.random() - 0.5) * 10,
          vx: dx * 0.01 + (Math.random() - 0.5) * 0.5,
          vy: dy * 0.01 + (Math.random() - 0.5) * 0.5,
          life: 0,
          maxLife: 80 + Math.random() * 60,
          radius: 5 + Math.random() * 8 + speed * 0.08,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    }

    function onTouchMove(e: TouchEvent) {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        onMouseMove({ clientX: touch.clientX, clientY: touch.clientY } as MouseEvent);
      }
    }

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('touchmove', onTouchMove, { passive: true });

    // Create ambient blobs that float around
    const blobs: { x: number; y: number; radius: number; vx: number; vy: number; color: string; phase: number }[] = [];
    for (let i = 0; i < 5; i++) {
      blobs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 80 + Math.random() * 150,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        phase: Math.random() * Math.PI * 2,
      });
    }

    function animate() {
      time++;
      ctx!.clearRect(0, 0, width, height);

      // Draw ambient blobs
      for (const blob of blobs) {
        blob.x += blob.vx + Math.sin(time * 0.005 + blob.phase) * 0.2;
        blob.y += blob.vy + Math.cos(time * 0.004 + blob.phase) * 0.2;

        // Wrap around
        if (blob.x < -blob.radius) blob.x = width + blob.radius;
        if (blob.x > width + blob.radius) blob.x = -blob.radius;
        if (blob.y < -blob.radius) blob.y = height + blob.radius;
        if (blob.y > height + blob.radius) blob.y = -blob.radius;

        // Attract towards mouse slightly
        const dx = mouseX - blob.x;
        const dy = mouseY - blob.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 500) {
          blob.vx += dx * 0.00001;
          blob.vy += dy * 0.00001;
        }
        // Damping
        blob.vx *= 0.999;
        blob.vy *= 0.999;

        const gradient = ctx!.createRadialGradient(
          blob.x, blob.y, 0,
          blob.x, blob.y, blob.radius
        );
        gradient.addColorStop(0, blob.color + '0.04)');
        gradient.addColorStop(0.5, blob.color + '0.02)');
        gradient.addColorStop(1, blob.color + '0)');

        ctx!.beginPath();
        ctx!.fillStyle = gradient;
        ctx!.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98;
        p.vy *= 0.98;

        // Slight gravity / drift
        p.vy += 0.01;

        const lifeRatio = 1 - p.life / p.maxLife;

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = lifeRatio * 0.6;
        const r = p.radius * (0.5 + lifeRatio * 0.5);

        // Draw glow
        const gradient = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
        gradient.addColorStop(0, p.color + (alpha * 0.8) + ')');
        gradient.addColorStop(0.4, p.color + (alpha * 0.3) + ')');
        gradient.addColorStop(1, p.color + '0)');

        ctx!.beginPath();
        ctx!.fillStyle = gradient;
        ctx!.arc(p.x, p.y, r * 3, 0, Math.PI * 2);
        ctx!.fill();

        // Draw core
        ctx!.beginPath();
        ctx!.fillStyle = p.color + alpha + ')';
        ctx!.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Draw mouse glow (always visible)
      const mouseGlowRadius = isMouseMoving ? 60 : 40;
      const mouseGlowAlpha = isMouseMoving ? 0.15 : 0.08;
      const mouseGradient = ctx!.createRadialGradient(
        mouseX, mouseY, 0,
        mouseX, mouseY, mouseGlowRadius
      );
      mouseGradient.addColorStop(0, `rgba(20, 184, 166, ${mouseGlowAlpha})`);
      mouseGradient.addColorStop(0.5, `rgba(13, 148, 136, ${mouseGlowAlpha * 0.4})`);
      mouseGradient.addColorStop(1, 'rgba(13, 148, 136, 0)');

      ctx!.beginPath();
      ctx!.fillStyle = mouseGradient;
      ctx!.arc(mouseX, mouseY, mouseGlowRadius, 0, Math.PI * 2);
      ctx!.fill();

      requestAnimationFrame(animate);
    }

    animate();

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', resize);
      clearTimeout(mouseTimer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 z-50 pointer-events-none w-screen h-screen"
    />
  );
}

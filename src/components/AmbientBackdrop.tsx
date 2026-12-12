import { useEffect, useRef } from 'react';
import {
  createAmbientNodes,
  computeGridOffset,
  dampScrollVelocity,
  wrapCoordinate,
  type AmbientNode,
  type SignalPulse,
} from '../utils/ambientMath';

export function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const auroraLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let nodes: AmbientNode[] = [];
    let pulses: SignalPulse[] = [];
    let lastTs = performance.now();
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    // Smoothly interpolated pointer coordinates (offscreen until pointer moves)
    const pointerTarget = { x: -9999, y: -9999, active: false };
    const pointerSmooth = { x: width * 0.5, y: height * 0.35, alpha: 0 };

    const initScene = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = createAmbientNodes(width, height);
      pulses = [];
    };

    const spawnPulse = (maxDistSq: number) => {
      if (nodes.length < 4 || pulses.length >= 9) return;
      for (let attempt = 0; attempt < 8; attempt++) {
        const fromIdx = Math.floor(Math.random() * nodes.length);
        const a = nodes[fromIdx];
        for (let j = 0; j < nodes.length; j++) {
          if (j === fromIdx) continue;
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq > 1600 && dSq < maxDistSq) {
            pulses.push({
              fromIdx,
              toIdx: j,
              progress: 0,
              speed: 0.55 + Math.random() * 0.55,
              accent: a.accent,
            });
            return;
          }
        }
      }
    };

    const drawFrame = (ts: number, animate: boolean) => {
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;

      const currentScrollY = window.scrollY;
      const deltaScrollY = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      scrollVelocity = animate
        ? dampScrollVelocity(scrollVelocity, deltaScrollY, dt)
        : 0;

      // Subtle GPU-composited parallax drift on the aurora mesh layer
      if (auroraLayerRef.current && animate) {
        const docHeight = Math.max(
          1,
          document.documentElement.scrollHeight - height
        );
        const scrollRatio = Math.min(1, Math.max(0, currentScrollY / docHeight));
        const shiftY = -scrollRatio * 90;
        auroraLayerRef.current.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
      }

      // Smooth pointer aura follow
      const targetAlpha = pointerTarget.active ? 1 : 0;
      pointerSmooth.alpha += (targetAlpha - pointerSmooth.alpha) * Math.min(1, dt * 6);
      if (pointerTarget.active) {
        pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * Math.min(1, dt * 8);
        pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * Math.min(1, dt * 8);
      }

      ctx.clearRect(0, 0, width, height);

      const isCompact = width < 768;
      const gridSize = isCompact ? 64 : 76;
      const linkDist = isCompact ? 132 : 184;
      const linkDistSq = linkDist * linkDist;

      // 1. Parallax architectural coordinate grid
      const gridOffsetY = computeGridOffset(currentScrollY, gridSize, 0.16);
      const gridOffsetX = animate ? ((ts * 0.004) % gridSize) : 0;

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.036)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = -gridSize + gridOffsetX; x <= width + gridSize; x += gridSize) {
        const px = Math.round(x) + 0.5;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
      }
      for (let y = -gridSize + gridOffsetY; y <= height + gridSize; y += gridSize) {
        const py = Math.round(y) + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
      }
      ctx.stroke();

      // Delicate glowing grid intersections near cursor (desktop)
      if (!isCompact && pointerSmooth.alpha > 0.02) {
        const glowRadius = 240;
        const startX =
          Math.floor((pointerSmooth.x - glowRadius - gridOffsetX) / gridSize) *
            gridSize +
          gridOffsetX;
        const startY =
          Math.floor((pointerSmooth.y - glowRadius - gridOffsetY) / gridSize) *
            gridSize +
          gridOffsetY;

        for (let x = startX; x <= pointerSmooth.x + glowRadius; x += gridSize) {
          for (let y = startY; y <= pointerSmooth.y + glowRadius; y += gridSize) {
            const dx = x - pointerSmooth.x;
            const dy = y - pointerSmooth.y;
            const d = Math.hypot(dx, dy);
            if (d < glowRadius) {
              const strength = (1 - d / glowRadius) * 0.34 * pointerSmooth.alpha;
              ctx.strokeStyle = `rgba(16, 185, 129, ${strength.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(x - 3.5, y);
              ctx.lineTo(x + 3.5, y);
              ctx.moveTo(x, y - 3.5);
              ctx.lineTo(x, y + 3.5);
              ctx.stroke();
            }
          }
        }
      }

      // 2. Soft interactive pointer light aura
      if (!isCompact && pointerSmooth.alpha > 0.02) {
        const radial = ctx.createRadialGradient(
          pointerSmooth.x,
          pointerSmooth.y,
          0,
          pointerSmooth.x,
          pointerSmooth.y,
          280
        );
        radial.addColorStop(0, `rgba(16, 185, 129, ${(0.075 * pointerSmooth.alpha).toFixed(3)})`);
        radial.addColorStop(0.5, `rgba(6, 182, 212, ${(0.032 * pointerSmooth.alpha).toFixed(3)})`);
        radial.addColorStop(1, 'rgba(4, 8, 18, 0)');
        ctx.fillStyle = radial;
        ctx.fillRect(
          pointerSmooth.x - 280,
          pointerSmooth.y - 280,
          560,
          560
        );
      }

      // 3. Advance nodes with smooth velocity + gentle scroll parallax impulse
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (animate) {
          n.x = wrapCoordinate(n.x + n.vx * dt, width, 28);
          n.y = wrapCoordinate(
            n.y + (n.vy - scrollVelocity * 9.5 * n.depth) * dt,
            height,
            28
          );

          // Subtle magnetic drift near cursor
          if (!isCompact && pointerSmooth.alpha > 0.05) {
            const dx = pointerSmooth.x - n.x;
            const dy = pointerSmooth.y - n.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 400 && distSq < 210 * 210) {
              const force = (1 - Math.sqrt(distSq) / 210) * 6.5 * dt;
              n.x += (dx / Math.sqrt(distSq)) * force;
              n.y += (dy / Math.sqrt(distSq)) * force;
            }
          }
        }
      }

      // 4. Draw luminous neural connections
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const closeness = 1 - Math.sqrt(dSq) / linkDist;
            const depthBoost = (a.depth + b.depth) * 0.5;
            const alpha = closeness * 0.19 * depthBoost;
            ctx.strokeStyle =
              a.accent === 'emerald'
                ? `rgba(16, 185, 129, ${alpha.toFixed(3)})`
                : `rgba(6, 182, 212, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 5. Traveling signal pulses along live edges
      if (animate) {
        if (Math.random() < dt * 2.2) {
          spawnPulse(linkDistSq);
        }
        for (let i = pulses.length - 1; i >= 0; i--) {
          const pulse = pulses[i];
          pulse.progress += pulse.speed * dt;
          const from = nodes[pulse.fromIdx];
          const to = nodes[pulse.toIdx];
          if (!from || !to || pulse.progress >= 1) {
            pulses.splice(i, 1);
            continue;
          }
          const dx = to.x - from.x;
          const dy = to.y - from.y;
          if (dx * dx + dy * dy > linkDistSq * 1.45) {
            pulses.splice(i, 1);
            continue;
          }

          const px = from.x + dx * pulse.progress;
          const py = from.y + dy * pulse.progress;
          const fade = Math.sin(pulse.progress * Math.PI);

          const halo = ctx.createRadialGradient(px, py, 0, px, py, 10);
          halo.addColorStop(
            0,
            pulse.accent === 'emerald'
              ? `rgba(52, 211, 153, ${(0.85 * fade).toFixed(3)})`
              : `rgba(34, 211, 238, ${(0.85 * fade).toFixed(3)})`
          );
          halo.addColorStop(1, 'rgba(4, 8, 18, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, 10, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(240, 253, 250, ${(0.9 * fade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 6. Draw softly breathing multi-depth nodes
      const timeSec = ts * 0.0014;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const breathe = animate ? 0.78 + 0.22 * Math.sin(timeSec + n.phase) : 0.9;
        const glowAlpha = (0.14 * n.depth * breathe).toFixed(3);
        const coreAlpha = (0.68 * n.depth * breathe).toFixed(3);

        ctx.fillStyle =
          n.accent === 'emerald'
            ? `rgba(16, 185, 129, ${glowAlpha})`
            : `rgba(6, 182, 212, ${glowAlpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * 3.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle =
          n.accent === 'emerald'
            ? `rgba(52, 211, 153, ${coreAlpha})`
            : `rgba(34, 211, 238, ${coreAlpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    initScene();
    drawFrame(performance.now(), false);

    const loop = (ts: number) => {
      rafId = window.requestAnimationFrame(loop);
      if (document.hidden) {
        lastTs = ts;
        return;
      }
      drawFrame(ts, true);
    };

    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(loop);
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerTarget.x = e.clientX;
      pointerTarget.y = e.clientY;
      pointerTarget.active = true;
    };

    const handlePointerLeave = () => {
      pointerTarget.active = false;
    };

    const handleVisibility = () => {
      if (!document.hidden) {
        lastTs = performance.now();
      }
    };

    window.addEventListener('resize', initScene, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('resize', initScene);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#040812]"
    >
      {/* Layer 1: Slow GPU-composited drifting aurora light fields */}
      <div
        ref={auroraLayerRef}
        className="absolute -inset-x-24 -top-24 -bottom-48 will-change-transform"
      >
        <div className="ambient-orb ambient-orb-emerald" />
        <div className="ambient-orb ambient-orb-cyan" />
        <div className="ambient-orb ambient-orb-teal" />
      </div>

      {/* Layer 2: Subtle diagonal energy sweep */}
      <div className="ambient-beam" />

      {/* Layer 3: Full-viewport interactive parallax neural & signal pulse field */}
      <canvas
        ref={canvasRef}
        data-testid="ambient-backdrop-canvas"
        className="absolute inset-0 h-full w-full"
      />

      {/* Layer 4: Subtle obsidian vignette for rock-solid text contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 75% at 50% 35%, transparent 35%, rgba(4, 8, 18, 0.56) 100%)',
        }}
      />
    </div>
  );
}

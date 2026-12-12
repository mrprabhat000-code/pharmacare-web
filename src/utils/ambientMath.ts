export interface AmbientNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number; // 0.45 (far) to 1.0 (near)
  accent: 'emerald' | 'cyan';
  phase: number;
}

export interface SignalPulse {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  accent: 'emerald' | 'cyan';
}

/**
 * Deterministic seeded node generator for the full-viewport ambient canvas.
 * Scales node count smoothly with viewport area while staying lightweight on mobile.
 */
export function createAmbientNodes(width: number, height: number): AmbientNode[] {
  const safeW = Math.max(320, width);
  const safeH = Math.max(320, height);
  const area = safeW * safeH;
  const count = Math.min(54, Math.max(22, Math.round(area / 28000)));

  return Array.from({ length: count }, (_, idx) => {
    // Golden-ratio quasi-random sequence for even spatial distribution
    const gx = (idx * 0.61803398875) % 1;
    const gy = ((idx * 0.38196601125) + (idx % 7) * 0.13) % 1;
    const depth = 0.48 + ((idx * 17) % 10) * 0.055; // 0.48 .. 0.975
    const angle = ((idx * 137.508) * Math.PI) / 180;
    const baseSpeed = (8 + (idx % 5) * 2.6) * depth;

    return {
      x: gx * safeW,
      y: gy * safeH,
      vx: Math.cos(angle) * baseSpeed,
      vy: Math.sin(angle) * baseSpeed,
      radius: depth > 0.78 ? 2.15 : depth > 0.62 ? 1.55 : 1.1,
      depth,
      accent: idx % 2 === 0 ? 'emerald' : 'cyan',
      phase: (idx * 0.9) % (Math.PI * 2),
    };
  });
}

/**
 * Computes a seamlessly wrapped parallax offset in [0, gridSize) for background grid drift.
 */
export function computeGridOffset(
  scrollY: number,
  gridSize: number,
  parallaxFactor = 0.18
): number {
  if (gridSize <= 0) return 0;
  const raw = -(scrollY * parallaxFactor);
  return ((raw % gridSize) + gridSize) % gridSize;
}

/**
 * Integrates scroll delta into a smoothly damped velocity impulse for parallax particles.
 */
export function dampScrollVelocity(
  currentVelocity: number,
  deltaScrollY: number,
  dtSeconds: number
): number {
  const safeDt = Math.max(0.001, Math.min(0.05, dtSeconds));
  const impulse = Math.max(-24, Math.min(24, deltaScrollY * 0.35));
  const combined = Math.max(-28, Math.min(28, currentVelocity + impulse));
  const decay = Math.exp(-6.5 * safeDt);
  const next = combined * decay;
  return Math.abs(next) < 0.02 ? 0 : next;
}

/**
 * Toroidal coordinate wrap with soft margin so particles enter/exit edges gracefully.
 */
export function wrapCoordinate(value: number, max: number, margin = 24): number {
  if (value < -margin) return max + margin;
  if (value > max + margin) return -margin;
  return value;
}

/**
 * Clamps document scroll progress strictly within [0, 1].
 */
export function clampScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  viewportHeight: number
): number {
  const maxScroll = Math.max(1, scrollHeight - viewportHeight);
  return Math.min(1, Math.max(0, scrollTop / maxScroll));
}

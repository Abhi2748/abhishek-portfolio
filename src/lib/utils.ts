export function hexToGlow(hex: string, alpha = 0.18): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

export const ACCENT = "#4d9fff";

export function shellRadius(shellIndex: number) {
  return 1.15 + shellIndex * 0.82;
}

export function atomScale(shells: readonly number[]) {
  const outerRadius = shellRadius(shells.length - 1) + 0.65;
  return Math.min(1, 3.75 / outerRadius);
}

export function particleRadius(totalParticles: number) {
  if (totalParticles <= 2) return 0.2;
  if (totalParticles <= 12) return 0.18;
  return 0.16;
}

export function generateNucleusPositions(count: number): Array<[number, number, number]> {
  if (count === 0) return [];

  const positions: Array<[number, number, number]> = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const cloudRadius = Math.min(0.42, 0.12 + Math.cbrt(count) * 0.13);

  for (let index = 0; index < count; index += 1) {
    const y = count === 1 ? 0 : 1 - (index / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * index;
    positions.push([
      Math.cos(theta) * radiusAtY * cloudRadius,
      y * cloudRadius,
      Math.sin(theta) * radiusAtY * cloudRadius
    ]);
  }

  return positions;
}

export function seededNoise(index: number, seed: number) {
  const value = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

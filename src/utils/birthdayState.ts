export type EnvelopePhase = 'sealed' | 'opening' | 'opened';

export interface FanTransform {
  translateX: number;
  translateY: number;
  rotate: number;
  scale: number;
  zIndex: number;
}

export interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  vRot: number;
  width: number;
  height: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

export function nextEnvelopePhase(
  current: EnvelopePhase,
  action: 'open' | 'complete-open' | 'reset',
): EnvelopePhase {
  if (action === 'reset') {
    return 'sealed';
  }
  if (action === 'open' && current === 'sealed') {
    return 'opening';
  }
  if (action === 'complete-open' && current === 'opening') {
    return 'opened';
  }
  return current;
}

export function wrapIndex(index: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  return ((index % length) + length) % length;
}

export function computeFanTransform(
  cardIndex: number,
  totalCards: number,
  spread: 'sealed' | 'opening' | 'opened',
): FanTransform {
  if (totalCards <= 0) {
    return { translateX: 0, translateY: 0, rotate: 0, scale: 1, zIndex: 1 };
  }
  const center = (totalCards - 1) / 2;
  const offset = cardIndex - center;

  if (spread === 'sealed') {
    return {
      translateX: offset * 3,
      translateY: 16,
      rotate: offset * 1.5,
      scale: 0.72,
      zIndex: 10 + cardIndex,
    };
  }

  if (spread === 'opening') {
    return {
      translateX: offset * 56,
      translateY: -108 - Math.max(0, 2 - Math.abs(offset)) * 22,
      rotate: offset * 9,
      scale: 0.92,
      zIndex: 20 + cardIndex,
    };
  }

  // Fully fanned highlight showcase
  return {
    translateX: offset * 96,
    translateY: Math.abs(offset) * 14,
    rotate: offset * 6.5,
    scale: 1,
    zIndex: 20 - Math.abs(Math.round(offset)),
  };
}

export function hasUniquePhotoSources(sources: string[]): boolean {
  const seen = new Set<string>();
  for (const src of sources) {
    if (seen.has(src)) {
      return false;
    }
    seen.add(src);
  }
  return true;
}

export function stepConfettiPiece(piece: ConfettiPiece, dt: number): ConfettiPiece {
  const gravity = 320;
  const drag = Math.pow(0.96, dt * 60);
  const nextLife = piece.life + dt;
  const lifeRatio = Math.min(1, Math.max(0, nextLife / piece.maxLife));

  return {
    ...piece,
    x: piece.x + piece.vx * dt,
    y: piece.y + piece.vy * dt,
    vx: piece.vx * drag,
    vy: piece.vy * drag + gravity * dt,
    rotation: piece.rotation + piece.vRot * dt,
    life: nextLife,
    alpha: lifeRatio > 0.72 ? Math.max(0, 1 - (lifeRatio - 0.72) / 0.28) : 1,
  };
}

export function parseAutostart(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

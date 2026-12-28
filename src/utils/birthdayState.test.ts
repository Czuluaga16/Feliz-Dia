import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeFanTransform,
  hasUniquePhotoSources,
  nextEnvelopePhase,
  parseAutostart,
  stepConfettiPiece,
  wrapIndex,
} from './birthdayState';
import { BIRTHDAY_MEMORIES } from '../data/memories';

test('envelope phase transitions follow sealed -> opening -> opened -> sealed', () => {
  assert.equal(nextEnvelopePhase('sealed', 'open'), 'opening');
  assert.equal(nextEnvelopePhase('opening', 'open'), 'opening');
  assert.equal(nextEnvelopePhase('opening', 'complete-open'), 'opened');
  assert.equal(nextEnvelopePhase('sealed', 'complete-open'), 'sealed');
  assert.equal(nextEnvelopePhase('opened', 'reset'), 'sealed');
});

test('wrapIndex cycles forward and backward across gallery length', () => {
  assert.equal(wrapIndex(0, 8), 0);
  assert.equal(wrapIndex(-1, 8), 7);
  assert.equal(wrapIndex(8, 8), 0);
  assert.equal(wrapIndex(9, 8), 1);
  assert.equal(wrapIndex(3, 0), 0);
});

test('computeFanTransform spreads cards symmetrically outward on open', () => {
  const leftSealed = computeFanTransform(0, 5, 'sealed');
  const rightSealed = computeFanTransform(4, 5, 'sealed');
  assert.ok(Math.abs(leftSealed.translateX) < 10);
  assert.ok(Math.abs(rightSealed.translateX) < 10);

  const leftOpen = computeFanTransform(0, 5, 'opening');
  const centerOpen = computeFanTransform(2, 5, 'opening');
  const rightOpen = computeFanTransform(4, 5, 'opening');
  assert.ok(leftOpen.translateX < centerOpen.translateX);
  assert.ok(centerOpen.translateX < rightOpen.translateX);
  assert.ok(centerOpen.translateY < leftOpen.translateY);
});

test('all birthday memory photos have unique sources and non-empty captions', () => {
  assert.equal(BIRTHDAY_MEMORIES.length, 8);
  assert.equal(hasUniquePhotoSources(BIRTHDAY_MEMORIES.map((m) => m.src)), true);
  for (const memory of BIRTHDAY_MEMORIES) {
    assert.ok(
      memory.src.startsWith('/assets/aistudio/') || memory.src.startsWith('/src/assets/images/'),
    );
    assert.ok(memory.title.trim().length > 0);
    assert.ok(memory.caption.trim().length > 0);
  }
});

test('stepConfettiPiece applies velocity, gravity, and fade-out near end of life', () => {
  const initial = {
    x: 100,
    y: 100,
    vx: 60,
    vy: -120,
    rotation: 0,
    vRot: 2,
    width: 10,
    height: 6,
    color: '#B83B5E',
    alpha: 1,
    life: 0,
    maxLife: 2,
  };
  const next = stepConfettiPiece(initial, 0.1);
  assert.ok(next.x > initial.x);
  assert.ok(next.y < initial.y);
  assert.ok(next.vy > initial.vy);
  assert.equal(next.alpha, 1);

  const late = stepConfettiPiece({ ...initial, life: 1.8 }, 0.1);
  assert.ok(late.alpha < 1 && late.alpha > 0);
});

test('parseAutostart handles ?autostart=1 accurately', () => {
  assert.equal(parseAutostart('?autostart=1'), true);
  assert.equal(parseAutostart('?autostart=0'), false);
  assert.equal(parseAutostart(''), false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createAmbientNodes,
  computeGridOffset,
  dampScrollVelocity,
  wrapCoordinate,
  clampScrollProgress,
} from './ambientMath';

test('createAmbientNodes scales node count cleanly across mobile and desktop viewports', () => {
  const mobileNodes = createAmbientNodes(390, 844);
  const desktopNodes = createAmbientNodes(1440, 900);

  assert.ok(mobileNodes.length >= 22 && mobileNodes.length <= 30);
  assert.ok(desktopNodes.length >= 40 && desktopNodes.length <= 54);

  for (const node of desktopNodes) {
    assert.ok(node.x >= 0 && node.x <= 1440);
    assert.ok(node.y >= 0 && node.y <= 900);
    assert.ok(node.depth >= 0.45 && node.depth <= 1.0);
    assert.ok(node.radius > 0.8 && node.radius <= 2.5);
  }
});

test('computeGridOffset wraps parallax offsets smoothly within [0, gridSize)', () => {
  const gridSize = 72;
  const o0 = computeGridOffset(0, gridSize, 0.2);
  const o1 = computeGridOffset(500, gridSize, 0.2);
  const oNeg = computeGridOffset(-120, gridSize, 0.2);

  assert.equal(o0, 0);
  assert.ok(o1 >= 0 && o1 < gridSize);
  assert.ok(oNeg >= 0 && oNeg < gridSize);
});

test('dampScrollVelocity clamps extreme scroll deltas and decays cleanly to zero', () => {
  const boosted = dampScrollVelocity(0, 400, 0.016);
  assert.ok(boosted > 0 && boosted <= 28);

  let vel = boosted;
  for (let i = 0; i < 80; i++) {
    vel = dampScrollVelocity(vel, 0, 0.016);
  }
  assert.equal(vel, 0);
});

test('wrapCoordinate wraps particles seamlessly across edges', () => {
  assert.equal(wrapCoordinate(-30, 1000, 24), 1024);
  assert.equal(wrapCoordinate(1030, 1000, 24), -24);
  assert.equal(wrapCoordinate(450, 1000, 24), 450);
});

test('clampScrollProgress always returns values in [0, 1]', () => {
  assert.equal(clampScrollProgress(-50, 4000, 900), 0);
  assert.equal(clampScrollProgress(1550, 4000, 900), 0.5);
  assert.equal(clampScrollProgress(5000, 4000, 900), 1);
  assert.equal(clampScrollProgress(0, 900, 900), 0);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { getActiveSectionId, shouldShowBackToTop } from './sectionScrollSpy';

test('getActiveSectionId returns null at very top before first section crosses offset', () => {
  const sections = [
    { id: 'trust-facts', top: 760 },
    { id: 'screenshots', top: 1850 },
    { id: 'features', top: 3200 },
  ];

  assert.equal(getActiveSectionId(sections, 0, 140), null);
  assert.equal(getActiveSectionId(sections, 500, 140), null);
});

test('getActiveSectionId tracks active section accurately regardless of input order', () => {
  const unsorted = [
    { id: 'faq', top: 5200 },
    { id: 'trust-facts', top: 760 },
    { id: 'support', top: 4300 },
    { id: 'screenshots', top: 1850 },
  ];

  assert.equal(getActiveSectionId(unsorted, 650, 140), 'trust-facts');
  assert.equal(getActiveSectionId(unsorted, 1750, 140), 'screenshots');
  assert.equal(getActiveSectionId(unsorted, 4200, 140), 'support');
  assert.equal(getActiveSectionId(unsorted, 5500, 140), 'faq');
});

test('getActiveSectionId handles empty sections safely', () => {
  assert.equal(getActiveSectionId([], 1200), null);
});

test('shouldShowBackToTop respects scroll threshold and non-finite inputs', () => {
  assert.equal(shouldShowBackToTop(0), false);
  assert.equal(shouldShowBackToTop(559), false);
  assert.equal(shouldShowBackToTop(560), true);
  assert.equal(shouldShowBackToTop(1400), true);
  assert.equal(shouldShowBackToTop(Number.NaN), false);
});

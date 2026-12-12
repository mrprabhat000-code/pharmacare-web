import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_LANGUAGE,
  TRANSLATIONS,
  normalizeLanguage,
} from './translations';
import { APP_SCREENSHOTS, BENTO_FEATURES } from '../data/siteContent';

test('normalizeLanguage maps valid values and falls back safely to English', () => {
  assert.equal(normalizeLanguage('hi'), 'hi');
  assert.equal(normalizeLanguage('HI-IN'), 'hi');
  assert.equal(normalizeLanguage('en'), 'en');
  assert.equal(normalizeLanguage('en-US'), 'en');
  assert.equal(normalizeLanguage(''), DEFAULT_LANGUAGE);
  assert.equal(normalizeLanguage(null), DEFAULT_LANGUAGE);
  assert.equal(normalizeLanguage('fr'), DEFAULT_LANGUAGE);
});

test('EN and HI translations cover all Lifetime Free and Zero-Data facts symmetrically', () => {
  const en = TRANSLATIONS.en.trustFacts;
  const hi = TRANSLATIONS.hi.trustFacts;

  assert.equal(en.freeFacts.length, 3);
  assert.equal(hi.freeFacts.length, en.freeFacts.length);
  assert.equal(en.privacyFacts.length, 4);
  assert.equal(hi.privacyFacts.length, en.privacyFacts.length);
  assert.equal(en.verifyStrip.length, 4);
  assert.equal(hi.verifyStrip.length, en.verifyStrip.length);

  for (const fact of [...en.freeFacts, ...en.privacyFacts, ...hi.freeFacts, ...hi.privacyFacts]) {
    assert.ok(fact.title.trim().length > 10);
    assert.ok(fact.detail.trim().length > 30);
    assert.ok(fact.proofLabel.trim().length > 3);
  }
});

test('EN and HI translations cover Free Telegram Alerts tabs, setup steps, and cost/privacy facts symmetrically', () => {
  for (const lang of ['en', 'hi'] as const) {
    const tg = TRANSLATIONS[lang].telegramAlerts;
    assert.equal(tg.costPrivacyFacts.length, 3);
    assert.equal(tg.setupSteps.length, 3);

    for (const tabKey of ['expiry', 'lowStock', 'udhari'] as const) {
      const tab = tg.tabs[tabKey];
      assert.ok(tab.label.trim().length > 0);
      assert.ok(tab.digestTitle.trim().length > 0);
      assert.equal(tab.rows.length, 3);
    }
  }
});

test('EN and HI translations cover every screenshot, Bento feature, comparison row, and FAQ', () => {
  for (const lang of ['en', 'hi'] as const) {
    const dict = TRANSLATIONS[lang];

    for (const screen of APP_SCREENSHOTS) {
      const entry = dict.screenshots.items[screen.id];
      assert.ok(entry, `Missing ${lang} screenshot copy for ${screen.id}`);
      assert.ok(entry.title.trim().length > 0);
      assert.ok(entry.caption.trim().length > 0);
      assert.ok(entry.highlights.length >= 2);
    }

    assert.equal(BENTO_FEATURES.length, 8);
    for (const feature of BENTO_FEATURES) {
      const entry = dict.features.items[feature.id];
      assert.ok(entry, `Missing ${lang} Bento feature copy for ${feature.id}`);
      assert.ok(entry.title.trim().length > 0);
      assert.ok(entry.description.trim().length > 0);
      assert.ok(entry.specs.length >= 3);
    }

    assert.equal(dict.comparison.rows.length, 8);
    assert.equal(dict.faq.items.length, 9);
    assert.equal(dict.phoneMockup.chips.length, 4);
    assert.ok(dict.nav.support.trim().length > 0);
    assert.ok(dict.developerSupport.heading.trim().length > 0);
    assert.ok(dict.developerSupport.developerName.includes('Prabhat Singh'));
    assert.equal(dict.developerSupport.whySupportPoints.length, 3);
  }
});

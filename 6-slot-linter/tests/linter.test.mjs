import assert from 'node:assert/strict';
import test from 'node:test';
import { computeCropLossPct, lintLineup } from '../src/linter.mjs';

test('computeCropLossPct handles portrait, square, and landscape ratios', () => {
  assert.equal(computeCropLossPct(960, 1280), 0); // 3:4
  assert.equal(computeCropLossPct(1000, 1000), 20); // 1:1
  assert.equal(computeCropLossPct(1500, 1000), 47); // 3:2
  assert.equal(computeCropLossPct(1600, 900), 55); // 16:9
});

test('lintLineup catches weak lead, crop loss, duplicates, and missing roles', () => {
  const report = lintLineup([
    {
      id: 'bar.jpg',
      width: 1600,
      height: 900,
      role: 'smart_casual',
      meanLuma: 54,
      deepShadowPct: 48,
      blownHighlightPct: 2,
      warmthDelta: 12,
      isMirrorOrCarSelfie: false,
      hasSunglasses: false,
    },
    {
      id: 'm1.jpg',
      width: 960,
      height: 1200,
      role: 'lead_portrait',
      meanLuma: 128,
      deepShadowPct: 5,
      blownHighlightPct: 2,
      warmthDelta: 50,
      isMirrorOrCarSelfie: true,
      hasSunglasses: false,
    },
    {
      id: 'm2.jpg',
      width: 960,
      height: 1200,
      role: 'lead_portrait',
      meanLuma: 132,
      deepShadowPct: 4,
      blownHighlightPct: 2,
      warmthDelta: 8,
      isMirrorOrCarSelfie: false,
      hasSunglasses: false,
    },
    {
      id: 'park.jpg',
      width: 960,
      height: 1200,
      role: 'full_body',
      meanLuma: 145,
      deepShadowPct: 3,
      blownHighlightPct: 1,
      warmthDelta: 5,
      isMirrorOrCarSelfie: false,
      hasSunglasses: false,
    },
  ]);

  assert.equal(report.pass, false);
  assert.deepEqual(report.repeatedRoles, ['lead_portrait (x2)']);
  assert.deepEqual(report.missingRoles, ['hobby_activity', 'social_or_pet']);
  assert.ok(report.findings.some((f) => f.code === 'HEAVY_CROP'));
  assert.ok(report.findings.some((f) => f.code === 'UNDEREXPOSED'));
  assert.ok(report.findings.some((f) => f.code === 'WEAK_LEAD'));
  assert.ok(report.findings.some((f) => f.code === 'COLOR_CAST'));
});

test('lintLineup passes a balanced daylight 4-role lineup', () => {
  const mk = (id, role) => ({
    id,
    width: 960,
    height: 1200,
    role,
    meanLuma: 142,
    deepShadowPct: 5,
    blownHighlightPct: 2,
    warmthDelta: 10,
    isMirrorOrCarSelfie: false,
    hasSunglasses: false,
  });
  const report = lintLineup([
    mk('lead.jpg', 'lead_portrait'),
    mk('full.jpg', 'full_body'),
    mk('hobby.jpg', 'hobby_activity'),
    mk('social.jpg', 'social_or_pet'),
  ]);
  assert.equal(report.pass, true);
  assert.equal(report.score, 100);
  assert.equal(report.findings.length, 0);
  assert.equal(report.repeatedRoles.length, 0);
  assert.equal(report.missingRoles.length, 0);
});

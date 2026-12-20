import { lintLineup } from './linter.mjs';

const sampleWeakLineup = [
  {
    id: 'bar-night.jpg',
    width: 1600,
    height: 900,
    role: 'smart_casual',
    meanLuma: 54.2,
    deepShadowPct: 48.6,
    blownHighlightPct: 3.1,
    warmthDelta: 38.0,
    isMirrorOrCarSelfie: false,
    hasSunglasses: false,
  },
  {
    id: 'mirror-1.jpg',
    width: 960,
    height: 1200,
    role: 'lead_portrait',
    meanLuma: 126.4,
    deepShadowPct: 8.2,
    blownHighlightPct: 4.5,
    warmthDelta: 22.0,
    isMirrorOrCarSelfie: true,
    hasSunglasses: false,
  },
  {
    id: 'mirror-2.jpg',
    width: 960,
    height: 1200,
    role: 'lead_portrait',
    meanLuma: 118.9,
    deepShadowPct: 9.0,
    blownHighlightPct: 5.0,
    warmthDelta: 52.4,
    isMirrorOrCarSelfie: true,
    hasSunglasses: false,
  },
  {
    id: 'park-full.jpg',
    width: 960,
    height: 1200,
    role: 'full_body',
    meanLuma: 148.0,
    deepShadowPct: 4.2,
    blownHighlightPct: 2.0,
    warmthDelta: 6.5,
    isMirrorOrCarSelfie: false,
    hasSunglasses: false,
  },
];

console.log(JSON.stringify(lintLineup(sampleWeakLineup), null, 2));

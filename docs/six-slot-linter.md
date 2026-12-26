# 6-Slot Lineup Linter (TypeScript)

The `6-slot-linter/` module in `datingphotos/natural-dating-photo-prompts` audits a complete 3-to-6 photo profile lineup deterministically before you upload to Hinge, Tinder, or Bumble.

## Required vs. Optional Slot Roles

A balanced six-slot profile covers four required core roles without duplicating the same role back-to-back:

| Slot Role | Requirement | Purpose in Lineup | Common Failure Mode |
|---|---|---|---|
| `lead_portrait` | Required (Slot #1) | Instant facial clarity and warmth | Sunglasses, mirror selfie, car selfie (`WEAK_LEAD`) |
| `full_body` | Required | Natural proportions and everyday style | Missing completely or cropped at the chest |
| `hobby_activity` | Required | Conversation hook and lifestyle proof | Replaced by another static indoor portrait |
| `social_or_pet` | Required | Approachability and social warmth | Large group shot where viewer cannot spot you |
| `smart_casual` | Optional | Evening / cafe contrast | Overly formal corporate headshot |
| `travel_wildcard` | Optional | Visual variety outdoors | Wide `16:9` landscape losing 55% of frame |

## Scoring Rubric (0–100)

Starting from `100`:
- Each `fail` finding (`HEAVY_CROP`, `UNDEREXPOSED`, `WEAK_LEAD`): **-12 points**
- Each `warn` finding (`LOW_RES`, `OVEREXPOSED`, `HIGHLIGHT_BLOWOUT`, `COLOR_CAST`): **-6 points**
- Each duplicated slot role (`count >= 2`): **-10 points**
- Each missing required role: **-10 points**
- **Pass criteria**: `score >= 75`, zero `fail` findings, and zero missing required roles.

## Example Usage

```ts
import { lintLineup, type PhotoMeta } from './6-slot-linter/src/index';

const lineup: PhotoMeta[] = [
  {
    id: '01-cafe-window.jpg',
    width: 1200,
    height: 1600,
    role: 'lead_portrait',
    meanLuma: 141.2,
    deepShadowPct: 8.4,
    blownHighlightPct: 1.9,
    warmthDelta: 12.1,
    isMirrorOrCarSelfie: false,
    hasSunglasses: false,
  },
  {
    id: '02-waterfront-walk.jpg',
    width: 1200,
    height: 1500,
    role: 'full_body',
    meanLuma: 152.0,
    deepShadowPct: 6.1,
    blownHighlightPct: 4.5,
    warmthDelta: 8.3,
    isMirrorOrCarSelfie: false,
    hasSunglasses: false,
  },
  {
    id: '03-coastal-hike.jpg',
    width: 1920,
    height: 1080,
    role: 'hobby_activity',
    meanLuma: 148.5,
    deepShadowPct: 5.0,
    blownHighlightPct: 7.2,
    warmthDelta: 6.0,
    isMirrorOrCarSelfie: false,
    hasSunglasses: false,
  },
  {
    id: '04-dog-park.jpg',
    width: 1080,
    height: 1350,
    role: 'social_or_pet',
    meanLuma: 135.0,
    deepShadowPct: 11.0,
    blownHighlightPct: 2.8,
    warmthDelta: 9.5,
    isMirrorOrCarSelfie: false,
    hasSunglasses: false,
  },
];

const result = lintLineup(lineup);
console.log(result);
```

In the example above, `03-coastal-hike.jpg` (`1920x1080`, `16:9`) triggers `HEAVY_CROP` (`55% horizontal crop loss in 0.80 card; reframe vertically`), dropping `pass` to `false` until it is cropped or replaced with a vertical `3:4` or `4:5` shot.

## Limitations

- Role labels (`lead_portrait`, `full_body`, etc.) are supplied by the caller or an upstream classifier; the linter does not perform neural face recognition locally.
- For an interactive browser version with automated visual feedback, see the free [Dating Profile Analyzer](https://datingphotos.me/tools/dating-profile-analyzer?utm_source=readthedocs&utm_medium=docs&utm_campaign=202612-atomic) (no sign-in, 1 run/day).

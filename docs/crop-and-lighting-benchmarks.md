# 4:5 Crop-Loss & Rec.709 Lighting Benchmarks

Mobile dating apps display primary profile cards near a **`4:5` (`0.80`)** vertical aspect ratio. Uploading landscape frames without reframing forces aggressive center-cropping that slices shoulders, pets, and environmental cues.

## 1. Deterministic Crop-Loss Formula

Given an image's post-EXIF width $W$ and height $H$:

```ts
export function computeCropLossPct(
  width: number,
  height: number,
  targetRatio = 4 / 5
): number {
  const safeH = Math.max(1, height);
  const srcRatio = width / safeH;
  if (srcRatio <= targetRatio) return 0;
  return Math.round((1 - targetRatio / srcRatio) * 100);
}
```

## 2. Five-Format Benchmark Matrix (December 2026)

| Source Format | Aspect Ratio | Decimal Ratio | Target Card Ratio | Horizontal Crop Loss | Min Safe Dimensions | Risk Level | Recommended Action |
|---|---:|---:|---:|---:|---|---|---|
| Phone Portrait (HEIC/JPG) | `3:4` | `0.75` | `0.80` | **0%** | `640 x 800` | Low | Safe default vertical framing |
| Square Social Repost | `1:1` | `1.00` | `0.80` | **20%** | `800 x 800` | Low–Medium | Safe only with generous shoulder margin |
| Compact / Group Snapshot | `4:3` | `1.33` | `0.80` | **40%** | `1067 x 800` | Medium–High | Check edges for sliced friends; reframe vertically |
| DSLR / Mirrorless Default | `3:2` | `1.50` | `0.80` | **47%** | `1200 x 800` | High | Manually reframe to `4:5` before upload |
| Horizontal Travel / Video Still | `16:9` | `1.78` | `0.80` | **55%** | `1422 x 800` | Critical | Avoid in Slot #1; retake vertical `3:4` portrait |

## 3. EXIF Orientation Tag 274 Pitfall

Phone cameras frequently store vertical portraits with raw pixel dimensions in landscape order (for example, `4032 x 3024`) paired with EXIF Orientation `6` (90° CW) or `8` (270° CW).

- Always apply EXIF orientation (`ImageOps.exif_transpose()` in Pillow or `createImageBitmap(blob, { imageOrientation: "from-image" })` in browsers) **before** running `computeCropLossPct(width, height)`.
- Skipping orientation normalization falsely flags healthy `3:4` phone portraits as `4:3` landscape photos with `40%` crop loss.

## 4. Rec.709 Luminance & Exposure Guardrails

Using ITU-R BT.709 coefficients (`Y = 0.2126*R + 0.7152*G + 0.0722*B` on 0–255 sRGB channels):

| Metric | Healthy Range | Trigger Condition | Diagnostic Interpretation |
|---|---:|---:|---|
| Mean Luminance (`meanLuma`) | `72` – `205` | `< 72` (`fail`) / `> 205` (`warn`) | Catches dim indoor bar photos and washed-out flash frames |
| Deep Shadow Pixels (`Y < 35`) | `<= 35%` | `> 35%` (`fail`) | Indicates crushed shadows or heavy backlighting |
| Blown Highlights (`Y > 245`) | `<= 12%` | `> 12%` (`warn`) | Clipped sky or harsh forehead glare |
| Color Cast Delta (`mean(R) - mean(B)`) | `-45` to `+45` | `abs(delta) > 45` (`warn`) | Strong orange tungsten or blue fluorescent cast on skin |

### Browser Canvas Sampling Snippet (Zero Dependencies)

```js
export function measureLumaMetrics(imageData) {
  const { data } = imageData;
  const n = data.length / 4;
  let sumY = 0, sumR = 0, sumB = 0, shadows = 0, blown = 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    sumY += y;
    sumR += r;
    sumB += b;
    if (y < 35) shadows++;
    if (y > 245) blown++;
  }

  return {
    meanLuma: +(sumY / n).toFixed(1),
    deepShadowPct: +((shadows / n) * 100).toFixed(1),
    blownHighlightPct: +((blown / n) * 100).toFixed(1),
    warmthDelta: +((sumR - sumB) / n).toFixed(1),
  };
}
```

## Field Notes & Limitations

- High-key snowy outdoor scenes or beach skies can legitimately push `blownHighlightPct` above `12%` even when the subject's face is properly exposed.
- For accurate backlit-subject detection, run `measureLumaMetrics()` on both the full frame and the central face bounding box (`faceLuma - backgroundLuma < -45` signals strong backlighting).

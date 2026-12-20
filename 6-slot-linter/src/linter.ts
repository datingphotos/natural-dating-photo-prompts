export type SlotRole =
  | 'lead_portrait'
  | 'full_body'
  | 'hobby_activity'
  | 'social_or_pet'
  | 'smart_casual'
  | 'travel_wildcard';

export interface PhotoMeta {
  id: string;
  width: number;
  height: number;
  role: SlotRole;
  meanLuma: number;          // 0-255 Rec.709 luminance
  deepShadowPct: number;     // 0-100 pixels with luma < 35
  blownHighlightPct: number; // 0-100 pixels with luma > 245
  warmthDelta: number;       // mean(R) - mean(B)
  isMirrorOrCarSelfie: boolean;
  hasSunglasses: boolean;
}

export interface PhotoFinding {
  id: string;
  code:
    | 'LOW_RES'
    | 'HEAVY_CROP'
    | 'UNDEREXPOSED'
    | 'OVEREXPOSED'
    | 'HIGHLIGHT_BLOWOUT'
    | 'COLOR_CAST'
    | 'WEAK_LEAD';
  severity: 'warn' | 'fail';
  message: string;
}

export interface LineupReport {
  targetRatio: number;
  totalPhotos: number;
  findings: PhotoFinding[];
  repeatedRoles: string[];
  missingRoles: SlotRole[];
  score: number;
  pass: boolean;
}

export const REQUIRED_ROLES: SlotRole[] = [
  'lead_portrait',
  'full_body',
  'hobby_activity',
  'social_or_pet',
];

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

export function lintLineup(
  photos: PhotoMeta[],
  targetRatio = 4 / 5
): LineupReport {
  const findings: PhotoFinding[] = [];
  const counts = new Map<SlotRole, number>();

  for (const p of photos) {
    counts.set(p.role, (counts.get(p.role) ?? 0) + 1);
    const cropLossPct = computeCropLossPct(p.width, p.height, targetRatio);

    if (p.width < 640 || p.height < 800) {
      findings.push({
        id: p.id,
        code: 'LOW_RES',
        severity: 'warn',
        message: `Low resolution (${p.width}x${p.height}); prefer >= 640x800 vertical source.`,
      });
    }

    if (cropLossPct > 35) {
      findings.push({
        id: p.id,
        code: 'HEAVY_CROP',
        severity: 'fail',
        message: `${cropLossPct}% horizontal crop loss in ${targetRatio.toFixed(2)} card; reframe vertically.`,
      });
    }

    if (p.meanLuma < 72 || p.deepShadowPct > 35) {
      findings.push({
        id: p.id,
        code: 'UNDEREXPOSED',
        severity: 'fail',
        message: `Underexposed (luma ${p.meanLuma.toFixed(1)}, deep shadows ${p.deepShadowPct.toFixed(1)}%).`,
      });
    } else if (p.meanLuma > 205) {
      findings.push({
        id: p.id,
        code: 'OVEREXPOSED',
        severity: 'warn',
        message: `Overexposed (luma ${p.meanLuma.toFixed(1)}); bright washout reduces skin detail.`,
      });
    }

    if (p.blownHighlightPct > 12) {
      findings.push({
        id: p.id,
        code: 'HIGHLIGHT_BLOWOUT',
        severity: 'warn',
        message: `Highlight blowout (${p.blownHighlightPct.toFixed(1)}% pixels > 245).`,
      });
    }

    if (Math.abs(p.warmthDelta) > 45) {
      findings.push({
        id: p.id,
        code: 'COLOR_CAST',
        severity: 'warn',
        message: `Strong color cast (R-B = ${p.warmthDelta.toFixed(1)}); verify skin tone neutrality.`,
      });
    }

    if (p.role === 'lead_portrait' && (p.hasSunglasses || p.isMirrorOrCarSelfie)) {
      findings.push({
        id: p.id,
        code: 'WEAK_LEAD',
        severity: 'fail',
        message: 'Lead portrait has sunglasses or mirror/car selfie framing; swap Slot #1.',
      });
    }
  }

  const repeatedRoles = [...counts.entries()]
    .filter(([, n]) => n >= 2)
    .map(([role, n]) => `${role} (x${n})`);

  const missingRoles = REQUIRED_ROLES.filter((r) => !counts.has(r));

  let score = 100;
  for (const f of findings) {
    score -= f.severity === 'fail' ? 12 : 6;
  }
  score -= repeatedRoles.length * 10;
  score -= missingRoles.length * 10;
  score = Math.max(0, Math.min(100, score));

  return {
    targetRatio,
    totalPhotos: photos.length,
    findings,
    repeatedRoles,
    missingRoles,
    score,
    pass: score >= 75 && findings.every((f) => f.severity !== 'fail') && missingRoles.length === 0,
  };
}

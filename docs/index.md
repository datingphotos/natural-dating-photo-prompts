# Natural Dating Photo Prompts & 6-Slot QA Documentation

> **Disclosure**: I build [DatingPhotos](https://datingphotos.me/?utm_source=readthedocs&utm_medium=docs&utm_campaign=202612-atomic), a web app for auditing dating profile photo lineups and generating natural-light AI portraits. Every benchmark, CSV table, and TypeScript linter rule in this documentation runs 100% locally with zero API keys or uploads.

Tested and benchmarked in **December 2026** across common mobile phone portraits (`3:4`), square social reposts (`1:1`), compact cameras (`4:3`), DSLR/mirrorless frames (`3:2`), and horizontal travel/video stills (`16:9`) rendered inside `4:5` mobile dating cards.

## Why Deterministic Preflight Checks Matter

Most profile photo critiques stop at vague taste advice ("smile more", "look confident"). In practice, a large share of poor first impressions on Hinge, Tinder, and Bumble comes from repeatable technical geometry and exposure mistakes:

1. **Horizontal aspect-ratio clipping**: Uploading a `16:9` horizontal travel photo into a `4:5` (`0.80`) vertical dating card discards **55%** of the horizontal frame before a viewer even looks at your expression.
2. **Backlit or crushed facial luminance**: Portraits whose mean ITU-R BT.709 luminance drops below `72` (0–255 scale) or whose deep-shadow pixels (`Y < 35`) exceed `35%` lose eye clarity on dimmed mobile screens.
3. **Role stacking**: Placing three similar indoor selfies in Slots #1–#3 removes full-body context and conversation cues.
4. **Glossy AI prompt traps**: Prompt keywords like `8K hyperrealistic`, `studio beauty lighting`, or `flawless airbrushed skin` create waxy skin textures that viewers immediately flag as synthetic.

## Documentation Structure

- **[4:5 Crop & Rec.709 Benchmarks](crop-and-lighting-benchmarks.md)**: Exact crop-loss formula, 5-format benchmark matrix, EXIF orientation pitfall, and ITU-R BT.709 luminance guardrails.
- **[6-Slot Lineup Linter](six-slot-linter.md)**: Zero-dependency TypeScript linter (`linter.ts`) with full rule codes (`HEAVY_CROP`, `UNDEREXPOSED`, `WEAK_LEAD`, etc.) and JSON output schema.
- **[Natural Portrait Prompt Rules](natural-prompts-guide.md)**: Four-part identity-preserving prompt blueprint and plastic-look anti-patterns for candid everyday scenes.

## Limitations (When Metrics Are Not Enough)

- Deterministic crop, resolution, and Rec.709 luminance thresholds cannot measure genuine expression warmth, body posture tension, or wardrobe fit.
- A frame that passes every pixel check can still underperform if it reads like a stiff corporate LinkedIn headshot rather than a relaxed weekend photo.
- Treat this toolkit as a fast technical preflight filter before doing human review or running an online multi-photo check via the free [Dating Profile Analyzer](https://datingphotos.me/tools/dating-profile-analyzer?utm_source=readthedocs&utm_medium=docs&utm_campaign=202612-atomic) (no sign-in required, 1 check per day).

## Archived Open Dataset & Neutral References

- **CERN Zenodo Permanent Archive (CC-BY-4.0)**: [DOI 10.5281/zenodo.25528869](https://doi.org/10.5281/zenodo.25528869) (8-page PDF field guide, CSV benchmark table, and `linter.ts`)
- **ITU-R BT.709-6**: [Parameter values for HDTV standards & luminance coefficients](https://www.itu.int/rec/R-REC-BT.709)
- **W3C CSS Color Module Level 4**: [sRGB color space & relative luminance](https://www.w3.org/TR/css-color-4/)
- **MDN Web Docs**: [CanvasRenderingContext2D.getImageData()](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/getImageData)

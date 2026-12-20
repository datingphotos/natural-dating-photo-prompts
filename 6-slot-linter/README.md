# 6-Slot Dating Profile Photo Linter (Zero-Dependency)

Lightweight TypeScript/ESM utility for auditing Hinge, Tinder, and Bumble photo lineups **before** spending vision-model tokens or updating a profile ahead of peak January traffic.

## What It Checks

- **4:5 Horizontal Crop Loss**: flags landscape sources (`3:2` ≈ 47% lost, `16:9` ≈ 55% lost)
- **Rec.709 Exposure & Shadow/Highlight Clipping**: dark bars, blown highlights, low resolution (`<640×800`)
- **Warm/Cool Cast (`R − B`)**: flags extreme tungsten or blue-shadow color casts
- **Lead Photo Rules**: rejects sunglasses or mirror/car selfies in `lead_portrait`
- **Role Coverage & Duplicates**: requires `lead_portrait`, `full_body`, `hobby_activity`, and `social_or_pet`

## Run Locally or on StackBlitz

```bash
npm test
npm run demo
```

## Limitations

Deterministic metrics catch technical failures quickly, not aesthetics, humor, or how naturally a portrait matches your written prompts. Golden-hour sunsets can legitimately trigger a high `R − B` warning; treat warnings as review cues rather than blind rejections.

## Related Online Tool

If you prefer dropping 3–6 photos straight into the browser instead of tagging metadata JSON, you can run a [free 6-slot dating profile photo audit](https://datingphotos.me/tools/dating-profile-analyzer?utm_source=stackblitz&utm_medium=demo&utm_campaign=dating_sunday_2027) (1 free review per day, no sign-in required).

*MIT License · Prepared December 19, 2026 by DatingPhotos.*

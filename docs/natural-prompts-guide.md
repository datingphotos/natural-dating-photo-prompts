# Natural Portrait Prompt Engineering Rules

When evaluating 24 controlled image-to-image dating photo prompts in December 2026, prompts stuffed with buzzwords (`8K`, `hyperrealistic`, `cinematic rim light`, `flawless skin`) produced noticeably higher "plastic AI" rejection rates than plain photography descriptions.

## The Four-Part Natural Prompt Blueprint

Every prompt in `datingphotos/natural-dating-photo-prompts` uses the same four-part structure:

1. **Identity & Skin Lock**: Explicitly preserve facial structure, skin pores, asymmetry, and real expression before describing the scene.
2. **Everyday Believable Setting**: Place the subject in a grounded location (neighborhood coffee window, waterfront path, sunlit home kitchen) rather than luxury yachts or neon studios.
3. **Fitted Casual Clothing**: Specify ordinary textures (olive overshirt, knit sweater, crew-neck tee) with zero brand-logo clutter.
4. **Real-World Camera & Daylight Cues**: Anchor on `35mm` or `50mm` lens framing, soft side window or overcast daylight, and subtle handheld film grain.

## Anti-Pattern Comparison Table

| Glossy Trap (Avoid) | Natural Replacement (Prefer) | Why It Fails / Works |
|---|---|---|
| `8K ultra-detailed hyperrealistic masterpiece` | `candid 35mm handheld photograph, subtle natural grain` | Buzzwords push models toward over-sharpened HDR textures |
| `flawless glowing airbrushed skin` | `natural skin texture, visible pores, no beauty smoothing` | Eliminates waxy forehead smoothing |
| `dramatic studio rim lighting, teal and orange` | `soft overcast daylight` or `side window morning light` | Matches how real phone/camera photos look outdoors |
| `staring intensely at camera, GQ model pose` | `relaxed candid laugh, mid-conversation posture` | Removes stiff "headshot pasted on park" feel |

## Reference Prompt Example (Slot #1 Cafe Window)

```text
Transform this photo into a candid waist-up portrait sitting by an outdoor-facing
neighborhood coffee shop window. Keep my face, facial features, skin texture, and
natural expression exactly the same. Wearing an olive overshirt over a clean white
crew-neck tee, holding a ceramic espresso cup on a marble table. Soft side window
daylight, subtle 35mm film grain, shallow depth of field, natural skin pores, no
beauty smoothing.
```

## Limitations

- Prompt wording alone cannot compensate for poor reference selfies (blurry low-light photos, heavy filters, sunglasses, or mismatched angles).
- Always inspect generated outputs against the same 4:5 crop-loss and Rec.709 exposure thresholds documented in [4:5 Crop & Rec.709 Benchmarks](crop-and-lighting-benchmarks.md).

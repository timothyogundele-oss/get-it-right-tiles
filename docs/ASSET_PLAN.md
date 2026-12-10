# Static asset organization and wiring plan

Status: proposal only. No project asset or application file has been changed.

## Inventory findings

- `public/` contains 226 files. SHA-256 comparison found no byte-identical duplicate files; files marked `(1)` or `(2)` are not exact duplicates based on content hash.
- 216 of 226 current relative paths have at least one requested unsafe character: spaces, parentheses, a Unicode ellipsis (`…`), or another non-ASCII character. All proposed destinations use lowercase kebab-case ASCII names; source names remain recorded in `asset-map.csv`.
- 143 filenames contain prompt-like terms such as `generate`, `ChatGPT`, `redesign`, `replace`, `change`, or `modernizing`. This is a filename-based flag only, not proof that an image was AI generated or altered. Verify provenance and product accuracy before using them as product evidence.
- Nine brochures are between 1.64 MiB and 6.76 MiB; all are below 25 MiB. The extra billboard PDF is about 2.01 MiB. Cloudflare documents a maximum individual static asset size of 25 MiB for Pages and Workers assets ([Pages limits](https://developers.cloudflare.com/pages/platform/limits/), [Workers limits](https://developers.cloudflare.com/workers/platform/limits/)).
- The `NEW CDK BILLBOARDS.pdf` is currently misplaced in `Product page hero images/`; proposed destination is `documents/marketing/cdk-billboards.pdf`.

## Proposed public structure

```text
public/
  favicon.png
  images/
    brand/                 # logo, only after the standalone logo source is supplied
    covers/                # collection look-book cover art
    heroes/                # collection feature visuals
    gallery/<collection>/  # five images per collection after approval
    spaces/<room-type>/    # bathroom, kitchen, interior, exterior, wall, showroom
  brochures/               # nine collection PDFs
  documents/marketing/     # billboard and other non-product marketing PDFs
```

CSV destinations are proposals, not filesystem changes. The filename normalizer produces unique paths, preserving file extensions and adding a short content-hash suffix only if two sanitized names would collide.

## Collection assignment proposal

The nine named files in `book cover/` were visually inspected. Their visible collection labels match their filenames, so each cover assignment is **HIGH** confidence. The eight files in `Product page hero images/` are similarly named collection cover artwork; they are proposed as corresponding heroes with **MEDIUM** confidence because the art includes title/logo text and may crop poorly as a page hero. There is no Decor Series hero file. There is no standalone `cdk-logo.png`; cover artwork containing a logo is not a replacement for the website’s standalone logo asset.

Five gallery candidates are assigned per collection in `asset-map.csv` to make the mapping review concrete. Those 45 candidates are **LOW** confidence: their filenames suggest the application or visual style, but their tile pattern, room fit, source provenance, and match to the actual product look book have not been verified. They must not be described as completed client projects. For client project pages, use verified project photography entered through the existing project admin only.

| Collection | Cover (HIGH) | Hero candidate | Gallery candidates |
|---|---|---|---|
| concrete-stone | `book cover/concrete.webp` | `Product page hero images/CONCRETE AND STONE.jpg.jpeg` (MEDIUM) | See five concrete-stone rows in CSV (LOW) |
| decor-series | `book cover/DECOR_SERIES.webp` | **Missing** (LOW; source required) | See five decor-series rows in CSV (LOW) |
| la-pared | `book cover/la_pared.webp` | `Product page hero images/LA PARED.jpg.jpeg` (MEDIUM) | See five la-pared rows in CSV (LOW) |
| marble | `book cover/marble.webp` | `Product page hero images/MARBLE (2).jpg.jpeg` (MEDIUM) | See five marble rows in CSV (LOW) |
| metal-sugar-effect | `book cover/metal_sugar_effect.webp` | `Product page hero images/WALL METAL SUGAR EFFECT.jpg.jpeg` (MEDIUM) | See five metal-sugar-effect rows in CSV (LOW) |
| multi-pattern | `book cover/multi_pattern.webp` | `Product page hero images/MULTI PATTERN.jpg.jpeg` (MEDIUM) | See five multi-pattern rows in CSV (LOW) |
| rustic-punch | `book cover/rustic.webp` | `Product page hero images/RUSTIC PUNCH.jpg.jpeg` (MEDIUM) | See five rustic-punch rows in CSV (LOW) |
| uni | `book cover/uni.webp` | `Product page hero images/UNI.jpg.jpeg` (MEDIUM) | See five Uni sample/look-book pages in CSV (MEDIUM) |
| wood | `book cover/wood.webp` | `Product page hero images/WOOD (2).jpg.jpeg` (MEDIUM) | See five wood-look room candidates in CSV (LOW) |

Missing deliverables: a standalone logo file (`cdk-logo.png` or approved SVG), a Decor Series hero, and **45 gallery images verified against official collection look books**. The folder has candidate material/room visuals but no files matching the current 45 named `src/assets/gallery/<collection>/<collection>-NN.jpg` pointers.

## Code changes that a later implementation would need

- Replace the nine imports from `src/assets/covers/*.jpeg.asset.json` in `src/data/collections.ts` with the approved public cover paths (or remove the `.asset.json` pointer files after confirming no other imports depend on them).
- Replace `src/assets/cdk-logo.png.asset.json`, referenced by `src/components/site/Nav.tsx` and `src/components/site/Footer.tsx`, with a provided brand asset at an approved public path.
- Replace the 45 hardcoded `/__l5e/assets-v1/.../<collection>-NN.jpg` URLs and nine `/__l5e/assets-v1/.../<catalogue>.pdf` URLs in `src/data/gallery.ts` with approved public paths. The public PDFs match all nine pointer basenames under `public/catalogue/`, but current code still requests the Lovable URLs.
- Nine additional brochure pointer JSON files live under `src/assets/brochures/`. Replace/remove only after checking imports and all runtime references; the path catalog in `src/data/gallery.ts` is the active URL source found for collection PDFs.
- `src/components/site/Hero.tsx` and `src/components/site/Positioning.tsx` import `src/assets/hero-lobby.jpg` and `src/assets/material-detail.jpg`; they are outside `public/` and are not part of the 226-file CSV. Include them in a later migration if the requirement is that all website imagery is served from `public/`.
- Keep `src/data/projects.ts` placeholder/reference material separate from real client projects. Project photos are supplied by admins through Supabase Storage; do not substitute unverified AI-like mood images.
- Current live code should be checked after any rewiring for all remaining `/__l5e/` strings and `.asset.json` imports.

## Admin-editable asset proposal

Keep the initial public assets as versioned defaults. For assets that staff need to change without a code release, add a small `site_asset_slots` table with a stable slot key (for example `home.hero`, `collection.marble.cover`), optional Storage object path, alt text, enabled flag, and update metadata. Store replacement files in a dedicated Supabase Storage bucket. Restrict writes to authorized CDK admins through RLS and bucket policies; serve only approved slots and fall back to the corresponding public default when no override exists. Super Admin team-role management remains separate. Do not expose the service-role key in browser code. This is a future feature proposal; the current admin manages project entries/photos and does not edit these site assets.

## Review before implementation

1. Review every LOW gallery row in `asset-map.csv` against the actual look books and verify product/room imagery, including provenance and project-vs-mood classification.
2. Supply/approve the standalone logo and Decor Series hero; decide if hero artwork with embedded text should be used or if a clean scene/product image is needed.
3. Approve naming and folder destinations, then implement the moves and code rewiring on the asset branch.
4. Recheck all `/__l5e/` and `.asset.json` references and verify the site build and rendered collection pages.

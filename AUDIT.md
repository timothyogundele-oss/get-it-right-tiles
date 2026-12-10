# Project audit

Audit date: 2026-12-09. Read-only inspection; this report is the only file created.

## 1. Git and project identity

- The folder does not contain `.git`. `git remote -v`, `git status`, branch lookup, tracked-file lookup, and history lookup fail with “not a git repository.” GitHub linkage, branch, working-tree status, whether `.env` is tracked, and secret history exposure therefore cannot be established from this checkout.
- The code confirms TanStack Start + TanStack Router/React, Vite, Cloudflare’s Vite plugin/Wrangler (`wrangler.jsonc`, `src/server.ts`), Bun (`bun.lock`), Supabase, and SQL migrations stored under `drizzle/migrations`. Drizzle Kit is present for migration tooling. `drizzle/schema.ts` is empty; actual schema is in SQL migration files.
- `supabase/config.toml` identifies a Supabase project. `wrangler.jsonc` configures a Cloudflare Worker entrypoint and `nodejs_compat`.

## 2. Local run and build

- Use Bun consistently: install with `bun install`, start with `bun run dev`, build with `bun run build`. The README currently says `npm i` / `npm run dev`, which conflicts with the repository’s `bun.lock` and Bun configuration; use Bun.
- Vite’s default development URL is `http://localhost:5173` (unless the port is occupied; no explicit port override was found). Build output and actual dev startup were not testable: Bun is not installed/available, and `node_modules` is absent. `bun --version` fails because the command is unavailable. No claim is made that the build succeeds.
- Runtime configuration requires Supabase URL and publishable key; project photo handling and privileged account management additionally require `SUPABASE_SERVICE_ROLE_KEY`. `.env` names observed (values intentionally not read into this report): `SUPABASE_PROJECT_ID`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL`, `VITE_SUPABASE_PROJECT_ID`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_URL`. The checked-in application code also expects `SUPABASE_SERVICE_ROLE_KEY` and migration tooling expects `LOVABLE_DB_MIGRATION_URL`.

## 3. Assets

There are 64 `.asset.json` pointer files under `src/assets`; they resolve to `/__l5e/assets-v1/<UUID>/<filename>`, not to `public/`. A further 54 equivalent gallery/catalogue URLs are hardcoded in `src/data/gallery.ts`. These URLs depend on Lovable’s asset service and do not automatically point to the files copied into `public/`.

| Pointer family | References in source | Matching file by basename in `public/` |
|---|---:|---|
| `src/assets/cdk-logo.png.asset.json` → `cdk-logo.png` | 1 | No |
| `src/assets/covers/{concrete-stone,decor-series,la-pared,marble,metal-sugar-effect,multi-pattern,rustic-punch,uni,wood}.jpeg.asset.json` | 9 | No; `public/book cover/` has similarly named `.webp` files, a format/name mismatch |
| `src/assets/gallery/concrete-stone/concrete-stone-01.jpg.asset.json` through `...-05.jpg.asset.json` | 5 | No |
| `src/assets/gallery/decor-series/decor-series-01.jpg.asset.json` through `...-05.jpg.asset.json` | 5 | No |
| `src/assets/gallery/la-pared/la-pared-01.jpg.asset.json` through `...-05.jpg.asset.json` | 5 | No |
| `src/assets/gallery/marble/marble-01.jpg.asset.json` through `...-05.jpg.asset.json` | 5 | No |
| `src/assets/gallery/metal-sugar-effect/metal-sugar-effect-01.jpg.asset.json` through `...-05.jpg.asset.json` | 5 | No |
| `src/assets/gallery/multi-pattern/multi-pattern-01.jpg.asset.json` through `...-05.jpg.asset.json` | 5 | No |
| `src/assets/gallery/rustic-punch/rustic-punch-01.jpg.asset.json` through `...-05.jpg.asset.json` | 5 | No |
| `src/assets/gallery/uni/uni-01.jpg.asset.json` through `...-05.jpg.asset.json` | 5 | No |
| `src/assets/gallery/wood/wood-01.jpg.asset.json` through `...-05.jpg.asset.json` | 5 | No |
| `src/assets/brochures/concrete-stone.pdf.asset.json` → `CDK_Concrete_Stone_Collection_WebCatalogue.pdf` | 1 | Yes: `public/catalogue/CDK_Concrete_Stone_Collection_WebCatalogue.pdf` (but runtime URL still points to Lovable) |
| `src/assets/brochures/decor-series.pdf.asset.json` → `CDK_Decor_Series_Collection_WebCatalogue.pdf` | 1 | Yes: `public/catalogue/CDK_Decor_Series_Collection_WebCatalogue.pdf` (runtime URL still points to Lovable) |
| `src/assets/brochures/la-pared.pdf.asset.json` → `CDK_La_Pared_Collection_WEB_Catalogue.pdf` | 1 | Yes: `public/catalogue/CDK_La_Pared_Collection_WEB_Catalogue.pdf` (runtime URL still points to Lovable) |
| `src/assets/brochures/marble.pdf.asset.json` → `CDK_Marble_Look_Collection_WEB_Catalogue.pdf` | 1 | Yes: `public/catalogue/CDK_Marble_Look_Collection_WEB_Catalogue.pdf` (runtime URL still points to Lovable) |
| `src/assets/brochures/metal-sugar-effect.pdf.asset.json` → `METAL_SUGAR_EFFECT_WEB_CATALOGUE_ultralight.pdf` | 1 | Yes: `public/catalogue/METAL_SUGAR_EFFECT_WEB_CATALOGUE_ultralight.pdf` (runtime URL still points to Lovable) |
| `src/assets/brochures/multi-pattern.pdf.asset.json` → `MULTI_PATTERN_WEB_CATALOGUE_ultralight.pdf` | 1 | Yes: `public/catalogue/MULTI_PATTERN_WEB_CATALOGUE_ultralight.pdf` (runtime URL still points to Lovable) |
| `src/assets/brochures/rustic-punch.pdf.asset.json` → `RUSTIC_PUNCH_WEB_CATALOGUE_ultralight.pdf` | 1 | Yes: `public/catalogue/RUSTIC_PUNCH_WEB_CATALOGUE_ultralight.pdf` (runtime URL still points to Lovable) |
| `src/assets/brochures/uni.pdf.asset.json` → `UNI_COLLECTION_WEB.pdf` | 1 | Yes: `public/catalogue/UNI_COLLECTION_WEB.pdf` (runtime URL still points to Lovable) |
| `src/assets/brochures/wood.pdf.asset.json` → `WOOD_LOOK_COLLECTION_WEB.pdf` | 1 | Yes: `public/catalogue/WOOD_LOOK_COLLECTION_WEB.pdf` (runtime URL still points to Lovable) |

Every pointer above contains a distinct UUID in its full URL; the pointer JSON files provide the exact UUIDs. The gallery pattern rows enumerate all 45 gallery URLs and pointer files; the brochure rows enumerate all 9 PDF URLs. The complete machine-readable references are the corresponding source JSON files plus `src/data/gallery.ts`.

`public/` contains 226 files. The only direct public path found in source is `/favicon.png`. By literal path scan, the other 225 public files have no direct reference; the 9 catalogue PDFs are basename matches to Lovable pointer targets, but are not served from those paths by current code. Thus all public assets except the favicon are operationally unreferenced at their public paths. Other image families in public include `BATHROOM PIC/`, `DISPLAY AND AESTHETICS/`, `EXTERIOR & STAIR CASE/`, `INTERIOR SPACES imag/`, `KITCHEN PICT/`, `WALL TILES PICT/`, `Product page hero images/`, and `book cover/`. `NEW CDK BILLBOARDS.pdf` is among the product-page hero directory files. There are also five imported image files in `src/assets` (`hero-lobby.jpg`, `material-detail.jpg`, `project-corporate.jpg`, `project-hospitality.jpg`, `project-residence.jpg`); they are outside `public/`, contrary to the stated asset organization.

## 4. Lovable-specific dependencies and services

- Package `@lovable.dev/vite-tanstack-config` and its import in `vite.config.ts`: Lovable’s Vite/TanStack configuration wrapper. Replace with equivalent direct Vite, TanStack Start, React, and Cloudflare plugin configuration after confirming its current behavior.
- The Lovable project/editor links and `get-it-right-tiles.lovable.app` in README are platform URLs/documentation, not application runtime dependencies.
- `/__l5e/assets-v1/...` pointer service and `.asset.json` imports are Lovable-hosted asset delivery. Replace with local `/...` public URLs (or another explicitly chosen asset host) and map actual filenames.
- `src/integrations/supabase/previewAuthStorage.ts` contains Lovable editor storage broker/probe integration (`__lovable_storage_probe__`); `client.ts` wires that preview storage. Replace with standard Supabase browser auth storage (normally local storage with appropriate SSR cookie/session handling) for a standalone deployment.
- `LOVABLE_DB_MIGRATION_URL` in `drizzle.config.ts` is a Lovable-named migration connection variable. Replace/rename with a deployment-neutral database URL variable and managed secret configuration.
- `bunfig.toml` exempts the Lovable config package from Bun’s package minimum-release-age policy.
- No runtime AI model, generation endpoint, or AI API package/service was found in application code. AI-assisted editing in Lovable is an editor capability; replacement is the chosen development workflow, not an in-site AI feature.

## 5. Supabase backend

- **Auth:** Supabase Auth password sign-in/sign-out and account creation UI in `/admin/projects`; server middleware validates bearer tokens/claims. Super Admin can invite a user by email using Auth Admin API.
- **Tables:** `public.projects` stores project title, sector, location, summary, specification, image path/alt, sort order, published status, and timestamps. `public.user_roles` associates auth user IDs with `admin` or `super_admin`. The role enum and policies are defined in seven SQL migrations; `drizzle/schema.ts` itself is blank.
- **Storage:** bucket `cdk-project-images`; admin uploads, replaces and deletes project images. Migrations restrict image reads to admins and published-project image access; migration 0003 removes broad public reads. Public project pages receive temporary signed image URLs from a server function.
- **RLS and roles:** published projects are readable by anon/authenticated users; admins can read all projects and create/update/delete projects. Users can read their own role; Super Admin policies and guarded SQL functions control role management. A migration trigger assigns the initial admin role to a hardcoded company email address. Server-side Supabase service-role client is used for Auth Admin operations and signed URLs. No evidence of other application tables or Supabase Edge Functions was found; server functions are TanStack Start functions in `src/lib/`.
- **Admin panel scope:** `/admin/projects` edits only the projects table and project image bucket, with publish status/order. Its team access component manages roles/invitations for Super Admins. It does not edit collections, catalogue PDFs, site copy, contact information, product data, gallery/hero images, or general page content.

## 6. Forms and submission behavior

- **Contact:** `/contact-us` validates required name/email/message in the browser, builds an email subject/body, and navigates to `mailto:sales@cdkindustries.com`. A status panel says the email client should open. No server submission, database write, or automatic email occurs; delivery only happens if the visitor sends from their mail app.
- **Datasheet:** `DatasheetForm` on collection pages builds a `mailto:` request with collection, name, practice, email, location, and brief, then opens the visitor’s mail client. Nothing is stored or sent automatically.
- **Quote:** there is no separate quote-processing form/backend. “Request Quote” links route to `/contact-us`, which uses the Contact behavior above. Other quote links may directly use `mailto:`. No lead capture table, email provider, or server-side submission endpoint was found.

## 7. Security

- `.env` exists in the project root. `.gitignore` does not ignore `.env` or `.env.*`. Because `.git` is absent, whether it is tracked or appears in history is unknown. Treat this as high risk until checked in the original Git repository; avoid committing it and rotate any real secrets if historical exposure is confirmed.
- `.env` variable names only: `SUPABASE_PROJECT_ID`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL`, `VITE_SUPABASE_PROJECT_ID`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_URL`. Secret values were not displayed. Publishable keys and URLs are expected in browser code; the service-role key is only referenced by `src/integrations/supabase/client.server.ts` and server functions in the inspected code. It was not found embedded as a literal in client code. The service-role key variable was not among the names read from `.env`; verify deployment configuration without exposing its value.
- Hardcoded admin email and an assigned role are policy/application facts in migrations, not secret values. Protect migration files and review whether that bootstrap account is intended.

## 8. Admin-editable versus fixed content

- Admin-editable content is limited to project portfolio entries: title, sector, location, summary, specification, image/alt text, order, and published state. Admin uploads a photo to Supabase Storage. Super Admins can invite/manage Admin and Super Admin roles.
- Collection names, product/size/finish specifications, datasheet/catalogue links, marketing copy, FAQs, contact channels, distributor information, homepage imagery, collection covers/gallery images, and all other route content are source-controlled/hardcoded. `src/data/collections.ts`, `src/data/collection-products.ts`, and route/component files are not wired to admin content editing.

## 9. Documentation

- `README.md` is not a useful developer README: it is a long brand/website critique and positioning narrative, includes Lovable editor/live-site promotional text, and instructs Node/npm despite Bun being the project package manager. It omits reliable local setup, required environment variable names, build/deployment steps, Supabase migrations, admin behavior, and asset migration status.
- No `AGENTS.md` was found in the repository. Add project contributor instructions when implementation work begins.

## Risks ranked by severity

1. **Critical — secrets/Git provenance unknown:** `.env` is not ignored and Git history cannot be inspected because `.git` is missing. Exposure cannot be ruled out.
2. **High — asset URLs depend on Lovable:** 64 pointer files plus hardcoded gallery/catalogue URLs still use `/__l5e/assets-v1/`; only 9 PDFs have matching public basenames, and no code maps them to public URLs. Most public images are unreachable from code.
3. **High — forms do not deliver leads automatically:** Contact and datasheet flows depend on the visitor’s configured email app; quote is just a link to Contact. No persistent capture or server-side email delivery.
4. **High — admin/bootstrap security needs environment verification:** privileged server functions require a service-role secret and migrations contain a hardcoded role bootstrap email. Confirm deployed secret configuration, RLS migration state, and bootstrap account intent.
5. **Medium — build/runtime unverified:** Bun and dependencies are absent; build and development server could not be run. Required environment variables may also be absent or incomplete in deployment.
6. **Medium — content maintenance risk:** most website content is hardcoded and cannot be changed in `/admin`; assets are stored in several locations with inconsistent naming and format.
7. **Low — documentation drift:** README says npm and continues to describe Lovable ownership workflow; no AGENTS.md.

## Proposed fix order (not started)

1. Recover/confirm the real Git checkout, remote, branch, worktree state, and history; verify `.env` is ignored and tracked nowhere, rotate exposed credentials if needed, and review server-only secret handling.
2. Install Bun, run `bun install`, start the app, then run the production build and capture actual errors.
3. Replace all Lovable asset pointer dependencies with verified files under `public/`; map every image and PDF intentionally, verify rendered routes, and decide which of the 225 unreferenced public files are needed.
4. Decide and implement explicit server-side lead handling for Contact, datasheet, and Quote (or clearly retain mailto behavior); only then add storage/email provider and user-facing confirmation.
5. Verify Supabase production migrations, RLS, storage policies, service-role secret binding, and admin bootstrap/role management.
6. Replace Lovable config/storage/migration URL dependencies where needed, then document Bun setup, env variable names, deployment, migrations, and admin capabilities in README and add AGENTS.md.
7. Decide which site copy/assets need admin editing and design the content model/admin scope accordingly.

### Exact public file inventory

Direct source-code references were checked against every public path. Only public/favicon.png has a direct reference. The nine catalogue PDFs have names used by /__l5e pointer targets, but code does not request their public URLs. All other files below have no source reference.

| File under public/ | Referenced by code? |
|---|---|
| BATHROOM PIC/Change_bathroom_vibe_modern_touch_202607311240.webp | No |
| BATHROOM PIC/Change_bathroom_vibe_modern_touch_202608061346.webp | No |
| BATHROOM PIC/Change_mirror_reflection_to_bath…_202607311211.webp | No |
| BATHROOM PIC/Change_shower_wall_tiles_2K_202608101200.webp | No |
| BATHROOM PIC/Change_wall_tile_design_2K_202608061521.webp | No |
| BATHROOM PIC/Changing_wall_tiles_on_images_202608061445.webp | No |
| BATHROOM PIC/fn1.webp | No |
| BATHROOM PIC/fn2.webp | No |
| BATHROOM PIC/Generating_glossy_wall_tile_inte…_202608101018.webp | No |
| BATHROOM PIC/Generating_modern_minimalist_int…_2K_202608101058.webp | No |
| BATHROOM PIC/Generating_modern_minimalist_int…_2K_202608101100.webp | No |
| BATHROOM PIC/Generating_modern_wall_tile_inte…_202608101049.webp | No |
| BATHROOM PIC/Modernizing_bathroom_interior_de…_2K_202608100951.webp | No |
| BATHROOM PIC/Modern_bathroom_renovation_accents_2K_202608061413.webp | No |
| BATHROOM PIC/Modern_bathroom_renovation_accents_2K_202608061414.webp | No |
| BATHROOM PIC/Modern_bathroom_renovation_with_…_202608061301.webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202607311428.webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202607311435.webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202607311455.webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202607311512.webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202607311522.webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202607311543.webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202607311549 (1).webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202607311549.webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202607311550.webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202607311552.webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202607311553.webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202607311615.webp | No |
| BATHROOM PIC/Modern_minimal_bathroom_renovation_2K_202608061248.webp | No |
| BATHROOM PIC/Redesigning_bathroom_with_modern…_2K_202608061522.webp | No |
| BATHROOM PIC/Redesigning_bathroom_with_modern…_2K_202608101122.webp | No |
| BATHROOM PIC/Redesigning_room_with_modern_items_202608061544.webp | No |
| BATHROOM PIC/Replace_bathroom_tiles_with_slab_202607311504.webp | No |
| BATHROOM PIC/Replace_bathroom_tiles_with_slab_202607311514.webp | No |
| BATHROOM PIC/Replace_shower_wall_tiles_2K_202608100959.webp | No |
| BATHROOM PIC/Replace_shower_wall_tiles_design_202608101302.webp | No |
| BATHROOM PIC/Replace_shower_wall_tile_design_202608101247.webp | No |
| BATHROOM PIC/Replace_wall_tiles_with_image_202607311617.webp | No |
| BATHROOM PIC/Replace_wall_tiles_with_image_202608061527.webp | No |
| BATHROOM PIC/Replace_wall_tiles_with_slab_202608061427.webp | No |
| book cover/Adding_space_to_design_2K_20260918161123.webp | No |
| book cover/concrete.webp | No |
| book cover/DECOR_SERIES.webp | No |
| book cover/Edit_book_cover_designs_2K_20260918105436.webp | No |
| book cover/landing_page.webp | No |
| book cover/la_pared.webp | No |
| book cover/marble.webp | No |
| book cover/metal_sugar_effect.webp | No |
| book cover/multi_pattern.webp | No |
| book cover/rustic.webp | No |
| book cover/uni.webp | No |
| book cover/wood.webp | No |
| catalogue/CDK_Concrete_Stone_Collection_WebCatalogue.pdf | No direct public URL; basename appears in a Lovable pointer |
| catalogue/CDK_Decor_Series_Collection_WebCatalogue.pdf | No direct public URL; basename appears in a Lovable pointer |
| catalogue/CDK_La_Pared_Collection_WEB_Catalogue.pdf | No direct public URL; basename appears in a Lovable pointer |
| catalogue/CDK_Marble_Look_Collection_WEB_Catalogue.pdf | No direct public URL; basename appears in a Lovable pointer |
| catalogue/METAL_SUGAR_EFFECT_WEB_CATALOGUE_ultralight.pdf | No direct public URL; basename appears in a Lovable pointer |
| catalogue/MULTI_PATTERN_WEB_CATALOGUE_ultralight.pdf | No direct public URL; basename appears in a Lovable pointer |
| catalogue/RUSTIC_PUNCH_WEB_CATALOGUE_ultralight.pdf | No direct public URL; basename appears in a Lovable pointer |
| catalogue/UNI_COLLECTION_WEB.pdf | No direct public URL; basename appears in a Lovable pointer |
| catalogue/WOOD_LOOK_COLLECTION_WEB.pdf | No direct public URL; basename appears in a Lovable pointer |
| DISPLAY AND AESTHETICS/ChatGPT Image Jul 21, 2026, 09_12_17 AM.webp | No |
| DISPLAY AND AESTHETICS/GENERATE_ANOTHER_IMAGE_USING_THE_202606260900.webp | No |
| DISPLAY AND AESTHETICS/GENERATE_AN_EDITORIAL_IMAGE_OF_202606291154.webp | No |
| DISPLAY AND AESTHETICS/GENERATE_AN_EDITORIAL_IMAGE_OF_202606291335 (1).webp | No |
| DISPLAY AND AESTHETICS/GENERATE_AN_EDITORIAL_IMAGE_OF_202606291416.webp | No |
| DISPLAY AND AESTHETICS/GENERATE_AN_IMAGE_OF_A_202606231530.webp | No |
| DISPLAY AND AESTHETICS/GENERATE_A_BEAUTIFUL_BALCONY_SPACE_202606080851 (1).webp | No |
| DISPLAY AND AESTHETICS/GENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171336 (1).webp | No |
| DISPLAY AND AESTHETICS/GENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171336.webp | No |
| DISPLAY AND AESTHETICS/GENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171343.webp | No |
| DISPLAY AND AESTHETICS/GENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171353.webp | No |
| DISPLAY AND AESTHETICS/GENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171502 (1).webp | No |
| DISPLAY AND AESTHETICS/GENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171502 (2).webp | No |
| DISPLAY AND AESTHETICS/GENERATE_A_VERY_LUXURIOUS_SPACE_202606051617.webp | No |
| DISPLAY AND AESTHETICS/gGENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606161607.webp | No |
| DISPLAY AND AESTHETICS/gGENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606161622 (1).webp | No |
| DISPLAY AND AESTHETICS/gGENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606161622.webp | No |
| DISPLAY AND AESTHETICS/gGENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606161655 (1).webp | No |
| DISPLAY AND AESTHETICS/gGENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171012.webp | No |
| DISPLAY AND AESTHETICS/gGENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171013 (1).webp | No |
| DISPLAY AND AESTHETICS/gGENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171013.webp | No |
| DISPLAY AND AESTHETICS/gGENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171014.webp | No |
| DISPLAY AND AESTHETICS/gGENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171030.webp | No |
| DISPLAY AND AESTHETICS/gGENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171032.webp | No |
| DISPLAY AND AESTHETICS/gGENERATE_A_VERY_LUXURIOUS,_ICONIC,_202606171037 (1).webp | No |
| DISPLAY AND AESTHETICS/Hotel_wall_portrait_design_2K_202607220935.webp | No |
| DISPLAY AND AESTHETICS/Luxurious_hotel_bathroom_accent_…_202607221029.webp | No |
| DISPLAY AND AESTHETICS/Luxurious_space_wall_design_2K_202607070926.webp | No |
| DISPLAY AND AESTHETICS/Luxurious_space_with_wall_tiles_202607201053.webp | No |
| DISPLAY AND AESTHETICS/MAKING_USE_OF_THE_1ST_202606291115.webp | No |
| DISPLAY AND AESTHETICS/ON_THE_EMPTY_SIDE_OF_202606260843.webp | No |
| DISPLAY AND AESTHETICS/remove_allthe_texts_and_the_202606291154.webp | No |
| DISPLAY AND AESTHETICS/REMOVE_ALL_THETEXTS_2K_202606290907.webp | No |
| DISPLAY AND AESTHETICS/remove_all_the_texts_2K_202606291032.webp | No |
| DISPLAY AND AESTHETICS/replace_the_entire_tiles_in_202606241522.webp | No |
| DISPLAY AND AESTHETICS/replace_the_entire_tiles_in_202606241536.webp | No |
| DISPLAY AND AESTHETICS/Replace_tiles_with_new_designs_202607231259.webp | No |
| DISPLAY AND AESTHETICS/Replace_tiles_with_new_designs_202607231301.webp | No |
| DISPLAY AND AESTHETICS/Replace_tile_with_replicated_pat…_202607291643.webp | No |
| DISPLAY AND AESTHETICS/Showroom_displaying_tile_rack_2K_202608101622.webp | No |
| DISPLAY AND AESTHETICS/Showroom_displaying_wooden_tiles_2K_202608101654.webp | No |
| DISPLAY AND AESTHETICS/Tile_display_rack_showroom_gener…_202608101624.webp | No |
| DISPLAY AND AESTHETICS/UNI COLLECTION FRONT PAGE.webp | No |
| EXTERIOR & STAIR CASE/Change_floor_tiles_2K_202608071631.webp | No |
| EXTERIOR & STAIR CASE/Change_floor_tiles_2K_202608081015.webp | No |
| EXTERIOR & STAIR CASE/Change_floor_tiles_pattern_2K_202608081021.webp | No |
| EXTERIOR & STAIR CASE/GENERATE_AN_IMAGE_WHERE_THE_202607021350.webp | No |
| EXTERIOR & STAIR CASE/Hotel_patio_wall_tiles_2K_202607221343.webp | No |
| EXTERIOR & STAIR CASE/Hotel_patio_wall_tiles_2K_202607221344.webp | No |
| EXTERIOR & STAIR CASE/Hotel_patio_wall_tiles_2K_202607221350.webp | No |
| EXTERIOR & STAIR CASE/Luxurious_exterior_space_floor_t…_202607021240.webp | No |
| EXTERIOR & STAIR CASE/Luxurious_minimalist_balcony_flo…_2K_202607210916.webp | No |
| EXTERIOR & STAIR CASE/Luxurious_minimalist_corridor_fl…_2K_202607210843.webp | No |
| EXTERIOR & STAIR CASE/Modernizing_image_items_while_re…_202608081048.webp | No |
| EXTERIOR & STAIR CASE/Modify_image_to_modern_style_202608081031.webp | No |
| EXTERIOR & STAIR CASE/Redesigning_image_with_modern_el…_202608081048.webp | No |
| EXTERIOR & STAIR CASE/Redesigning_room_with_modern_ele…_202608081005.webp | No |
| EXTERIOR & STAIR CASE/Redesigning_room_with_modern_min…_202608081005.webp | No |
| EXTERIOR & STAIR CASE/Redesign_room_with_modern_items_202608081044.webp | No |
| EXTERIOR & STAIR CASE/Remove_wall_tiles_and_paint_202608071640.webp | No |
| EXTERIOR & STAIR CASE/Replace_floor_and_staircase_tiles_202608071025.webp | No |
| EXTERIOR & STAIR CASE/Replace_floor_tiles_in_image_202608081022.webp | No |
| EXTERIOR & STAIR CASE/Replace_floor_tiles_with_image_202608081015.webp | No |
| favicon.png | Yes (`/favicon.png`) |
| INTERIOR SPACES imag/Change_floor_and_skirting_tiles_202608071705.webp | No |
| INTERIOR SPACES imag/Change_floor_tiles_2K_202608071631 (1).webp | No |
| INTERIOR SPACES imag/Change_floor_tiles_2K_202608071707.webp | No |
| INTERIOR SPACES imag/Change_floor_tiles_2K_202608081014.webp | No |
| INTERIOR SPACES imag/Change_floor_tiles_image_2K_202608071039.webp | No |
| INTERIOR SPACES imag/Change_floor_tiles_image_2K_202608071114.webp | No |
| INTERIOR SPACES imag/Change_floor_tiles_image_2K_202608072352.webp | No |
| INTERIOR SPACES imag/Change_floor_tiles_to_wood_202608080028.webp | No |
| INTERIOR SPACES imag/Change_floor_tile_design_2K_202608072354.webp | No |
| INTERIOR SPACES imag/Change_floor_tile_pattern_2K_202608071109.webp | No |
| INTERIOR SPACES imag/Designing_modern_tiled_floor_space_202608051104.webp | No |
| INTERIOR SPACES imag/Dining_area_with_tiled_floor_202607301508.webp | No |
| INTERIOR SPACES imag/Generating_modern_building_floor…_2K_202608070846.webp | No |
| INTERIOR SPACES imag/Hotel_staircase_lobby_tiles_2K_202607301508.webp | No |
| INTERIOR SPACES imag/Living_room_with_floor_tiles_202607211700.webp | No |
| INTERIOR SPACES imag/Luxurious_minimalist_interior_be…_2K_202607021145.webp | No |
| INTERIOR SPACES imag/Luxurious_minimalist_interior_be…_2K_202607031036.webp | No |
| INTERIOR SPACES imag/Luxurious_minimalist_interior_be…_2K_202607210844.webp | No |
| INTERIOR SPACES imag/Luxurious_space_with_wall_tiles_202607151016.webp | No |
| INTERIOR SPACES imag/Luxury_heels_on_polished_floor_202608031515.webp | No |
| INTERIOR SPACES imag/Luxury_heels_on_polished_floor_202608031521.webp | No |
| INTERIOR SPACES imag/Modernize_dining_room_interior_d…_202608080100.webp | No |
| INTERIOR SPACES imag/Modernize_image_interior_design_…_202608081112.webp | No |
| INTERIOR SPACES imag/Modernizing_image_furniture_and_…_202608061636.webp | No |
| INTERIOR SPACES imag/Modernizing_image_furniture_and_…_202608080051.webp | No |
| INTERIOR SPACES imag/Modernizing_image_interior_and_f…_202608061658.webp | No |
| INTERIOR SPACES imag/Modernizing_image_items_and_decor_202608080034.webp | No |
| INTERIOR SPACES imag/Modernizing_interior_design_of_room_202608080055.webp | No |
| INTERIOR SPACES imag/Modernizing_interior_image_design_2K_202608080107.webp | No |
| INTERIOR SPACES imag/Modernizing_interior_room_decor_2K_202608080034.webp | No |
| INTERIOR SPACES imag/Modernizing_interior_room_decor_2K_202608080958.webp | No |
| INTERIOR SPACES imag/Modernizing_interior_room_image_…_202608081110.webp | No |
| INTERIOR SPACES imag/Modernizing_room_decor_and_furni…_202608072344.webp | No |
| INTERIOR SPACES imag/Modernizing_room_decor_and_furni…_202608080012.webp | No |
| INTERIOR SPACES imag/Modernizing_room_decor_and_furni…_202608080041.webp | No |
| INTERIOR SPACES imag/Modernizing_room_interior_decor_…_202608080052.webp | No |
| INTERIOR SPACES imag/Redesigning_image_with_modern_fu…_202608061647.webp | No |
| INTERIOR SPACES imag/Redesigning_interior_room_elements_2K_202608071044.webp | No |
| INTERIOR SPACES imag/Redesigning_modern_minimalist_di…_2K_202608080958.webp | No |
| INTERIOR SPACES imag/Redesigning_modern_minimalist_ro…_2K_202608071656.webp | No |
| INTERIOR SPACES imag/Redesigning_room_with_modern_decor_202608071657.webp | No |
| INTERIOR SPACES imag/Redesigning_room_with_modern_decor_202608080040.webp | No |
| INTERIOR SPACES imag/Redesigning_room_with_modern_decor_202608080052.webp | No |
| INTERIOR SPACES imag/Redesigning_room_with_modern_fur…_202608080040.webp | No |
| INTERIOR SPACES imag/Redesigning_room_with_modern_fur…_202608080048.webp | No |
| INTERIOR SPACES imag/Redesigning_room_with_modern_items_202608080041.webp | No |
| INTERIOR SPACES imag/Redesigning_room_with_modern_items_202608081029.webp | No |
| INTERIOR SPACES imag/Redesigning_room_with_modern_min…_202608071701.webp | No |
| INTERIOR SPACES imag/Redesign_image_with_modern_items_202608081122.webp | No |
| INTERIOR SPACES imag/Redesign_room_with_modern_furniture_202608080018.webp | No |
| INTERIOR SPACES imag/Redesign_room_with_modern_furniture_202608080020.webp | No |
| INTERIOR SPACES imag/Remove_wall_skirtings_2K_202608070925.webp | No |
| INTERIOR SPACES imag/Replace_floor_and_skirting_tiles_202608070935.webp | No |
| INTERIOR SPACES imag/Replace_floor_tiles_image_2K_202608072354.webp | No |
| INTERIOR SPACES imag/Replace_floor_tiles_with_image_202608080000.webp | No |
| INTERIOR SPACES imag/Replace_floor_tiles_with_wooden_202608080018.webp | No |
| INTERIOR SPACES imag/Replace_floor_tiles_with_wood_202608081037.webp | No |
| INTERIOR SPACES imag/UNI COLLECTION BACK PAGE 1.webp | No |
| INTERIOR SPACES imag/UNIC LGY.webp | No |
| INTERIOR SPACES imag/UNIC RGY.webp | No |
| INTERIOR SPACES imag/UNIC WHITE.webp | No |
| KITCHEN PICT/Change_kitchen_accent_wall_tiles_202608101008.webp | No |
| KITCHEN PICT/Modernizing_kitchen_interior_design_2K_202608100951.webp | No |
| KITCHEN PICT/Redesigning_kitchen_with_modern_…_202608100948.webp | No |
| KITCHEN PICT/Redesigning_modern_kitchen_interior_2K_202608080027.webp | No |
| KITCHEN PICT/Redesigning_modern_minimalist_ki…_2K_202608100921.webp | No |
| KITCHEN PICT/Redesign_modern_minimal_kitchen_…_202608080027.webp | No |
| Product page hero images/CONCRETE AND STONE.jpg.jpeg | No |
| Product page hero images/LA PARED.jpg.jpeg | No |
| Product page hero images/MARBLE (2).jpg.jpeg | No |
| Product page hero images/MULTI PATTERN.jpg.jpeg | No |
| Product page hero images/NEW CDK BILLBOARDS.pdf | No |
| Product page hero images/RUSTIC PUNCH.jpg.jpeg | No |
| Product page hero images/UNI.jpg.jpeg | No |
| Product page hero images/WALL METAL SUGAR EFFECT.jpg.jpeg | No |
| Product page hero images/WOOD (2).jpg.jpeg | No |
| WALL TILES PICT/Change_ceiling_chairs_wall_decors_202607311632.webp | No |
| WALL TILES PICT/Change_ceiling_chairs_wall_decors_202607311633.webp | No |
| WALL TILES PICT/Change_wall_and_floor_tiles_202608070947.webp | No |
| WALL TILES PICT/Change_wall_tiles_design_2K_202608081141.webp | No |
| WALL TILES PICT/Change_wall_tiles_image_design_202608081142.webp | No |
| WALL TILES PICT/Modernizing_image_items_while_pr…_202608072345.webp | No |
| WALL TILES PICT/Modernizing_interior_design_items_2K_202608071643.webp | No |
| WALL TILES PICT/Modernizing_interior_space_while…_2K_202608100926.webp | No |
| WALL TILES PICT/Modernizing_room_decor_while_pre…_202608071014.webp | No |
| WALL TILES PICT/Modernizing_room_interior_elements_2K_202608061500.webp | No |
| WALL TILES PICT/Modern_minimal_space_renovation_2K_202607311630.webp | No |
| WALL TILES PICT/Redesigning_modern_outdoor_space_2K_202608081155.webp | No |
| WALL TILES PICT/Redesigning_outdoor_space_with_m…_202608081152 (1).webp | No |
| WALL TILES PICT/Redesigning_outdoor_space_with_m…_202608081152.webp | No |
| WALL TILES PICT/Redesigning_room_with_modern_fur…_202608071637.webp | No |
| WALL TILES PICT/Redesigning_room_with_modern_items_202608061514.webp | No |
| WALL TILES PICT/Redesigning_room_with_modern_items_202608070935.webp | No |
| WALL TILES PICT/Redesigning_room_with_modern_items_202608071101.webp | No |
| WALL TILES PICT/Redesigning_room_with_modern_items_202608072359.webp | No |
| WALL TILES PICT/Redesign_image_with_modern_items_202608061537.webp | No |
| WALL TILES PICT/Redesign_room_with_modern_furniture_202608100920.webp | No |
| WALL TILES PICT/Redesign_room_with_modern_items_202608101246.webp | No |
| WALL TILES PICT/Redesign_room_with_modern_items_202608101303.webp | No |
| WALL TILES PICT/Replace_wall_tiles_with_image_202607311628.webp | No |
| WALL TILES PICT/Replace_wall_tiles_with_new_202608081139.webp | No |

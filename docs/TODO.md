# Before public launch

- Replace the random collection gallery placeholders through the CMS and verify each image matches its collection.
- Replace the Decor Series cover used as its hero with a dedicated hero image when one is supplied.
- Keep the site private until the placeholder galleries have been replaced and reviewed.
Page heroes are random placeholders; replace via CMS before launch.
- Real showroom photos; Abuja address and hours; confirm Sagamu showroom hours with CDK; rename distributors.* keys to showrooms.* in docs/CMS_REGISTRY.csv before CMS Phase 1.
- Before public launch run bun scripts/list-placeholders.mjs and replace every item, including showroom photos.
Ribbon brochure list follows the collections data; rerun bun run brochures:sizes when PDFs change.
Check the map pin sits on the Sagamu premises.
Compendium stand-in images are placeholders; Abuja photos 02-06 are stand-ins
Move Compendium body text into the CMS registry (CMS phase 4); real photos to replace Compendium stand-ins
Prune unused global.footer.* registry keys in CMS phase 4
Register calculator copy and prune old calculator keys in CMS phase 4
Confirm the factory photos show the Sagamu plant and correct captions if the process stage names are known
Cloudflare/host secrets to set: SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, INQUIRY_NOTIFY_TO, INQUIRY_FROM, INQUIRY_HASH_SALT

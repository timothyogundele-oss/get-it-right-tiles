# Roadmap — Continue CDK website to original site structure

Reference: https://cdkindustriesng.com/ (unreachable from sandbox; audited via web search + user-uploaded look-book covers)

## Constraints
- Preserve existing UI/design system (bone/ink/clay, Instrument Serif + Inter), homepage, routes architecture.
- Uploaded look-book covers = collection covers for: Concrete & Stone, Uni, Marble, Rustic Punch, La Pared, Wood, Decor Series, Metal Sugar Effect, Multi Pattern.
- "Insert image here" placeholders ONLY where images are missing.
- No fabricated data: contact details, FAQ, copy from verified sources; distributor data pending.

## Tasks
- [x] Audit project + reference site structure
- [x] Upload 9 look-book covers to Lovable Assets
- [x] ImagePlaceholder component (aspect-ratio, neutral, "Insert image here — label")
- [x] Rewrite src/data/collections.ts to the 9 standalone CDK collections with verified brochure data and PDF links
- [x] Update Collections.tsx homepage section + collections.index.tsx + collections.$slug.tsx to new data (product cards with placeholders)
- [x] Nav: Collections dropdown, new page links, mobile menu
- [x] New pages: company, areas, distributors (honest UI), tiles-calculator (3-step flow), faq (accordion), contact-us (verified NAP + mailto form)
- [x] Homepage: add calculator/catalogue promo band (keep all existing sections)
- [x] Footer: real links + verified contact info
- [x] Calculator wastage logic test
- [x] Verify desktop/mobile, build green, final report
- [x] Menu restructure: About Us dropdown (Company, Areas, Distributors, FAQ, Blog), Collections, Contact Us, Tiles Calculator; header button = Request Quote; new honest /blog page; footer links updated

- [x] Brochure upgrade: 9 collection PDFs + 45 gallery images uploaded as assets; Collections submenu in nav; brochure write-up summary on each page, PDF download card, 5-image gallery + "view more" link
- [x] CDK logo: user's transparent logo in nav/footer without a background plate; matching transparent favicon
- [ ] AI lead scoring: score new contact/datasheet leads with Lovable AI, summarize them and flag call-worthy leads (awaits CDK ideal-customer criteria and lead-form integration)
- [x] Replace About Us → Areas with an Our Projects portfolio and admin-managed project CMS; admin email: timothy.ogundele@cdkindustries.com
- [ ] Populate the portfolio with verified CDK project details and real photography (awaiting approved project content and images)
- [x] Promote timothy.ogundele@cdkindustries.com to Super Admin on account creation; add protected invitations and role management for Admin and Super Admin accounts
- [ ] Create and confirm the designated Super Admin login (awaiting Timothy to enter a password in the account screen)

## Verified sources
- Contact: +234 906 206 9918 / +234 906 268 4840, sales@cdkindustries.com, Sagamu Interchange (After FRSC Station), Lagos-Ibadan Expressway, P.O. Box 833 Sagamu, Ogun State
- Catalogue PDF: https://cdkindustriesng.com/wp-content/uploads/2025/12/CDK-TILES-CATALOGUE.pdf
- Technical spec PDF: https://cdkindustriesng.com/wp-content/uploads/2023/11/CDK-Technical-Specification.pdf

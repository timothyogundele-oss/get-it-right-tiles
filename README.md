# Premium Pitch Perfect

Sat with the live site, walked every page, and pulled what passes for "customer comments" out of the press and social trail since the site itself barely has any. Before the rebuild, here's the honest read — peer to peer.

## The core problem: the site argues *against* its own premium positioning

This is the headline, and it's a brand problem before it's a web problem. The homepage literally says *"premium quality shouldn't come with a premium price tag,"* *"competitively priced,"* *"fit your budget."* No serious premium manufacturer on earth — Atlas Concorde, Laminam, RAK, Iris Ceramica — leads with affordability. We're spending money to talk ourselves down-market while claiming to be the high-end Nigerian brand. That single contradiction undermines everything else.

**Brand & message**

- Slogans are hollow and repeated three times in the slider: "Inspired by Beautiful," "Best in the art of tiles." No proprietary idea. Meanwhile our actual campaign line — *"Get It Right. You Can't Afford to Do It Again"* — appears nowhere on our own website.

- No brand story, no heritage, and zero leverage of the Chagoury Group association — one of our strongest credibility assets, completely invisible.

**Credibility (this is fatal for a specifier brand)**

- "MEET OUR CUSTOMERS" is a wall of unlabelled logos with filenames like `download-6` and `2-1`. No named projects, no installation photography, no case studies. We've tiled the Colossus Hotel and been endorsed by ACAN's President — none of it is shown.

- No testimonials on-site at all. The strong distributor and architect quotes that exist (Businessday, BellaNaija) never made it onto the property.

- Accreditation logos (SON, MAN, NEPC) are decorative. The specs an architect actually needs — EN 14411 / ISO 13006, CE, slip rating (R/DCOF), PEI, the ≤0.5% water absorption proof — are claimed in prose, never substantiated.

**Product & technical**

- No real catalogue. You cannot browse, filter, or see formats/finishes/SKUs. Just loose JPEGs (`black-peARL.jpeg`). No product pages, no datasheets, no sample ordering — table stakes globally.

- Taxonomy contradicts itself: the menu lists six collections, the Collections page shows nine.

**Hygiene that instantly reads "not premium"**

- Quote and "Get In Touch" links jump to a third-party domain (`cdk.eritsomservices.com.ng`) — a trust red flag and broken brand continuity.

- "Learn More" on About is a dead `#` link. Legacy `.php` pages are still live with *different* phone numbers and a different email, so our NAP is inconsistent (bad for SEO and trust).

- A live **Google+** social link — dead since 2019. Footer says "2026 ©" over 2023 content. Heavy unoptimised images on a Slider Revolution build — slow on the Nigerian mobile networks where most of our traffic actually is.

**Commercial misses**

- No distributor locator, despite distributor activation being our single biggest commercial problem. No architect/specifier portal (CAD/BIM, datasheets). No audience segmentation — homeowner, architect, distributor, project buyer all dumped in one generic funnel pointing at one off-domain CTA.

---

Now the rebuild. I've built a working international-standard homepage benchmarked against the Italian/global premium players — repositioned to *earn* the premium claim, structured around the credibility and specifier logic those brands win on, and using our own campaign line and real assets so it's a true rebuild of *our* site, not a mockup.

What I changed and why — the strategic logic behind the rebuild, since you'll likely be defending this to the MD and a web vendor:

**The repositioning.** I killed the "affordable / competitive price" message entirely and built the whole page around the cost of *getting it wrong* — using our own campaign line, *"Get It Right. You Can't Afford to Do It Again,"* as the hero. That reframes price from a weakness into the reason to buy CDK. It's the same move Atlas Concorde and Laminam make: never argue cheap, argue consequence.

**Credibility is now the spine, not a logo wall.** The "MEET OUR CUSTOMERS" filename gallery is gone. In its place: a Reference Projects section with a real, attributed testimony (the ATN/distributor quote from Businessday — "not biscuits like others"), and audience-tagged project cards. This is the single biggest lever for the specifier audience and it cost us nothing — the proof already existed, it just wasn't on the site.

**Technical authority is presented as engineering, not decoration.** ≤0.5% absorption, EN 14411 / ISO 13006, rectified, PEI Class — surfaced as hard specification, the way architects actually evaluate. Datasheets positioned as "on request" so we capture the lead.

**Three honest audience doors** (Homeowner / Architect & Specifier / Distributor & Trade) instead of one off-domain "Request Quote." The Distributor path directly serves our real commercial problem — activation.

**Hygiene fixed in the build:** one consistent NAP, Chagoury Group surfaced as a credibility asset, Google+ removed, single clean domain, fast self-contained code, mobile-first.

Two honest caveats. First, this is a front-end standard reference — a live rebuild still needs real project photography (the genuinely missing asset; the current installation images are weak and that's a brief for the design/photo budget, not something code fixes). Second, repositioning the site away from "affordable" only holds if our pricing, packaging, and distributor conduct in-market also stop competing on discount — otherwise the site writes a cheque the channel won't honour.

Want me to take this further into a board-ready deck for the MD (problem → benchmark → rebuilt standard → what it costs to execute), or build out the Collections and Specifier-portal page templates next?

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://get-it-right-tiles.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4f56fe54-e66b-4930-9b4b-96c5e952018a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

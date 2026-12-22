# ValueWorks Local Lead Planner — Reusable Expansion Framework ($0)

Built from the NM Ramp & Home Access Planner: https://stevenamador229-rgb.github.io/nm-ramp-planner/
Status key: **Verified** = checked and live. **Proposed** = ready template, not yet executed or earning.

## 1. The repeatable model
1. **Free planning tool** for one local property problem (calculator + checklist + official help links). Useful on its own, even with zero partners.
2. **Official-help-first**: always point people to free public/nonprofit programs before paid options.
3. **Consent-first inquiry**: 5 fields, unchecked consent box, brief built on the visitor's device. Nothing is shared without explicit consent.
4. **Unclaimed public directory**: real businesses from public listings, badged "Public Directory Listing (Not Yet Claimed)" until a written agreement exists. No invented licenses, reviews, or endorsements.
5. **Attribution**: `?utm_source=&utm_medium=&utm_campaign=&ref_id=` captured in the browser and printed on every inquiry brief.
6. **Tracker**: two CSV tabs (contractor directory & outreach; lead & pilot ledger).
7. **Offer**: free pilot (first 3 qualified leads, no card, no contract) → contractor chooses pay-per-qualified-lead or fixed monthly territory.

## 2. Launch checklist for a new trade/city (all $0)
| Step | Done when |
|---|---|
| Pick trade + city | Search results are directory-heavy and no dedicated local planner exists |
| Verify official sources | Every .gov / nonprofit / permit link returns HTTP 200 on the day of publishing |
| Copy the planner template | Swap calculator logic, city names, funding programs, FAQ |
| Keep the three notices | Planning Tool Notice, Referral & Directory Disclosure, Your Privacy (deletion contact: stevenamador229@gmail.com) |
| Keep the inquiry + consent flow | Consent unchecked by default; submission and export blocked without it |
| Research 3–5 contractors | Public website, public phone, service area; license left as "check NM RLD lookup" until verified |
| Build tracking links | One link per channel and per contractor ref_id |
| QA | Desktop, mobile, Large Text, print, offline file://, consent blocking, UTM capture, zero console errors |
| Host | GitHub Pages (free) |
| Outreach | Drafts only until Steven approves/sends; never call a business a partner before written agreement |

## 3. Trade expansion map
| Trade | City focus | Planning tool | Official help to link first | Status |
|---|---|---|---|---|
| Wheelchair ramps / home access | Rio Rancho & Las Cruces | ADA 1:12 slope, landing, footprint, cost ranges | NM Ramp Project, VA HISA/SAH, Las Cruces Home Rehab | **Verified live** |
| Septic inspection & home sale | Las Cruces / Doña Ana County | Septic sizing + home-sale checklist | NM Environment Dept liquid waste rules, county | Preview built separately (see Las Cruces Septic Guide pack) |
| Aging-in-place bathrooms | Albuquerque / Rio Rancho | Walk-in shower / grab-bar planning checklist | VA HISA, NM ALTSD | Proposed |
| Home accessibility for buyers/sellers | Statewide | Zillow-tour access scorecard | Local permit offices | Checklist live inside ramp planner; standalone proposed |
| Gravel driveways / dumpsters / crane lifts | Santa Fe, Rio Rancho, Las Cruces | Tonnage / size calculators | County permits, HOA rules | Proposed (from earlier research) |

## 4. Tracking link examples
- Flyer / senior-center QR: `https://stevenamador229-rgb.github.io/nm-ramp-planner/?utm_source=print&utm_medium=qr&utm_campaign=valencia_ramp&ref_id=flyer01`
- Nextdoor / Facebook post: `https://stevenamador229-rgb.github.io/nm-ramp-planner/?utm_source=nextdoor&utm_medium=organic&utm_campaign=loslunas_access`
- Contractor demo link: `https://stevenamador229-rgb.github.io/nm-ramp-planner/?utm_source=outreach&utm_medium=email&utm_campaign=pilot_invite&ref_id=zipp_lc`

For a new trade, change `utm_campaign` to `<city>_<trade>` (e.g., `lascruces_septic`).

## 5. Pilot terms (proposed, not agreed by anyone)
- Phase 1: first 3 qualified leads free; $0, no card, no lock-in.
- Phase 2 option A: pay per qualified exclusive inquiry (proposed $35–$60); invalid numbers credited.
- Phase 2 option B: fixed monthly territory partner (proposed $150–$250/month).
- A "qualified" lead = homeowner in the contractor's service ZIP + project dimensions + explicit consent recorded.

## 6. Guardrails
- Never show "Active Verified Partner" / "Active Pilot Partner" without written agreement.
- Never invent license numbers, ratings, reviews, or endorsements.
- Keep planning estimates clearly separate from engineering, code, ADA/ANSI A117.1, and permit decisions.
- $0 spend; no paid ads, no paid form services.

## 7. ValueWorks Local core (added Dec 21, 2026)
- `site/valueworks-local-core.js` (also inlined in `site/index.html` so offline `file://` works) provides: non-PII attribution capture, consent receipts (Receipt ID, v1.0, ISO + Mountain Time), honeypot/dwell/duplicate guard, `submitInquiry` with optional `VW_FORM_ENDPOINT`, and print helpers for the Project Passport and receipt.
- To reuse in the Las Cruces Septic Guide: include the core, call `VWLocalCore.captureAttribution("lc-septic")`, create `VWLocalCore.createGuard({ toolKey: "lc-septic" })`, and build receipts with `prefix: "VWL-SEPTIC"` and that tool's own consent wording.
- Brand line for all local tools: "Built by ValueWorks Local · New Mexico"; contact stevenamador229@gmail.com.
- See `VALUEWORKS-LOCAL-OPS.md`, `PILOT-ONBOARDING.md`, and `LICENSE-VERIFICATION.md`.

# ValueWorks Local — Operations Guide (NM Ramp & Home Access Planner)
Live: https://stevenamador229-rgb.github.io/nm-ramp-planner/ · Contact: stevenamador229@gmail.com · $0 tooling.

## 1. How inquiry submission works today (static site)
- The site is hosted free on GitHub Pages. There is **no server and no database**.
- When a homeowner completes the 5-field inquiry and checks the consent box, the page builds, **on their own device**:
  1. a **Project Inquiry Brief** (project summary, ZIP, timeline, name, phone, optional email, contact preference, consent version, Receipt ID, non-personal attribution), and
  2. a **Consent Receipt** (Receipt ID, consent version v1.0, ISO-8601 UTC + Mountain Time timestamp, exact consent wording, authorized recipients).
- Nothing is transmitted. The homeowner copies or emails the brief to the installer they choose.
- The success message says plainly that the private form service is not connected yet and nothing was sent.

## 2. Future private form processor (`VW_FORM_ENDPOINT`)
- In `site/index.html`, `const VW_FORM_ENDPOINT = "";` is the hook.
- Leave empty for local-brief mode. To connect a free processor later, set it to an **https://** endpoint that accepts a JSON POST. The core sends a POST body only; personal info is never put in a URL.
- If the endpoint fails, the visitor sees a clear failure message and can still copy the brief.
- Before enabling: update the privacy text to name the processor and where data is stored, and confirm the processor's free tier and retention terms. Any signup must stay $0.

## 3. Storage
- Browser only: calculator settings (localStorage), non-personal attribution tags (sessionStorage), and duplicate-guard fingerprints (sessionStorage + localStorage).
- Fingerprints are one-way hashes of project summary + ZIP + recipient scope. Raw names, phones, emails and ZIPs are **not** stored by the guard.
- ValueWorks Local stores no homeowner inquiries on any server today.
- Public repo rule: never commit homeowner names, phone numbers, emails, ZIPs, briefs, or receipts to GitHub.

## 4. Deletion
- Homeowners can clear their own browser data at any time.
- If a homeowner emailed a brief to Steven, they can request deletion at **stevenamador229@gmail.com**; delete the email and any tracker row containing their details, and confirm by reply only if Steven chooses to respond.

## 5. Authorized contractor routing
- A contractor becomes an **authorized recipient** only after a written pilot agreement. Until then the receipt lists "None — no signed partner contractor yet".
- Share an inquiry only if the homeowner checked consent, and only with the contractor(s) the homeowner selected or asked to be matched with (up to 1–3).
- Record each intro in `tracker/lead-pilot-ledger-template.csv` with Consent Verified = Y and the Receipt ID in Notes.
- Never route the same project to the same contractor twice; the on-page guard blocks accidental repeats in the homeowner's browser, and the ledger is the manual check.

## 6. Safeguards on the page
- Hidden honeypot field (bots that fill it are rejected).
- Minimum dwell check (submissions within 4 seconds of page load are asked to review and retry).
- Duplicate guard: same project + ZIP in the same session, or within 7 days in the same browser, is not re-created; the visitor sees why.
- Accessible status messages (`role="status"`, `aria-live="polite"`) for success, validation failure, spam check, duplicate, and future endpoint failure.

## 7. Attribution (non-PII)
- Links may carry `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `ref_id`.
- Values that look like an email or phone number are dropped automatically.
- Attribution is printed on the brief and receipt so pilot leads can be traced to a channel without identifying the homeowner in any URL.

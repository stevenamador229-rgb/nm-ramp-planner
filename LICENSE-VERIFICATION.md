# NM Contractor License Verification Record — ValueWorks Local
Checked: Monday, Dec 21, 2026, about 9:45 PM MT.

## Source checked
- PSI Electronic Services Portal for NM contractor licensing search: https://public.psiexams.com/search.jsp (HTTP 200).
  The search form includes a required image CAPTCHA field (`captchaAnswer`, image `captcha.jpg`). Because an interactive CAPTCHA is required, license records were **not** retrieved by HTTP/CLI. The CAPTCHA was not bypassed.
- NM RLD "Verify a license" page: https://www.rld.nm.gov/about-us/public-information-hub/verify-a-license/ (HTTP 200) links to the same PSI search.
- NM Construction Industries Division: https://www.rld.nm.gov/construction-industries/ (HTTP 200).

## Results
| Contractor | License # | Status | Classification | Verification date | Source |
|---|---|---|---|---|---|
| Zipp Construction Inc. (Las Cruces) | Not retrieved | **Unverified (manual NM RLD lookup required)** | Not retrieved | Dec 21, 2026 | PSI search requires CAPTCHA; company website (https://www.zippconstruction.com/) lists no license number |
| Home Modification Solutions, LLC (Albuquerque) | #382007 — **self-reported on the company's own website** ("New Mexico GB98 License #382007"), not confirmed with NM RLD | **Unverified (manual NM RLD lookup required)** | GB-98 per company website only | Dec 21, 2026 | https://homemodsw.com/ (HTTP 200, footer text checked Dec 21, 2026); PSI search requires CAPTCHA |
| AccessAbility Design & Construction (Rio Rancho) | Not retrieved | **Unverified (manual NM RLD lookup required)** | Not retrieved | Dec 21, 2026 | PSI search requires CAPTCHA; company website (https://www.accessabilitynm.com/) lists no license number |

## Manual check (for Steven, about 2 minutes per business)
1. Open https://public.psiexams.com/search.jsp
2. Choose the company search, type "Contractor", enter the business name, complete the CAPTCHA, and Search.
3. If exactly one matching record appears, record license number, status, classification, and the date checked in `tracker/contractor-directory-template.csv`. If results are ambiguous, leave it Unverified.

No license number, status, or classification on the live site was guessed.

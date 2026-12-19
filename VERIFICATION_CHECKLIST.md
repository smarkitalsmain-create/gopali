# Verification checklist (private)

Confirm every item with Gopali before the site goes public. This file is not served by the website (it sits outside `/public`). If the repository is ever made public, remove this file from it first.

Tick each box once confirmed. File references point to where the content lives.

## 1. Identity and contact

- [ ] Name spelling and display: "Gopali Verma" (`src/content/site.ts`)
- [ ] Public email `gopaliverma134@gmail.com` is the one she wants published
- [ ] LinkedIn URL `https://www.linkedin.com/in/gopaliverma` is correct
- [ ] Location shown as "Bathinda, Punjab, India" (city level only, no address)
- [ ] Languages: English, Hindi, Punjabi
- [ ] Availability line ("Open to conversations about finance, audit and consulting roles") is accurate, or should be hidden
- [ ] Final domain name, to set as `NEXT_PUBLIC_SITE_URL`

## 2. Professional status

- [ ] Designation "CA Finalist" is current. She is **not** to be described as a qualified Chartered Accountant
- [ ] Vijay Raj Jindal & Co.: title "Articled Assistant", start March 2026, location Bathinda (location assumed, please confirm)
- [ ] Vijay Raj Jindal & Co.: confirm nothing beyond "accounting and compliance" exposure should be described
- [ ] Felix Advisory Private Limited: title "Article Assistant", April 2025 to March 2026, Gurugram
- [ ] Felix Advisory: each of the 12 responsibility lines is accurate
- [ ] Practical training duration on the homepage is calculated from April 2025. Confirm continuous articleship

## 3. Hidden roles (currently unpublished)

- [ ] Smarkitals Strategist LLP, Associate Chief of Staff, Office of the Managing Partner, Remote: confirm title, **start date** (placeholder Jan 2026 in code), responsibilities, and consent to publish
- [ ] Mel Milap Foundation, Director and Vice President, Operations: confirm title, **start date** (placeholder), responsibilities, and consent to publish
- [ ] Matching timeline entries (`src/content/timeline.ts`) dates

## 4. Education

- [ ] CA Foundation, December 2022, 257/400, first attempt
- [ ] CA Intermediate Group I, May 2024, 158/300
- [ ] CA Intermediate Group II, January 2025, 175/300
- [ ] Exemptions: Cost and Management Accounting; Financial Management and Strategic Management
- [ ] Bachelor of Commerce, IGNOU, June 2022 to June 2025, and the wording "academic period completed" (is the degree awarded?)
- [ ] Class XII, 92.5%, March 2021 to June 2022, "among the top twenty students in school"
- [ ] Class X, 95.8%, March 2019 to March 2020, "among the top seven students in school"
- [ ] 100% academic attendance (shown as self-reported)
- [ ] Sports, dance, MUN and personal interests were removed on request to keep the site purely professional. Confirm she agrees
- [ ] Member of the school leadership committee
- [ ] ICAI Information Technology Training and Orientation Training Programme completed

## 5. Case studies (`src/content/projects.ts`)

All are anonymous. No client names, logos, figures or findings appear anywhere in the code or site. Client names provided in the original brief are deliberately not stored in this repository.

- [ ] Felix Advisory is comfortable with anonymised descriptions of engagements being published
- [ ] 01 Reviewing procurement controls: industry "Real Estate / Corporate Operations"; contribution lines accurate
- [ ] 02 Order-to-Cash: industry shown as "Corporate Operations" (confirm)
- [ ] 03 Hospitality: Delhi, Ghaziabad, Mumbai; eight departments; whether visits were on-site (copy currently avoids saying so)
- [ ] 04 Listed business: confirm it is appropriate to say "listed" (could identify the client indirectly)
- [ ] 05 SOPs: industry shown as "Business Operations"; areas F&B, operations, other payables
- [ ] 06 Legal and contracting: role described as "assisted with the review"
- [ ] Process diagrams describe generic processes, not client-specific ones

## 6. Social impact

- [ ] Helping Souls: role "Member", focus areas
- [ ] SEWA Group: nature of association and focus areas (no role stated)
- [ ] Permission for any photographs of beneficiaries or other people

## 7. Copy written for her approval

The following were written as proposed copy, not quotations. She should read and approve or edit each:

- [ ] Homepage hero and introduction (`profile.ts`)
- [ ] About page chapters 01 to 05 and the six value descriptions
- [ ] "Four ways I add value" intros (`identities.ts`)
- [ ] Case study "Key learning" lines
- [ ] Seven journal drafts (`src/content/journal/*.mdx`), all unpublished
- [ ] Professional summary used on the résumé (`profile.ts` → `summary`)
- [ ] Editorial lines: "Curious about numbers…", "Learning is a habit I intend to keep", etc.

## 8. Before launch

- [ ] Photographs supplied (see `IMAGE_GUIDE.md`). Hero and professional portrait added 19 Dec 2026; confirm Gopali approves its use
- [ ] Resend domain verified, `FROM_EMAIL` set, test message received
- [ ] `NEXT_PUBLIC_SITE_URL` set to the final domain
- [ ] Privacy policy reviewed
- [ ] Generated résumé PDF reviewed at `/download/resume`

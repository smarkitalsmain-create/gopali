# Content guide

How to update Gopali's website without touching design code.

All personal content lives in **`src/content/`**. Each file is plain text with a little structure around it. You only ever change the words between quotation marks, the numbers, or `true` / `false`.

After any change, the site rebuilds automatically when the change is pushed to the connected GitHub repository (Vercel). To preview locally, run `npm run dev` and open http://localhost:3000.

**Golden rules**

- Keep the quotation marks and commas exactly as they are. If you add a line, copy an existing line and edit the copy.
- Never describe Gopali as a qualified Chartered Accountant until she qualifies.
- Never add client names, logos, figures, findings, testimonials or awards that are not documented and approved.
- `published: false` hides a record everywhere: pages, résumé, sitemap, search previews and the code sent to browsers.

---

## Which file holds what

| File | What it controls |
| --- | --- |
| `site.ts` | Name, designation, email, LinkedIn, location, languages, availability line, résumé PDF, SEO title and description, brand colours |
| `profile.ts` | Homepage hero text, introduction, About page chapters, values, optional editorial lines, résumé summary |
| `experience.ts` | Jobs and roles (including the hidden ones) |
| `education.ts` | ICAI, IGNOU and CBSE results, training programmes |
| `achievements.ts` | The highlight figures on the homepage |
| `expertise.ts` | Top skills and the seven capability groups |
| `projects.ts` | Anonymous case studies on Selected Work |
| `timeline.ts` | The "journey so far" timeline |
| `social-impact.ts` | Social Impact page |
| `identities.ts` | "Four ways I add value" explorer on the homepage |
| `images.ts` | Photograph filenames and alt text |
| `navigation.ts` | Menu labels and order |
| `contact.ts` | Contact form purposes and contact page copy |
| `journal/*.mdx` | Journal articles |

---

## Change her job

1. Open `src/content/experience.ts`.
2. On the current role, set `endDate` to the month she left, for example `endDate: "2027-06",`.
3. Copy the whole block of the current role (from `{` to `},`), paste it at the top of the list, and edit `organisation`, `title`, `startDate`, `location`, `summary` and `responsibilities`. Set `endDate: null` for the new current role.
4. Add a matching line to `src/content/timeline.ts` (see "Add an experience" below).

Durations such as "1 yr 9 mos" are calculated from these dates automatically.

## Update her CA qualification

When she qualifies:

1. In `src/content/site.ts`, change `designation: "CA Finalist"` to the new designation, for example `"Chartered Accountant"`.
2. In `src/content/education.ts`, change `status: "CA Finalist"` and add a result for CA Final (copy one of the existing results).
3. In `src/content/timeline.ts`, add a milestone.
4. Search the content folder for "CA Finalist" and "Not yet a qualified" and update any remaining wording. The Experience page note is in `src/app/experience/page.tsx`.

## Add an achievement

Open `src/content/achievements.ts`, copy a line and edit it:

```ts
{ id: "new-id", value: "03", label: "What the number means", published: true, verificationStatus: "verified", sortOrder: 9 },
```

- `value` is what appears in large type.
- Add `numeric: 3` to make it count up on screen. Leave it out for words like "State Level".
- The first item in the list is shown as the large featured figure.

## Change her photograph

1. Export the photo as `.webp` (see `IMAGE_GUIDE.md` for sizes).
2. Name it exactly as listed in `src/content/images.ts`, for example `hero-portrait.webp`.
3. Put it in the matching folder, for example `public/images/portraits/`.

That's all. The site detects the file and adds the photo to its section (sections without a photo show text only). To adjust the crop, change `objectPosition` in `images.ts` (for example `"50% 20%"` shows more of the top). Update `alt` to describe the actual photograph.

## Add an experience

In `src/content/experience.ts`, copy an existing role and edit it. Fields:

- `organisation`, `title`, `department` (optional), `location` (optional)
- `startDate` and `endDate` as `"YYYY-MM"`; `endDate: null` means "Present"
- `summary`: one or two sentences, first person
- `responsibilities`: a list of short lines
- `published: true` to show it; `false` to keep it private
- `sortOrder`: smaller numbers appear first

Then add a timeline entry in `src/content/timeline.ts`:

```ts
{ id: "new-role", date: "June 2027", sortDate: "2027-06", title: "Joined Example LLP", detail: "Associate", category: "Career", published: true, verificationStatus: "verified" },
```

`category` must be one of: `Education`, `Career`, `Leadership`, `Social Impact`.

## Publish an article

1. Open the article in `src/content/journal/`, for example `what-internal-audit-taught-me.mdx`.
2. Review and edit the text. It is written in Markdown: `## ` starts a heading, `- ` starts a bullet.
3. At the top, change `published: false` to `published: true` and set `date` to the publication date (`"2027-01-15"`).
4. Optional: set `featured: true` on one article to show it as the large featured piece.

The Journal page, homepage preview, sitemap and social preview image update automatically. The homepage journal section stays hidden until at least one article is published.

To preview drafts on your own computer only, add `SHOW_DRAFTS=true` to `.env.local` and run `npm run dev`. Drafts are never shown on the live site.

**New article:** copy any `.mdx` file, rename it (the filename becomes the web address, use lowercase and hyphens) and replace the content.

## Add a project

Open `src/content/projects.ts`, copy a full case study block and edit it. Required fields:

- `slug` (web address, lowercase-with-hyphens), `number`, `title`, `category`, `industry`, `areaOfWork`
- `standfirst` (the one-line introduction), `context`, `approach`, `learning`
- `scope`, `contribution`, `skills` (lists)
- Optional `process` (draws the step diagram) and `extra` (labelled lists such as locations)

Use `" / "` in `industry` to tag more than one industry for the filter, for example `"Real Estate / Corporate Operations"`.

Keep case studies anonymous. Describe her role honestly ("assisted with", "contributed to"). Never add results or savings.

## Update contact information

Open `src/content/site.ts` and change `contact.email`, `contact.linkedin`, `location` or `languages`. These are used everywhere: header menu, footer, contact page, résumé, contact card and search data.

To change the availability line, edit `availability.label`, or set `availability.show: false` to hide it.

The email address that **receives** form messages is set separately as the `CONTACT_EMAIL` environment variable on Vercel.

## Replace the résumé

The PDF at `/download/resume` is generated from the same content as the website, so it is always up to date.

To use a designed PDF instead:

1. Save it as `public/resume/gopali-verma-resume.pdf`.
2. In `src/content/site.ts`, set `manualPdf: "/resume/gopali-verma-resume.pdf",`.

The "Download PDF" button will then serve the uploaded file. Set it back to `null` to return to the generated version.

## Publish a previously hidden designation

Two leadership roles are prepared but hidden:

- Associate Chief of Staff, Smarkitals Strategist LLP
- Director and Vice President, Operations, Mel Milap Foundation

To publish one, after Gopali confirms the exact title, dates and responsibilities:

1. In `src/content/experience.ts`, find the role, correct `startDate` (the current dates are placeholders), then set `published: true` and `verificationStatus: "verified"`.
2. In `src/content/timeline.ts`, set the matching entry's `date` and `sortDate`, then `published: true`.
3. For Mel Milap Foundation, also set `published: true` in `src/content/social-impact.ts`.
4. Optionally update the "Operator" identity in `src/content/identities.ts` and the summary in `src/content/profile.ts`.

Never publish speculative titles.

## Keeping the site professional

The site intentionally leaves out personal life (sports, performance, hobbies, pets). Keep new content focused on work, qualifications, skills and community involvement.

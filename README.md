# Gopali Verma — personal website

A premium editorial personal website for Gopali Verma, CA Finalist working across finance, internal audit, business operations and social impact.

Palette: white and cool mist backgrounds, deep ink navy (#0E1A2B) and navy (#1B365D) for type and dark sections, and a restrained brass accent (#C2A36E) for fine details. Tokens live in `src/app/globals.css` and `src/content/site.ts`.

Built with Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict), Tailwind CSS 4, Motion, Lucide, React Hook Form, Zod, MDX and Resend. No database.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (type-checks and prerenders every page) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check only |

## Routes

| Route | Page |
| --- | --- |
| `/` | Homepage: hero, introduction, highlights, "four ways I add value" explorer, journey timeline, selected work |
| `/about` | Long-form story in five chapters, values |
| `/experience` | Roles with durations calculated from dates, education and qualifications |
| `/expertise` | Top skills and interactive capability explorer |
| `/work`, `/work/[slug]` | Anonymous case studies with process diagrams |
| `/impact` | Community involvement (Helping Souls, SEWA Group) |
| `/journal`, `/journal/[slug]` | MDX journal (all drafts unpublished) |
| `/contact` | Contact details and form |
| `/resume` | Printable A4 résumé |
| `/privacy` | Privacy policy |
| `/download/resume` | Generated PDF résumé |
| `/download/contact-card` | vCard |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, OG images | SEO |

## Project structure

```
src/
  app/                 Routes, metadata files, API route
  components/
    layout/            Header, Footer, PageHeader
    sections/          Homepage sections, identity explorer, timeline
    portfolio/         Capability explorer, work index, journal list, reading progress
    forms/             Contact form
    ui/                Monogram, SmartImage, links, buttons
    animations/        Reveal, RevealObserver, CountUp, Parallax
  content/             ALL editable personal content (see CONTENT_GUIDE.md)
    journal/           MDX articles
  lib/                 content getters, validation, email, metadata, rate limit, résumé
public/images/…        Photograph folders (see IMAGE_GUIDE.md)
```

Documentation:

- `CONTENT_GUIDE.md` — editing content without code
- `IMAGE_GUIDE.md` — photography brief, filenames and sizes
- `VERIFICATION_CHECKLIST.md` — private list of facts to confirm before launch

## How privacy and accuracy are enforced

- Every record has `published`. `src/lib/content.ts` filters unpublished records on the server, so hidden roles and drafts never appear in HTML, client JavaScript, the sitemap or metadata. Content files with hidden records import `server-only`, so the build fails if a client component tries to import them.
- Journal drafts return 404 in production and are excluded from static generation and the sitemap.
- Case studies are anonymous; confidential client names are not stored in the repository.
- Missing photographs are simply left out and the layout closes up: no empty frames, broken images or someone else's photo. Currently only Gopali's studio portrait is used.
- The Person structured data only states published, verified facts.

## Contact form

Client and server validation with Zod, honeypot field, minimum time-to-submit, same-origin check, per-IP rate limiting (5 messages per 10 minutes, in memory per server instance) and Resend delivery.

If Resend isn't configured, the form says so and offers the email address. It never shows a false success.

Environment variables:

| Variable | Required | Notes |
| --- | --- | --- |
| `RESEND_API_KEY` | For the form | Server-only |
| `CONTACT_EMAIL` | For the form | Inbox that receives messages |
| `FROM_EMAIL` | For the form | Address on a domain verified in Resend |
| `NEXT_PUBLIC_SITE_URL` | Yes in production | Canonical URL, no trailing slash |

## Deployment (Vercel)

1. Put this folder in its own Git repository and push it to GitHub (private is recommended, especially while `VERIFICATION_CHECKLIST.md` is in it).
2. In Vercel, **Add New Project** → import the repository. Framework preset: Next.js. No build settings need changing.
3. Add the four environment variables above for Production (and Preview if wanted).
4. In Resend: add and verify the sending domain (DNS records), create an API key, and use an address on that domain for `FROM_EMAIL`.
5. Deploy. Then add the custom domain in Vercel → Settings → Domains, and update `NEXT_PUBLIC_SITE_URL` to it and redeploy.
6. Send a test message through `/contact` and confirm it arrives.
7. Submit `https://your-domain/sitemap.xml` in Google Search Console.

The homepage and Experience page revalidate daily so date-based durations stay current.

## Testing report (17 December 2026)

| Check | Result |
| --- | --- |
| `tsc --noEmit` (strict) | Pass, 0 errors |
| `eslint` | Pass, 0 problems |
| `next build` | Pass, 34 routes; all pages static except `/api/contact` |
| HTTP status of every route on `next start` | 200 for all pages and assets; 404 for unknown pages and for draft articles |
| Hidden content leak scan of build output | Hidden roles, draft titles and confidential client names: 0 occurrences in prerendered HTML/RSC and client JS |
| Horizontal overflow, 13 pages × 9 widths (320, 375, 390, 430, 768, 1024, 1280, 1440, 1920) | 2 issues found and fixed; re-tested clean |
| Contact API | Validation 422; too-fast 400; honeypot silently accepted, nothing sent; not configured 503 with honest message; rate limit 429 after 5; cross-origin 403 |
| Contact form in browser | Inline accessible errors, focus on first invalid field, honest failure state with email fallback |
| Keyboard | Skip link, visible focus, tab/arrow-key navigation in identity and capability explorers, Escape closes menus, focus trap and return in mobile menu |
| Reduced motion | Reveals, parallax, count-ups and transitions disabled through `prefers-reduced-motion` |
| Console | No errors on fresh load or client navigation |
| Generated PDF résumé | 2 A4 pages; page 1 visually checked |
| Social preview image | Rendered and checked |

Not yet measured: Lighthouse scores and Core Web Vitals (run them on the deployed site, ideally after the real photographs are added), real email delivery (needs Resend keys) and screen reader testing with VoiceOver or NVDA.

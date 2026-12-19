# Image guide

For now the site uses one photograph: Gopali's studio portrait (homepage hero and About, chapter 02). Every other photo slot is hidden, and those sections lay out as text, so there are no empty frames. Add any photo below and its section picks it up automatically.

## How to add a photograph

1. Export as **WebP**, quality 80 to 85, sRGB colour.
2. Use the **exact filename** and **folder** below.
3. Update the `alt` text in `src/content/images.ts` to describe the real photo.
4. Rebuild or redeploy. The photo appears in its section automatically. The homepage "Four ways I add value" explorer shows photos only once all four are supplied.

Keep originals at the recommended size or larger; Next.js resizes for each device.
Never upload private images to external services to edit or compress them. Use a local tool such as Squoosh (works offline in the browser), Photoshop, Affinity Photo or `cwebp`.

## General direction

- **Backgrounds:** clean, uncluttered neutrals (white, light grey, stone, deep navy walls, modern architecture, natural greenery). Avoid busy offices and logos.
- **Wardrobe:** solid colours that sit with the site's navy, white and grey palette: navy, white, ivory, grey, camel, black. Avoid large prints, neon and visible brand logos.
- **Light:** soft, directional natural light from a window at 45° to her face. Golden hour for outdoor shots. No hard on-camera flash.
- **Mood:** confident, warm, thoughtful. A mix of direct-to-camera and candid. Natural retouching only.
- **Space:** leave breathing room around her. The layouts crop tighter on mobile.

## Status

- Supplied: studio portrait (dark blazer, grey background), used as `hero-portrait.webp` and `professional-portrait.webp`.

## Photographs still needed

| # | Photograph | Filename | Folder | Size (px) | Ratio | Used in | Priority |
|---|---|---|---|---|---|---|---|
| 1 | Second professional portrait, standing or three-quarter length, tailored outfit, simple architectural or office background (different from the hero shot) | `professional-portrait.webp` (replaces the reused hero photo) | `public/images/professional/` | 1600 × 2000 | 4:5 | About chapter 02, homepage "The Operator" | High |
| 2 | Smart casual or business casual portrait, relaxed and approachable, clean background | `about-portrait.webp` | `public/images/portraits/` | 1600 × 2000 | 4:5 | Homepage introduction | High |
| 3 | Working at a desk with laptop and documents, side or over-shoulder angle. No real client papers on screen or desk | `office-candid.webp` | `public/images/professional/` | 1600 × 1200 | 4:3 | Experience page, About chapter 03, "The Auditor" | High |
| 4 | Close-up of work: hands with pen, calculator or spreadsheet, face partly visible. Dummy documents only | `finance-work.webp` | `public/images/work/` | 1600 × 2000 | 4:5 | "The Analyst" | Medium |
| 5 | In a discussion or meeting: at a table with colleagues or explaining something at a whiteboard (colleagues only with permission) | `meeting-candid.webp` | `public/images/professional/` | 1600 × 2000 | 4:5 | "The Process Thinker" | Medium |
| 6 | Natural smiling portrait, three-quarter angle, face in the centre third | `contact-portrait.webp` | `public/images/portraits/` | 1920 × 1080 | 16:9 | Contact page | Medium |
| 7 | Community welfare activity. Other people, especially children, only with written permission; prefer hands or activity shots | `social-work.webp` | `public/images/social-impact/` | 2400 × 1030 | 21:9 | Social Impact page | Low |
| 8 | Formal square LinkedIn headshot (the supplied studio portrait already works) | Not used on the site | — | 1200 × 1200 | 1:1 | LinkedIn | Optional |

## Crop and framing notes

- **4:5 portraits:** eyes about one third from the top; leave space above the head. The homepage hero focuses on the upper area (`objectPosition: "50% 25%"`).
- **Wide images** (contact, social impact) are cropped differently on phones; keep the subject in the centre third.
- **Hero parallax** moves the image slightly, so leave a little extra room at the top and bottom.

## Social preview images

Social sharing images (LinkedIn, WhatsApp, X) are generated automatically with the monogram and page title. No photograph is required.

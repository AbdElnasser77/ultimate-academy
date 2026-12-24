# M7 Academy

Landing page for M7 Academy, an esports academy for EA FC. Next.js (App Router), GSAP and Motion, in Arabic and English.

```bash
npm install
npm run dev      # http://localhost:3000 (Arabic), http://localhost:3000/en (English)
npm run build && npm start
```

## Before you launch

Settings are in [`src/config/site.ts`](src/config/site.ts).

- [ ] **`whatsapp`**: your number. Until it is set, WhatsApp opens without a recipient and bookings do not reach you.
- [ ] **`NEXT_PUBLIC_SITE_URL`** (environment variable): the public address, for search engines and link previews.
- [ ] **`accreditation`**: the site says the academy is sponsored and validated by the UAE Ministry of Economy and Tourism. Publish that only once you have it in writing, with permission to use the ministry's name, and match the wording to the letter. Until then set `show: false`, which hides every mention. `reference` is only for the number on the ministry's own letter, not your trade licence number.
- [ ] **`storeUrl`**: adds a link to M7 Store in the footer.
- [ ] Read the house rules, ages, session plan and levels in the text files. They are promises to parents, so they must match how the academy runs.
- [ ] Add what parents will ask for: address, prices, whether the trial is free, group size, and the coaches' names and qualifications. For now the site tells them to ask on WhatsApp.
- [ ] **Photos**: the current ones are stock photos (see below). Replace them with your own room, coaches and players when you can, with written consent from the parents of any child in a picture.
- [ ] **Children's data**: parents will send a child's age range and notes on WhatsApp. Ask a UAE lawyer what the Child Digital Safety law (Federal Decree-Law No. 26 of 2025, compliance period ends around 1 January 2027) and the data protection law require, including parental consent and a privacy page. Decide who can read the chats and how long you keep them.

## Where things are

| What | Where |
| --- | --- |
| All text | `src/content/ar.ts`, `src/content/en.ts` |
| Page sections | `src/components` |
| The playable lesson | `src/components/Lesson.tsx`; the moves are in `drills.ts` |
| Colours, type, buttons | `src/app/globals.css` |
| The shirt at the top of the page | `src/components/Hero.tsx`; it moves in `src/components/shirt`, its pictures are in `public/hero` |
| Photos | `public/photos` |
| Link preview images | `public/share` |
| Logo | `public/brand/m7-academy-crest.svg` (also `.png`), `m7-monogram.svg` for dark backgrounds, `m7-monogram-ink.svg` for light |
| Computer-made art from the first version | `archive/first-version-art`, not shown on the site |

Animation is switched off for visitors who ask their device for less motion, and the page works without JavaScript. The shirt hangs still for them, and on slow devices.

## Photo credits

The shirt, the wall and the controller beside it are computer-made for M7 Academy. The photos are from Unsplash, under the [Unsplash License](https://unsplash.com/license): free for commercial use, credit not required. Some are cropped, recoloured or cut out, and brand marks were blurred. The people in them are not from the academy.

| File | Photographer | Original |
| --- | --- | --- |
| `hand-hero.webp` (no longer on the site) | Nadine E | https://unsplash.com/photos/YsPnamiHdmI |
| `lesson-wide.webp`, `lesson-tall.webp` | Daniele Franchi | https://unsplash.com/photos/IuF6G4b4XSI |
| `start.webp` | Kyle Mesdag | https://unsplash.com/photos/CCsEP0rg5T0 |
| `squad.webp` | JESHOOTS.COM | https://unsplash.com/photos/eCktzGjC-iU |
| `compete.webp` | José Matute | https://unsplash.com/photos/owxwlXhMhO8 |
| `one-to-one.webp` | Ibrahim guetar | https://unsplash.com/photos/F1j5txbVebE |
| `hand-half-time.webp` | Lucas Ortiz | https://unsplash.com/photos/RMSLfydEKSI |
| `red-card.webp` | Jazmin Quaynor | https://unsplash.com/photos/0RPMnxVllPA |
| `your-turn.webp` | Cemrecan Yurtman | https://unsplash.com/photos/0fdR2xqi77A |

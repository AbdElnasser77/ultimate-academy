# M7 Academy

Landing page for M7 Academy, an esports academy for EA FC. Next.js (App Router), in Arabic and English.

Three designs are here side by side, with buttons at the top of the page to switch between them:

| Design | Arabic | English | Files |
| --- | --- | --- | --- |
| 1, the number 7 shirt | `/design-1` | `/design-1/en` | `src/first`, a copy of the `red-black-design` branch |
| 2, the simple one | `/` | `/en` | `src/components`, `src/content`, `src/app/globals.css` |
| 3, the academy's website brief | `/design-3` | `/design-3/en` | `src/third` |

They share the settings, the logo and the booking message to WhatsApp. Only design 1 loads the animation libraries.

```bash
npm install
npm run dev      # http://localhost:3000 (Arabic), http://localhost:3000/en (English)
npm run build && npm start
```

## The review site

Railway builds the `design-2` branch from GitHub, in the project `m7-academy`, at https://m7-academy-production.up.railway.app. Every push to that branch updates it. Search engines are asked not to list `….up.railway.app` addresses, but anyone with the link can open the site.

## Before you launch

Settings are in [`src/config/site.ts`](src/config/site.ts).

- [ ] **`compareDesigns`**: set it to `false` once you have chosen design 2. The buttons go, and `/design-1` and `/design-3` lead to `/`. Then `src/first`, `src/app/(first-ar)`, `src/app/(first-en)`, `public/hero`, design 1's photos (see below) and the `gsap`, `@gsap/react` and `motion` packages can be deleted, and so can design 3's `src/third`, `src/app/(third-ar)`, `src/app/(third-en)`, `public/video`, `arena.webp`, `hero-play.webp`, `hero-win.webp` and the Pexels photos. If you choose design 1, launch from the `red-black-design` branch. If you choose design 3, see [its own list](#design-3) first.
- [ ] **`whatsapp`**: your number. Until it is set, WhatsApp opens without a recipient and bookings do not reach you.
- [ ] **Your own domain**: add it to the service on Railway and redeploy. Link previews and search engines then use it by themselves. Elsewhere, set the environment variable `NEXT_PUBLIC_SITE_URL`.
- [ ] **`accreditation`**: the site says the academy is sponsored and validated by the UAE Ministry of Economy and Tourism. Publish that only once you have it in writing, with permission to use the ministry's name, and match the wording to the letter. Until then set `show: false`, which hides every mention and the UAE flag beside it. The official flag guidelines do not allow the flag to be used for commercial purposes or advertising, so ask the ministry whether the academy's website may show it. `reference` is only for the number on the ministry's own letter, not your trade licence number.
- [ ] **`storeUrl`**: adds a link to M7 Store in the footer.
- [ ] Read the rules for parents, ages, session plan and training types in the text files. They are promises to parents, so they must match how the academy runs.
- [ ] **`location`, `map`, `hours`, `price`, `groupSize`**: what parents ask first. Each appears on the page once you fill it in; for now the site tells them to ask on WhatsApp. Then shorten the "Where are you, and what does it cost?" answer in both text files. Say too whether the trial is free, and who the coaches are.
- [ ] **Photos**: the current ones are stock photos (see below). Replace them with your own room, coaches and players when you can, with written consent from the parents of any child in a picture.
- [ ] **Children's data**: parents will send a child's age range and notes on WhatsApp. Ask a UAE lawyer what the Child Digital Safety law (Federal Decree-Law No. 26 of 2025, compliance period ends around 1 January 2027) and the data protection law require, including parental consent and a privacy page. Decide who can read the chats and how long you keep them.

## Design 3

Follows the academy's website brief of December 2026: ten sections in its order, links to them that stay at the top, a banner with a photo and two short silent clips, and these pages (add `/en` after `/design-3` for English):

| Page | What it is |
| --- | --- |
| `/design-3` | The home page |
| `/design-3/join` | Waiting list. `?program=single` or `?program=monthly` chooses the program |
| `/design-3/book` | A walk-through of phase two, booking and payment. Example times, no prices, no payment |
| `/design-3/policies` | Draft privacy and refund policies |

It is a preview: **the forms do not send or keep anything yet**, and say so. Empty places with a dashed line show what the academy still has to supply.

- All text: `src/third/content.ts`
- Coaches, news, packages, video, federation, email, Instagram: `src/third/settings.ts`
- Where the forms leave the page: `src/third/send.ts`

Before design 3 goes live:

- [ ] Connect `send.ts` to the academy's records and to the automatic confirmation. Then set `preview: false` in `settings.ts`, which removes the dashed places, the notes and `/design-3/book`. Until `send.ts` is connected, the forms then show an error instead of pretending to send.
- [ ] Fill in the coaches, news and packages. A coach's achievements must be proven, news must be confirmed.
- [ ] Confirm the wording in `content.ts` that the brief did not supply: the points for each audience, what each program includes, and the age groups in the waiting list (is there a minimum age?).
- [ ] `partner.approved` stays `false` until the federation's approval is there in writing.
- [ ] Have the policies checked by a lawyer and approved. Then replace the `policies.draft` line in `content.ts` in both languages: it stays on the page when `preview` is off.
- [ ] If you choose design 3: move its pages to `/` and `/en` and change every `base` and `other.base` in `content.ts` to match. In `metadata.ts`, let search engines in with `site.searchable`, as design 2 does. Only then set `compareDesigns` to `false`, because that sends `/design-3` to `/`.
- [ ] Still to build from the brief: the admin panel (texts, photos, programs, requests with date, source and status, roles) and real booking and payment.

## Where things are

For design 2. Design 1 has the same folders inside `src/first`.

| What | Where |
| --- | --- |
| All text | `src/content/ar.ts`, `src/content/en.ts` |
| The page | `src/components/Landing.tsx`, styles in `Landing.module.css` |
| The hero slides | words in the text files under `hero.slides`, photos in the same order in `src/components/HeroCarousel.tsx`, how long each one stays in `Landing.module.css` (`animation: fill 12s`) |
| The buttons that switch designs | `src/components/DesignSwitch.tsx`, used by all three |
| The contact form | `src/components/ContactForm.tsx`; it opens WhatsApp with the message typed in and stores nothing |
| Colours, type, buttons | `src/app/globals.css` |
| Photos | `public/photos` |
| Link preview images | `public/share` |
| Logo | `public/brand/m7-academy-crest.svg` (also `.png`), `m7-monogram.svg` for dark backgrounds, `m7-monogram-ink.svg` for light |
| Older work, not shown on the site | `archive`, `design-draft` |

Without JavaScript design 2 still shows everything except the second and third slide, and the contact form does not send.

## Photo credits

From Unsplash, under the [Unsplash License](https://unsplash.com/license): free for commercial use, credit not required. Brand marks were blurred. Design 2 turns them black and white with red. The people in them are not from the academy.

| File | Photographer | Original |
| --- | --- | --- |
| `hero-red.webp` | JESHOOTS.COM | https://unsplash.com/photos/eCktzGjC-iU |
| `parents-red.webp` | Ibrahim guetar | https://unsplash.com/photos/F1j5txbVebE |
| `levels-red.webp` | Kyle Mesdag | https://unsplash.com/photos/CCsEP0rg5T0 |
| `about-red.webp` | José Matute | https://unsplash.com/photos/owxwlXhMhO8 |

Design 3 uses `levels-red.webp` of design 2, the photos in the table below, and `arena.webp` as the first picture of its banner. That one is the picture the owner supplied (`m7hero.jpg`), unchanged. It looks computer-made, and the footer says so. Check that you may use it, or replace it with a photo of your own player, before launch.

From Pexels, under the [Pexels License](https://www.pexels.com/license/): free for commercial use, credit not required. Cropped and turned black and white with red, with brand marks blurred. The people in them are not from the academy, so don't present them as its players or coaches.

| File | Photographer | Original |
| --- | --- | --- |
| `coach-red.webp` | Yan Krukau | https://www.pexels.com/photo/9072245/ |
| `for-players.webp` | Artem Podrez | https://www.pexels.com/photo/7774032/ |
| `for-parents.webp` | Tima Miroshnichenko | https://www.pexels.com/photo/7046713/ |
| `for-universities.webp` | Alena Darmel | https://www.pexels.com/photo/7862387/ |
| `for-schools.webp` | Ron Lach | https://www.pexels.com/photo/10638070/ |
| `for-clubs.webp` | Alena Darmel | https://www.pexels.com/photo/7862657/ |
| `football-red.webp` | Alena Darmel | https://www.pexels.com/photo/7862378/ |
| `partners-red.webp` | Yan Krukau | https://www.pexels.com/photo/9072212/ |

The two banner clips in `public/video` are from Pexels too, under the same license. Shortened, recoloured, without sound, with a game and a sign on the wall darkened. `hero-play.webp` and `hero-win.webp` in `public/photos` are their first pictures: they show until the clip plays, and to visitors who asked their device for less movement. Replace a clip and its picture together, in `src/third/Banner.tsx`.

| File | Filmed by | Original |
| --- | --- | --- |
| `hero-play.mp4` | Yan Krukau | https://www.pexels.com/video/9071013/ |
| `hero-win.mp4` | RDNE Stock project | https://www.pexels.com/video/7915056/ and https://www.pexels.com/video/7914851/ |

Design 1. Its shirt, wall and controller are computer-made for M7 Academy; some photos are cropped, recoloured or cut out.

| File | Photographer | Original |
| --- | --- | --- |
| `lesson-wide.webp`, `lesson-tall.webp` | Daniele Franchi | https://unsplash.com/photos/IuF6G4b4XSI |
| `start.webp` | Kyle Mesdag | https://unsplash.com/photos/CCsEP0rg5T0 |
| `squad.webp` | JESHOOTS.COM | https://unsplash.com/photos/eCktzGjC-iU |
| `compete.webp` | José Matute | https://unsplash.com/photos/owxwlXhMhO8 |
| `one-to-one.webp` | Ibrahim guetar | https://unsplash.com/photos/F1j5txbVebE |
| `hand-half-time.webp` | Lucas Ortiz | https://unsplash.com/photos/RMSLfydEKSI |
| `red-card.webp` | Jazmin Quaynor | https://unsplash.com/photos/0RPMnxVllPA |
| `your-turn.webp` | Cemrecan Yurtman | https://unsplash.com/photos/0fdR2xqi77A |

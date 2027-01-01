# M7 Academy

Website for M7 Academy, an esports academy for EA FC. Next.js (App Router), in Arabic and English. It follows the academy's website brief of December 2026: ten sections in its order, links to them that stay at the top, and a banner with a picture and two short silent clips.

```bash
npm install
npm run dev      # http://localhost:3000 (Arabic), http://localhost:3000/en (English)
npm run build && npm start
```

| Page | English | What it is |
| --- | --- | --- |
| `/` | `/en` | The home page |
| `/join` | `/en/join` | Waiting list. `?program=single` or `?program=monthly` chooses the program |
| `/book` | `/en/book` | A walk-through of phase two, booking and payment. Example times, no prices, no payment |
| `/policies` | `/en/policies` | Draft privacy and refund policies |

It is a preview: **the forms do not send or keep anything yet**, and say so. Empty places with a dashed line show what the academy still has to supply.

This was design 3 of seven. Links to `/design-3` still work, and those to the other designs lead to the home page (`next.config.ts`). Designs 1 to 3 are in the history of the `design-2` branch; designs 4 to 7 were never committed. A copy of the project with all seven, from before the others were removed, is in the folder `m7 academy - all seven designs` beside this one on the owner's computer.

## The review site

Railway builds the `design-2` branch from GitHub, in the project `m7-academy`, at https://m7-academy-production.up.railway.app. Every push to that branch updates it. Search engines are asked not to list `….up.railway.app` addresses, but anyone with the link can open the site.

## Where things are

| What | Where |
| --- | --- |
| All text | `src/third/content.ts` |
| Coaches, news, packages, video, federation, email, Instagram | `src/third/settings.ts` |
| WhatsApp number, web address, M7 Store link | `src/config/site.ts` |
| Where the forms leave the page | `src/third/send.ts` |
| The home page | `src/third/Landing.tsx`, styles in `Landing.module.css` |
| Header, footer and the frame of the smaller pages | `src/third/Header.tsx`, `SectionBar.tsx` (the sections on large screens), `Menu.tsx` (the menu on phones and tablets), `Page.tsx`, styles in `Shell.module.css`. The footer has its own `Footer.tsx` and `Footer.module.css` |
| Colours, type, buttons | `src/third/globals.css` |
| Photos and clips | `public/photos`, `public/third`, `public/video` |
| Link preview images | `public/share` |
| Logo | `public/brand/m7-academy-crest.svg` (also `.png`), `m7-monogram.svg` for dark backgrounds, `m7-monogram-ink.svg` for light |
| Older work, not shown on the site | `archive`, `design-draft` |

## Before you launch

- [ ] **The forms don't send anything yet**, and the page no longer says so: a visitor reads "You're on the list", but nobody receives the request. Do the next step before you share the site with customers.
- [ ] Connect `send.ts` to the academy's records and to the automatic confirmation. Then set `preview: false` in `settings.ts`, which removes the dashed places, the notes and `/book`, and lets search engines in. Until `send.ts` is connected, the forms then show an error instead of pretending to send.
- [ ] **`whatsapp`** in `site.ts`: your number. Until it is set, WhatsApp opens without a recipient and messages do not reach you.
- [ ] Fill in the coaches, news and packages. A coach's achievements must be proven, news must be confirmed.
- [ ] Still to come from the academy, and no longer marked on the page: how it started and who is behind it (`about` in `content.ts`), the details of the programs for universities, schools and clubs (`partners`), and the official partner (`partner` in `settings.ts`).
- [ ] Confirm the wording in `content.ts` that the brief did not supply: the points for each audience, what each program includes, and the age groups in the waiting list (is there a minimum age?).
- [ ] Say where training takes place (address and map link, or online), at what hours, and whether the first assessment is free. Parents ask this first and the site does not say it yet. Add it to `faq.items` in `content.ts`, in both languages.
- [ ] **The ministry and the federation**: the site does not mention the ministry. Name it, or show the UAE flag beside it, only once you have that in writing, with permission to use the name. `partner.approved` in `settings.ts` stays `false` until the federation's approval is there in writing. The language button and the banner picture show the UAE flag; the official guidelines do not allow the flag to be used for commercial purposes or advertising, so ask about that too.
- [ ] Have the policies checked by a lawyer and approved. Then replace the `policies.draft` line in `content.ts` in both languages: it stays on the page when `preview` is off. Then add `/policies` to `src/app/sitemap.ts`.
- [ ] **Children's data**: for a player under 18 the waiting list asks for the player's name, an age group, the guardian's name and contact, and the guardian's consent. Parents may also write about their child on WhatsApp. Ask a UAE lawyer what the Child Digital Safety law (Federal Decree-Law No. 26 of 2025, compliance period ends around 1 January 2027) and the data protection law require, including how parental consent is given and what the privacy policy at `/policies` must say. Decide where the requests are kept, who can read them and the chats, and how long you keep them.
- [ ] **Your own domain**: add it to the service on Railway and redeploy. Link previews and search engines then use it by themselves. Elsewhere, set the environment variable `NEXT_PUBLIC_SITE_URL`.
- [ ] **`storeUrl`** in `site.ts`: adds a link to M7 Store in the footer.
- [ ] **Photos**: see below. Replace them with your own room, coaches and players when you can, with written consent from the parents of any child in a picture.
- [ ] Open the site on a real iPhone. It was only checked in Chrome.
- [ ] Still to build from the brief: the admin panel (texts, photos, programs, requests with date, source and status, roles) and real booking and payment.

## Photo credits

`public/photos/arena.webp`, the first picture of the banner and the background of the link previews, is the picture the owner supplied (`m7hero.jpg`), unchanged. It looks computer-made, and the footer says so. Check that you may use it, or replace it with a photo of your own player, before launch.

`public/third/about.webp`, in "About us", is the owner's too, unchanged. It is https://www.pexels.com/photo/9072245/ by Yan Krukau with the faces and colours altered, and the footer says so. The two people are not from the academy, so don't present them as its coach or player.

The four other pictures in `public/third`, under "Who is the academy for?", are the owner's too, in their own colours. They look made or altered by computer, and the footer says so:

- `players.webp` is whole, `parents.webp` is cropped so the parents are larger. Before launch, check the three stripes on the player's shirt and the footballer on the wall behind him: both resemble a real brand or person.
- `education.webp` (universities and schools) is cropped to the players and the people behind them. It looks like a real photo of a tournament that was altered. Ask where it comes from and whether you may use it: it also shows a monitor maker's name and a sports brand's mark.
- `clubs.webp` is https://www.pexels.com/photo/7862657/ by Alena Darmel with other people in it, cropped.

`public/photos/levels-red.webp` is by Kyle Mesdag, https://unsplash.com/photos/CCsEP0rg5T0, under the [Unsplash License](https://unsplash.com/license): free for commercial use, credit not required. Turned black and white with red.

From Pexels, under the [Pexels License](https://www.pexels.com/license/): free for commercial use, credit not required. Cropped and turned black and white with red, with brand marks blurred. The people in them are not from the academy, so don't present them as its players or coaches.

| File | Photographer | Original |
| --- | --- | --- |
| `football-red.webp` | Alena Darmel | https://www.pexels.com/photo/7862378/ |
| `partners-red.webp` | Yan Krukau | https://www.pexels.com/photo/9072212/ |

The banner clip in `public/video` is from Pexels too, under the same license. Shortened, recoloured, without sound. `hero-play.webp` in `public/photos` is its first picture: it shows until the clip plays, and to visitors who asked their device for less movement. Replace a clip and its picture together, in `src/third/Banner.tsx`.

| File | Filmed by | Original |
| --- | --- | --- |
| `hero-play.mp4` | Yan Krukau | https://www.pexels.com/video/9071013/ |

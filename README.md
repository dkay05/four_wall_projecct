# Fifth Wall Studio

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lenis.

    npm install
    npm run dev      # http://localhost:4500
    npm run build && npm start

## Where to change things

| What | File |
|---|---|
| All copy, nav, contact details, Instagram link | `content/site.ts` |
| Project titles and rooms | `content/projects.ts` |
| Images and videos | `content/media.ts` |
| Colours, fonts, type sizes | `app/globals.css` |

**Images:** put the file in `public/media/` and set that slot's `src`, e.g. `src: "/media/project-01.jpg"`.
Open `/slots` to see every slot with its size (not linked or indexed; returns 404 on the live Vercel site).

The current pictures are AI-generated stand-ins. Replace `PROJECT-*` and `STORE-*` with real photos before launch.

**Logo:** add `public/logo.svg` and set `logoSrc: "/logo.svg"` in `content/site.ts`.

**Before launch:** search for `TODO`: form sending (`components/ContactForm.tsx`), contact details, Instagram link and the live domain.

# Fathima Rasla N & Asinad C — Nikkah Invitation

A mobile-first, single-page Nikkah invitation built with Next.js App Router, React, TypeScript and Tailwind CSS. It includes the opening card, one persistent music player, a names-only couple introduction, scratch-to-reveal date panel, Kolkata-time countdown, venue directions, sharing controls, and a generated Open Graph image.

## Before you deploy

The supplied audio has been copied unchanged to `public/audio/wedding-music.mp3`. This version intentionally has no couple portraits or photo gallery.

```text
public/
  audio/
    wedding-music.mp3  # supplied audio, copied byte-for-byte
```

The couple introduction shows the bride and groom’s names with decorative initials and no images.

## Edit wedding details

Names, date, venue, exact Google Maps link, background music path, invitation note, time zone, and the optional ceremony time live in one place: `src/data/wedding.ts`.

`weddingTime` is intentionally blank because no ceremony time was supplied. The countdown uses Asia/Kolkata: it counts to midnight at the start of 6 December, shows a “day is here” message for that date, and shows a completed state from the following day. It does not display or assume a ceremony time.

## Run locally

Requirements: Node.js 20.9 or newer and pnpm, npm, yarn, or bun.

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The audio element is a single looping element. The page attempts autoplay once on load; if the browser blocks it, opening the invitation is the user gesture that starts playback. The small floating Play/Pause button controls that same audio element, so pausing and resuming preserves the playback position. Set the default volume in `src/app/page.tsx` (`0.42`).

The supplied audio is already present in `public/audio/`. Run:

```bash
pnpm typecheck
pnpm build
pnpm start
```

## GitHub setup

1. Create a new **private or public** repository on GitHub.
2. In this folder, initialize Git and commit the project:

   ```bash
   git init
   git add .
   git commit -m "Build Nikkah invitation website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. Keep the large original audio file in `public/audio/` when you push. If your repository host imposes a file-size limit, use Git LFS for that file or reduce the MP3 file size without changing its content.

## Deploy on Vercel

1. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
2. Import the GitHub repository. Vercel detects Next.js automatically; leave the framework preset as **Next.js** and the output directory at its default.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` with the final public HTTPS URL, for example `https://your-invitation.vercel.app`. This gives social crawlers an absolute Open Graph URL.
4. Choose **Deploy**. Later pushes to the connected branch trigger deployments automatically.
5. Open the deployment URL on a phone, test the opening, music control, scratch panel, share action and directions link. Paste the deployed URL into a WhatsApp message draft to check the link preview; social previews may take a little while to refresh after deployment.

The Open Graph card is generated as a 1200 × 630 PNG by `src/app/opengraph-image.tsx`; the favicon is `public/favicon.svg`. No paid service or backend is needed.

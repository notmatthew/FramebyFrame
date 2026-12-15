# Frame by Frame Productions website

Static site for framebyframeav.com. No framework and no dependencies: `build.mjs` writes every page into `public/`.

## Build

```
node build.mjs            # site for Vercel, clean URLs, into public/
node build.mjs --preview  # same site with .html links into preview/, photo slots labelled
```

## Edit content

All page text lives in `build.mjs`, one function per page (`pages.index`, `pages.crew`, `pages.rental` and so on). Rental items are in the `RENTAL` list. Contact details are in `BIZ` at the top. Styles are in `public/styles.css`; the mobile menu and contact form are in `public/site.js`.

## Photos and video

Drop files into `public/images/` with these names and rebuild. Any missing file shows a branded placeholder.

| File | Where it shows |
| --- | --- |
| show-systems.jpg | Home about, About field work |
| led-mapping.jpg | Home about, About field work |
| field-reel.mp4 (+ field-reel-poster.jpg) | About field work, wide video |
| touring-led.jpg, resolume.jpg, imag.jpg, system-prep.jpg, show-control.jpg | About field work |
| led-ceiling.jpg, multi-panel.jpg | About field work |
| wall-build.jpg | About latest project, LED wall project hero |
| novalct-screen.jpg, cabinet-map.jpg | LED wall project |
| full-wall-map.mp4, test-pattern.mp4 | LED wall project (muted loops) |
| rent-p125-posters.jpg, rent-26mm-wall.jpg, rent-29mm-wall.jpg, rent-ip65-wall.jpg | Rentals, LED |
| rent-videohub.jpg, rent-micca.jpg | Rentals, video |
| rent-x32.jpg, rent-m32r.jpg, rent-p16.jpg | Rentals, audio (a spec tile shows until a photo is added) |
| og.jpg (1200 × 630) | Link preview image for social and messages |

## Contact form

The form opens the visitor's email app with the details filled in, addressed to hello@framebyframeav.com. To receive submissions without an email app, connect a form service later.

## Deploy on Vercel

Import this repository in Vercel. `vercel.json` sets the build command (`node build.mjs`), the output folder (`public`) and clean URLs. Point the framebyframeav.com domain at the new project once the preview looks right.

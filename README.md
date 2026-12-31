# Tyler Hudson — field journal

Single-page personal portfolio and link-in-bio for [https://tkhudson.github.io/](https://tkhudson.github.io/).

This is a plain static site: `index.html`, `css/`, `js/`, `images/`, and `fonts/`. There is no build step.

## Preview locally

```bash
python3 -m http.server 8080
```

Then open [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

Add `?theme=dark` or `?theme=light` to force a color scheme while checking the page.

## GitHub Pages

The repo already deploys with GitHub Actions (`.github/workflows/deploy.yml`) on pushes to `main`.

In **Settings → Pages**, Source should stay **GitHub Actions**. No other Pages change is required for this site.

## Replace plate art

Each chapter plate is a file under `images/plates/`. Overwrite the file and keep the same name. The page will pick it up on the next deploy.

Show plates at modest size. The current Oldspeak crops are about 400–700 px on the long side; do not stretch small images past their native size.

| File | Used for | Recommended replacement |
| --- | --- | --- |
| `images/plates/oldspeak.png` | Oldspeak chapter plate (jetty) | PNG or JPEG, about 800–1200 px on the long side |
| `images/plates/oldspeak-stairs.png` | Extra Oldspeak plate (stairs) | same |
| `images/plates/letter-vignette.png` | Extra Oldspeak plate (letter vignette) | same |
| `images/plates/lamp-room.png` | Coming next plate (lamp room) | same |
| `images/plates/voice-pod.png` | Offline voice pod placeholder | same |
| `images/plates/local-ai.png` | Local AI placeholder | same |
| `images/plates/ai-crew.png` | AI crew placeholder | same |
| `images/plates/ereader.png` | DIY e-reader placeholder | same |

Also easy to swap:

- `images/avatar.jpg` — portrait, square, at least 400×400
- `images/emblem-lantern.png` — small lantern mark
- `images/og.png` — social preview, 1200×630
- `images/favicon.png` — square icon

If you replace a plate, update the `alt` text and `width` / `height` on the matching `<img>` in `index.html`.

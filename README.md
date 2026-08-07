# For You ❤️

A private, romantic little website — glassmorphism, a soft animated night-sky background, floating hearts, and a handful of interactive surprises. Built to be personalised in minutes and hosted for free on GitHub Pages.

## What's inside

- **Hero** — "Hi Beautiful ❤️" with an animated gradient title and a heartbeat emoji.
- **Live relationship timer** — counts years, months, days, hours, minutes and seconds since a date you set.
- **100 Reasons I Love You** — a random-reason generator, tap the card or the button for a new one.
- **Open when...** — four envelopes ("you're sad", "you miss me", "you need to smile", "our anniversary"), each opens a pop-up letter.
- **Photo gallery** — a simple grid, add your own images in minutes.
- **Bucket list** — animated checkboxes, progress bar, saves ticked items on that device (localStorage).
- **Spotify embed** — drop in your own playlist.
- **Timeline of memories** — a vertical timeline you fill in with your own story.
- **Secret message** — a faint, semi-hidden heart in the footer opens a message that isn't shown anywhere else on the page.
- **Fully responsive**, works on phones, tablets and desktop. Respects "reduce motion" accessibility settings.

## File structure

```
romantic-site/
├── index.html      the page structure
├── style.css        all styling, animations, layout
├── script.js         all the content you'll actually edit + interactivity
├── images/            put your photos here
└── README.md        this file
```

## Quick start — personalise it (do this first)

Almost everything you need to change lives at the **top of `script.js`**, inside a clearly marked `CONFIG` section. Open `script.js` in any text editor and edit:

1. **`startDate`** — the date your relationship timer counts from:
   ```js
   const startDate = new Date("2024-02-14T00:00:00");
   ```
   Format is `YYYY-MM-DDTHH:MM:SS`.

2. **`reasons`** — the array of 100 "reasons I love you". Already filled in with 100 generic-but-genuine lines; replace as many as you like with your own specifics. Keep the quotes and commas intact, and use `'single quotes'` if you need a quote mark *inside* a line (not `"double quotes"`, which will break the file).

3. **`envelopeMessages`** — the four "Open when..." letters. Each has a `title` and `text`. Use `\n\n` inside a `text` string for a paragraph break.

4. **`galleryPhotos`** — see the Gallery section below.

5. **`bucketListItems`** — a plain list of strings, one per bucket list item.

6. **`memories`** — the timeline. Each entry has a `date`, `title`, and `desc`.

7. The **secret message** text lives further down `script.js`, inside `initSecretHeart()`, in the `secretMessage` variable.

You do not need to touch anything below the `DO NOT EDIT BELOW` line in `script.js` unless you want to change how something behaves.

## Adding your own photos (Gallery)

1. Copy your image files into the `images/` folder (e.g. `images/us-at-the-beach.jpg`). Keep file sizes reasonable — under ~1–2MB each loads much faster.
2. Open `script.js` and find the `galleryPhotos` array near the top:
   ```js
   const galleryPhotos = [
     { src: "images/us-at-the-beach.jpg", caption: "That weekend at the coast" },
     { src: "images/coffee-date.jpg", caption: "Your favourite coffee shop" },
   ];
   ```
3. Add one line per photo. `caption` is optional — delete that key from a line if you don't want a caption on that photo.

## Adding your Spotify playlist

1. In Spotify, open your playlist → **Share → Embed playlist**.
2. Copy the `src="https://open.spotify.com/embed/playlist/..."` URL it gives you.
3. In `index.html`, find the `<iframe ... title="Our playlist">` in the **Spotify** section and replace the `src` value with yours.

## Editing colours / fonts

All colours, spacing and fonts are controlled by CSS variables at the very top of `style.css`, inside `:root { ... }`. Change `--rose`, `--gold`, `--bg-deep`, etc. to shift the whole palette without touching anything else.

## Running it locally

No build step, no dependencies — it's plain HTML/CSS/JS. Just open `index.html` in a browser. For a closer-to-production preview (some browsers restrict local file access), you can also run a tiny local server from inside the project folder:

```bash
# Python 3
python -m http.server 8000

# or, if you have Node installed
npx serve .
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. Create a new **public** repository on GitHub (private repos need a paid plan for Pages, unless your account includes it).
2. Push these files to the repository root — `index.html` must be at the top level (not inside a subfolder), unless you configure Pages otherwise.
   ```bash
   git init
   git add .
   git commit -m "First version of our site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. On GitHub, go to your repository → **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Under **Branch**, choose `main` and folder `/ (root)`, then **Save**.
6. Wait 1–2 minutes, then refresh the Pages settings page — it will show your live URL, typically:
   ```
   https://<your-username>.github.io/<your-repo>/
   ```

### Keeping it private-ish

GitHub Pages sites are public by default (anyone with the link can view them) even if the repo itself is private on a paid plan. If you'd rather this stayed just between the two of you:
- Don't share the link publicly, and consider an unguessable repo name.
- Or host it somewhere that supports password protection (e.g. Netlify's password-protected deploys), instead of GitHub Pages.

## A couple of notes

- The bucket list's checked/unchecked state is saved in the browser's `localStorage` on whichever device it's viewed on — it isn't shared between devices, and clearing browser data will reset it.
- The secret heart in the footer is intentionally faint rather than fully invisible, so it's discoverable without needing a treasure map.
- Everything respects `prefers-reduced-motion`, so animations calm down automatically for anyone with that accessibility setting on.

---

This page will never be finished, because the love it's about keeps growing.

# Spectre launch film

`spectre-launch-film.mp4`: 27.6 s, 1920×1080, 30 fps, no audio.

- `film.html` holds the whole film as one timeline function `render(t)`. Open `film.html?play` in a browser to preview it live.
- `node render.mjs` re-renders the MP4 (`--scale 1` gives 720p). Needs Playwright with Chromium, and ffmpeg.
- `assets/logo-plate.png` is the original metallic logo cropped from the brand guide photo (page 21), with the card texture darkened to black. Swap in the official logo file when you have it.
- Copy lives in the HTML. Search for a line (for example "Every call becomes") to change it.

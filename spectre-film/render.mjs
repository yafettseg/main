// Renders film.html frame by frame (deterministic) and encodes an MP4.
//   node render.mjs                         -> spectre-launch-film.mp4 (1920x1080, 30 fps)
//   node render.mjs --scale 1 --out x.mp4   -> 1280x720
//   node render.mjs --stills dir --fps 4    -> PNG frames only (for checking / comparison)
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => {
  if (v.startsWith('--')) a.push([v.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
  return a;
}, []));
let pw; try { pw = await import('playwright'); } catch { pw = createRequire(import.meta.url)('playwright'); }
const { chromium } = pw;
const here = path.dirname(fileURLToPath(import.meta.url));
const DURATION = 27.63;
const fps = Number(args.fps || 30);
const scale = Number(args.scale || 1.5);
const frames = Math.round(DURATION * fps);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: scale });
await page.goto(pathToFileURL(path.join(here, 'film.html')).href);
await page.evaluate(() => window.ready);
const stage = await page.$('#stage');

let ff;
if (args.stills) mkdirSync(args.stills, { recursive: true });
else {
  const out = path.resolve(args.out || path.join(here, 'spectre-launch-film.mp4'));
  ff = spawn(process.env.FFMPEG || 'ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
}
for (let i = 0; i < frames; i++) {
  const t = i / fps;
  await page.evaluate((t) => window.render(t), t);
  const png = await stage.screenshot({ type: 'png' });
  if (args.stills) writeFileSync(path.join(args.stills, `frame_${String(i + 1).padStart(5, '0')}.png`), png);
  else if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r));
  if (i % 60 === 0) process.stderr.write(`frame ${i}/${frames}\n`);
}
if (args.stills) writeFileSync(path.join(args.stills, 'frames.json'), JSON.stringify({ fps, start: 0, count: frames }));
await browser.close();
if (ff) { ff.stdin.end(); await new Promise((r) => ff.on('close', r)); }
console.log('done');

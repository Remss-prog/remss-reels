// Usage:
//   node render.js preview <outDir>          -> PNG stills of every scene (mid-scene)
//   node render.js video <outDir> [name...]  -> silent MP4s (30 fps, 1080x1920)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const videos = require('./videos.js');

const FPS = 30;
const [mode, outDir, ...only] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const v of videos) {
    if (only.length && !only.includes(v.name)) continue;
    await page.goto('file://' + path.join(__dirname, 'template.html'));
    await page.evaluate(() => document.fonts.ready);
    const total = await page.evaluate((cfg) => window.build(cfg), v);
    await page.evaluate(() => document.fonts.ready);
    if (mode === 'preview') {
      let t = 0;
      for (let i = 0; i < v.scenes.length; i++) {
        const at = t + v.scenes[i].dur - 0.5;
        await page.evaluate((x) => window.render(x), at);
        await page.screenshot({ path: path.join(outDir, `${v.name}_${i}.png`) });
        t += v.scenes[i].dur;
      }
      console.log('preview', v.name);
      continue;
    }
    const out = path.join(outDir, `${v.name}_silent.mp4`);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-movflags', '+faststart', out]);
    ff.stderr.on('data', (d) => process.stderr.write(d));
    const frames = Math.round(total * FPS);
    for (let f = 0; f < frames; f++) {
      await page.evaluate((x) => window.render(x), f / FPS);
      const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    await new Promise((r) => ff.on('close', r));
    console.log('video', v.name, total.toFixed(1) + 's', frames, 'frames');
  }
  await browser.close();
})();

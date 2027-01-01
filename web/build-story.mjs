// Build an under-10-second story "video" (animated GIF) from 5 generated scenes.
// Each scene shows for ~1.7s with a one-line tagline overlay -> ~8.5s total.
// Uses sharp to render/resize frames to raw RGBA, then gifenc (pure JS) to
// encode a true multi-frame animated GIF. No ffmpeg required.
import sharp from "sharp";
import gifenc from "gifenc";
import { writeFileSync } from "node:fs";

const { GIFEncoder, quantize, applyPalette } = gifenc;

const FRAMES_DIR = "/home/user/care-associate/story-frames";
const OUT = `${FRAMES_DIR}/care-associate-story.gif`;

const scenes = [
  { img: "frame-1-emergency.png", line: "Hospital visit. A moment of worry." },
  { img: "frame-2-book.png",       line: "Book non-medical help in seconds." },
  { img: "frame-3-arrive.png",     line: "A verified attendant arrives." },
  { img: "frame-4-help.png",       line: "Compassionate care, bedside." },
  { img: "frame-5-peace.png",      line: "Your visit, with a helping hand." },
];

const W = 640;
const H = 360; // 16:9
const BAND = 96;
const FRAME_MS = 1700;

function taglineOverlay(line) {
  const text = line.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="${H - BAND}" width="${W}" height="${BAND}" fill="rgba(8,28,48,0.80)"/>
  <rect x="0" y="${H - BAND}" width="${W}" height="4" fill="#1A66B8"/>
  <text x="36" y="${H - BAND / 2 + 10}"
        font-family="Arial, sans-serif"
        font-size="24" font-weight="700"
        fill="#ffffff"
        dominant-baseline="middle">${text}</text>
</svg>`);
}

async function build() {
  const gif = GIFEncoder();
  const delay = Math.round((FRAME_MS / 1000) * 100); // hundredths of a second

  for (const s of scenes) {
    const composed = await sharp(`${FRAMES_DIR}/${s.img}`)
      .resize(W, H, { fit: "cover" })
      .flatten({ background: "#0f4c8a" })
      .composite([{ input: taglineOverlay(s.line), top: 0, left: 0 }])
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const { data, info } = composed;
    const palette = quantize(data, 256);
    const index = applyPalette(data, palette);
    gif.writeFrame(index, W, H, {
      palette,
      delay,
      repeat: 0, // loop forever
    });
  }

  gif.finish();
  const bytes = gif.bytes();
  writeFileSync(OUT, bytes);
  const totalSec = (scenes.length * FRAME_MS / 1000).toFixed(1);
  console.log(
    `story gif built: ${W}x${H}, ${scenes.length} frames, ${totalSec}s, ${(bytes.length / 1024).toFixed(0)} KB`
  );
}

build().catch((e) => {
  console.error("build failed:", e);
  process.exit(1);
});

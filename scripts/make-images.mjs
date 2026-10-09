// Regenerates the favicon, Apple touch icon and social share image from the
// app icon and the Predict screenshot. Run after either changes:
//   npm run images
import sharp from 'sharp';

const icon = 'src/assets/app-icon.png';
const shot = 'src/assets/screens/predict.png';

await sharp(icon).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp(icon).resize(64, 64).png().toFile('public/favicon.png');

// 1200×630 share card: wordmark + tagline left, rounded phone screenshot right.
const W = 1200, H = 630;
const phoneW = 300, phoneH = Math.round(phoneW * 2622 / 1206);
const radius = 44;
const mask = Buffer.from(
  `<svg width="${phoneW}" height="${phoneH}"><rect width="${phoneW}" height="${phoneH}" rx="${radius}" fill="#fff"/></svg>`,
);
const phone = await sharp(shot)
  .resize(phoneW, phoneH)
  .composite([{ input: mask, blend: 'dest-in' }])
  .png()
  .toBuffer();
// The phone runs off the bottom edge of the card.
const top = 70;
const phoneCropped = await sharp(phone)
  .extract({ left: 0, top: 0, width: phoneW, height: H - top })
  .toBuffer();

const bg = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="78%" cy="40%" r="55%">
      <stop offset="0" stop-color="#c6ff00" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#0a0a0a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="word" x1="0" x2="1">
      <stop offset="0" stop-color="#7cff4d"/><stop offset="1" stop-color="#c6ff00"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="#0a0a0a"/>
  <rect width="100%" height="100%" fill="url(#glow)"/>
  <text x="80" y="190" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="800" font-size="44" letter-spacing="2" fill="url(#word)">PRISM</text>
  <text font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="800" font-size="76" letter-spacing="-3" fill="#fff">
    <tspan x="76" y="300">Know what</tspan><tspan x="76" y="384">you’re ready</tspan><tspan x="76" y="468">to run.</tspan>
  </text>
  <text x="80" y="540" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="26" fill="#a1a1a1">Race predictions for iPhone · prismrunning.com</text>
</svg>`);

await sharp(bg)
  .composite([{ input: phoneCropped, left: W - phoneW - 110, top }])
  .png()
  .toFile('public/og.png');

console.log('Wrote public/favicon.png, public/apple-touch-icon.png, public/og.png');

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
  <rect width="100%" height="100%" fill="#0a0a0a"/>
  <g transform="translate(72 132) scale(0.72)">
    <polygon points="46.446,17.186 20.529,67.169 58.318,82.302" fill="#C6FF00" stroke="#C6FF00" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="46.446,17.186 58.318,82.302 82.661,55.611" fill="#C6FF00" stroke="#C6FF00" stroke-width="5" stroke-linejoin="round"/>
    <line x1="45.549" y1="12.267" x2="59.214" y2="87.221" stroke="#0A0A0A" stroke-width="3"/>
  </g>
  <text x="140" y="190" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="800" font-size="44" letter-spacing="2" fill="#fff">PRISM</text>
  <text font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="800" font-size="76" letter-spacing="-3" fill="#fff">
    <tspan x="76" y="300">Know what</tspan><tspan x="76" y="384">you’re ready</tspan><tspan x="76" y="468">to run.</tspan>
  </text>
  <text x="80" y="540" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="26" fill="#a1a1a1">Free public beta for iPhone · prismrunning.com</text>
</svg>`);

await sharp(bg)
  .composite([{ input: phoneCropped, left: W - phoneW - 110, top }])
  .png()
  .toFile('public/og.png');

console.log('Wrote public/favicon.png, public/apple-touch-icon.png, public/og.png');

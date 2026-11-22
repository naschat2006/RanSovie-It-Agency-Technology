const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function generateFavicons() {
  const src = path.join(__dirname, '..', 'public', '01.png');
  if (!fs.existsSync(src)) {
    console.error('Source 01.png not found');
    return;
  }

  const sizes = [
    { name: 'favicon-16x16.png', size: 16 },
    { name: 'favicon-32x32.png', size: 32 },
    { name: 'favicon-48x48.png', size: 48 },
    { name: 'apple-touch-icon.png', size: 180 },
    { name: 'android-chrome-192x192.png', size: 192 },
    { name: 'android-chrome-512x512.png', size: 512 }
  ];

  const pngBuffers = {};
  for (const { name, size } of sizes) {
    const buf = await sharp(src)
      .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    pngBuffers[size] = buf;
    
    // Save to public and root
    fs.writeFileSync(path.join(__dirname, '..', 'public', name), buf);
    fs.writeFileSync(path.join(__dirname, '..', name), buf);
    console.log(`Generated ${name}`);
  }

  // Create multi-image favicon.ico (16x16, 32x32, 48x48)
  const icoSizes = [16, 32, 48];
  const numImages = icoSizes.length;
  const headerLen = 6;
  const dirEntryLen = 16;
  let offset = headerLen + (dirEntryLen * numImages);

  const header = Buffer.alloc(headerLen);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Type 1 = ICO
  header.writeUInt16LE(numImages, 4); // Number of images

  const dirEntries = [];
  const imageDatas = [];

  for (const s of icoSizes) {
    const data = pngBuffers[s];
    const entry = Buffer.alloc(dirEntryLen);
    entry.writeUInt8(s === 256 ? 0 : s, 0); // width
    entry.writeUInt8(s === 256 ? 0 : s, 1); // height
    entry.writeUInt8(0, 2); // colors
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // planes
    entry.writeUInt16LE(32, 6); // bpp
    entry.writeUInt32LE(data.length, 8); // size
    entry.writeUInt32LE(offset, 12); // offset
    
    dirEntries.push(entry);
    imageDatas.push(data);
    offset += data.length;
  }

  const icoBuffer = Buffer.concat([header, ...dirEntries, ...imageDatas]);
  fs.writeFileSync(path.join(__dirname, '..', 'public', 'favicon.ico'), icoBuffer);
  fs.writeFileSync(path.join(__dirname, '..', 'favicon.ico'), icoBuffer);
  console.log(`Generated favicon.ico (${icoBuffer.length} bytes)`);

  // Ensure favicon.svg is also copied
  const svgSrc = path.join(__dirname, '..', 'public', 'images', 'ransovie-logo.svg');
  if (fs.existsSync(svgSrc)) {
    const svgData = fs.readFileSync(svgSrc);
    fs.writeFileSync(path.join(__dirname, '..', 'public', 'favicon.svg'), svgData);
    fs.writeFileSync(path.join(__dirname, '..', 'favicon.svg'), svgData);
    console.log('Updated favicon.svg with crisp brand logo');
  }

  // Also create site.webmanifest
  const manifest = {
    name: "RanSovie | Premier IT Agency & Software Development",
    short_name: "RanSovie",
    icons: [
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png"
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png"
      }
    ],
    theme_color: "#0B1120",
    background_color: "#0B1120",
    display: "standalone"
  };
  fs.writeFileSync(path.join(__dirname, '..', 'public', 'site.webmanifest'), JSON.stringify(manifest, null, 2));
  fs.writeFileSync(path.join(__dirname, '..', 'site.webmanifest'), JSON.stringify(manifest, null, 2));
  console.log('Generated site.webmanifest');
}

generateFavicons().then(() => console.log('Favicon generation complete!'));

import fs from "node:fs";
import path from "node:path";

const productionOrigin = "https://tunz-homestay.vercel.app";

const assetPaths = [
  "/images/ocean-park/editorial/night-02.png",
  "/images/ocean-park/editorial/night-03.jpg",
  "/images/ocean-park/editorial/night-04.png",
  "/images/ocean-park/editorial/night-05.jpg",
  "/images/ocean-park/editorial/studio-green.jpg",
  "/images/ocean-park/hard-work/studio-338.jpg",
  "/images/ocean-park/hard-work/studio-373.jpg",
  "/images/ocean-park/hard-work/studio-401.jpg",
  "/images/ocean-park/hard-work/studio-model.jpg",
  "/images/ocean-park/hard-work/studio-unfurnished.jpg",
  "/images/ocean-park/hero/google/lakeside-beach.jpg",
  "/images/ocean-park/hero/google/mega-mall.webp",
  "/images/ocean-park/hero/google/night-aerial.jpg",
  "/images/ocean-park/hero/google/perspective-view-1.webp",
  "/images/ocean-park/hero/google/perspective-view.webp",
  "/images/ocean-park/hero/google/san-ho-aerial.jpg",
  "/images/ocean-park/hero/google/sunhomestay-03.jpg",
  "/images/ocean-park/logos/tunz-homestay.svg",
  "/images/ocean-park/logos/vinhomes-ocean-park.svg",
  "/images/ocean-park/trust/checkin-01.png",
  "/images/ocean-park/trust/checkin-02.png",
  "/images/ocean-park/trust/checkin-03.png",
  "/images/ocean-park/trust/checkin-04.png",
  "/seo/favicon-16x16.png",
  "/seo/favicon-32x32.png",
  "/seo/og-home.jpg",
];

async function downloadAsset(assetPath) {
  const url = `${productionOrigin}${assetPath}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
  }

  const targetPath = path.join(process.cwd(), "public", assetPath);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const buffer = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(targetPath, buffer);
  console.log(`Downloaded ${assetPath}`);
}

for (const assetPath of assetPaths) {
  await downloadAsset(assetPath);
}

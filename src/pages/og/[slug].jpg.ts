// 社群分享圖（og:image，1200 × 630）：建置時用 sharp 合成，輸出成 og/<slug>.jpg。
// - default：首頁主視覺，左下角放 LOGO
// - cat-<分類>：分類情境照，左下角放 LOGO
// - service：服務頁，用維修照片
// - about：關於飛樂，用洗地機情境照
// - <產品代號>：淺綠底，產品去背圖置中，左上角放 LOGO
// 圖上不放文字：建置環境不一定有中文字型，標題交給 og:title 顯示。
import type { APIRoute, GetStaticPaths } from 'astro';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';
import { categories } from '../../data/categories';

const W = 1200;
const H = 630;
const root = process.cwd();
const asset = (p: string) => resolve(root, 'src', p);
const logoSvg = readFileSync(asset('assets/brand/logo.svg'));

const products: { id: string; image: string }[] = JSON.parse(
  readFileSync(asset('data/products.json'), 'utf-8'),
).map((p: { id: string; image: string }) => ({
  id: p.id,
  // products.json 裡的路徑相對於 src/data/
  image: resolve(root, 'src/data', p.image),
}));

const categoryPhoto: Record<string, string> = {
  scrubbers: 'assets/home/cat-scrubbers.jpg',
  sweepers: 'assets/home/cat-sweepers.jpg',
  robots: 'assets/home/cat-robots.jpg',
  accessories: 'assets/home/cat-accessories.jpg',
};

type Props = { kind: 'photo'; photo: string } | { kind: 'product'; image: string };

export const getStaticPaths = (() => [
  { params: { slug: 'default' }, props: { kind: 'photo', photo: asset('assets/home/hero.jpg') } },
  { params: { slug: 'about' }, props: { kind: 'photo', photo: asset('assets/home/cat-scrubbers.jpg') } },
  { params: { slug: 'service' }, props: { kind: 'photo', photo: asset('assets/home/orphan-repair.jpg') } },
  ...categories.map((c) => ({
    params: { slug: `cat-${c.id}` },
    props: { kind: 'photo', photo: asset(categoryPhoto[c.id]) },
  })),
  ...products.map((p) => ({ params: { slug: p.id }, props: { kind: 'product', image: p.image } })),
]) satisfies GetStaticPaths;

/** 白色圓角底板加 LOGO */
async function logoBadge(width: number) {
  const pad = Math.round(width * 0.09);
  const logo = await sharp(logoSvg, { density: 600 }).resize({ width }).png().toBuffer();
  const { height = 0 } = await sharp(logo).metadata();
  const bw = width + pad * 2;
  const bh = height + pad * 2;
  const plate = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${bw}" height="${bh}"><rect width="${bw}" height="${bh}" rx="${Math.round(bh / 2)}" fill="#fff"/></svg>`,
  );
  return sharp(plate)
    .composite([{ input: logo, left: pad, top: pad }])
    .png()
    .toBuffer();
}

export const GET: APIRoute = async ({ props }) => {
  const p = props as Props;
  let out: Buffer;

  if (p.kind === 'photo') {
    const badge = await logoBadge(260);
    out = await sharp(p.photo)
      .resize(W, H, { fit: 'cover', position: 'centre' })
      .composite([{ input: badge, left: 40, top: H - 40 - (await sharp(badge).metadata()).height! }])
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();
  } else {
    const product = await sharp(p.image).resize(520, 520, { fit: 'contain', background: '#00000000' }).png().toBuffer();
    const logo = await sharp(logoSvg, { density: 600 }).resize({ width: 240 }).png().toBuffer();
    out = await sharp({ create: { width: W, height: H, channels: 3, background: '#f3f7f5' } })
      .composite([
        { input: product, left: Math.round((W - 520) / 2), top: Math.round((H - 520) / 2) + 20 },
        { input: logo, left: 48, top: 40 },
      ])
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();
  }

  return new Response(new Uint8Array(out), { headers: { 'Content-Type': 'image/jpeg' } });
};

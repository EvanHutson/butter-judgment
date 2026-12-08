import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { recipeArt } from './art';
import { SITE } from './site';

export const OG_SIZE = { width: 1200, height: 630 };
const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 32"><g stroke="#2a1a10" stroke-width="2.4" stroke-linejoin="round"><path d="M4 10L10 4H36L30 10Z" fill="#FFE68A"/><path d="M30 10L36 4V22L30 28Z" fill="#E9A800"/><rect x="4" y="10" width="26" height="18" rx="2" fill="#FFD23F"/></g><circle cx="13" cy="19" r="1.9" fill="#2a1a10"/><circle cx="22" cy="19" r="1.9" fill="#2a1a10"/><path d="M19.5 14.5Q22.5 11.5 25.5 13.5" stroke="#2a1a10" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M11 14.8H15.5" stroke="#2a1a10" stroke-width="1.8" stroke-linecap="round"/><path d="M14 24Q18 26 22 23" stroke="#2a1a10" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
const uri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
const art = (id: string) => uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${recipeArt(id)}</svg>`);

async function fonts() {
  const dir = join(process.cwd(), 'assets/fonts');
  const [b, s] = await Promise.all([readFile(join(dir, 'fredoka-latin-700-normal.woff')), readFile(join(dir, 'fredoka-latin-600-normal.woff'))]);
  return [{ name: 'Fredoka', data: b, weight: 700 as const, style: 'normal' as const }, { name: 'Fredoka', data: s, weight: 600 as const, style: 'normal' as const }];
}

/** Site-wide share card: logo, name and the catchphrase. */
export async function siteCard() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#FFD23F', fontFamily: 'Fredoka', color: '#2a1a10', padding: 64, position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: 700 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <img src={uri(LOGO)} width={150} height={120} alt="" />
            <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1 }}>Butter Judgment</div>
          </div>
          <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.1, marginTop: 40 }}>Better bakes start with Butter Judgment.</div>
          <div style={{ fontSize: 30, fontWeight: 600, marginTop: 28, opacity: .8 }}>Interactive baking recipes · texture, batch, swaps and the science</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 36, background: '#2a1a10', color: '#FFD23F', padding: '10px 22px', borderRadius: 14, alignSelf: 'flex-start' }}>{SITE.url.replace('https://', '')}</div>
        </div>
        <div style={{ display: 'flex', position: 'absolute', right: 30, top: 60, width: 440, height: 520 }}>
          <img src={art('chocolate-chip-cookies')} width={300} height={300} style={{ position: 'absolute', left: 0, top: 0 }} alt="" />
          <img src={art('cinnamon-rolls')} width={260} height={260} style={{ position: 'absolute', right: 0, top: 120 }} alt="" />
          <img src={art('croissants')} width={280} height={280} style={{ position: 'absolute', left: 40, top: 250 }} alt="" />
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}

/** Share card for one recipe: its drawing, name and the catchphrase. */
export async function recipeCard(id: string, title: string, color: string) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: color, fontFamily: 'Fredoka', color: '#fff', padding: 56 }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 660 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <img src={uri(LOGO)} width={80} height={64} alt="" />
            <div style={{ fontSize: 40, fontWeight: 700 }}>Butter Judgment</div>
          </div>
          <div style={{ fontSize: title.length > 34 ? 64 : 76, fontWeight: 700, lineHeight: 1.05 }}>{title}</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 32, fontWeight: 600, opacity: .9 }}>Pick your texture, scale the batch, swap what you’re missing.</div>
            <div style={{ fontSize: 34, fontWeight: 700, marginTop: 18, color: '#FFD23F' }}>Better bakes start with Butter Judgment.</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 430, background: '#ffffff1f', borderRadius: 28, border: '4px solid #2a1a10' }}>
          <img src={art(id)} width={400} height={400} alt="" />
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}

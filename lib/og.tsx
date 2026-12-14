import { readableBg } from './contrast';
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { recipeArt } from './art';
import { AX, R } from './bj';
import { drawAny } from './ccdraw';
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


const INK = '#2a1a10', BUTTER = '#FFD23F', CREAM = '#FFF6DF';
export const PIN_SIZE = { width: 1000, height: 1500 };

/* A pretend texture slider: shows at a glance that the recipe is something you tune. */
function Slider({ labels, at = .3, w = 520, dark = false }: { labels: string[]; at?: number; w?: number; dark?: boolean }) {
  const fg = dark ? CREAM : INK;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: w }}>
      <div style={{ display: 'flex', position: 'relative', height: 44, alignItems: 'center' }}>
        <div style={{ display: 'flex', width: '100%', height: 14, borderRadius: 7, background: dark ? '#ffffff33' : '#2a1a1026', border: `3px solid ${fg}` }} />
        <div style={{ display: 'flex', position: 'absolute', left: 0, width: w * at, height: 14, borderRadius: 7, background: BUTTER, border: `3px solid ${fg}` }} />
        <div style={{ display: 'flex', position: 'absolute', left: w * at - 22, width: 44, height: 44, borderRadius: 22, background: BUTTER, border: `5px solid ${fg}`, boxShadow: `0 4px 0 ${fg}` }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 26, fontWeight: 600, color: fg }}>
        {labels.map(l => <span key={l}>{l}</span>)}
      </div>
    </div>
  );
}
const Plate = ({ id, d }: { id: string; d: number }) => (
  <div style={{ display: 'flex', width: d, height: d, borderRadius: d / 2, background: CREAM, border: `6px solid ${INK}`, boxShadow: `0 14px 0 ${INK}`, alignItems: 'center', justifyContent: 'center' }}>
    <img src={art(id)} width={d * .92} height={d * .92} alt="" />
  </div>
);
const Brand = ({ size = 40, dark = false }: { size?: number; dark?: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: size * .4 }}>
    <img src={uri(LOGO)} width={size * 2} height={size * 1.6} alt="" />
    <div style={{ fontSize: size, fontWeight: 700, color: dark ? CREAM : INK }}>Butter Judgment</div>
  </div>
);
const Cta = ({ children, size = 32 }: { children: React.ReactNode; size?: number }) => (
  <div style={{ display: 'flex', alignSelf: 'flex-start', fontSize: size, fontWeight: 700, background: BUTTER, color: INK, padding: `${size * .4}px ${size * .8}px`, borderRadius: size * .6, border: `4px solid ${INK}`, boxShadow: `0 6px 0 ${INK}`, alignItems: 'center', gap: size * .35 }}>{children}<svg width={size * .9} height={size * .9} viewBox="0 0 24 24"><path d="M4 12h14M12 5l7 7-7 7" stroke={INK} strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
);
const host = SITE.url.replace('https://', '');

/* The texture words for a recipe's main slider, or its sizes for one-style recipes. */
function dial(id: string): { name: string; labels: string[] } {
  const ax = AX[id];
  if (ax?.a) return { name: ax.a[0], labels: ax.a.slice(1) };
  const r = R[id], sz = r.sizes ? Object.values(r.sizes).map((x: any) => x.l) : [];
  return { name: 'Size', labels: sz.length >= 2 ? sz.slice(0, 3) : ['Small', 'Regular', 'Big'] };
}
function pitch(id: string) {
  const ax = AX[id];
  if (!ax?.a) return 'One right way, scaled to exactly how many you need.';
  const a = ax.a.slice(1).map((x: string) => x.toLowerCase()), b = ax.b ? ax.b.slice(1).map((x: string) => x.toLowerCase()) : [];
  const one = a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];
  return one[0].toUpperCase() + one.slice(1) + '.' + (b.length >= 2 ? ' ' + b[0][0].toUpperCase() + b[0].slice(1) + ' to ' + b[b.length - 1] + '.' : '');
}
const MASCOT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 210"><ellipse cx="128" cy="196" rx="108" ry="10" fill="#2a1a1033"/><g stroke="#2a1a10" stroke-width="6" stroke-linejoin="round"><path d="M26 66L66 26H234L194 66Z" fill="#FFE68A"/><path d="M194 66L234 26V146L194 186Z" fill="#E9A800"/><rect x="26" y="66" width="168" height="120" rx="10" fill="#FFD23F"/></g><path d="M44 80H120" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/><g fill="#2a1a10"><circle cx="84" cy="128" r="9"/><circle cx="140" cy="128" r="9"/></g><g stroke="#2a1a10" stroke-width="6" fill="none" stroke-linecap="round"><path d="M70 104H98"/><path d="M126 104Q141 88 158 98"/><path d="M90 160Q114 172 140 154"/></g></svg>`;
/** Recipe count rounded down to a tidy "N+" (e.g. 107 -> "100+"), so the card never goes stale or overclaims. */
export const recipeCountLabel = (n = Object.keys(R).length) => (n >= 20 ? `${Math.floor(n / 10) * 10}+` : String(n));

/** Site-wide share card (homepage, and the fallback for pages without their own). */
export async function siteCard() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: BUTTER, fontFamily: 'Fredoka', color: INK, position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', position: 'absolute', right: -170, top: -150, width: 900, height: 900, borderRadius: 450, background: CREAM }} />
        <div style={{ display: 'flex', position: 'absolute', right: -120, top: -100, width: 800, height: 800, borderRadius: 400, border: `5px dashed ${INK}`, opacity: .18 }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '46px 0 50px 60px', width: 610 }}>
          <Brand size={34} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', flexDirection: 'column', fontSize: 104, fontWeight: 700, lineHeight: .95, letterSpacing: -2 }}>
              <span>Bake it</span>
              <div style={{ display: 'flex' }}><span style={{ background: INK, color: BUTTER, padding: '0 18px 8px', borderRadius: 22, marginLeft: -6 }}>your</span><span style={{ marginLeft: 22 }}>way.</span></div>
            </div>
            <div style={{ fontSize: 32, fontWeight: 600, marginTop: 26, lineHeight: 1.22, width: 500 }}>{`${recipeCountLabel()} recipes that tune to you: chewy or crispy, any batch size, any pan.`}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, background: INK, color: BUTTER, padding: '14px 28px', borderRadius: 20, boxShadow: `0 6px 0 #00000040` }}>Start baking free</div>
            <div style={{ display: 'flex', fontSize: 24, fontWeight: 700 }}>{host}</div>
          </div>
        </div>
        <div style={{ display: 'flex', position: 'absolute', right: 40, top: 40, width: 540, height: 560 }}>
          <div style={{ display: 'flex', position: 'absolute', right: -10, top: 6 }}><Plate id="cinnamon-rolls" d={210} /></div>
          <div style={{ display: 'flex', position: 'absolute', left: 30, top: 40 }}><Plate id="chocolate-chip-cookies" d={390} /></div>
          <div style={{ display: 'flex', position: 'absolute', right: 0, top: 318, width: 250, height: 202 }}><img src={uri(MASCOT)} width={250} height={202} alt="" /></div>
          <div style={{ display: 'flex', position: 'absolute', left: 40, bottom: 18, padding: '14px 22px 10px', background: CREAM, borderRadius: 24, border: `4px solid ${INK}`, boxShadow: `0 6px 0 ${INK}` }}>
            <Slider labels={['Chewy', 'Crispy']} at={.32} w={250} />
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}

/** Share card for a collection page (holiday hubs, the shop): a headline, one line and three plates. */
export async function collectionCard({ kicker, title, sub, ids, cta, bg = INK }: { kicker: string; title: string; sub: string; ids: [string, string, string]; cta: string; bg?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: bg, fontFamily: 'Fredoka', color: CREAM, position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', position: 'absolute', right: -260, top: -140, width: 860, height: 860, borderRadius: 430, background: BUTTER }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '52px 0 52px 64px', width: 640 }}>
          <Brand size={34} dark />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignSelf: 'flex-start', fontSize: 26, fontWeight: 700, background: CREAM, color: INK, padding: '6px 18px', borderRadius: 30, border: `3px solid ${INK}`, marginBottom: 18 }}>{kicker}</div>
            <div style={{ fontSize: title.length > 18 ? 66 : 78, fontWeight: 700, lineHeight: 1.02, color: BUTTER, width: 540 }}>{title}</div>
            <div style={{ fontSize: 30, fontWeight: 600, marginTop: 20, lineHeight: 1.25, width: 540 }}>{sub}</div>
          </div>
          <Cta size={30}>{cta}</Cta>
        </div>
        <div style={{ display: 'flex', position: 'absolute', right: 24, top: 40, width: 450, height: 550 }}>
          <div style={{ display: 'flex', position: 'absolute', left: 10, top: 10 }}><Plate id={ids[0]} d={270} /></div>
          <div style={{ display: 'flex', position: 'absolute', right: 0, top: 170 }}><Plate id={ids[1]} d={230} /></div>
          <div style={{ display: 'flex', position: 'absolute', left: 50, top: 272 }}><Plate id={ids[2]} d={230} /></div>
          <div style={{ display: 'flex', position: 'absolute', right: 6, bottom: -22, fontSize: 24, fontWeight: 700, color: INK }}>{host}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}

/** Share card for a Bake Fixer page: the problem as the headline, the recipe on the plate. */
export async function fixCard(id: string, question: string, color: string) {
  color = readableBg(color);
  const q = question.replace(/[.?!]$/, '') + '?';
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: color, fontFamily: 'Fredoka', color: CREAM, position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', position: 'absolute', right: -120, top: -60, width: 760, height: 760, borderRadius: 380, background: '#ffffff22' }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '48px 0 50px 60px', width: 680 }}>
          <Brand size={34} dark />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 32, fontWeight: 700, color: BUTTER }}>Bake Fixer: {R[id].full}</div>
            <div style={{ fontSize: q.length > 34 ? 62 : 74, fontWeight: 700, lineHeight: 1.04, marginTop: 14, color: CREAM, width: 640 }}>{q}</div>
            <div style={{ fontSize: 32, fontWeight: 600, marginTop: 16, color: CREAM }}>Why it happens, and the fix.</div>
          </div>
          <Cta size={30}>Fix my bake</Cta>
        </div>
        <div style={{ display: 'flex', position: 'absolute', right: 50, top: 90 }}><Plate id={id} d={430} /></div>
        <div style={{ display: 'flex', position: 'absolute', right: 44, bottom: 30, fontSize: 24, fontWeight: 700, color: CREAM, opacity: .85 }}>{host}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}

/** Share card for one recipe: big plate, the texture dial and a call to action. */
export async function recipeCard(id: string, title: string, color: string) {
  color = readableBg(color);
  const d = dial(id);
  const name = title.split(',')[0];
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: color, fontFamily: 'Fredoka', color: CREAM, position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', position: 'absolute', right: -120, top: -60, width: 760, height: 760, borderRadius: 380, background: '#ffffff22' }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '48px 0 50px 60px', width: 660 }}>
          <Brand size={34} dark />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: name.length > 22 ? 70 : 84, fontWeight: 700, lineHeight: 1, color: CREAM }}>{name}</div>
            <div style={{ fontSize: 34, fontWeight: 600, marginTop: 14, color: BUTTER }}>{pitch(id)}</div>
            <div style={{ display: 'flex', marginTop: 30 }}><Slider labels={d.labels} at={.36} w={540} dark /></div>
          </div>
          <Cta size={30}>Tune this recipe</Cta>
        </div>
        <div style={{ display: 'flex', position: 'absolute', right: 50, top: 70 }}><Plate id={id} d={470} /></div>
        <div style={{ display: 'flex', position: 'absolute', right: 44, bottom: 30, fontSize: 24, fontWeight: 700, color: CREAM, opacity: .85 }}>{host}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}

/** Tall Pinterest pin for one recipe (2:3). */
export async function pinCard(id: string, title: string, color: string) {
  color = readableBg(color);
  const d = dial(id), name = title.split(',')[0];
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', background: color, fontFamily: 'Fredoka', color: CREAM, padding: '60px 64px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', position: 'absolute', left: -150, top: 330, width: 1300, height: 1300, borderRadius: 650, background: '#ffffff1c' }} />
        <Brand size={40} dark />
        <div style={{ display: 'flex', fontSize: name.length > 20 ? 92 : 108, fontWeight: 700, lineHeight: 1, textAlign: 'center', marginTop: 46, justifyContent: 'center' }}>{name}</div>
        <div style={{ display: 'flex', fontSize: 42, fontWeight: 600, color: BUTTER, marginTop: 20, textAlign: 'center', justifyContent: 'center' }}>{pitch(id)}</div>
        <div style={{ display: 'flex', marginTop: 50 }}><Plate id={id} d={620} /></div>
        <div style={{ display: 'flex', marginTop: 60 }}><Slider labels={d.labels} at={.36} w={720} dark /></div>
        <div style={{ display: 'flex', gap: 16, marginTop: 44, fontSize: 30, fontWeight: 600 }}>
          {['Any batch size', 'Swaps', 'The science'].map(t => <div key={t} style={{ display: 'flex', padding: '8px 20px', borderRadius: 30, border: `3px solid ${CREAM}` }}>{t}</div>)}
        </div>
        <div style={{ display: 'flex', position: 'absolute', bottom: 60, left: 0, right: 0, justifyContent: 'center' }}><Cta size={38}>Get the recipe at {host}</Cta></div>
      </div>
    ),
    { ...PIN_SIZE, fonts: await fonts() },
  );
}

/** Share card for someone's own tuned version of a recipe. */
export async function versionCard(id: string, v: { title: string; amount: string; tags: string[]; c: any; s: any; r: any }) {
  const color = readableBg(R[id].hero), d = dial(id);
  const ax = AX[id], at = v.s.pos ? v.s.pos[0] : (ax?.pos?.[v.s.style]?.[0] ?? .5);
  const pic = uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${drawAny(id, v.c.st, v.s, v.r)}</svg>`);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: color, fontFamily: 'Fredoka', color: CREAM, position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', position: 'absolute', right: -120, top: -60, width: 760, height: 760, borderRadius: 380, background: '#ffffff22' }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '48px 0 50px 60px', width: 680 }}>
          <Brand size={34} dark />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 34, fontWeight: 600, color: BUTTER }}>{v.title.replace(' ' + R[id].full, '')}</div>
            <div style={{ fontSize: R[id].n.length > 22 ? 64 : 76, fontWeight: 700, lineHeight: 1.02, marginTop: 6 }}>{R[id].n}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
              {[v.amount, ...v.tags].filter(Boolean).slice(0, 4).map(t => <div key={t} style={{ display: 'flex', fontSize: 24, fontWeight: 600, padding: '6px 16px', borderRadius: 24, border: `3px solid ${CREAM}` }}>{t}</div>)}
            </div>
            {ax?.a && <div style={{ display: 'flex', marginTop: 26 }}><Slider labels={d.labels} at={Math.min(.97, Math.max(.03, at))} w={520} dark /></div>}
          </div>
          <Cta size={30}>Bake my version</Cta>
        </div>
        <div style={{ display: 'flex', position: 'absolute', right: 50, top: 70 }}>
          <div style={{ display: 'flex', width: 460, height: 460, borderRadius: 230, background: CREAM, border: `6px solid ${INK}`, boxShadow: `0 14px 0 ${INK}`, alignItems: 'center', justifyContent: 'center' }}><img src={pic} width={424} height={424} alt="" /></div>
        </div>
        <div style={{ display: 'flex', position: 'absolute', right: 44, bottom: 30, fontSize: 24, fontWeight: 700, color: CREAM, opacity: .85 }}>{host}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: await fonts() },
  );
}

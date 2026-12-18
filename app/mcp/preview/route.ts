// A tiny stand-in for ChatGPT or Claude, for trying the recipe lab card on preview deployments and
// taking directory screenshots. It talks to /mcp exactly as a chat app would. Not served in production.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const PAGE = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Recipe lab preview</title>
<style>body{margin:0;font:15px/1.5 system-ui,sans-serif;background:#f4f1ec;color:#2a1a10}main{max-width:760px;margin:0 auto;padding:20px 14px}
form{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}input{flex:1;min-width:180px;padding:9px 12px;border:2px solid #2a1a10;border-radius:12px;font:inherit}
button{padding:9px 14px;border:2px solid #2a1a10;border-radius:12px;background:#FFD23F;font:inherit;font-weight:700;cursor:pointer}
.msg{background:#fff;border-radius:14px;padding:10px 14px;margin:0 0 12px;white-space:pre-wrap}iframe{width:100%;border:0;display:block;min-height:200px}
@media (prefers-color-scheme:dark){body{background:#1d1611;color:#f5ebe1}.msg{background:#2a211a}}</style></head>
<body><main><form id="f"><input id="q" value="Make the brownies chewier, for a 9x13 pan" aria-label="Ask"><input id="args" value='{"recipe":"brownies","style":"chewy","pan":"p913"}' aria-label="Tool arguments"><button>Ask</button></form>
<div class="msg" id="said">Pick a recipe and press Ask.</div><iframe id="view" sandbox="allow-scripts allow-popups" title="Butter Judgment recipe lab"></iframe></main>
<script type="module">
let id = 0;
async function rpc(method, params) {
  const r = await fetch('/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', 'mcp-protocol-version': '2025-11-25' }, body: JSON.stringify({ jsonrpc: '2.0', id: ++id, method, params }) });
  const t = await r.text();
  const body = t.trim().startsWith('{') ? t : t.split('\\n').filter(l => l.startsWith('data:')).map(l => l.slice(5)).pop();
  const j = JSON.parse(body);
  if (j.error) throw new Error(j.error.message);
  return j.result;
}
const frame = document.getElementById('view');
let pending = null, html = null;
function send(m) { frame.contentWindow.postMessage(m, '*'); }
window.addEventListener('message', async (e) => {
  if (e.source !== frame.contentWindow) return;
  const m = e.data || {};
  if (m.method === 'ui/initialize') {
    send({ jsonrpc: '2.0', id: m.id, result: { protocolVersion: m.params?.protocolVersion || '2026-01-26', hostInfo: { name: 'bj-preview', version: '1' }, hostCapabilities: { openLinks: {}, serverTools: {} }, hostContext: { theme: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light', displayMode: 'inline' } } });
  } else if (m.method === 'ui/notifications/initialized') {
    if (pending) { send({ jsonrpc: '2.0', method: 'ui/notifications/tool-input', params: { arguments: pending.args } }); send({ jsonrpc: '2.0', method: 'ui/notifications/tool-result', params: pending.result }); }
  } else if (m.method === 'tools/call') {
    try { send({ jsonrpc: '2.0', id: m.id, result: await rpc('tools/call', m.params) }); } catch (err) { send({ jsonrpc: '2.0', id: m.id, error: { code: -32000, message: String(err.message) } }); }
  } else if (m.method === 'ui/open-link') {
    window.open(m.params.url, '_blank', 'noopener'); send({ jsonrpc: '2.0', id: m.id, result: {} });
  } else if (m.method === 'ui/notifications/size-changed') {
    if (m.params?.height) frame.style.height = Math.ceil(m.params.height) + 'px';
  } else if (m.id !== undefined && m.method) {
    send({ jsonrpc: '2.0', id: m.id, result: {} });
  }
});
document.getElementById('f').addEventListener('submit', async (e) => {
  e.preventDefault();
  const args = JSON.parse(document.getElementById('args').value);
  document.getElementById('said').textContent = 'You: ' + document.getElementById('q').value;
  await rpc('initialize', { protocolVersion: '2025-11-25', capabilities: { extensions: { 'io.modelcontextprotocol/ui': { mimeTypes: ['text/html;profile=mcp-app'] } } }, clientInfo: { name: 'bj-preview', version: '1' } }).catch(() => {});
  if (!html) html = (await rpc('resources/read', { uri: 'ui://butter-judgment/recipe-lab-v1.html' })).contents[0].text;
  const tool = args.tool || 'open_recipe_lab'; delete args.tool;
  const result = await rpc('tools/call', { name: tool, arguments: args });
  if (tool !== 'open_recipe_lab') { document.getElementById('said').textContent = (result.content || []).map(c => c.text).join('\\n'); return; }
  pending = { args, result };
  frame.srcdoc = html;
});
</script></body></html>`;

export async function GET() {
  if (process.env.VERCEL_ENV === 'production') return new Response('Not found', { status: 404 });
  return new Response(PAGE, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}

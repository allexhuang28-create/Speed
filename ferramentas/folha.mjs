// Folha de contato das imagens web (para conferência). Uso: sh ferramentas/pw.sh ferramentas/folha.mjs
import { chromium } from 'playwright';
import fs from 'fs';
const imgs = (process.argv[2]||'').split(',').filter(Boolean).length ? process.argv[2].split(',') : fs.readdirSync('imagens/web').filter(f => f.endsWith('.jpg'));
const html = '<body style="margin:0;background:#222;display:flex;flex-wrap:wrap;gap:6px;width:1200px;font:12px sans-serif;color:#fff">' +
  imgs.map(f => `<div><img src="data:image/jpeg;base64,${fs.readFileSync('imagens/web/' + f).toString('base64')}" style="height:${process.argv[3]||260}px"><br>${f}</div>`).join('') + '</body>';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 800 } });
await p.setContent(html); await p.screenshot({ path: '.folha.jpg', fullPage: true, type: 'jpeg', quality: 45 });
await b.close();

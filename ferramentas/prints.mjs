// Prints das páginas de site/ para conferência. Uso: pw.sh ferramentas/prints.mjs <pagina> <largura> [escala] [idioma] [y0] [altura]
import { chromium } from 'playwright';
const [pag, larg, esc, lang, y0, alt] = [process.argv[2], +process.argv[3] || 1280, +process.argv[4] || 0.5, process.argv[5] || 'pt', +process.argv[6] || 0, +process.argv[7] || 0];
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: larg, height: 900 }, deviceScaleFactor: esc });
await ctx.addInitScript((l) => { try { localStorage.setItem('speed_lang', l); } catch (e) {} }, lang);
const p = await ctx.newPage();
const erros = [];
p.on('pageerror', (e) => erros.push(e.message));
await p.goto('file:///w/site/' + pag + '.html', { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
await p.evaluate(() => { document.querySelectorAll('.reveal').forEach((e) => e.classList.add('in-view')); document.querySelectorAll('.lang-switch').forEach(()=>{}); });
await p.waitForTimeout(1200);
const h = await p.evaluate(() => document.documentElement.scrollHeight);
const sw = await p.evaluate(() => document.documentElement.scrollWidth);
console.log('altura', h, 'largura rolável', sw, 'erros', JSON.stringify(erros));
const opt = { path: '.print.jpg', type: 'jpeg', quality: 50 };
opt.fullPage = true; if (alt) opt.clip = { x: 0, y: y0, width: larg, height: alt };
await p.screenshot(opt);
await b.close();

// Reduz as capturas de imagens/capturas/*.jpg para imagens/web/*.jpg (largura máx. por arquivo) usando o Chromium.
// Uso: sh ferramentas/pw.sh ferramentas/reduzir.mjs
import { chromium } from 'playwright';
import fs from 'fs';

const LARGURA = { creatorx: 420, aurora: 420 }; // celular
const PADRAO = 1100;                             // computador
const CORTE_TOPO = { aurora: 100 };              // px da captura (faixa "Demonstração" da loja)
fs.mkdirSync('imagens/web', { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
for (const arq of fs.readdirSync('imagens/capturas').filter(f => f.endsWith('.jpg'))) {
  const nome = arq.replace('.jpg', '');
  const src = 'data:image/jpeg;base64,' + fs.readFileSync('imagens/capturas/' + arq).toString('base64');
  const b64 = await page.evaluate(async ({ src, max, corte }) => {
    const img = new Image(); img.src = src; await img.decode();
    const ih = img.naturalHeight - corte;
    const w = Math.min(max, img.naturalWidth), h = Math.round(ih * w / img.naturalWidth);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, corte, img.naturalWidth, ih, 0, 0, w, h);
    return c.toDataURL('image/jpeg', 0.8).split(',')[1];
  }, { src, max: LARGURA[nome] || PADRAO, corte: CORTE_TOPO[nome] || 0 });
  fs.writeFileSync('imagens/web/' + arq, Buffer.from(b64, 'base64'));
  console.log(arq, Buffer.from(b64, 'base64').length);
}
await browser.close();

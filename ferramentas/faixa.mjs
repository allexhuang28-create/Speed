// Mostra o topo de uma captura (para medir faixas a cortar). Uso: pw.sh ferramentas/faixa.mjs <arquivo> <altura>
import { chromium } from 'playwright';
import fs from 'fs';
const [arq, alt] = [process.argv[2], +(process.argv[3] || 80)];
const src = 'data:image/jpeg;base64,' + fs.readFileSync('imagens/capturas/' + arq).toString('base64');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 400 } });
await p.setContent(`<body style="margin:0;background:#888"><img id=i src="${src}" style="width:800px;display:block"></body>`);
const nat = await p.evaluate(() => { const i = document.getElementById('i'); return [i.naturalWidth, i.naturalHeight]; });
console.log('tamanho', nat.join('x'));
await p.screenshot({ path: '.faixa.jpg', clip: { x: 0, y: 0, width: 800, height: alt }, type: 'jpeg', quality: 50 });
await b.close();

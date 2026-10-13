# Site SPEED Entertainment (speedco.com.br) — contexto do projeto

## O que é
Site institucional da SPEED Entertainment em https://speedco.com.br (páginas: início, dance-lives, sistemas, ecommerce, contato).
Páginas HTML "tudo em um" (CSS, JS e imagens embutidos em base64), em PT/EN/ZH (botões PT · EN · 中文; textos no objeto
`I18N` de cada página, chaves `data-i18n`).

## Onde fica no ar
- Hospedado na **Netlify** (site id f735e221-3cf0-4b4f-966c-931254e491f0), atrás do Cloudflare. NÃO roda no servidor e não tem
  Docker/redeploy aqui. O servidor e o Claude não têm acesso à conta da Netlify: quem publica é o dono, arrastando a pasta
  `site/` (ou o `site-speedco.zip`) em app.netlify.com > o site > Deploys ("Drag and drop your site output folder here").
- URLs sem .html (a Netlify serve /sistemas a partir de sistemas.html). `_redirects` manda /produtora para o início.
- O Cloudflare embaralha os e-mails no HTML servido (cdn-cgi/email-protection) e a Netlify injeta um script "hud": o
  `montar.mjs` desfaz os dois quando parte das páginas baixadas.

## Pastas
- `original/` — páginas como estavam no ar em 13/10/2026 antes desta mudança (baixadas do site; inclui produtora.html). Base do montar.
- `site/` — o que vai para a Netlify (gerado; não editar à mão).
- `imagens/capturas/` — telas reais dos sistemas com dados fictícios (vêm de Documents/video-speed-sistemas/assets/capturas);
  `imagens/web/` — as mesmas reduzidas (`ferramentas/reduzir.mjs`), embutidas na página Sistemas.
- `ferramentas/montar.mjs` — gera `site/` a partir de `original/`: menu (INÍCIO - DANCE LIVES - SISTEMAS - ECOMMERCE - CONTATO),
  rodapé (sem endereço e sem @speed_co_, com razão social + CNPJ), Ecommerce "em breve", página Sistemas (textos PT/EN/ZH,
  lista de projetos e "E também" no topo do arquivo).
- `ferramentas/pw.sh` + `prints.mjs` — prints das páginas no contêiner do Playwright para conferir
  (`sh ferramentas/pw.sh ferramentas/prints.mjs sistemas 390 0.6 en` = celular em inglês; sai em `.print.jpg`).

## Como mudar
1. Editar `ferramentas/montar.mjs` (ou trocar as imagens) e rodar `node ferramentas/montar.mjs` na pasta (mostra "ok" por página).
2. Conferir com prints; gerar o zip: `cd site && zip -qr ../site-speedco.zip .` (ou usar a pasta).
3. Dono publica na Netlify. Registrar no topo do HISTORICO.md.
- Mudança em página que não passa pelo montar (ex.: fotos do Dance Lives): baixar de novo a página do ar para `original/`
  primeiro, senão o montar volta a versão antiga.
- Produtora: escondida a pedido do dono em 13/10/2026 (página guardada em original/produtora.html; para voltar, incluir no
  MENU do montar, na lista de páginas e tirar do `_redirects`).

## Cópia no GitHub
Código (sem `original/`) no repositório allexhuang28-create/Speed (o mesmo do rascunho antigo do site).

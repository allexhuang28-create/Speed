// Monta o site novo (pasta site/) a partir das páginas originais baixadas de speedco.com.br (pasta original/).
// Uso (na pasta do projeto): node ferramentas/montar.mjs
// Menu: INÍCIO - DANCE LIVES - SISTEMAS - ECOMMERCE - CONTATO (Produtora fora do ar desde 13/10/2026; /produtora volta para o início).
import fs from 'fs';

const BASE = 'https://speedco.com.br/';
const WHATS = '5511970839724';
const ORIG = 'original/', OUT = 'site/';
fs.mkdirSync(OUT, { recursive: true });

const MENU = [
  ['', 'nav_inicio', 'Início'],
  ['dance-lives', 'nav_dance', 'Dance Lives'],
  ['sistemas', 'nav_sistemas', 'Sistemas'],
  ['ecommerce', 'nav_ecommerce', 'Ecommerce'],
  ['contato', 'nav_contato', 'Contato'],
];

// ---------- textos novos (PT / EN / ZH) ----------
const T = (pt, en, zh) => ({ pt, en, zh });
const TEXTOS = {
  nav_sistemas: T('Sistemas', 'Systems', '系统开发'),
  hero_eyebrow: T('Entretenimento · tecnologia · comércio', 'Entertainment · technology · commerce', '娱乐 · 科技 · 电商'),
  hero_subtitle: T(
    'Uma empresa que vive em três frentes: lives de dança transmitidas para Dubai, sistemas sob medida para o seu negócio e ecommerce no TikTok Shop. Três motores, um único ritmo.',
    'A company built on three fronts: dance livestreams broadcast to Dubai, custom-made systems for your business, and ecommerce on TikTok Shop. Three engines, one rhythm.',
    '一家立足三大业务的公司：直播到迪拜的舞蹈直播、为您的企业量身定制的系统,以及 TikTok Shop 电商。三股动力,同一个节奏。'),
  preview_sis_title: T('Sistemas', 'Systems', '系统开发'),
  preview_sis_desc: T('Criamos o sistema que o seu negócio precisa.', 'We build the system your business needs.', '我们为您的企业打造所需的系统。'),
  preview_eco_desc: T('Renda extra vendendo no TikTok Shop.', 'Extra income selling on TikTok Shop.', '在 TikTok Shop 上销售,赚取额外收入。'),
  preview_soon: T('Em breve…', 'Coming soon…', '即将推出…'),

  eco_soon_title: T('EM BREVE...', 'COMING SOON...', '即将推出...'),
  eco_soon_copy: T(
    'Estamos preparando os materiais do nosso ecommerce no TikTok Shop. Volte logo — vai valer a pena.',
    "We're preparing the materials for our TikTok Shop ecommerce. Check back soon — it'll be worth it.",
    '我们正在准备 TikTok Shop 电商的相关素材。敬请期待——一定值得等待。'),

  sis_eyebrow: T('Desenvolvimento de sistemas', 'Software development', '系统开发'),
  sis_lead: T('Seu negócio precisa de um sistema? <strong>A SPEED desenvolve.</strong>',
    'Does your business need a system? <strong>SPEED builds it.</strong>',
    '您的企业需要一套系统吗?<strong>SPEED 为您开发。</strong>'),
  sis_copy: T(
    'Fazemos o sistema que você precisar — do zero, sob medida para o jeito que a sua empresa trabalha, ou melhorando o que você já usa. No navegador, no celular ou no computador, com um preço que cabe no bolso.',
    'We build whatever system you need — from scratch, tailored to the way your company works, or by improving what you already use. In the browser, on mobile or on desktop, at a price that fits your budget.',
    '无论您需要什么系统,我们都能做——从零开始、按照贵公司的工作方式量身定制,或改进您现有的系统。网页、手机或电脑端,价格实惠。'),
  sis_btn: T('Quero um sistema', 'I want a system', '我想要一套系统'),
  sis_s1_t: T('Criar do zero', 'Built from scratch', '从零开发'),
  sis_s1_d: T('Entendemos a sua rotina e desenhamos um sistema feito para ela.', 'We learn your routine and design a system made for it.', '了解您的日常运营,设计专属于您的系统。'),
  sis_s2_t: T('Melhorar o que já existe', 'Improve what you have', '优化现有系统'),
  sis_s2_d: T('Corrigimos problemas, deixamos mais rápido e acrescentamos o que falta.', "We fix problems, speed things up and add what's missing.", '修复问题、提升速度、补充缺少的功能。'),
  sis_s3_t: T('Web, celular e computador', 'Web, mobile and desktop', '网页、手机与电脑'),
  sis_s3_d: T('Painéis online, apps para Windows e Mac e telas pensadas para o celular.', 'Online dashboards, Windows and Mac apps, and mobile-first screens.', '在线管理面板、Windows 与 Mac 应用,以及为手机设计的界面。'),
  sis_s4_t: T('Automação e integrações', 'Automation & integrations', '自动化与系统对接'),
  sis_s4_d: T('WhatsApp, Pix, TikTok, planilhas e inteligência artificial trabalhando por você.', 'WhatsApp, Pix, TikTok, spreadsheets and AI working for you.', 'WhatsApp、Pix、TikTok、电子表格与人工智能为您工作。'),
  sis_portfolio_eyebrow: T('Alguns sistemas que já fizemos', "Some systems we've built", '我们做过的部分系统'),
  sis_portfolio_note: T('Telas reais dos sistemas, com dados fictícios.', 'Real screens from our systems, with sample data.', '系统真实界面,数据为示例。'),
  sis_ver_site: T('Ver site ↗', 'Visit site ↗', '访问网站 ↗'),
  sis_ver_demo: T('Ver demonstração ↗', 'Try the demo ↗', '查看演示 ↗'),
  sis_more_title: T('E também', 'And also', '以及'),
  sis_cta_title: T('Conte sua ideia. A SPEED desenvolve.', 'Tell us your idea. SPEED builds it.', '告诉我们您的想法,SPEED 为您实现。'),
  sis_cta_copy: T('Fale com a gente pelo WhatsApp e receba um orçamento sem compromisso.', 'Talk to us on WhatsApp and get a free, no-obligation quote.', '通过 WhatsApp 联系我们,免费获取报价。'),
  sis_cta_btn: T('Falar no WhatsApp', 'Chat on WhatsApp', '通过 WhatsApp 联系'),
};

// Sistemas que já fizemos (telas em imagens/web/<img>.jpg, tiradas das capturas do vídeo "A Speed desenvolve")
const PROJETOS = [
  { nome: T('TikSpeed', 'TikSpeed', 'TikSpeed'), img: 'tikspeed', tela: 'pc',
    tag: T('App para Windows', 'Windows app', 'Windows 应用'),
    desc: T('Dinâmicas de dança e efeitos de presentes ao vivo para lives do TikTok.', 'Dance games and live gift effects for TikTok livestreams.', '为 TikTok 直播打造的舞蹈互动玩法与实时礼物特效。'),
    link: ['https://tikspeed.speedco.com.br/', 'sis_ver_site'] },
  { nome: T('Creator X', 'Creator X', 'Creator X'), img: 'creatorx', tela: 'cel',
    tag: T('Painel web e celular', 'Web & mobile dashboard', '网页与手机面板'),
    desc: T('Lojas, creators e lives do TikTok Shop num painel só.', 'TikTok Shop stores, creators and livestreams in one dashboard.', 'TikTok Shop 店铺、达人与直播,一个面板全掌握。') },
  { nome: T('ZapBot', 'ZapBot', 'ZapBot'), img: 'zapbot', tela: 'pc',
    tag: T('WhatsApp', 'WhatsApp', 'WhatsApp'),
    desc: T('Atendimento automático e disparos no WhatsApp.', 'Automated customer service and bulk messaging on WhatsApp.', 'WhatsApp 自动客服与群发消息。') },
  { nome: T('Painel de RH', 'HR Dashboard', '人事管理面板'), img: 'rh', tela: 'pc',
    tag: T('Painel web', 'Web dashboard', '网页面板'),
    desc: T('Funcionários, ponto e pagamentos do mês sob controle.', 'Employees, timesheets and monthly payroll under control.', '员工、考勤与每月薪资一手掌握。') },
  { nome: T('Loja Speed', 'Loja Speed', 'Loja Speed'), img: 'lojaspeed', tela: 'pc',
    tag: T('App para Windows e Mac', 'Windows & Mac app', 'Windows 与 Mac 应用'),
    desc: T('Caixa, estoque e fiado da loja num programa só.', 'Checkout, inventory and store credit in a single program.', '收银、库存与赊账,一个软件搞定。'),
    link: ['https://updates.speedco.com.br/lojaspeed/demo.html', 'sis_ver_demo'] },
  { nome: T('Aurora Store', 'Aurora Store', 'Aurora Store'), img: 'aurora', tela: 'cel',
    tag: T('Loja online', 'Online store', '网上商店'),
    desc: T('Loja online com sacola e Pix, ligada ao estoque da loja.', "Online store with cart and Pix payments, linked to the shop's inventory.", '支持购物袋与 Pix 支付的网上商店,与门店库存同步。'),
    link: ['https://updates.speedco.com.br/lojaspeed/demo-loja-online.html', 'sis_ver_demo'] },
];
const MAIS = [
  T('<b>Corrida ao vivo</b> — jogo interativo para lives do TikTok, comandado por comentários e presentes.',
    '<b>Live Race</b> — an interactive TikTok live game driven by comments and gifts.',
    '<b>直播赛车</b>——由评论和礼物操控的 TikTok 直播互动游戏。'),
  T('<b>Central de suporte</b> — licenças, chamados com IA e chat com os clientes dos apps.',
    '<b>Support hub</b> — licenses, AI-assisted tickets and customer chat for our apps.',
    '<b>客服中心</b>——授权管理、AI 辅助工单与客户聊天。'),
  T('<b>Fechamento de caixa</b> — caixa, atendimento e visão do dono em tempo real.',
    "<b>Cash closing</b> — register, service desk and the owner's view in real time.",
    '<b>收银结算</b>——收银、服务台与老板实时视图。'),
  T('<b>Leitor de prints</b> — leitura automática de prints com inteligência artificial.',
    '<b>Screenshot reader</b> — automatic screenshot reading with AI.',
    '<b>截图识别</b>——用人工智能自动读取截图。'),
  T('<b>Transmissão Brasil–Dubai</b> — recebe a live do nosso estúdio direto nos computadores de Dubai.',
    "<b>Brazil–Dubai streaming</b> — receives our studio's live feed straight on computers in Dubai.",
    '<b>巴西—迪拜直播传输</b>——将我们摄影棚的直播直接传送到迪拜的电脑上。'),
  T('<b>Gestor de anúncios</b> — criativos com IA e plano de testes para Instagram, TikTok e WhatsApp.',
    '<b>Ad manager</b> — AI creatives and test plans for Instagram, TikTok and WhatsApp.',
    '<b>广告管理</b>——AI 创意素材与 Instagram、TikTok、WhatsApp 测试计划。'),
];
PROJETOS.forEach((p, i) => { TEXTOS[`sis_p${i + 1}_nome`] = p.nome; TEXTOS[`sis_p${i + 1}_tag`] = p.tag; TEXTOS[`sis_p${i + 1}_desc`] = p.desc; });
MAIS.forEach((m, i) => { TEXTOS[`sis_m${i + 1}`] = m; });

// ---------- estilo novo (vai antes do </style> de cada página) ----------
const CSS = `
/* ===== 13/10/2026: Sistemas, Ecommerce "em breve" e rodapé ===== */
:root{
  --sis-bg:#060d16; --sis-bg-2:#0b1a2c; --sis-fg:#eaf4ff; --sis-muted:#9db3c9;
  --sis-accent:#38d6ff; --sis-accent-2:#6d7bff;
}
body.page-sistemas{ --nav-bg:rgba(6,13,22,0.78); --nav-fg:#eaf4ff; --nav-accent:#38d6ff; --selection-bg:#38d6ff; --selection-fg:#06121c; }
.preview-card--sis .preview-go{ color:var(--sis-accent); }
.preview-card--sis:hover{ border-color:rgba(56,214,255,0.4); }
.preview-card--eco .preview-go{ opacity:0.85; }

.sis{ background:linear-gradient(170deg, var(--sis-bg) 0%, var(--sis-bg-2) 100%); color:var(--sis-fg); }
.sis-bg{ position:absolute; inset:0; pointer-events:none; overflow:hidden; }
.sis-grid{ position:absolute; inset:-20% -10%; background-image:linear-gradient(rgba(56,214,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(56,214,255,0.07) 1px, transparent 1px); background-size:48px 48px; -webkit-mask-image:radial-gradient(ellipse at 75% 15%, #000 0%, transparent 55%); mask-image:radial-gradient(ellipse at 75% 15%, #000 0%, transparent 55%); }
.sis-glow{ position:absolute; right:-12%; top:-8%; width:60vw; height:60vw; max-width:720px; max-height:720px; background:radial-gradient(circle, rgba(56,214,255,0.16), transparent 65%); }
.sis .container{ position:relative; z-index:1; }
.sis-lead{ font-family:var(--font-display); font-size:clamp(1.3rem, 3vw, 2rem); line-height:1.25; max-width:780px; margin:0 0 18px; }
.sis-lead strong{ color:var(--sis-accent); font-weight:700; }
.sis-copy{ font-size:1.06rem; color:var(--sis-muted); max-width:640px; margin:0 0 30px; }
.btn--sis{ background:var(--sis-accent); color:#06121c; box-shadow:0 14px 34px -14px rgba(56,214,255,0.7); }
.btn--sis:hover{ box-shadow:0 18px 40px -14px rgba(56,214,255,0.9); }
.sis-services{ display:grid; grid-template-columns:repeat(4, 1fr); gap:16px; margin:64px 0 84px; perspective:1000px; }
.sis-service{ background:rgba(255,255,255,0.035); border:1px solid rgba(56,214,255,0.16); border-radius:var(--radius-m); padding:26px 22px; transition:transform .45s cubic-bezier(.16,.84,.24,1), border-color .3s ease; }
.sis-service:hover{ transform:translateY(-6px); border-color:rgba(56,214,255,0.5); }
.sis-icon{ display:inline-flex; width:30px; height:30px; margin-bottom:16px; color:var(--sis-accent); }
.sis-icon svg{ width:100%; height:100%; }
.sis-service h3{ font-size:1rem; font-weight:700; margin-bottom:8px; }
.sis-service p{ font-size:0.86rem; color:var(--sis-muted); margin:0; }
.sis-portfolio .eyebrow{ color:var(--sis-accent); opacity:1; }
.sis-projects{ display:grid; grid-template-columns:repeat(2, 1fr); gap:22px; perspective:1000px; }
.sis-project{ background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.08); border-radius:var(--radius-m); overflow:hidden; display:flex; flex-direction:column; transition:transform .45s cubic-bezier(.16,.84,.24,1), border-color .3s ease; }
.sis-project:hover{ transform:translateY(-6px); border-color:rgba(56,214,255,0.45); }
.sis-shot{ aspect-ratio:16/10; overflow:hidden; display:flex; justify-content:center; align-items:flex-start; background:radial-gradient(120% 120% at 50% 0%, #13304a 0%, #081420 70%); border-bottom:1px solid rgba(255,255,255,0.06); }
.sis-shot--pc img{ width:100%; height:100%; object-fit:cover; object-position:top left; }
.sis-shot--cel{ padding-top:24px; }
.sis-shot--cel img{ width:42%; max-width:240px; border-radius:22px 22px 0 0; border:6px solid #11151b; border-bottom:0; box-shadow:0 24px 50px -18px rgba(0,0,0,0.85); }
.sis-info{ padding:22px 24px 26px; display:flex; flex-direction:column; gap:8px; flex:1; }
.sis-tag{ font-size:0.72rem; font-weight:700; color:var(--sis-accent); letter-spacing:0.02em; }
.sis-info h3{ font-size:1.12rem; font-weight:600; text-transform:uppercase; }
.sis-info p{ font-size:0.92rem; color:var(--sis-muted); margin:0; }
.sis-link{ margin-top:auto; padding-top:6px; font-size:0.82rem; font-weight:700; opacity:0.85; transition:opacity .25s ease, color .25s ease; }
.sis-link:hover{ opacity:1; color:var(--sis-accent); }
.sis-note{ font-size:0.76rem; color:var(--sis-muted); opacity:0.8; margin:16px 0 0; }
.sis-more{ margin:72px 0; }
.sis-more-title{ font-family:var(--font-display); font-size:1.05rem; font-weight:600; text-transform:uppercase; margin:0 0 14px; }
.sis-more-list{ list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(2, 1fr); gap:0 32px; }
.sis-more-list li{ display:flex; gap:10px; font-size:0.92rem; color:var(--sis-muted); padding:14px 0; border-top:1px solid rgba(255,255,255,0.08); }
.sis-more-list li::before{ content:"›"; color:var(--sis-accent); font-weight:800; }
.sis-more-list li b{ color:var(--sis-fg); font-weight:700; }
.sis-cta{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:24px; background:linear-gradient(120deg, var(--sis-accent), var(--sis-accent-2)); color:#06121c; border-radius:var(--radius-l); padding:38px clamp(24px, 4vw, 48px); }
.sis-cta h3{ font-family:var(--font-display); font-size:clamp(1.25rem, 3vw, 1.75rem); margin-bottom:10px; }
.sis-cta p{ max-width:460px; color:#0b2233; margin:0; }
.btn--sis-dark{ background:#06121c; color:#eaf4ff; flex-shrink:0; }
.btn--sis-dark:hover{ box-shadow:0 14px 30px -14px rgba(0,0,0,0.5); }
@media (max-width:900px){ .sis-services{ grid-template-columns:repeat(2, 1fr); } .sis-cta{ flex-direction:column; align-items:flex-start; } }
@media (max-width:760px){ .sis-projects, .sis-more-list{ grid-template-columns:1fr; } }
@media (max-width:480px){ .sis-services{ grid-template-columns:1fr; } }

.eco-soon{ text-align:center; max-width:660px; margin:34px auto 0; }
.eco-soon-title{ font-family:var(--font-display); font-size:clamp(2.6rem, 9vw, 5.6rem); font-weight:800; color:var(--eco-accent); margin:0 0 20px; letter-spacing:0.01em; }
.eco-soon-copy{ font-size:1.08rem; color:var(--eco-muted); margin:0 auto; }

.footer-legal{ font-size:0.7rem; opacity:0.35; margin:-12px 0 0; letter-spacing:0.02em; }
`;

const SVG_DIV = '<svg viewBox="0 0 60 24"><path d="M2 2l10 10-10 10M22 2l10 10-10 10M42 2l10 10-10 10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SVG_WA = '<svg viewBox="0 0 32 32" class="wa-icon"><path fill="currentColor" d="M16 3C9 3 3.4 8.6 3.4 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.2c1.9 1 4 1.6 6.1 1.6 7 0 12.6-5.6 12.6-12.6C28.6 8.6 23 3 16 3zm0 22.9c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7 0-5.8 4.7-10.6 10.6-10.6 5.8 0 10.6 4.7 10.6 10.6 0 5.9-4.8 10.5-10.6 10.5zm5.8-7.9c-.3-.2-1.9-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.3z"/></svg>';
const WA_SIS = `https://wa.me/${WHATS}?text=${encodeURIComponent('Oi! Quero um sistema para o meu negócio.')}`;

// ---------- ajudantes ----------
const ler = (p) => fs.readFileSync(ORIG + p + '.html', 'utf8');
function trocar(html, de, para, nome) {
  const novo = html.replace(de, para);
  if (novo === html) throw new Error('Não achei o trecho: ' + nome);
  return novo;
}
function decodificarEmail(hex) {
  const k = parseInt(hex.slice(0, 2), 16); let s = '';
  for (let i = 2; i < hex.length; i += 2) s += String.fromCharCode(parseInt(hex.substr(i, 2), 16) ^ k);
  return decodeURIComponent(escape(s));
}
const links = (ativo, recuo) => MENU.map(([slug, chave, txt]) =>
  `${recuo}<a ${slug === ativo ? "class='active' " : ''}href='${BASE}${slug}'><span data-i18n="${chave}">${txt}</span></a>`).join('\n');

function comum(html, ativo) {
  // menu do topo, menu do celular e links do rodapé
  html = trocar(html, /(<nav class="nav-links"[^>]*>\n)[\s\S]*?(\n\s*<\/nav>)/, `$1${links(ativo, '      ')}$2`, 'menu do topo');
  html = trocar(html, /(<div class="mobile-menu" id="mobileMenu">\n)[\s\S]*?(\n\s*<div class="lang-switch lang-switch--mobile">)/, `$1${links(ativo, '  ')}$2`, 'menu do celular');
  html = trocar(html, /(<nav class="footer-links">\n)[\s\S]*?(\n\s*<\/nav>)/, `$1${links(null, '      ')}$2`, 'links do rodapé');
  // rodapé: sem @speed_co_ e sem endereço
  html = trocar(html, /\n\s*<a href="https:\/\/www\.instagram\.com\/speed_co_"[^>]*>[\s\S]*?<\/a>/, '', 'instagram @speed_co_ do rodapé');
  html = trocar(html, /\n\s*<span>📍 [^<]*<\/span>/, '', 'endereço do rodapé');
  html = trocar(html, /(<p class="footer-copy">[\s\S]*?<\/p>)/, '$1\n    <p class="footer-legal">SPEED SISTEMAS DE PRODUCAO ENTRETENIMENTO E EXPERIENCIAS DIGITAIS LTDA · CNPJ 29.932.620/0001-40</p>', 'linha da empresa');
  // e-mails que o Cloudflare embaralhou no HTML baixado voltam ao normal
  html = html.replace(/\/cdn-cgi\/l\/email-protection#([0-9a-f]+)/g, (_, h) => 'mailto:' + decodificarEmail(h));
  html = html.replace(/<span class="__cf_email__" data-cfemail="([0-9a-f]+)">\[email&#160;protected\]<\/span>/g, (_, h) => decodificarEmail(h));
  html = html.replace(/<script data-cfasync="false" src="\/cdn-cgi\/scripts\/[^"]*email-decode\.min\.js"><\/script>/g, '');
  html = html.replace(/<script async src="\/\.netlify\/scripts\/hud[^>]*><\/script>\n?/g, '');
  // textos (I18N)
  html = trocar(html, /var I18N = (\{.*?\});<\/script>/, (_, json) => {
    const i18n = JSON.parse(json);
    for (const k of Object.keys(i18n)) if (/^(nav_produtora|preview_pr_|pr_)/.test(k)) delete i18n[k];
    Object.assign(i18n, TEXTOS);
    return 'var I18N = ' + JSON.stringify(i18n) + ';</script>';
  }, 'I18N');
  html = trocar(html, '</style>', CSS + '</style>', 'estilo');
  return html;
}

// ---------- Início ----------
let inicio = comum(ler('index'), '');
inicio = trocar(inicio, /(data-i18n="hero_eyebrow">)[^<]*/, '$1' + TEXTOS.hero_eyebrow.pt, 'eyebrow do início');
inicio = trocar(inicio, /(data-i18n="hero_subtitle">)[^<]*/, '$1' + TEXTOS.hero_subtitle.pt, 'subtítulo do início');
inicio = trocar(inicio, /(<div class="hero-preview container reveal-stage">\n)[\s\S]*?(\n  <\/div>\n<\/section>)/, `$1    <a class='preview-card preview-card--dl reveal' data-d='1' href='${BASE}dance-lives'>
      <span class="preview-tag">01</span>
      <h3 data-i18n="preview_dl_title">Dance Lives</h3>
      <p data-i18n="preview_dl_desc">BR Girls e BR Stars, ao vivo em inglês para Dubai.</p>
      <span class="preview-go" data-i18n="preview_go">Ver página →</span>
    </a>
    <a class='preview-card preview-card--sis reveal' data-d='2' href='${BASE}sistemas'>
      <span class="preview-tag">02</span>
      <h3 data-i18n="preview_sis_title">Sistemas</h3>
      <p data-i18n="preview_sis_desc">${TEXTOS.preview_sis_desc.pt}</p>
      <span class="preview-go" data-i18n="preview_go">Ver página →</span>
    </a>
    <a class='preview-card preview-card--eco reveal' data-d='3' href='${BASE}ecommerce'>
      <span class="preview-tag">03</span>
      <h3 data-i18n="preview_eco_title">Ecommerce</h3>
      <p data-i18n="preview_eco_desc">${TEXTOS.preview_eco_desc.pt}</p>
      <span class="preview-go" data-i18n="preview_soon">${TEXTOS.preview_soon.pt}</span>
    </a>$2`, 'cartões do início');
fs.writeFileSync(OUT + 'index.html', inicio);

// ---------- Dance Lives e Contato (só menu e rodapé) ----------
fs.writeFileSync(OUT + 'dance-lives.html', comum(ler('dance-lives'), 'dance-lives'));
// Contato: sem o cartão "Endereço" (pedido do dono, 13/10/2026); ficam WhatsApp e e-mail lado a lado
let contato = comum(ler('contato'), 'contato');
contato = trocar(contato, /\n\s*<div class="ct-card reveal" data-d="3">\s*<span class="ct-label" data-i18n="ct_label_address">[\s\S]*?<\/div>\s*<\/div>/, '', 'cartão do endereço');
contato = trocar(contato, '</style>', '.page-contato .ct-grid{ grid-template-columns:repeat(2, 1fr); }\n@media (max-width:900px){ .page-contato .ct-grid{ grid-template-columns:1fr; } }\n</style>', 'grade do contato');
fs.writeFileSync(OUT + 'contato.html', contato);

// ---------- Ecommerce: "em breve" ----------
let eco = comum(ler('ecommerce'), 'ecommerce');
eco = trocar(eco, /(data-i18n="eco_brand_tagline">[^<]*<\/p>\n)[\s\S]*?(\n<\/section>)/, `$1
    <div class="eco-soon reveal-stage">
      <h3 class="eco-soon-title reveal" data-d="1" data-i18n="eco_soon_title">${TEXTOS.eco_soon_title.pt}</h3>
      <p class="eco-soon-copy reveal" data-d="2" data-i18n="eco_soon_copy">${TEXTOS.eco_soon_copy.pt}</p>
    </div>
  </div>$2`, 'conteúdo do ecommerce');
fs.writeFileSync(OUT + 'ecommerce.html', eco);

// ---------- Sistemas (página nova, no molde do Contato) ----------
const img64 = (n) => 'data:image/jpeg;base64,' + fs.readFileSync(`imagens/web/${n}.jpg`).toString('base64');
const ICONES = [
  '<path d="M12 3v18M3 12h18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.4-.4-2.4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  '<rect x="2" y="4" width="15" height="11" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 19h7M9.5 15v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="17" y="9" width="5" height="11" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  '<path d="M4 7h11M4 7l3-3M4 7l3 3M20 17H9M20 17l-3-3M20 17l-3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
];
const servicos = [1, 2, 3, 4].map((n) => `      <div class="sis-service reveal" data-d="${n}">
        <span class="sis-icon"><svg viewBox="0 0 24 24">${ICONES[n - 1]}</svg></span>
        <h3 data-i18n="sis_s${n}_t">${TEXTOS[`sis_s${n}_t`].pt}</h3>
        <p data-i18n="sis_s${n}_d">${TEXTOS[`sis_s${n}_d`].pt}</p>
      </div>`).join('\n');
const projetos = PROJETOS.map((p, i) => `        <article class="sis-project reveal" data-d="${(i % 2) + 1}">
          <div class="sis-shot sis-shot--${p.tela}"><img src="${img64(p.img)}" alt="Tela do sistema ${p.nome.pt}" loading="lazy"></div>
          <div class="sis-info">
            <span class="sis-tag" data-i18n="sis_p${i + 1}_tag">${p.tag.pt}</span>
            <h3 data-i18n="sis_p${i + 1}_nome">${p.nome.pt}</h3>
            <p data-i18n="sis_p${i + 1}_desc">${p.desc.pt}</p>${p.link ? `
            <a class="sis-link" href="${p.link[0]}" target="_blank" rel="noopener" data-i18n="${p.link[1]}">${TEXTOS[p.link[1]].pt}</a>` : ''}
          </div>
        </article>`).join('\n');
const mais = MAIS.map((m, i) => `        <li><span data-i18n="sis_m${i + 1}">${m.pt}</span></li>`).join('\n');

const secaoSistemas = `<section class="section sis" id="sistemas">
  <div class="sis-bg" aria-hidden="true">
    <div class="sis-grid" data-parallax="0.08"></div>
    <div class="sis-glow" data-parallax="0.15"></div>
  </div>

  <div class="container reveal-stage">
    <div class="section-divider reveal" style="--dc: var(--sis-accent);">
      ${SVG_DIV}
    </div>

    <a href="${BASE}" class="eyebrow back-link reveal">← SPEED ENTERTAINMENT</a>
    <h2 class="section-title reveal" data-d="1">SISTEMAS</h2>
    <p class="sis-lead reveal" data-d="2" data-i18n="sis_lead">${TEXTOS.sis_lead.pt}</p>
    <p class="sis-copy reveal" data-d="2" data-i18n="sis_copy">${TEXTOS.sis_copy.pt}</p>
    <a class="btn btn--sis reveal" data-d="3" href="${WA_SIS}" target="_blank" rel="noopener">
      ${SVG_WA}
      <span data-i18n="sis_btn">${TEXTOS.sis_btn.pt}</span>
    </a>

    <div class="sis-services">
${servicos}
    </div>

    <div class="sis-portfolio">
      <p class="eyebrow reveal" data-i18n="sis_portfolio_eyebrow">${TEXTOS.sis_portfolio_eyebrow.pt}</p>
      <div class="sis-projects reveal-stage">
${projetos}
      </div>
      <p class="sis-note" data-i18n="sis_portfolio_note">${TEXTOS.sis_portfolio_note.pt}</p>
    </div>

    <div class="sis-more reveal">
      <p class="sis-more-title" data-i18n="sis_more_title">${TEXTOS.sis_more_title.pt}</p>
      <ul class="sis-more-list">
${mais}
      </ul>
    </div>

    <div class="sis-cta reveal">
      <div>
        <h3 data-i18n="sis_cta_title">${TEXTOS.sis_cta_title.pt}</h3>
        <p data-i18n="sis_cta_copy">${TEXTOS.sis_cta_copy.pt}</p>
      </div>
      <a class="btn btn--sis-dark" href="${WA_SIS}" target="_blank" rel="noopener">
        ${SVG_WA}
        <span data-i18n="sis_cta_btn">${TEXTOS.sis_cta_btn.pt}</span>
      </a>
    </div>
  </div>
</section>`;

let sis = comum(ler('contato'), 'sistemas');
sis = trocar(sis, '<title>Contato — SPEED Entertainment</title>', '<title>Sistemas — SPEED Entertainment</title>', 'título');
sis = trocar(sis, '<body class="page-contato">', '<body class="page-sistemas">', 'classe do body');
sis = trocar(sis, /<section class="section ct" id="contato">[\s\S]*?<\/section>/, () => secaoSistemas, 'seção do contato');
fs.writeFileSync(OUT + 'sistemas.html', sis);

// /produtora sai do ar por enquanto: volta para o início
fs.writeFileSync(OUT + '_redirects', '/produtora  /  302\n/produtora.html  /  302\n');

// conferência
for (const f of fs.readdirSync(OUT)) {
  const h = fs.readFileSync(OUT + f, 'utf8');
  const prob = ['speed_co_', 'cdn-cgi', '.netlify/', 'nav_produtora', "speedco.com.br/produtora'"].filter((s) => h.includes(s));
  const endRodape = /📍 Rua/.test(h);
  console.log(f.padEnd(18), String(h.length).padStart(9), prob.length || endRodape ? 'ATENÇÃO: ' + prob.join(', ') + (endRodape ? ' endereço no rodapé' : '') : 'ok');
}

const POLLINATIONS_ENDPOINT = 'https://gen.pollinations.ai/v1/chat/completions';
const POLLINATIONS_MODELS = [
  'openai/gpt-6-luna',
  'deepseek/deepseek-v4.1-flash',
  'z-ai/glm-5.3-flash',
  'openai/gpt-5.4-nano'
];
const SHELF_KEY = 'playforge_shelf_v1';

const STARTER_GAME_HTML = `<!doctype html>
<html><head><meta charset="utf-8"><style>
body{margin:0;background:#050816;color:#f8fafc;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;overflow:hidden}
canvas{border:2px solid #38bdf8;border-radius:12px;background:#0b1120;max-width:96vw;max-height:78vh}
.hud{margin-bottom:8px;font-weight:700;letter-spacing:.04em}
</style></head><body>
<div class="hud">METEOR DODGE · SCORE: <span id="sc">0</span></div>
<canvas id="c" width="520" height="360"></canvas>
<script>
const c=document.getElementById('c'),ctx=c.getContext('2d'),sc=document.getElementById('sc');
let px=260,score=0,over=false,keys={},rocks=[];
addEventListener('keydown',e=>{keys[e.key]=true;if(over&&e.code==='Space')reset();});
addEventListener('keyup',e=>keys[e.key]=false);
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();px=(e.clientX-r.left)*(c.width/r.width);});
c.addEventListener('pointerdown',()=>{if(over)reset();});
function reset(){px=260;score=0;over=false;rocks=[];sc.textContent=0;}
function loop(){
  ctx.fillStyle='#0b1120';ctx.fillRect(0,0,c.width,c.height);
  if(!over){
    if(keys.ArrowLeft||keys.a)px-=5;
    if(keys.ArrowRight||keys.d)px+=5;
    px=Math.max(18,Math.min(c.width-18,px));
    if(Math.random()<0.06)rocks.push({x:Math.random()*c.width,y:-15,r:10+Math.random()*14,s:2.5+Math.random()*3+score*0.005});
    rocks.forEach(r=>r.y+=r.s);
    rocks=rocks.filter(r=>r.y<c.height+30);
    score++;sc.textContent=Math.floor(score/10);
    rocks.forEach(r=>{if(Math.hypot(r.x-px,r.y-(c.height-32))<r.r+14)over=true;});
  }
  ctx.fillStyle='#38bdf8';ctx.beginPath();ctx.moveTo(px,c.height-48);ctx.lineTo(px-14,c.height-20);ctx.lineTo(px+14,c.height-20);ctx.closePath();ctx.fill();
  ctx.fillStyle='#f472b6';rocks.forEach(r=>{ctx.beginPath();ctx.arc(r.x,r.y,r.r,0,Math.PI*2);ctx.fill();});
  if(over){ctx.fillStyle='rgba(2,6,23,.75)';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#fff';ctx.font='bold 24px system-ui';ctx.textAlign='center';ctx.fillText('GAME OVER — Click or Space',c.width/2,c.height/2);}
  requestAnimationFrame(loop);
}
loop();
</script></body></html>`;

const PRESETS = {
  en: {
    shooter: 'A fast neon space shooter where my ship fires twin lasers at waves of geometric alien drones, with combo scoring and shield power-ups.',
    hopper: 'A cozy river frog hopper game where I hop across moving lily pads and floating logs to catch glowing fireflies.',
    breaker: 'A synthwave brick breaker with a glowing paddle, multi-ball power-ups, and vibrant particle bursts when bricks shatter.',
    dash: 'A top-down dungeon slime dash where I dodge bouncing fireballs, collect golden coins, and dash through gates with Space.'
  },
  pt: {
    shooter: 'Um jogo de nave neon espacial que dispara lasers duplos contra ondas de drones alienígenas, com pontuação combo e escudos.',
    hopper: 'Um jogo aconchegante de sapo pulando sobre vitórias-régias e troncos no rio para capturar vaga-lumes brilhantes.',
    breaker: 'Um brick breaker synthwave com barra luminosa, power-up de múltiplas bolas e partículas vibrantes ao quebrar blocos.',
    dash: 'Um jogo top-down em masmorra onde desvio de bolas de fogo, coleto moedas douradas e dou dash com a barra de espaço.'
  }
};

const I18N = {
  en: {
    subtitle: 'Describe your dream game & play it in seconds',
    authDisconnected: 'Connect your Pollinations account at the top right to forge custom games.',
    authConnected: 'Pollinations connected — describe any game and hit Forge!',
    describeLabel: 'Describe your dream game',
    presetShooter: 'Neon Space Shooter',
    presetHopper: 'River Frog Hopper',
    presetBreaker: 'Synth Brick Breaker',
    presetDash: 'Dungeon Slime Dash',
    vibeLabel: 'Visual Vibe',
    forgeBtn: 'Forge Playable Game',
    remixLabel: 'Remix current game',
    remixBtn: 'Remix',
    shelfLabel: 'Saved Games',
    forging: 'Forging your playable HTML5 game...',
    remixing: 'Applying your remix tweaks...',
    needConnect: 'Click "Connect" in the top-right corner first to forge games with your Pollinations balance.',
    needIdea: 'Describe your game idea first (or click one of the preset chips).',
    emptyShelf: 'No forged games yet.',
    readyStatus: 'Click inside the game stage to focus controls (Arrow keys / WASD / Space / Mouse).'
  },
  pt: {
    subtitle: 'Descreva o jogo dos seus sonhos e jogue em segundos',
    authDisconnected: 'Conecte sua conta Pollinations no canto superior direito para gerar jogos.',
    authConnected: 'Pollinations conectado — descreva um jogo e clique em Criar!',
    describeLabel: 'Descreva o jogo dos seus sonhos',
    presetShooter: 'Nave Espacial Neon',
    presetHopper: 'Sapo no Rio',
    presetBreaker: 'Brick Breaker Synth',
    presetDash: 'Dash na Masmorra',
    vibeLabel: 'Estilo Visual',
    forgeBtn: 'Criar Jogo Jogável',
    remixLabel: 'Modificar jogo atual',
    remixBtn: 'Aplicar',
    shelfLabel: 'Jogos Salvos',
    forging: 'Criando seu jogo HTML5 jogável...',
    remixing: 'Aplicando suas melhorias no jogo...',
    needConnect: 'Clique em "Connect" no canto superior direito primeiro para gerar jogos com seu saldo Pollinations.',
    needIdea: 'Descreva sua ideia de jogo primeiro (ou clique em um dos modelos prontos).',
    emptyShelf: 'Nenhum jogo salvo ainda.',
    readyStatus: 'Clique dentro da tela do jogo para focar os controles (Setas / WASD / Espaço / Mouse).'
  }
};

let currentLang = (navigator.language || '').toLowerCase().startsWith('pt') ? 'pt' : 'en';
let activeVibe = 'Neon Arcade';
let activeModel = POLLINATIONS_MODELS[0];
let currentGameHtml = STARTER_GAME_HTML;
let currentGameTitle = 'Meteor Dodge (Starter Demo)';

const polliConnectEl = document.getElementById('polli-connect-btn');
const authBannerEl = document.getElementById('auth-banner');
const authBannerTextEl = document.getElementById('auth-banner-text');
const ideaInputEl = document.getElementById('idea-input');
const remixInputEl = document.getElementById('remix-input');
const generateBtn = document.getElementById('generate-btn');
const remixBtn = document.getElementById('remix-btn');
const gameFrameEl = document.getElementById('game-frame');
const gameTitleEl = document.getElementById('game-title');
const modelPillEl = document.getElementById('model-pill');
const loadingOverlayEl = document.getElementById('loading-overlay');
const loadingTextEl = document.getElementById('loading-text');
const statusBarEl = document.getElementById('status-bar');
const shelfListEl = document.getElementById('shelf-list');

function getPolliApiKey() {
  return polliConnectEl && typeof polliConnectEl.apiKey === 'string' && polliConnectEl.apiKey.trim()
    ? polliConnectEl.apiKey.trim()
    : null;
}

function updateAuthUI() {
  const connected = Boolean(getPolliApiKey());
  authBannerEl.classList.toggle('connected', connected);
  authBannerEl.classList.toggle('disconnected', !connected);
  authBannerTextEl.textContent = connected
    ? I18N[currentLang].authConnected
    : I18N[currentLang].authDisconnected;
}

function applyLanguage() {
  const t = I18N[currentLang];
  document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : 'en';
  document.getElementById('subtitle').textContent = t.subtitle;
  document.getElementById('lang-btn').textContent = currentLang === 'en' ? '🇺🇸 EN' : '🇧🇷 PT';
  statusBarEl.textContent = t.readyStatus;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (k && t[k]) el.textContent = t[k];
  });
  updateAuthUI();
  renderShelf();
}

function loadGameIntoStage(title, html) {
  currentGameTitle = title;
  currentGameHtml = html;
  gameTitleEl.textContent = title;
  gameFrameEl.srcdoc = html;
}

function extractHtmlFromReply(reply) {
  const fence = reply.match(/```(?:html)?\s*([\s\S]*?)```/i);
  const code = (fence ? fence[1] : reply).trim();
  const docStart = code.search(/<!doctype html|<html/i);
  return docStart >= 0 ? code.slice(docStart) : code;
}

function extractTitle(html, fallback) {
  const m = html.match(/<title>([^<]{2,50})<\/title>/i);
  return m ? m[1].trim() : fallback;
}

async function callPollinations(messages) {
  const apiKey = getPolliApiKey();
  if (!apiKey) throw new Error(I18N[currentLang].needConnect);

  let lastError = 'Pollinations request failed.';
  const candidates = [activeModel, ...POLLINATIONS_MODELS.filter((m) => m !== activeModel)];

  for (const model of candidates) {
    const res = await fetch(POLLINATIONS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({ model, max_tokens: 3200, messages })
    });
    if (res.ok) {
      const data = await res.json();
      const content = data?.choices?.[0]?.message?.content?.trim();
      if (content) {
        activeModel = model;
        modelPillEl.textContent = activeModel;
        return content;
      }
    }
    let errMsg = `HTTP ${res.status}`;
    try {
      const j = await res.json();
      if (j?.error?.message) errMsg = j.error.message;
    } catch { /* keep HTTP status */ }
    lastError = errMsg;
    if (![402, 403, 500, 502, 503].includes(res.status) && !/balance|model/i.test(errMsg)) {
      throw new Error(errMsg);
    }
  }
  throw new Error(lastError);
}

function saveToShelf(title, html) {
  try {
    const list = JSON.parse(localStorage.getItem(SHELF_KEY) || '[]');
    list.unshift({ id: Date.now(), title, html });
    localStorage.setItem(SHELF_KEY, JSON.stringify(list.slice(0, 8)));
  } catch { /* ignore */ }
}

function renderShelf() {
  shelfListEl.innerHTML = '';
  let list = [];
  try { list = JSON.parse(localStorage.getItem(SHELF_KEY) || '[]'); } catch { list = []; }
  if (!list.length) {
    const p = document.createElement('p');
    p.className = 'footer-note';
    p.textContent = I18N[currentLang].emptyShelf;
    shelfListEl.appendChild(p);
    return;
  }
  for (const item of list) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'shelf-item';
    btn.textContent = `🎮 ${item.title}`;
    btn.addEventListener('click', () => loadGameIntoStage(item.title, item.html));
    shelfListEl.appendChild(btn);
  }
}

function setBusy(busy, message) {
  generateBtn.disabled = busy;
  remixBtn.disabled = busy;
  loadingTextEl.textContent = message || I18N[currentLang].forging;
  loadingOverlayEl.classList.toggle('hidden', !busy);
}

async function forgeGame() {
  const idea = ideaInputEl.value.trim();
  if (!idea) {
    statusBarEl.classList.add('error');
    statusBarEl.textContent = I18N[currentLang].needIdea;
    return;
  }

  statusBarEl.classList.remove('error');
  setBusy(true, I18N[currentLang].forging);

  const systemPrompt = [
    'You are an expert HTML5 Canvas indie game developer.',
    'Return ONLY a single complete, self-contained HTML document (<!doctype html> ... </html>) with inline CSS and JS.',
    'No external images, fonts, or libraries. Use HTML5 Canvas + optional Web Audio API beeps.',
    'Include: clear title in <title>, visible score HUD, responsive keyboard (Arrow/WASD/Space) and pointer/touch controls, and instant Game Over restart.',
    'Make the gameplay smooth, visually polished, and immediately playable.'
  ].join(' ');

  const userPrompt = `Create a playable browser game in the "${activeVibe}" visual style.\nGame idea: ${idea}`;

  try {
    const reply = await callPollinations([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ]);
    const html = extractHtmlFromReply(reply);
    const title = extractTitle(html, idea.slice(0, 32));
    loadGameIntoStage(title, html);
    saveToShelf(title, html);
    renderShelf();
    statusBarEl.textContent = I18N[currentLang].readyStatus;
  } catch (err) {
    statusBarEl.classList.add('error');
    statusBarEl.textContent = err instanceof Error ? err.message : String(err);
  } finally {
    setBusy(false);
  }
}

async function remixGame() {
  const tweak = remixInputEl.value.trim();
  if (!tweak || !currentGameHtml) return;

  statusBarEl.classList.remove('error');
  setBusy(true, I18N[currentLang].remixing);

  const prompt = [
    'Update this existing self-contained HTML5 game according to the user request.',
    'Return ONLY the complete updated HTML document (<!doctype html> ... </html>) with no commentary.',
    `Requested change: ${tweak}`,
    `Current HTML:\n${currentGameHtml}`
  ].join('\n\n');

  try {
    const reply = await callPollinations([{ role: 'user', content: prompt }]);
    const html = extractHtmlFromReply(reply);
    const title = extractTitle(html, currentGameTitle);
    loadGameIntoStage(title, html);
    saveToShelf(title, html);
    renderShelf();
    remixInputEl.value = '';
    statusBarEl.textContent = I18N[currentLang].readyStatus;
  } catch (err) {
    statusBarEl.classList.add('error');
    statusBarEl.textContent = err instanceof Error ? err.message : String(err);
  } finally {
    setBusy(false);
  }
}

// Event listeners
generateBtn.addEventListener('click', () => void forgeGame());
remixBtn.addEventListener('click', () => void remixGame());

remixInputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    void remixGame();
  }
});

document.querySelectorAll('.preset-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-preset');
    ideaInputEl.value = PRESETS[currentLang][key] || '';
  });
});

document.querySelectorAll('.vibe-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.vibe-chip').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeVibe = btn.getAttribute('data-vibe') || 'Neon Arcade';
  });
});

document.getElementById('reload-btn').addEventListener('click', () => {
  gameFrameEl.srcdoc = currentGameHtml;
});

document.getElementById('download-btn').addEventListener('click', () => {
  const blob = new Blob([currentGameHtml], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${currentGameTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'playforge-game'}.html`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('fullscreen-btn').addEventListener('click', () => {
  if (gameFrameEl.requestFullscreen) {
    void gameFrameEl.requestFullscreen();
  }
});

document.getElementById('lang-btn').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'pt' : 'en';
  applyLanguage();
});

document.getElementById('clear-shelf-btn').addEventListener('click', () => {
  localStorage.removeItem(SHELF_KEY);
  renderShelf();
});

if (polliConnectEl) {
  polliConnectEl.addEventListener('change', updateAuthUI);
  window.setTimeout(updateAuthUI, 400);
}

loadGameIntoStage(currentGameTitle, STARTER_GAME_HTML);
applyLanguage();

const root = document.documentElement;
const typewriter = document.querySelector('#typewriter');
const phrases = [
  'Forecast risk before it becomes churn.',
  'Turn escalations into operating systems.',
  'Use AI to make CS work smarter, not colder.',
  'Build teams that customers trust when things get complex.'
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = phrases[phraseIndex];
  if (!typewriter) return;
  typewriter.textContent = deleting ? current.slice(0, charIndex--) : current.slice(0, charIndex++);

  if (!deleting && charIndex > current.length + 8) deleting = true;
  if (deleting && charIndex < 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    charIndex = 0;
  }
  const speed = deleting ? 36 : 54;
  window.setTimeout(typeLoop, speed);
}

typeLoop();

document.addEventListener('pointermove', (event) => {
  root.style.setProperty('--mouse-x', `${event.clientX}px`);
  root.style.setProperty('--mouse-y', `${event.clientY}px`);
});

const themeToggle = document.querySelector('.theme-toggle');
function syncThemeButton() {
  const isDay = document.body.classList.contains('light-mode');
  if (!themeToggle) return;
  themeToggle.setAttribute('aria-pressed', String(!isDay));
  themeToggle.textContent = isDay ? 'Night Mode' : 'Day Mode';
}

syncThemeButton();

themeToggle?.addEventListener('click', () => {
  const wasDay = document.body.classList.contains('light-mode');
  document.body.classList.toggle('light-mode');
  const isNight = !document.body.classList.contains('light-mode');
  syncThemeButton();
  if (wasDay && isNight) {
    document.body.classList.add('night-strobe');
    window.setTimeout(() => document.body.classList.remove('night-strobe'), 1200);
    startInvaders();
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));

const metricObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const counters = entry.target.querySelectorAll('[data-count]');
    counters.forEach((counter) => animateCounter(counter));
    metricObserver.unobserve(entry.target);
  });
}, { threshold: 0.25 });

const metricSection = document.querySelector('.metric-grid');
if (metricSection) metricObserver.observe(metricSection);

function animateCounter(counter) {
  const target = Number(counter.dataset.count);
  const duration = 900;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = Math.round(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const panels = {
  revenue: {
    code: 'LEVEL 01',
    title: 'Revenue Engine',
    body: 'Own the customer lifecycle from adoption through renewal and expansion, using GRR, NRR, health scoring, and executive engagement to protect revenue and identify growth.',
    bullets: [
      '98%+ GRR and 112%+ NRR across strategic segments',
      '123% expansion goal attainment',
      'Renewal forecasting built around health, sentiment, escalations, and commercial risk'
    ]
  },
  ai: {
    code: 'LEVEL 02',
    title: 'AI Operator',
    body: 'Design practical AI workflows that remove administrative drag and make customer context easier to act on across account planning, QBRs, support, and executive communication.',
    bullets: [
      'Usage-to-contract reporting mapped to commercial conversations',
      'Interactive web-based QBR experiences',
      'Account workspaces for decisions, action items, risk, and stakeholder context'
    ]
  },
  people: {
    code: 'LEVEL 03',
    title: 'People Builder',
    body: 'Build teams through consistent coaching, performance management, hiring, enablement, and role clarity — then create paths for strong operators to grow inside the organization.',
    bullets: [
      'Scaled from 2 CSMs to 5 CSMs, 2 Implementation Specialists, and 1 Solutions Engineer',
      'Led 1:1s, bi-annual performance reviews, recruiting, and replacement hiring',
      'Helped team members move into Product and Management roles'
    ]
  },
  escalation: {
    code: 'LEVEL 04',
    title: 'Escalation Pilot',
    body: 'Navigate product escalations, renewal risk, negotiation tension, and executive concerns with structured ownership, commercial judgment, and calm communication.',
    bullets: [
      'Escalations managed with stages, owners, action plans, and closure criteria',
      'Product and Engineering feedback converted into prioritized roadmap insights',
      'CS and Professional Services playbooks built for cleaner handoffs and recovery plans'
    ]
  }
};

const questTabs = document.querySelectorAll('.quest-tab');
const questCard = document.querySelector('#quest-card');
const questCode = document.querySelector('.quest-code');
const questTitle = document.querySelector('#quest-title');
const questBody = document.querySelector('#quest-body');
const questList = document.querySelector('#quest-list');

questTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    questTabs.forEach((button) => {
      button.classList.remove('active');
      button.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    const panel = panels[tab.dataset.panel];
    if (!panel) return;

    questCard?.animate([
      { transform: 'translateY(0)', opacity: 1 },
      { transform: 'translateY(8px)', opacity: 0.64 },
      { transform: 'translateY(0)', opacity: 1 }
    ], { duration: 260, easing: 'ease-out' });

    questCode.textContent = panel.code;
    questTitle.textContent = panel.title;
    questBody.textContent = panel.body;
    questList.innerHTML = panel.bullets.map((item) => `<li>${item}</li>`).join('');
  });
});

const consoleTopics = {
  qbr: {
    title: 'Interactive QBRs',
    copy: 'I turn QBRs from static slide reads into decision-making experiences: account context, value realized, adoption signals, open risks, roadmap alignment, and clear executive asks.'
  },
  forecast: {
    title: 'Renewal Forecasting',
    copy: 'I combine health scores, CSM sentiment, recent escalations, commercial risk, and leadership intervention triggers so teams can see renewal risk while there is still time to change the outcome.'
  },
  product: {
    title: 'Product Escalations',
    copy: 'I translate customer urgency into structured action: severity, revenue exposure, owner, next milestone, customer-facing message, product feedback, and closure criteria.'
  },
  team: {
    title: 'Team Leadership',
    copy: 'I build operating cadence through 1:1s, performance reviews, coaching, hiring, enablement, role clarity, and cross-functional playbooks that help CSMs lead with confidence.'
  }
};

const consoleButtons = document.querySelectorAll('.console-button');
const consoleTitle = document.querySelector('#console-title');
const consoleCopy = document.querySelector('#console-copy');

consoleButtons.forEach((button) => {
  button.addEventListener('click', () => {
    consoleButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const topic = consoleTopics[button.dataset.topic];
    if (!topic) return;
    consoleTitle.textContent = topic.title;
    consoleCopy.textContent = topic.copy;
  });
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();


// Night-mode mini arcade: tiny Space-Invaders-inspired resume easter egg.
const arcade = {
  canvas: document.querySelector('#invaders-canvas'),
  ctx: null,
  running: false,
  keys: new Set(),
  score: 0,
  wave: 1,
  status: 'Ready',
  player: { x: 450, y: 370, w: 46, h: 18, speed: 7 },
  bullets: [],
  invaders: [],
  invaderDir: 1,
  lastShot: 0
};

const scoreEl = document.querySelector('#arcade-score');
const waveEl = document.querySelector('#arcade-wave');
const statusEl = document.querySelector('#arcade-status');

function updateArcadeHud() {
  if (scoreEl) scoreEl.textContent = arcade.score;
  if (waveEl) waveEl.textContent = arcade.wave;
  if (statusEl) statusEl.textContent = arcade.status;
}

function resetInvaders() {
  arcade.invaders = [];
  const rows = Math.min(4, 2 + arcade.wave);
  const cols = 10;
  const startX = 110;
  const startY = 60;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      arcade.invaders.push({
        x: startX + col * 66,
        y: startY + row * 42,
        w: 34,
        h: 22,
        alive: true,
        phase: (row + col) % 2
      });
    }
  }
  arcade.invaderDir = 1;
}

function startInvaders() {
  if (!arcade.canvas || arcade.running) return;
  arcade.ctx = arcade.canvas.getContext('2d');
  arcade.running = true;
  arcade.status = 'Defend the NRR';
  if (!arcade.invaders.length) resetInvaders();
  updateArcadeHud();
  requestAnimationFrame(arcadeLoop);
}

function fireBullet() {
  const now = performance.now();
  if (now - arcade.lastShot < 240) return;
  arcade.lastShot = now;
  arcade.bullets.push({
    x: arcade.player.x + arcade.player.w / 2 - 2,
    y: arcade.player.y - 12,
    w: 4,
    h: 12,
    speed: 9
  });
}

function arcadeLoop() {
  if (!arcade.running || !arcade.ctx || !arcade.canvas) return;
  const ctx = arcade.ctx;
  const w = arcade.canvas.width;
  const h = arcade.canvas.height;

  ctx.clearRect(0, 0, w, h);
  drawStars(ctx, w, h);

  if (!document.body.classList.contains('light-mode')) {
    if (arcade.keys.has('ArrowLeft') || arcade.keys.has('a')) arcade.player.x -= arcade.player.speed;
    if (arcade.keys.has('ArrowRight') || arcade.keys.has('d')) arcade.player.x += arcade.player.speed;
    if (arcade.keys.has(' ') || arcade.keys.has('Spacebar')) fireBullet();
  }

  arcade.player.x = Math.max(18, Math.min(w - arcade.player.w - 18, arcade.player.x));

  arcade.bullets.forEach((bullet) => { bullet.y -= bullet.speed; });
  arcade.bullets = arcade.bullets.filter((bullet) => bullet.y + bullet.h > 0);

  let shouldDrop = false;
  const alive = arcade.invaders.filter((invader) => invader.alive);
  alive.forEach((invader) => {
    invader.x += arcade.invaderDir * (0.45 + arcade.wave * 0.16);
    if (invader.x < 28 || invader.x + invader.w > w - 28) shouldDrop = true;
  });
  if (shouldDrop) {
    arcade.invaderDir *= -1;
    alive.forEach((invader) => { invader.y += 14; });
  }

  arcade.bullets.forEach((bullet) => {
    arcade.invaders.forEach((invader) => {
      if (!invader.alive) return;
      const hit = bullet.x < invader.x + invader.w &&
        bullet.x + bullet.w > invader.x &&
        bullet.y < invader.y + invader.h &&
        bullet.y + bullet.h > invader.y;
      if (hit) {
        invader.alive = false;
        bullet.y = -100;
        arcade.score += 10;
      }
    });
  });

  const remaining = arcade.invaders.some((invader) => invader.alive);
  if (!remaining) {
    arcade.wave += 1;
    arcade.status = `Wave ${arcade.wave}`;
    resetInvaders();
  }

  const breached = arcade.invaders.some((invader) => invader.alive && invader.y + invader.h > arcade.player.y - 12);
  if (breached) {
    arcade.status = 'Renewal risk! Resetting...';
    arcade.score = Math.max(0, arcade.score - 50);
    arcade.wave = 1;
    arcade.bullets = [];
    resetInvaders();
  }

  drawInvaders(ctx);
  drawPlayer(ctx);
  drawBullets(ctx);
  updateArcadeHud();
  requestAnimationFrame(arcadeLoop);
}

function drawStars(ctx, w, h) {
  ctx.fillStyle = '#050613';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(69, 247, 255, 0.12)';
  ctx.lineWidth = 1;
  for (let y = 30; y < h; y += 42) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y + 14);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  for (let i = 0; i < 48; i += 1) {
    const x = (i * 139) % w;
    const y = (i * 71) % Math.max(1, h - 80);
    ctx.fillRect(x, y, 2, 2);
  }
}

function drawInvaders(ctx) {
  arcade.invaders.forEach((invader) => {
    if (!invader.alive) return;
    ctx.fillStyle = invader.phase ? '#ff4fd8' : '#45f7ff';
    ctx.fillRect(invader.x, invader.y + 8, invader.w, invader.h - 8);
    ctx.fillRect(invader.x + 6, invader.y, invader.w - 12, 8);
    ctx.fillStyle = '#050613';
    ctx.fillRect(invader.x + 8, invader.y + 12, 5, 5);
    ctx.fillRect(invader.x + invader.w - 13, invader.y + 12, 5, 5);
  });
}

function drawPlayer(ctx) {
  const p = arcade.player;
  ctx.fillStyle = '#8dffb5';
  ctx.fillRect(p.x, p.y, p.w, p.h);
  ctx.fillRect(p.x + p.w / 2 - 6, p.y - 12, 12, 14);
  ctx.fillStyle = '#45f7ff';
  ctx.fillRect(p.x + 4, p.y + p.h, p.w - 8, 4);
}

function drawBullets(ctx) {
  ctx.fillStyle = '#ffea7a';
  arcade.bullets.forEach((bullet) => {
    ctx.fillRect(bullet.x, bullet.y, bullet.w, bullet.h);
  });
}

window.addEventListener('keydown', (event) => {
  if (!arcade.canvas) return;
  if (['ArrowLeft', 'ArrowRight', ' ', 'Spacebar', 'a', 'd'].includes(event.key)) {
    arcade.keys.add(event.key);
    if (event.key === ' ' || event.key === 'Spacebar') event.preventDefault();
    if (!document.body.classList.contains('light-mode')) startInvaders();
  }
});

window.addEventListener('keyup', (event) => {
  arcade.keys.delete(event.key);
});

document.querySelectorAll('[data-arcade]').forEach((button) => {
  const action = button.dataset.arcade;
  const start = () => {
    if (!document.body.classList.contains('light-mode')) startInvaders();
    if (action === 'left') arcade.keys.add('ArrowLeft');
    if (action === 'right') arcade.keys.add('ArrowRight');
    if (action === 'fire') fireBullet();
  };
  const stop = () => {
    if (action === 'left') arcade.keys.delete('ArrowLeft');
    if (action === 'right') arcade.keys.delete('ArrowRight');
  };
  button.addEventListener('pointerdown', start);
  button.addEventListener('pointerup', stop);
  button.addEventListener('pointerleave', stop);
});

if (!document.body.classList.contains('light-mode')) startInvaders();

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
themeToggle?.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light-mode');
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.textContent = isLight ? 'Day Mode' : 'Neon Mode';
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

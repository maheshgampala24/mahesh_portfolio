/* =========================================================
   MAHESH GAMPALA PORTFOLIO — script.js
   ========================================================= */

'use strict';

/* ---- LOADER ---- */
(function initLoader() {
  const loader  = document.getElementById('loader');
  const bar     = document.getElementById('loader-bar');
  const pct     = document.getElementById('loader-pct');
  const matrix  = document.getElementById('matrix-canvas');

  // Matrix rain
  const mCtx = matrix.getContext('2d');
  matrix.width  = window.innerWidth;
  matrix.height = window.innerHeight;
  const cols = Math.floor(matrix.width / 16);
  const drops = Array(cols).fill(0);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()[]{}';

  function drawMatrix() {
    mCtx.fillStyle = 'rgba(2,5,16,0.06)';
    mCtx.fillRect(0, 0, matrix.width, matrix.height);
    mCtx.fillStyle = '#00F5FF';
    mCtx.font = '13px JetBrains Mono, monospace';
    drops.forEach((y, i) => {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      mCtx.fillText(ch, i * 16, y * 16);
      if (y * 16 > matrix.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }
  const matrixInterval = setInterval(drawMatrix, 40);

  // Progress counter
  let progress = 0;
  const loadInterval = setInterval(() => {
    const step = Math.random() * 5 + 1;
    progress = Math.min(progress + step, 100);
    bar.style.width = progress + '%';
    pct.textContent = Math.floor(progress) + '%';
    if (progress >= 100) {
      clearInterval(loadInterval);
      clearInterval(matrixInterval);
      setTimeout(() => {
        loader.classList.add('hide');
        setTimeout(() => { loader.style.display = 'none'; initSite(); }, 700);
      }, 300);
    }
  }, 40);
})();

/* ---- SITE INIT (runs after loader) ---- */
function initSite() {
  initCursor();
  initBackground();
  initNavbar();
  initTypewriter();
  initGreeting();
  initScrollProgress();
  initReveal();
  initCountUp();
  initSkillBars();
  initScoreBars();
  initCerts();
  initTilt();
  initMagneticButtons();
  initContactForm();
  initBackTop();
  initEasterEgg();
  initHamburger();
  initThemeToggle();
  initRipple();
  showNotification('🚀 Portfolio loaded!');
}

/* ---- CUSTOM CURSOR ---- */
function initCursor() {
  const orb  = document.getElementById('cursor-orb');
  const dot  = document.getElementById('cursor-dot');
  const trailCanvas = document.getElementById('cursor-trail');
  const ctx  = trailCanvas.getContext('2d');
  trailCanvas.width  = window.innerWidth;
  trailCanvas.height = window.innerHeight;

  let mx = 0, my = 0, ox = 0, oy = 0;
  const trail = [];

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    trail.push({ x: mx, y: my, a: 1 });
    if (trail.length > 24) trail.shift();
    // Spotlight
    const spotlight = document.getElementById('mouse-spotlight');
    spotlight.style.setProperty('--mx', mx + 'px');
    spotlight.style.setProperty('--my', my + 'px');
  });

  document.querySelectorAll('a, button, .project-card, .profile-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
  document.querySelectorAll('.social-icon').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-link'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-link'));
  });

  function animCursor() {
    ox += (mx - ox) * 0.12;
    oy += (my - oy) * 0.12;
    orb.style.left = ox + 'px'; orb.style.top = oy + 'px';

    // Trail
    ctx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
    trail.forEach((p, i) => {
      const r = (i / trail.length) * 5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,245,255,${(i / trail.length) * 0.35})`;
      ctx.fill();
    });
    requestAnimationFrame(animCursor);
  }
  animCursor();

  window.addEventListener('resize', () => {
    trailCanvas.width  = window.innerWidth;
    trailCanvas.height = window.innerHeight;
  });

  // Click ripple on cursor
  document.addEventListener('click', e => {
    const ripple = document.createElement('div');
    ripple.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;
      width:20px;height:20px;border-radius:50%;background:rgba(0,245,255,0.4);
      transform:translate(-50%,-50%) scale(0);pointer-events:none;z-index:9997;
      animation:rippleAnim 0.5s linear forwards;`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 550);
  });
}

/* ---- BACKGROUND ENGINE ---- */
function initBackground() {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  let mouseX = W / 2, mouseY = H / 2;

  // Particles
  const particles = Array.from({ length: 120 }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
    r: Math.random() * 1.8 + 0.4,
    a: Math.random() * 0.5 + 0.1,
    hue: Math.random() > 0.5 ? 186 : 260,
  }));

  // Stars
  const stars = Array.from({ length: 180 }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 1.2, twinkle: Math.random() * Math.PI * 2,
  }));

  // Neural net nodes
  const nodes = Array.from({ length: 30 }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
  }));

  let t = 0;

  function draw() {
    ctx.clearRect(0, 0, W, H);
    t += 0.005;

    // Aurora gradient
    const grd = ctx.createRadialGradient(W*0.5, H*0.2, 0, W*0.5, H*0.2, W*0.7);
    grd.addColorStop(0, `hsla(186,100%,50%,0.04)`);
    grd.addColorStop(0.5, `hsla(260,100%,70%,0.025)`);
    grd.addColorStop(1, 'transparent');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, W, H);

    // Moving mesh gradient
    const grd2 = ctx.createRadialGradient(
      mouseX + Math.sin(t) * 100, mouseY + Math.cos(t) * 100, 0,
      mouseX, mouseY, W * 0.5
    );
    grd2.addColorStop(0, `rgba(0,245,255,0.03)`);
    grd2.addColorStop(1, 'transparent');
    ctx.fillStyle = grd2;
    ctx.fillRect(0, 0, W, H);

    // Stars
    stars.forEach(s => {
      s.twinkle += 0.015;
      const a = 0.3 + Math.sin(s.twinkle) * 0.25;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.fill();
    });

    // Neural net connections
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });
    nodes.forEach((a, i) => {
      nodes.slice(i+1).forEach(b => {
        const d = Math.hypot(a.x-b.x, a.y-b.y);
        if (d < 180) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(0,245,255,${(1-d/180)*0.08})`;
          ctx.lineWidth = 0.5; ctx.stroke();
        }
      });
    });

    // Particles
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue},100%,70%,${p.a})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }
  draw();

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
  });
  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });
}

/* ---- NAVBAR ---- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links  = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    // Scroll spy
    let cur = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) cur = s.id;
    });
    links.forEach(l => l.classList.toggle('active', l.dataset.section === cur));
  }, { passive: true });
}

/* ---- HAMBURGER ---- */
function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    btn.classList.remove('open');
    links.classList.remove('open');
  }));
}

/* ---- TYPEWRITER ---- */
function initTypewriter() {
  const roles = [
    'Software Engineer','Java Developer','Frontend Developer',
    'Problem Solver','AI Enthusiast','Web Developer','Full Stack Learner'
  ];
  const el = document.getElementById('typewriter');
  let ri = 0, ci = 0, deleting = false;

  function tick() {
    const word = roles[ri];
    if (!deleting) {
      el.textContent = word.slice(0, ci + 1);
      ci++;
      if (ci === word.length) { deleting = true; setTimeout(tick, 1800); return; }
    } else {
      el.textContent = word.slice(0, ci - 1);
      ci--;
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; setTimeout(tick, 300); return; }
    }
    setTimeout(tick, deleting ? 60 : 90);
  }
  tick();
}

/* ---- GREETING ---- */
function initGreeting() {
  const h = new Date().getHours();
  const g = h < 12 ? 'Good Morning' : h < 18 ? 'Good Afternoon' : 'Good Evening';
  const el = document.getElementById('hero-greeting');
  if (el) el.textContent = g + ' 👋';
}

/* ---- SCROLL PROGRESS ---- */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    bar.style.transform = `scaleX(${pct})`;
  }, { passive: true });
}

/* ---- REVEAL ---- */
function initReveal() {
  const targets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  targets.forEach(el => io.observe(el));
}

/* ---- COUNT-UP ---- */
function initCountUp() {
  const nums = document.querySelectorAll('.stat-num[data-target]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el    = e.target;
      const end   = +el.dataset.target;
      const suf   = el.dataset.suffix || '';
      const dur   = 1400;
      const step  = dur / end;
      let cur = 0;
      const timer = setInterval(() => {
        cur++;
        el.textContent = cur + suf;
        if (cur >= end) clearInterval(timer);
      }, step);
      io.unobserve(el);
    });
  }, { threshold: 0.3 });
  nums.forEach(n => io.observe(n));
}

/* ---- SKILL BARS ---- */
function initSkillBars() {
  const bars = document.querySelectorAll('.sbar[data-pct]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.style.width = e.target.dataset.pct + '%';
      io.unobserve(e.target);
    });
  }, { threshold: 0.3 });
  bars.forEach(b => io.observe(b));
}

/* ---- SCORE BARS ---- */
function initScoreBars() {
  const bars = document.querySelectorAll('.score-bar[data-pct]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.style.width = e.target.dataset.pct + '%';
      io.unobserve(e.target);
    });
  }, { threshold: 0.3 });
  bars.forEach(b => io.observe(b));
}

/* ---- CERTIFICATIONS ---- */
function initCerts() {
  const certs = [
    { icon: '⚛️', name: 'NPTEL Quantum Computing' },
    { icon: '☁️', name: 'Salesforce 1M1B' },
    { icon: '🤖', name: 'AI Skills Passport' },
    { icon: '📜', name: 'Coursera Project Certificate' },
    { icon: '🔬', name: 'Quantum Fundamentals' },
    { icon: '🧩', name: 'Problem Solving Intermediate' },
    { icon: '💻', name: 'Software Engineering' },
    { icon: '☕', name: 'Java Basic' },
    { icon: '🐍', name: 'Python Basic' },
    { icon: '🗄️', name: 'SQL Basic' },
    { icon: '🟨', name: 'JavaScript Basic' },
    { icon: '⚛️', name: 'React Basic' },
    { icon: '🔥', name: 'POTD Challenge' },
    { icon: '🏅', name: 'Hackathon' },
    { icon: '🎤', name: 'Google Pitch Night' },
    { icon: '🎨', name: 'IBM Design Thinking' },
    { icon: '⚡', name: 'AI Productivity' },
    { icon: '🧠', name: 'LLM for Young Developers' },
    { icon: '🏢', name: 'ServiceNow Internship' },
    { icon: '📡', name: 'IoT Workshop' },
  ];
  const grid = document.getElementById('certs-grid');
  if (!grid) return;
  certs.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'cert-card reveal-up';
    card.style.setProperty('--d', i % 5);
    card.innerHTML = `<div class="cert-icon">${c.icon}</div><div class="cert-name">${c.name}</div>`;
    grid.appendChild(card);
  });
  // Re-init reveal for new elements
  const newCards = grid.querySelectorAll('.reveal-up');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  newCards.forEach(el => io.observe(el));
}

/* ---- 3D TILT ---- */
function initTilt() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ---- MAGNETIC BUTTONS ---- */
function initMagneticButtons() {
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width  / 2) * 0.25;
      const dy = (e.clientY - rect.top  - rect.height / 2) * 0.25;
      btn.style.transform = `translate(${dx}px,${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ---- RIPPLE ON BUTTONS ---- */
function initRipple() {
  document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.style.position = 'relative'; btn.style.overflow = 'hidden';
    btn.addEventListener('click', e => {
      const rect = btn.getBoundingClientRect();
      const r = document.createElement('span');
      r.className = 'ripple';
      const size = Math.max(rect.width, rect.height) * 2;
      r.style.width = r.style.height = size + 'px';
      r.style.left = (e.clientX - rect.left - size / 2) + 'px';
      r.style.top  = (e.clientY - rect.top  - size / 2) + 'px';
      btn.appendChild(r);
      setTimeout(() => r.remove(), 600);
    });
  });
}

/* ---- CONTACT FORM ---- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name    = document.getElementById('f-name').value.trim();
    const email   = document.getElementById('f-email').value.trim();
    const subject = document.getElementById('f-subject').value.trim();
    const msg     = document.getElementById('f-msg').value.trim();
    if (!name || !email || !subject || !msg) {
      showNotification('⚠ Please fill all fields.'); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showNotification('⚠ Enter a valid email.'); return;
    }
    document.getElementById('success-modal').classList.add('active');
    form.reset();
  });
}

/* ---- BACK TO TOP ---- */
function initBackTop() {
  const btn = document.getElementById('back-top');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---- NOTIFICATION ---- */
function showNotification(msg) {
  const el = document.getElementById('notification');
  el.textContent = msg; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3200);
}

/* ---- THEME TOGGLE ---- */
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  let light = false;
  btn.addEventListener('click', () => {
    light = !light;
    document.body.classList.toggle('light', light);
    btn.textContent = light ? '🌙' : '☀';
    showNotification(light ? '☀ Light mode on' : '🌙 Dark mode on');
  });
}

/* ---- EASTER EGG ---- */
function initEasterEgg() {
  let typed = '';
  const TARGET = 'MAHESH';
  document.addEventListener('keydown', e => {
    typed += e.key.toUpperCase();
    if (typed.length > TARGET.length) typed = typed.slice(-TARGET.length);
    if (typed === TARGET) {
      openEasterEgg(); typed = '';
    }
  });
}

function openEasterEgg() {
  const overlay = document.getElementById('easter-egg-overlay');
  const canvas  = document.getElementById('easter-canvas');
  overlay.classList.add('active');
  const ctx = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = Array.from({ length: 300 }, () => ({
    x: canvas.width/2, y: canvas.height/2,
    vx: (Math.random()-0.5)*16, vy: (Math.random()-0.5)*16,
    r: Math.random()*4+1, a: 1,
    hue: Math.random() * 360,
  }));

  let running = true;
  function animEgg() {
    if (!running) return;
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.15; p.a -= 0.008;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `hsla(${p.hue},100%,65%,${p.a})`;
      ctx.fill();
    });
    requestAnimationFrame(animEgg);
  }
  animEgg();
  overlay._stopAnim = () => { running = false; };
  showNotification('🎉 Easter egg found!');
}

function closeEasterEgg() {
  const overlay = document.getElementById('easter-egg-overlay');
  if (overlay._stopAnim) overlay._stopAnim();
  overlay.classList.remove('active');
}
window.closeEasterEgg = closeEasterEgg;

/* ---- RESUME DOWNLOAD ---- */
document.addEventListener('DOMContentLoaded', () => {});
document.getElementById && (() => {
  const rb = document.getElementById('resume-btn');
  if (rb) {
    rb.addEventListener('click', e => {
      e.preventDefault();
      showNotification('📄 Resume download would start here.');
    });
  }
})();

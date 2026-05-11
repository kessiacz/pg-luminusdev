// ─── CUSTOM CURSOR ───
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  setTimeout(() => {
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
  }, 80);
});

// Cursor sparkle on click
document.addEventListener('click', e => {
  const spark = document.createElement('div');
  spark.style.cssText = `
    position: fixed; left: ${e.clientX}px; top: ${e.clientY}px;
    width: 6px; height: 6px; background: #f0c040;
    border-radius: 50%; pointer-events: none; z-index: 9999;
    animation: sparkle 0.6s ease-out forwards;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 600);
});

// Add sparkle keyframes dynamically
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes sparkle {
    0% { transform: translate(-50%,-50%) scale(1); opacity: 1; }
    100% { transform: translate(-50%,-50%) scale(4); opacity: 0; }
  }
  @keyframes particleFade {
    0% { opacity: .8; transform: translateY(0) scale(1); }
    100% { opacity: 0; transform: translateY(-80px) scale(0.3); }
  }
`;
document.head.appendChild(styleEl);

// ─── PARTICLE CANVAS ───
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = -Math.random() * 0.5 - 0.1;
    this.opacity = Math.random() * 0.6 + 0.1;
    this.life = 1;
    this.decay = Math.random() * 0.003 + 0.001;
    // Gold or purple color
    this.color = Math.random() > 0.6
      ? `rgba(240,192,64,${this.opacity})`
      : Math.random() > 0.5
        ? `rgba(124,92,252,${this.opacity})`
        : `rgba(56,217,192,${this.opacity * 0.5})`;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life -= this.decay;
    if (this.life <= 0) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.life * this.opacity;
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 8;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// Init particles
for (let i = 0; i < 90; i++) {
  particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ─── NAV SCROLL ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('backTop').classList.toggle('visible', window.scrollY > 400);
});

// ─── MOBILE MENU ───
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
  document.body.style.overflow =
    document.getElementById('mobileMenu').classList.contains('open') ? 'hidden' : '';
}

// ─── FAQ ───
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ─── SCROLL REVEAL ───
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
      // Animate skill bars when about section is visible
      if (e.target.classList.contains('about-left')) {
        setTimeout(() => {
          document.querySelectorAll('.skill-fill').forEach(f => f.classList.add('animated'));
        }, 300);
      }
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ─── NEWSLETTER ───
function subscribeNewsletter(btn) {
  const input = btn.previousElementSibling;
  if (input.value && input.value.includes('@')) {
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><polyline points="20 6 9 17 4 12"/></svg>';
    btn.style.background = 'linear-gradient(135deg, #4ade80, #22c55e)';
    input.value = 'Inscrito! ✦';
    input.disabled = true;
  }
}

// ─── SMOOTH NAV ACTIVE ───
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 140) current = s.id; });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? '#f0c040' : '';
  });
});

// ─── MAGIC SPELL HOVER on service cards ───
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.setProperty('--shimmer', '1');
    // Random sparkle particles burst
    for (let i = 0; i < 5; i++) {
      const rect = card.getBoundingClientRect();
      const spark = document.createElement('div');
      const x = rect.left + Math.random() * rect.width;
      const y = rect.top + Math.random() * rect.height;
      spark.style.cssText = `
        position: fixed; left: ${x}px; top: ${y}px;
        width: 4px; height: 4px; background: #f0c040;
        border-radius: 50%; pointer-events: none; z-index: 9999;
        animation: sparkle 0.8s ease-out forwards;
        transform: translate(-50%, -50%);
        animation-delay: ${i * 0.1}s;
      `;
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 900);
    }
  });
});

// ─── PORTFOLIO CARD CLICK ───
document.querySelectorAll('.portfolio-card').forEach(card => {
  const href = card.dataset.href;
  if (href) {
    card.addEventListener('click', () => window.open(href, '_blank'));
    card.style.cursor = 'pointer';
  }
});

// ─── CODE TYPEWRITER EFFECT ───
const codeLines = document.querySelectorAll('.code-line');
codeLines.forEach((line, i) => {
  line.style.opacity = '0';
  line.style.animation = `fadeInLeft 0.4s ease ${0.3 + i * 0.15}s both`;
});
const style2 = document.createElement('style');
style2.textContent = `
  @keyframes fadeInLeft {
    from { opacity: 0; transform: translateX(-12px); }
    to { opacity: 1; transform: none; }
  }
`;
document.head.appendChild(style2);

// ─── TWINKLING STARS in nav logo ───
function addRuneParticle() {
  const logo = document.querySelector('.nav-logo-icon');
  if (!logo) return;
  const rune = document.createElement('span');
  rune.textContent = ['✦','✧','⭐','⚡'][Math.floor(Math.random() * 4)];
  rune.style.cssText = `
    position: fixed; font-size: 10px; pointer-events: none; z-index: 9998;
    color: #f0c040; animation: runeRise 1s ease-out forwards;
  `;
  const rect = logo.getBoundingClientRect();
  rune.style.left = (rect.left + rect.width / 2 + (Math.random() - 0.5) * 30) + 'px';
  rune.style.top = rect.top + 'px';
  document.body.appendChild(rune);

  const style3 = document.createElement('style');
  style3.textContent = `
    @keyframes runeRise {
      0% { opacity: 1; transform: translateY(0) scale(1); }
      100% { opacity: 0; transform: translateY(-40px) scale(0.5) rotate(180deg); }
    }
  `;
  document.head.appendChild(style3);
  setTimeout(() => rune.remove(), 1000);
}
setInterval(addRuneParticle, 2500);

// ─── SCROLL PROGRESS BAR ───
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position: fixed; top: 0; left: 0; height: 2px; z-index: 200;
  background: linear-gradient(90deg, #f0c040, #7c5cfc, #38d9c0);
  width: 0%; transition: width 0.1s; pointer-events: none;
`;
document.body.appendChild(progressBar);
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrolled / maxScroll * 100) + '%';
});

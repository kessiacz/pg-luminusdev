// ─── CUSTOM CURSOR ───
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursorTrail');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  setTimeout(() => {
    trail.style.left = e.clientX + 'px';
    trail.style.top  = e.clientY + 'px';
  }, 80);
});

document.addEventListener('click', e => {
  const spark = document.createElement('div');
  spark.style.cssText = `
    position: fixed; left: ${e.clientX}px; top: ${e.clientY}px;
    width: 6px; height: 6px; background: #9b72ff;
    border-radius: 50%; pointer-events: none; z-index: 9999;
    animation: sparkle 0.6s ease-out forwards;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 600);
});

const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes sparkle {
    0%   { transform: translate(-50%,-50%) scale(1); opacity: 1; }
    100% { transform: translate(-50%,-50%) scale(4); opacity: 0; }
  }
  @keyframes particleFade {
    0%   { opacity: .8; transform: translateY(0) scale(1); }
    100% { opacity: 0;  transform: translateY(-80px) scale(0.3); }
  }
`;
document.head.appendChild(styleEl);

// ─── PARTICLE CANVAS ───
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x       = Math.random() * canvas.width;
    this.y       = Math.random() * canvas.height;
    this.size    = Math.random() * 1.5 + 0.3;
    this.speedX  = (Math.random() - 0.5) * 0.3;
    this.speedY  = -Math.random() * 0.5 - 0.1;
    this.opacity = Math.random() * 0.6 + 0.1;
    this.life    = 1;
    this.decay   = Math.random() * 0.003 + 0.001;
    // Purple-dominant palette
    const r = Math.random();
    if      (r > 0.65) this.color = `rgba(155,114,255,${this.opacity})`;  // vibrant purple
    else if (r > 0.35) this.color = `rgba(124,92,252,${this.opacity})`;   // deep purple
    else               this.color = `rgba(56,217,192,${this.opacity * 0.5})`; // teal accent
  }
  update() {
    this.x    += this.speedX;
    this.y    += this.speedY;
    this.life -= this.decay;
    if (this.life <= 0) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha  = this.life * this.opacity;
    ctx.fillStyle    = this.color;
    ctx.shadowBlur   = 8;
    ctx.shadowColor  = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < 90; i++) particles.push(new Particle());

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
  const item   = btn.closest('.faq-item');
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
    input.value    = 'Inscrito! ✦';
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
    a.style.color = a.getAttribute('href') === '#' + current ? '#9b72ff' : '';
  });
});

// ─── SERVICE CARD SPARKLE ───
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    for (let i = 0; i < 5; i++) {
      const rect  = card.getBoundingClientRect();
      const spark = document.createElement('div');
      const x     = rect.left + Math.random() * rect.width;
      const y     = rect.top  + Math.random() * rect.height;
      spark.style.cssText = `
        position: fixed; left: ${x}px; top: ${y}px;
        width: 4px; height: 4px; background: #9b72ff;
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
  line.style.opacity   = '0';
  line.style.animation = `fadeInLeft 0.4s ease ${0.3 + i * 0.15}s both`;
});
const style2 = document.createElement('style');
style2.textContent = `
  @keyframes fadeInLeft {
    from { opacity: 0; transform: translateX(-12px); }
    to   { opacity: 1; transform: none; }
  }
`;
document.head.appendChild(style2);

// ─── RUNE PARTICLES (logo) ───
function addRuneParticle() {
  const logo = document.querySelector('.nav-logo-icon');
  if (!logo) return;
  const rune = document.createElement('span');
  rune.textContent = ['✦','✧','⭐','⚡'][Math.floor(Math.random() * 4)];
  rune.style.cssText = `
    position: fixed; font-size: 10px; pointer-events: none; z-index: 9998;
    color: #9b72ff; animation: runeRise 1s ease-out forwards;
  `;
  const rect = logo.getBoundingClientRect();
  rune.style.left = (rect.left + rect.width / 2 + (Math.random() - 0.5) * 30) + 'px';
  rune.style.top  = rect.top + 'px';
  document.body.appendChild(rune);
  const s = document.createElement('style');
  s.textContent = `
    @keyframes runeRise {
      0%   { opacity: 1; transform: translateY(0) scale(1); }
      100% { opacity: 0; transform: translateY(-40px) scale(0.5) rotate(180deg); }
    }
  `;
  document.head.appendChild(s);
  setTimeout(() => rune.remove(), 1000);
}
setInterval(addRuneParticle, 2500);

// ─── SCROLL PROGRESS BAR ───
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position: fixed; top: 0; left: 0; height: 2px; z-index: 200;
  background: linear-gradient(90deg, #9b72ff, #7c5cfc, #38d9c0);
  width: 0%; transition: width 0.1s; pointer-events: none;
`;
document.body.appendChild(progressBar);
window.addEventListener('scroll', () => {
  const scrolled  = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrolled / maxScroll * 100) + '%';
});

// ═══════════════════════════════════════════════
// THEME TOGGLE
// ═══════════════════════════════════════════════
function toggleTheme() {
  const html    = document.documentElement;
  const isLight = html.dataset.theme === 'light';
  const next    = isLight ? 'dark' : 'light';
  html.dataset.theme = next;
  localStorage.setItem('luminus-theme', next);
  document.getElementById('themeToggle').setAttribute('aria-label',
    next === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
  );
}

(function initTheme() {
  const saved = localStorage.getItem('luminus-theme');
  if (saved) document.documentElement.dataset.theme = saved;
})();

// ═══════════════════════════════════════════════
// INTERNATIONALISATION — i18n
// ═══════════════════════════════════════════════
const translations = {
  'pt-BR': {
    // Nav
    'nav.home':      'Home',
    'nav.services':  'Serviços',
    'nav.portfolio': 'Portfólio',
    'nav.about':     'Sobre',
    'nav.process':   'Processo',
    'nav.faq':       'FAQ',
    'nav.cta':       'Iniciar Projeto',
    // Hero
    'hero.label':    'Código com Propósito — Resultados Reais',
    'hero.title':    'Desenvolvemos o<br>feitiço digital do<br>seu <em>negócio</em>',
    'hero.desc':     'Como um grimório encantado, cada linha de código que escrevemos carrega propósito, precisão e poder — transformando ideias em produtos digitais que impressionam.',
    'hero.btn1':     'Ver Portfólio',
    'hero.btn2':     'Fale Conosco',
    'hero.stat1':    'Projetos Entregues',
    'hero.stat2':    'Mobile-First',
    'hero.stat3':    'Linhas de Paixão',
    'hero.scroll':   'Role para explorar',
    // Services
    'svc.tag':   'Nossas Especialidades',
    'svc.title': 'O que desenvolvemos',
    'svc.sub':   'Cada disciplina aprendida com dedicação, executada com excelência.',
    // Portfolio
    'pf.tag':   'Projetos',
    'pf.title': 'Trabalhos Realizados',
    'pf.sub':   'Projetos que demonstram nossa capacidade técnica e criativa.',
    'pf.visit': 'Visitar projeto',
    // About
    'ab.tag':   'Por que Luminus Codes',
    'ab.title': 'Não apenas programadores.<br><em>Artesãos digitais.</em>',
    'ab.desc':  'Como um mago que passa anos aperfeiçoando cada encantamento, dedicamos cada projeto com obsessão pelos detalhes, pela performance e pelo impacto real que geramos.',
    'ab.c1.title': 'Entrega Ágil',
    'ab.c1.desc':  'Projetos entregues com agilidade sem sacrificar a qualidade. Cada sprint é executado com precisão.',
    'ab.c2.title': 'Código Limpo',
    'ab.c2.desc':  'Escrevemos código como se outra pessoa fosse mantê-lo. Porque geralmente, essa pessoa somos nós.',
    'ab.c3.title': 'Design Único',
    'ab.c3.desc':  'Nada de templates genéricos. Cada projeto é criado do zero para sua identidade e seus objetivos.',
    'ab.c4.title': 'Suporte Contínuo',
    'ab.c4.desc':  'Não desaparecemos após a entrega. Somos seu parceiro em cada fase do projeto.',
    // Process
    'pr.tag':   'Metodologia',
    'pr.title': 'Como trabalhamos',
    'pr.sub':   'Todo projeto segue um processo rigoroso — da conversa inicial até o deploy final.',
    'pr.s1.title': 'Briefing & Descoberta',
    'pr.s1.desc':  'Mapeamos suas necessidades com atenção. Cada detalhe importa — do objetivo de negócio ao público-alvo.',
    'pr.s2.title': 'Design & Prototipagem',
    'pr.s2.desc':  'Visualizamos a solução antes de desenvolvê-la. Wireframes e protótipos interativos para validar o caminho.',
    'pr.s3.title': 'Desenvolvimento',
    'pr.s3.desc':  'Código limpo, semântico e performático — cada linha com propósito e cada funcionalidade testada.',
    'pr.s4.title': 'Testes & Revisão',
    'pr.s4.desc':  'Testamos em cada dispositivo, navegador e cenário. A qualidade não é negociável.',
    'pr.s5.title': 'Deploy & Entrega',
    'pr.s5.desc':  'Deploy otimizado, documentação completa e suporte pós-entrega. O projeto vai ao ar com segurança.',
    // FAQ
    'faq.tag':   'Dúvidas Frequentes',
    'faq.title': 'Perguntas & Respostas',
    'faq.sub':   'As dúvidas mais comuns, respondidas com clareza e honestidade.',
    // Contact
    'ct.tag':   'Contato',
    'ct.title': 'Pronto para começar<br>seu projeto?',
    'ct.desc':  'Cada grande produto digital começa com uma conversa. Vamos criar algo extraordinário juntos.',
    'ct.btn1':  'Enviar Mensagem',
    'ct.btn2':  'WhatsApp',
    'ct.info3': 'Resposta em até 24h',
    // Footer
    'ft.tagline': 'Código com alma. Design com propósito. Resultados que encantam.',
    'ft.nav':     'Navegação',
    'ft.svcs':    'Serviços',
    'ft.port':    'Grimório',
    'ft.nl.title': 'Newsletter',
    'ft.nl.desc':  'Receba dicas e novidades digitais direto na sua caixa.',
    'ft.nl.ph':    'seu@email.com',
    'ft.copy':     '© 2026 Luminus Codes · Todos os direitos reservados.',
    'ft.privacy':  'Política de Privacidade',
    'ft.terms':    'Termos de Uso',
  },

  'en-US': {
    'nav.home': 'Home', 'nav.services': 'Services', 'nav.portfolio': 'Portfolio',
    'nav.about': 'About', 'nav.process': 'Process', 'nav.faq': 'FAQ',
    'nav.cta': 'Start Project',
    'hero.label': 'Purposeful Code — Real Results',
    'hero.title': 'We craft the digital<br>soul of your<br><em>business</em>',
    'hero.desc':  'Every line of code we write carries purpose, precision, and power — transforming ideas into digital products that leave a lasting impression.',
    'hero.btn1': 'View Portfolio', 'hero.btn2': 'Contact Us',
    'hero.stat1': 'Projects Delivered', 'hero.stat2': 'Mobile-First', 'hero.stat3': 'Lines of Passion',
    'hero.scroll': 'Scroll to explore',
    'svc.tag': 'Our Expertise', 'svc.title': 'What we build',
    'svc.sub': 'Each discipline mastered with dedication and executed with excellence.',
    'pf.tag': 'Projects', 'pf.title': 'Work Done',
    'pf.sub': 'Projects that demonstrate our technical and creative capabilities.',
    'pf.visit': 'Visit project',
    'ab.tag': 'Why Luminus Codes',
    'ab.title': 'Not just developers.<br><em>Digital craftsmen.</em>',
    'ab.desc':  'Like a wizard who spends years perfecting each spell, we dedicate every project with obsessive attention to detail, performance, and real-world impact.',
    'ab.c1.title': 'Agile Delivery',   'ab.c1.desc': 'Projects delivered quickly without sacrificing quality. Every sprint executed with precision.',
    'ab.c2.title': 'Clean Code',       'ab.c2.desc': 'We write code as if someone else would maintain it. Because usually, that someone is us.',
    'ab.c3.title': 'Unique Design',    'ab.c3.desc': 'No generic templates. Every project is built from scratch for your identity and goals.',
    'ab.c4.title': 'Ongoing Support',  'ab.c4.desc': "We don't vanish after delivery. We are your partner at every stage of the project.",
    'pr.tag': 'Methodology', 'pr.title': 'How we work',
    'pr.sub': 'Every project follows a rigorous process — from the initial conversation to the final deployment.',
    'pr.s1.title': 'Briefing & Discovery',    'pr.s1.desc': 'We map your needs carefully. Every detail matters — from business objectives to target audience.',
    'pr.s2.title': 'Design & Prototyping',    'pr.s2.desc': 'We visualize the solution before building it. Wireframes and interactive prototypes to validate the path.',
    'pr.s3.title': 'Development',             'pr.s3.desc': 'Clean, semantic, and performant code — every line with purpose and every feature tested.',
    'pr.s4.title': 'Testing & Review',        'pr.s4.desc': 'Tested on every device, browser, and scenario. Quality is non-negotiable.',
    'pr.s5.title': 'Deploy & Delivery',       'pr.s5.desc': 'Optimized deployment, full documentation, and post-delivery support. Your project launches safely.',
    'faq.tag': 'Frequently Asked', 'faq.title': 'Questions & Answers',
    'faq.sub': 'The most common questions answered with clarity and honesty.',
    'ct.tag': 'Contact', 'ct.title': 'Ready to start<br>your project?',
    'ct.desc': 'Every great digital product starts with a conversation. Let\'s create something extraordinary together.',
    'ct.btn1': 'Send Message', 'ct.btn2': 'WhatsApp', 'ct.info3': 'Response within 24h',
    'ft.tagline': 'Code with soul. Design with purpose. Results that impress.',
    'ft.nav': 'Navigation', 'ft.svcs': 'Services', 'ft.port': 'Portfolio',
    'ft.nl.title': 'Newsletter', 'ft.nl.desc': 'Get insights and digital tips in your inbox.',
    'ft.nl.ph': 'your@email.com',
    'ft.copy': '© 2026 Luminus Codes · All rights reserved.',
    'ft.privacy': 'Privacy Policy', 'ft.terms': 'Terms of Use',
  },

  'es': {
    'nav.home': 'Inicio', 'nav.services': 'Servicios', 'nav.portfolio': 'Portafolio',
    'nav.about': 'Nosotros', 'nav.process': 'Proceso', 'nav.faq': 'FAQ',
    'nav.cta': 'Iniciar Proyecto',
    'hero.label': 'Código con Propósito — Resultados Reales',
    'hero.title': 'Desarrollamos el<br>alma digital de tu<br><em>negocio</em>',
    'hero.desc':  'Cada línea de código que escribimos lleva propósito, precisión y poder — transformando ideas en productos digitales que impresionan.',
    'hero.btn1': 'Ver Portafolio', 'hero.btn2': 'Contáctanos',
    'hero.stat1': 'Proyectos Entregados', 'hero.stat2': 'Mobile-First', 'hero.stat3': 'Líneas de Pasión',
    'hero.scroll': 'Desplázate para explorar',
    'svc.tag': 'Nuestras Especialidades', 'svc.title': 'Lo que desarrollamos',
    'svc.sub': 'Cada disciplina aprendida con dedicación y ejecutada con excelencia.',
    'pf.tag': 'Proyectos', 'pf.title': 'Trabajos Realizados',
    'pf.sub': 'Proyectos que demuestran nuestra capacidad técnica y creativa.',
    'pf.visit': 'Visitar proyecto',
    'ab.tag': 'Por qué Luminus Codes',
    'ab.title': 'No solo desarrolladores.<br><em>Artesanos digitales.</em>',
    'ab.desc':  'Dedicamos cada proyecto con obsesión por los detalles, el rendimiento y el impacto real que generamos.',
    'ab.c1.title': 'Entrega Ágil',      'ab.c1.desc': 'Proyectos entregados rápido sin sacrificar la calidad.',
    'ab.c2.title': 'Código Limpio',     'ab.c2.desc': 'Escribimos código como si otra persona lo fuera a mantener.',
    'ab.c3.title': 'Diseño Único',      'ab.c3.desc': 'Sin templates genéricos. Cada proyecto creado desde cero.',
    'ab.c4.title': 'Soporte Continuo',  'ab.c4.desc': 'Somos tu socio en cada etapa del proyecto.',
    'pr.tag': 'Metodología', 'pr.title': 'Cómo trabajamos',
    'pr.sub': 'Todo proyecto sigue un proceso riguroso — de la conversación inicial al deploy final.',
    'pr.s1.title': 'Briefing & Descubrimiento', 'pr.s1.desc': 'Mapeamos tus necesidades con atención.',
    'pr.s2.title': 'Diseño & Prototipado',      'pr.s2.desc': 'Visualizamos la solución antes de desarrollarla.',
    'pr.s3.title': 'Desarrollo',                'pr.s3.desc': 'Código limpio, semántico y performático.',
    'pr.s4.title': 'Pruebas & Revisión',        'pr.s4.desc': 'Probado en cada dispositivo y navegador posible.',
    'pr.s5.title': 'Deploy & Entrega',          'pr.s5.desc': 'Deploy optimizado y soporte post-entrega.',
    'faq.tag': 'Preguntas Frecuentes', 'faq.title': 'Preguntas & Respuestas',
    'faq.sub': 'Las dudas más comunes respondidas con claridad y honestidad.',
    'ct.tag': 'Contacto', 'ct.title': '¿Listo para comenzar<br>tu proyecto?',
    'ct.desc': 'Todo gran producto digital comienza con una conversación.',
    'ct.btn1': 'Enviar Mensaje', 'ct.btn2': 'WhatsApp', 'ct.info3': 'Respuesta en 24h',
    'ft.tagline': 'Código con alma. Diseño con propósito. Resultados que impresionan.',
    'ft.nav': 'Navegación', 'ft.svcs': 'Servicios', 'ft.port': 'Portafolio',
    'ft.nl.title': 'Newsletter', 'ft.nl.desc': 'Recibe novedades y consejos en tu bandeja.',
    'ft.nl.ph': 'tu@email.com',
    'ft.copy': '© 2026 Luminus Codes · Todos los derechos reservados.',
    'ft.privacy': 'Política de Privacidad', 'ft.terms': 'Términos de Uso',
  },

  'fr': {
    'nav.home': 'Accueil', 'nav.services': 'Services', 'nav.portfolio': 'Portfolio',
    'nav.about': 'À propos', 'nav.process': 'Processus', 'nav.faq': 'FAQ',
    'nav.cta': 'Démarrer',
    'hero.label': 'Code avec Purpose — Résultats Réels',
    'hero.title': 'Nous développons<br>l\'âme digitale de<br>votre <em>entreprise</em>',
    'hero.desc':  'Chaque ligne de code que nous écrivons porte un objectif, une précision et une puissance — transformant les idées en produits digitaux qui impressionnent.',
    'hero.btn1': 'Voir Portfolio', 'hero.btn2': 'Nous Contacter',
    'hero.stat1': 'Projets Livrés', 'hero.stat2': 'Mobile-First', 'hero.stat3': 'Lignes de Passion',
    'hero.scroll': 'Défiler pour explorer',
    'svc.tag': 'Notre Expertise', 'svc.title': 'Ce que nous créons',
    'svc.sub': 'Chaque discipline maîtrisée avec dédication et exécutée avec excellence.',
    'pf.tag': 'Projets', 'pf.title': 'Travaux Réalisés',
    'pf.sub': 'Des projets qui démontrent nos capacités techniques et créatives.',
    'pf.visit': 'Visiter le projet',
    'ab.tag': 'Pourquoi Luminus Codes',
    'ab.title': 'Pas seulement développeurs.<br><em>Artisans du digital.</em>',
    'ab.desc':  'Nous consacrons chaque projet avec une obsession pour les détails, la performance et l\'impact réel que nous générons.',
    'ab.c1.title': 'Livraison Agile',    'ab.c1.desc': 'Projets livrés rapidement sans sacrifier la qualité.',
    'ab.c2.title': 'Code Propre',        'ab.c2.desc': 'Nous écrivons du code comme si quelqu\'un d\'autre devait le maintenir.',
    'ab.c3.title': 'Design Unique',      'ab.c3.desc': 'Pas de templates génériques. Chaque projet créé de zéro.',
    'ab.c4.title': 'Support Continu',    'ab.c4.desc': 'Nous sommes votre partenaire à chaque étape du projet.',
    'pr.tag': 'Méthodologie', 'pr.title': 'Comment nous travaillons',
    'pr.sub': 'Chaque projet suit un processus rigoureux — de la conversation initiale au déploiement final.',
    'pr.s1.title': 'Briefing & Découverte',    'pr.s1.desc': 'Nous cartographions vos besoins avec attention.',
    'pr.s2.title': 'Design & Prototypage',     'pr.s2.desc': 'Nous visualisons la solution avant de la développer.',
    'pr.s3.title': 'Développement',            'pr.s3.desc': 'Code propre, sémantique et performant.',
    'pr.s4.title': 'Tests & Révision',         'pr.s4.desc': 'Testé sur chaque appareil et navigateur possible.',
    'pr.s5.title': 'Déploiement & Livraison',  'pr.s5.desc': 'Déploiement optimisé et support post-livraison.',
    'faq.tag': 'Questions Fréquentes', 'faq.title': 'Questions & Réponses',
    'faq.sub': 'Les questions les plus courantes répondues avec clarté et honnêteté.',
    'ct.tag': 'Contact', 'ct.title': 'Prêt à commencer<br>votre projet?',
    'ct.desc': 'Chaque grand produit digital commence par une conversation.',
    'ct.btn1': 'Envoyer un Message', 'ct.btn2': 'WhatsApp', 'ct.info3': 'Réponse sous 24h',
    'ft.tagline': 'Code avec âme. Design avec purpose. Résultats qui impressionnent.',
    'ft.nav': 'Navigation', 'ft.svcs': 'Services', 'ft.port': 'Portfolio',
    'ft.nl.title': 'Newsletter', 'ft.nl.desc': 'Recevez des actualités dans votre boîte.',
    'ft.nl.ph': 'votre@email.com',
    'ft.copy': '© 2026 Luminus Codes · Tous droits réservés.',
    'ft.privacy': 'Politique de Confidentialité', 'ft.terms': 'Conditions d\'Utilisation',
  }
};

const langMeta = {
  'pt-BR': { flag: '🇧🇷', code: 'PT', label: 'Português' },
  'en-US': { flag: '🇺🇸', code: 'EN', label: 'English'   },
  'es':    { flag: '🇪🇸', code: 'ES', label: 'Español'   },
  'fr':    { flag: '🇫🇷', code: 'FR', label: 'Français'  },
};

let currentLang = 'pt-BR';

function setLang(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  const t = translations[lang];

  // Update button display
  document.getElementById('langFlag').textContent = langMeta[lang].flag;
  document.getElementById('langCode').textContent = langMeta[lang].code;

  // Text nodes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // HTML nodes (contains tags like <em>, <br>)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Placeholder attributes
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  // Mark active button
  document.querySelectorAll('.lang-dropdown button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.documentElement.lang = lang.split('-')[0];
  localStorage.setItem('luminus-lang', lang);
  closeLangMenu();
}

function toggleLangMenu() {
  document.querySelector('.lang-selector').classList.toggle('open');
}
function closeLangMenu() {
  document.querySelector('.lang-selector').classList.remove('open');
}

document.addEventListener('click', e => {
  const sel = document.querySelector('.lang-selector');
  if (sel && !sel.contains(e.target)) closeLangMenu();
});

// Init lang
(function initLang() {
  const saved = localStorage.getItem('luminus-lang');
  const nav   = navigator.language || 'pt-BR';
  const pick  = saved || (translations[nav] ? nav : 'pt-BR');
  setLang(pick);
})();
/* ═══════════════════════════════════════════════
   PRIYANSHI PORTFOLIO — MAIN.JS
   Features: Particles · Cursor · Typing · AOS ·
   Scroll · Theme · Chatbot · Contact · Gallery
═══════════════════════════════════════════════ */

// ── Init ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initParticles();
  initCursor();
  initNavbar();
  initTypingEffect();
  initCounterAnimations();
  initSkillBars();
  initContactForm();
  initTheme();

  AOS.init({
    duration: 700,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    once: true,
    offset: 80
  });
});

// ── Loader ─────────────────────────────────────
function initLoader() {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 1800);
}

// ── Particle System ────────────────────────────
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  let width, height;
  let mouse = { x: null, y: null };

  const isDark = () => document.documentElement.getAttribute('data-theme') !== 'light';

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2 + 0.5;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? '99,221,255' : '167,139,250';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) this.reset();

      // Mouse repulsion
      if (mouse.x) {
        const dx = this.x - mouse.x, dy = this.y - mouse.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          this.x += (dx / dist) * 1.5;
          this.y += (dy / dist) * 1.5;
        }
      }
    }
    draw() {
      const c = isDark() ? this.color : '99,102,241';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${c},${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          const alpha = (1 - dist/100) * 0.12;
          const c = isDark() ? '99,221,255' : '99,102,241';
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${c},${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();
}

// ── Custom Cursor ──────────────────────────────
function initCursor() {
  const dot = document.getElementById('cursorDot');
  const outline = document.getElementById('cursorOutline');
  if (!dot || !outline) return;

  let outX = 0, outY = 0;

  document.addEventListener('mousemove', e => {
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    outX += (e.clientX - outX) * 0.15;
    outY += (e.clientY - outY) * 0.15;
    outline.style.left = e.clientX + 'px';
    outline.style.top = e.clientY + 'px';
  });

  // Scale on hover
  document.querySelectorAll('a, button, .gallery-item, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform = 'translate(-50%,-50%) scale(2)';
      outline.style.transform = 'translate(-50%,-50%) scale(1.6)';
      outline.style.opacity = '0.3';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.transform = 'translate(-50%,-50%) scale(1)';
      outline.style.transform = 'translate(-50%,-50%) scale(1)';
      outline.style.opacity = '0.5';
    });
  });
}

// ── Navbar ─────────────────────────────────────
function initNavbar() {
  const nav = document.getElementById('navbar');
  const ham = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);

    // Active link
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(l => {
      l.classList.remove('active');
      if (l.getAttribute('href') === '#' + current) l.classList.add('active');
    });
  });

  ham?.addEventListener('click', () => {
    links?.classList.toggle('open');
    const spans = ham.querySelectorAll('span');
    spans[0].style.transform = links?.classList.contains('open') ? 'rotate(45deg) translate(5px,5px)' : '';
    spans[1].style.opacity = links?.classList.contains('open') ? '0' : '1';
    spans[2].style.transform = links?.classList.contains('open') ? 'rotate(-45deg) translate(5px,-5px)' : '';
  });

  // Close on nav link click
  navLinks.forEach(l => l.addEventListener('click', () => links?.classList.remove('open')));
}

// ── Typing Effect ──────────────────────────────
function initTypingEffect() {
  const el = document.getElementById('roleText');
  if (!el) return;

  const roles = ['Software Developer', 'Java Developer', 'Full Stack Developer', 'Spring Boot Expert', 'Problem Solver'];
  let roleIdx = 0, charIdx = 0, isDeleting = false;

  function type() {
    const current = roles[roleIdx];

    if (!isDeleting) {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        isDeleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(type, 400);
        return;
      }
    }

    // Add transition class for smooth animation
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
    setTimeout(type, isDeleting ? 60 : 90);
  }

  // Role text transition with fade
  let prevRoleIdx = -1;
  function animatedRole() {
    if (roleIdx !== prevRoleIdx) {
      prevRoleIdx = roleIdx;
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
      setTimeout(() => {
        el.style.transition = 'all 0.3s ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 300);
    }
  }

  type();
  setInterval(animatedRole, 3000);
}

// ── Counter Animations ─────────────────────────
function initCounterAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-count'));
        const isFloat = !Number.isInteger(target);
        let start = 0;
        const step = target / 60;
        const timer = setInterval(() => {
          start = Math.min(start + step, target);
          el.textContent = isFloat ? start.toFixed(2) : Math.round(start);
          if (start >= target) { clearInterval(timer); el.textContent = isFloat ? target.toFixed(2) : target; }
        }, 20);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
}

// ── Skill Bar Animations ───────────────────────
function initSkillBars() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-fill').forEach(bar => {
          const w = bar.getAttribute('data-width');
          setTimeout(() => bar.style.width = w + '%', 200);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.skills-category').forEach(el => observer.observe(el));
}

// ── Theme Toggle ───────────────────────────────
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const html = document.documentElement;
  const stored = localStorage.getItem('theme') || 'dark';

  html.setAttribute('data-theme', stored);
  icon.className = stored === 'dark' ? 'fas fa-moon' : 'fas fa-sun';

  toggle?.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    icon.className = newTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';

    // Button animation
    toggle.style.transform = 'rotate(360deg)';
    setTimeout(() => toggle.style.transform = '', 400);
  });
}

// ── Contact Form ───────────────────────────────
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = document.getElementById('submitBtn');
    const btnText = btn.querySelector('.btn-text');
    const btnLoading = btn.querySelector('.btn-loading');
    const successEl = document.getElementById('formSuccess');
    const successMsg = document.getElementById('successMsg');

    // Validate
    let valid = true;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (name.length < 2) {
      document.getElementById('nameError').textContent = 'Name must be at least 2 characters';
      valid = false;
    } else { document.getElementById('nameError').textContent = ''; }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById('emailError').textContent = 'Please enter a valid email';
      valid = false;
    } else { document.getElementById('emailError').textContent = ''; }

    if (message.length < 10) {
      document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
      valid = false;
    } else { document.getElementById('messageError').textContent = ''; }

    if (!valid) return;

    // Show loading
    btnText.style.display = 'none';
    btnLoading.style.display = 'flex';
    btn.disabled = true;
    successEl.style.display = 'none';

    try {
      const res = await fetch('/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.value,
          email: form.email.value,
          subject: form.subject.value,
          message: form.message.value
        })
      });

      const data = await res.json();

      if (data.success) {
        form.reset();
        successEl.style.display = 'flex';
        successMsg.textContent = data.message;
      }
    } catch (err) {
      successEl.style.display = 'flex';
      successEl.style.borderColor = 'rgba(239,68,68,0.3)';
      successEl.style.background = 'rgba(239,68,68,0.08)';
      successEl.style.color = '#ef4444';
      successMsg.textContent = 'Message could not be sent. Please email directly at priyanshiprashar0@gmail.com';
    }

    btnText.style.display = 'flex';
    btnLoading.style.display = 'none';
    btn.disabled = false;
  });
}

// ── Gallery Lightbox ───────────────────────────
function openLightbox(el) {
  const lightbox = document.getElementById('lightbox');
  const content = document.getElementById('lightboxContent');
  const ph = el.querySelector('.gallery-placeholder');
  const label = ph?.querySelector('span')?.textContent || 'Gallery';

  content.innerHTML = `
    <div style="background:var(--surface);border-radius:16px;padding:3rem 4rem;text-align:center;border:1px solid var(--border)">
      <div style="font-size:5rem;margin-bottom:1rem">${ph?.querySelector('i')?.className.includes('graduation') ? '🎓' : ph?.className.includes('school') ? '🏫' : '📸'}</div>
      <h3 style="font-size:1.25rem;font-weight:700;color:var(--text)">${label}</h3>
      <p style="color:var(--text2);margin-top:0.5rem;font-size:0.875rem">Add your actual photo to the uploads directory to display it here.</p>
    </div>
  `;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// ── Chatbot ────────────────────────────────────
function toggleChat() {
  const win = document.getElementById('chatWindow');
  const badge = document.getElementById('chatBadge');
  const icon = document.getElementById('chatIcon');
  win.classList.toggle('open');
  if (win.classList.contains('open')) {
    badge.style.display = 'none';
    icon.className = 'fas fa-times';
  } else {
    icon.className = 'fas fa-robot';
  }
}

async function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;

  const messages = document.getElementById('chatMessages');

  // Add user message
  messages.innerHTML += `<div class="chat-msg user"><div class="msg-bubble">${escapeHtml(msg)}</div></div>`;
  input.value = '';
  messages.scrollTop = messages.scrollHeight;

  // Typing indicator
  messages.innerHTML += `<div class="chat-msg bot" id="typingIndicator"><div class="msg-bubble">💭 Typing...</div></div>`;
  messages.scrollTop = messages.scrollHeight;

  try {
    const res = await fetch(`/chatbot?message=${encodeURIComponent(msg)}`);
    const data = await res.json();

    document.getElementById('typingIndicator')?.remove();
    messages.innerHTML += `<div class="chat-msg bot"><div class="msg-bubble">${data.reply}</div></div>`;
  } catch {
    document.getElementById('typingIndicator')?.remove();
    messages.innerHTML += `<div class="chat-msg bot"><div class="msg-bubble">Sorry, I'm having trouble connecting. Please try again! 🙏</div></div>`;
  }

  messages.scrollTop = messages.scrollHeight;
}

function quickAsk(question) {
  document.getElementById('chatInput').value = question;
  sendChat();
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

// Allow Enter key in chat
document.getElementById('chatInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') sendChat();
});

// ── Scroll Reveal Extra ────────────────────────
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Back to top visibility
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.style.opacity = scrollY > 400 ? '1' : '0';
    backToTop.style.pointerEvents = scrollY > 400 ? 'auto' : 'none';
  }

  // Parallax hero glows
  document.querySelectorAll('.hero-glow').forEach((g, i) => {
    g.style.transform = `translateY(${scrollY * (0.05 + i * 0.02)}px)`;
  });
});

// ── Smooth Scroll ──────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

console.log('%c✨ Portfolio by Priyanshi', 'color:#63ddff;font-size:1.2rem;font-weight:bold;text-shadow:0 0 10px rgba(99,221,255,0.5)');
console.log('%cBuilt with Spring Boot + Thymeleaf + Vanilla JS', 'color:#a78bfa;font-size:0.875rem');

// ── Scroll Progress Bar ─────────────────────────
(function() {
  const bar = document.createElement('div');
  bar.id = 'scrollProgress';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = Math.min(scrolled, 100) + '%';
  });
})();

// ── Active Nav Link Highlight on Click ──────────
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function() {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

// ── Keyboard Accessibility ──────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});
document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

// ── Image Error Fallback ────────────────────────
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function() {
    if (this.dataset.fallback) return;
    this.dataset.fallback = 'true';
    // Show gradient avatar placeholder
    const canvas = document.createElement('canvas');
    canvas.width = 300; canvas.height = 300;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 300, 300);
    grad.addColorStop(0, '#63ddff');
    grad.addColorStop(1, '#a78bfa');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 300, 300);
    ctx.fillStyle = 'rgba(5,10,20,0.4)';
    ctx.beginPath();
    ctx.arc(150, 110, 65, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(150, 300, 130, 0, Math.PI, true);
    ctx.fill();
    ctx.fillStyle = 'white';
    ctx.font = 'bold 70px Syne, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('P', 150, 115);
    this.src = canvas.toDataURL();
  });
});

// ── Magnetic Button Effect ──────────────────────
document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
  btn.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    this.style.transform = `translate(${x * 0.15}px, ${y * 0.2}px)`;
  });
  btn.addEventListener('mouseleave', function() {
    this.style.transform = '';
    this.style.transition = 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
  });
});

// ── Tilt Effect on Project Cards ───────────────
document.querySelectorAll('.project-card, .cert-card, .edu-card').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const tiltX = (y - 0.5) * 6;
    const tiltY = (0.5 - x) * 6;
    this.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(8px)`;
  });
  card.addEventListener('mouseleave', function() {
    this.style.transform = '';
    this.style.transition = 'transform 0.4s ease';
  });
});

// ── Smooth Chatbot scroll ───────────────────────
const chatMessages = document.getElementById('chatMessages');
if (chatMessages) {
  chatMessages.style.scrollBehavior = 'smooth';
}

// ── Section tag typewriter ──────────────────────
document.querySelectorAll('.section-tag').forEach((tag, i) => {
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      const text = tag.textContent;
      tag.textContent = '';
      let j = 0;
      const timer = setInterval(() => {
        tag.textContent += text[j++];
        if (j >= text.length) clearInterval(timer);
      }, 40);
      observer.unobserve(tag);
    }
  }, { threshold: 0.8 });
  observer.observe(tag);
});

// ── Floating badges re-animate on scroll ───────
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      document.querySelectorAll('.floating-badge').forEach((badge, i) => {
        const offset = window.scrollY * 0.03 * (i % 2 === 0 ? 1 : -1);
        badge.style.transform = `translateY(${offset}px)`;
      });
      ticking = false;
    });
    ticking = true;
  }
});

console.log('%c🌟 All systems initialized!', 'color:#34d399;font-size:0.875rem;font-weight:600');

// ── Magnetic Button Effect ─────────────────────
function initMagneticButtons() {
  document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) translateY(-2px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ── Tilt Cards ────────────────────────────────
function initTiltCards() {
  document.querySelectorAll('.project-card, .cert-card, .edu-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
      card.style.transition = 'transform 0.1s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s ease';
    });
  });
}

// ── Glow on hover ────────────────────────────
function initGlowEffects() {
  document.querySelectorAll('.project-card, .cert-card').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

// ── Active nav section highlight ──────────────
function initActiveSection() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        document.querySelectorAll('.nav-link').forEach(l => {
          l.classList.remove('active');
          if (l.getAttribute('href') === '#' + id) l.classList.add('active');
        });
      }
    });
  }, { threshold: 0.35 });

  document.querySelectorAll('section[id]').forEach(s => observer.observe(s));
}

// ── Bubble random shimmer ─────────────────────
function initBubbleShimmer() {
  const bubbles = document.querySelectorAll('.bubble');
  if (!bubbles.length) return;
  setInterval(() => {
    const idx = Math.floor(Math.random() * bubbles.length);
    bubbles[idx].classList.add('active');
    setTimeout(() => bubbles[idx].classList.remove('active'), 600);
  }, 800);
}

// ── Hero text glitch effect ───────────────────
function initHeroGlitch() {
  const name = document.querySelector('.hero-name');
  if (!name) return;
  setInterval(() => {
    name.style.filter = 'blur(1px) brightness(1.3)';
    setTimeout(() => { name.style.filter = ''; }, 80);
  }, 5000 + Math.random() * 3000);
}

// ── Progress bar shimmer ──────────────────────
function addSkillBarShimmer() {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    bar.style.backgroundSize = '200% 100%';
    bar.style.animation = 'shimmer 2s linear infinite';
  });
}

// ── Page transition ───────────────────────────
function initPageTransition() {
  document.body.style.opacity = '0';
  window.addEventListener('load', () => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  });
}

// ── Image HEIC fallback ───────────────────────
function handleImageFallback() {
  document.querySelectorAll('.hero-img, .about-img').forEach(img => {
    img.addEventListener('error', function() {
      // Create an SVG avatar as fallback
      this.parentElement.style.background = 'linear-gradient(135deg, #1a2a4a, #0d1b2a)';
      this.style.display = 'none';
      const fallback = document.createElement('div');
      fallback.style.cssText = `
        width: 100%; height: 100%;
        display: flex; align-items: center; justify-content: center;
        font-family: 'Syne', sans-serif; font-size: 5rem; font-weight: 800;
        background: linear-gradient(135deg, #63ddff, #a78bfa);
        -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      `;
      fallback.textContent = 'P';
      this.parentElement.appendChild(fallback);
    });
  });
}

// ── Scroll progress bar ───────────────────────
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position: fixed; top: 0; left: 0; height: 3px; width: 0%;
    background: linear-gradient(90deg, #63ddff, #a78bfa, #f472b6);
    z-index: 99999; transition: width 0.1s linear;
    box-shadow: 0 0 8px rgba(99,221,255,0.6);
  `;
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = (window.scrollY / docH) * 100;
    bar.style.width = pct + '%';
  });
}

// ── Smooth counter with easing ────────────────
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

// ── All init calls ────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    initMagneticButtons();
    initTiltCards();
    initBubbleShimmer();
    initHeroGlitch();
    handleImageFallback();
    initScrollProgress();
    initActiveSection();
  }, 200);
});

// ── Keyboard navigation ───────────────────────
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});
document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

// ── Focus-visible for accessibility ──────────
const style = document.createElement('style');
style.textContent = `
  .keyboard-nav a:focus, .keyboard-nav button:focus {
    outline: 2px solid var(--accent) !important;
    outline-offset: 3px !important;
  }
`;
document.head.appendChild(style);

// ── Edu score bars on AOS trigger ─────────────
function initEduScoreBars() {
  const eduObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.score-fill').forEach(bar => {
          const w = bar.style.width || bar.getAttribute('style')?.match(/width:\s*(\d+\.?\d*)%/)?.[1];
          if (w) {
            bar.style.width = '0%';
            setTimeout(() => {
              bar.style.transition = 'width 1.5s cubic-bezier(0.4,0,0.2,1)';
              bar.style.width = typeof w === 'string' ? w : w + '%';
            }, 300);
          }
        });
        eduObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.edu-card').forEach(el => eduObserver.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(initEduScoreBars, 500);
});

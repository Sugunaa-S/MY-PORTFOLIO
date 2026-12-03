// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const navLinks = document.getElementById('navLinks');
document.getElementById('menuBtn').addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.addEventListener('click', (e) => { if (e.target.tagName === 'A') navLinks.classList.remove('open'); });

// Dark mode (remembered)
const themeBtn = document.getElementById('themeBtn');
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
}
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (_) {}
applyTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (_) {}
});

// Animate skill bars when visible
const skills = document.querySelector('.skills');
new IntersectionObserver((entries, obs) => {
  entries.forEach((en) => { if (en.isIntersecting) { skills.classList.add('in'); obs.disconnect(); } });
}, { threshold: 0.3 }).observe(skills);

// Load projects from the backend API
function esc(s) {
  const d = document.createElement('div');
  d.textContent = s == null ? '' : String(s);
  return d.innerHTML;
}
function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : ''; }

async function loadProjects() {
  const grid = document.getElementById('projectGrid');
  try {
    const res = await fetch('/api/projects');
    if (!res.ok) throw new Error('bad response');
    const projects = await res.json();
    grid.innerHTML = projects.map((p) => `
      <article class="card">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        <div class="tags">${(p.tech || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        <div class="links">
          ${safeUrl(p.liveUrl) ? `<a href="${esc(safeUrl(p.liveUrl))}" target="_blank" rel="noopener">Live Demo →</a>` : ''}
          ${safeUrl(p.repoUrl) ? `<a href="${esc(safeUrl(p.repoUrl))}" target="_blank" rel="noopener">GitHub →</a>` : ''}
        </div>
      </article>`).join('');
  } catch (err) {
    grid.innerHTML = '<p class="muted">Could not load projects right now.</p>';
  }
}
loadProjects();

// Contact form -> POST /api/contact (saved in MongoDB)
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  statusEl.className = 'status';
  statusEl.textContent = 'Sending…';
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || 'Something went wrong.');
    statusEl.className = 'status ok';
    statusEl.textContent = 'Thanks! Your message was sent.';
    form.reset();
  } catch (err) {
    statusEl.className = 'status err';
    statusEl.textContent = err.message;
  }
});

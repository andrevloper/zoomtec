document.addEventListener('DOMContentLoaded', () => {

  /* ── RELÓGIO HUD ── */
  const hud = document.getElementById('hud-time');
  function tick() {
    if (!hud) return;
    const n = new Date();
    hud.textContent = [n.getHours(),n.getMinutes(),n.getSeconds()]
      .map(v=>String(v).padStart(2,'0')).join(':');
  }
  tick();
  setInterval(tick, 1000);

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      const navH = document.querySelector('.nav')?.offsetHeight || 80;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
      document.getElementById('mobile-menu')?.classList.remove('open');
    });
  });

  /* ── HAMBURGER ── */
  document.getElementById('hamburger')?.addEventListener('click', () => {
    document.getElementById('mobile-menu')?.classList.toggle('open');
  });

  /* ── ACTIVE NAV ── */
  const ids = ['home','servicos','sobre','clientes','contato'];
  const links = document.querySelectorAll('.nav-links a[data-s]');
  function updateNav() {
    const y = window.scrollY + 100;
    let cur = ids[0];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top + window.scrollY <= y) cur = id;
    });
    links.forEach(a => a.classList.toggle('active', a.dataset.s === cur));
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ── REVEAL ON SCROLL ── */
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  /* ── FORM SUBMIT ── */
  document.getElementById('form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.textContent = '✓ Mensagem enviada!';
    btn.style.background = '#1a8c44';
    setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; this.reset(); }, 3000);
  });

});

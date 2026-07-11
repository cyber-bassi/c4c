/* Shared behaviour for all pages */

/* Burger menu */
function toggleMenu(){ document.getElementById('menu').classList.toggle('open'); }

/* Scroll reveal */
document.addEventListener('DOMContentLoaded', () => {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* Update nav login state */
  const u = c4cUser();
  const loginLink = document.getElementById('navLogin');
  if (u && loginLink) {
    loginLink.textContent = 'Mit dashboard';
    loginLink.href = 'dashboard.html';
  }
});

/* ---- Demo auth (client-side only — replaced by real backend in production) ---- */
function c4cUser(){
  try { return JSON.parse(sessionStorage.getItem('c4c_user')); } catch(e){ return null; }
}
function c4cLogin(name, email, company){
  sessionStorage.setItem('c4c_user', JSON.stringify({ name: name, email: email, company: company || 'Luups ApS' }));
  location.href = 'dashboard.html';
}
function c4cLogout(){
  sessionStorage.removeItem('c4c_user');
  location.href = 'index.html';
}

/* Number formatting */
function fmt(n){ return n.toLocaleString('da-DK'); }

/* Count-up animation */
function countUp(el, target, opts){
  opts = opts || {};
  const dur = opts.dur || 1200, prefix = opts.prefix || '', suffix = opts.suffix || '', decimals = opts.decimals || 0;
  const start = performance.now();
  function step(t){
    const p = Math.min((t - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = target * eased;
    el.textContent = prefix + (decimals ? +val.toFixed(decimals) : Math.round(val)).toLocaleString('da-DK') + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

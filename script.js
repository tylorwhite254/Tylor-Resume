// Mobile menu
const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
btn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});

// Spot price. SAMPLE DATA by default.
// To go live, set PRICE_API to a JSON endpoint you have a licence for that returns
// { "series": [number, ...] } (oldest to newest), then remove the sample note.
const PRICE_API = '';
async function getSeries() {
  if (PRICE_API) {
    try { const r = await fetch(PRICE_API); return (await r.json()).series; } catch (e) {}
  }
  let p = 4520; // sample random walk, not real prices
  return Array.from({length: 30}, () => (p += (Math.random() - 0.48) * 32));
}
getSeries().then(s => {
  const last = s[s.length - 1], prev = s[s.length - 2], d = last - prev;
  document.getElementById('price').textContent = last.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const ch = document.getElementById('change');
  ch.textContent = (d >= 0 ? '+' : '') + (d / prev * 100).toFixed(2) + '%';
  ch.className = 'change ' + (d >= 0 ? 'up' : 'down');
  document.getElementById('updated').textContent = PRICE_API ? 'Updated ' + new Date().toLocaleString() : 'Sample data, not a live price';
  const min = Math.min(...s), max = Math.max(...s);
  const pts = s.map((v, i) => [i / (s.length - 1) * 300, 66 - (v - min) / (max - min || 1) * 60]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  document.getElementById('spark').innerHTML = `<path class="area" d="${line}L300 70L0 70Z"/><path d="${line}"/>`;
});

// Newsletter form (front-end validation only; connect to your email provider's form URL)
document.getElementById('signup').addEventListener('submit', e => {
  e.preventDefault();
  const v = document.getElementById('email').value.trim(), m = document.getElementById('signup-msg');
  m.textContent = /^\S+@\S+\.\S+$/.test(v) ? 'Thanks. Check your inbox to confirm.' : 'Enter a valid email address, like you@company.com.';
});

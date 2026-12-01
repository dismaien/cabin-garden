/* Boulder Slope Cabin – Shared Site Interactivity */
(function () {
  // Mobile nav drawer
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Full-screen lightbox for any element with [data-lightbox]
  const items = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (items.length) {
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.innerHTML = `
      <div class="lb-top">
        <span id="lbCount" style="font-size:13px;color:#aeb8bf;"></span>
        <div class="lb-actions">
          <a id="lbRaw" class="lb-btn" href="#" target="_blank" rel="noopener">Open Full Resolution</a>
          <button id="lbClose" class="lb-btn" type="button">Close (Esc)</button>
        </div>
      </div>
      <button class="lb-nav lb-prev" id="lbPrev" type="button" aria-label="Previous">&#8249;</button>
      <div class="lb-stage"><img id="lbImg" alt=""></div>
      <button class="lb-nav lb-next" id="lbNext" type="button" aria-label="Next">&#8250;</button>
      <div class="lb-caption" id="lbCap"></div>
    `;
    document.body.appendChild(lb);

    const lbImg = document.getElementById('lbImg');
    const lbCap = document.getElementById('lbCap');
    const lbRaw = document.getElementById('lbRaw');
    const lbCount = document.getElementById('lbCount');
    let idx = 0;

    function show(i) {
      idx = (i + items.length) % items.length;
      const el = items[idx];
      const src = el.getAttribute('data-src') || el.querySelector('img')?.getAttribute('src');
      const cap = el.getAttribute('data-caption') || el.querySelector('strong')?.textContent || '';
      lbImg.src = src;
      lbImg.alt = cap;
      lbCap.textContent = cap;
      lbRaw.href = src;
      lbCount.textContent = `${idx + 1} / ${items.length}`;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    }

    items.forEach((el, i) => el.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      show(i);
    }));
    document.getElementById('lbClose').addEventListener('click', close);
    document.getElementById('lbPrev').addEventListener('click', () => show(idx - 1));
    document.getElementById('lbNext').addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    window.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    });
  }

  // Filterable materials grid
  const filterBtns = document.querySelectorAll('[data-filter]');
  const matCards = document.querySelectorAll('[data-cat]');
  if (filterBtns.length && matCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter');
        filterBtns.forEach(b => b.classList.toggle('active', b === btn));
        matCards.forEach(c => {
          c.style.display = (cat === 'all' || c.getAttribute('data-cat') === cat) ? '' : 'none';
        });
      });
    });
  }

  // Persistent site checklist (saved locally in browser)
  const checks = document.querySelectorAll('[data-check-id]');
  if (checks.length) {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem('cabin_site_checks_v1') || '{}'); } catch (_) {}
    checks.forEach(cb => {
      const id = cb.getAttribute('data-check-id');
      if (saved[id]) { cb.checked = true; cb.closest('li')?.classList.add('done'); }
      cb.addEventListener('change', () => {
        saved[id] = cb.checked;
        cb.closest('li')?.classList.toggle('done', cb.checked);
        try { localStorage.setItem('cabin_site_checks_v1', JSON.stringify(saved)); } catch (_) {}
      });
    });
  }
})();

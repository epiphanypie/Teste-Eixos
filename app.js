/* ============================================================
   App logic for the eixos brand-manual wireframe.
   Vanilla JS: render sidebar nav + panels, wire the
   sketched interactive demos (logo toggle, font preview,
   copy-color, search).
   ============================================================ */
(function () {
  const nav = document.getElementById('nav');
  const main = document.getElementById('panels');
  const titleEl = document.getElementById('pageTitle');
  const crumbEl = document.getElementById('crumb');
  const subEl = document.getElementById('pageSub');
  const searchInput = document.getElementById('searchInput');

  /* combine the two parts */
  const SECTIONS = [...window.POS_SECTIONS, ...window.VIS_SECTIONS];
  const PARTS = [
    { id: 'pos', label: 'Posicionamento', sub: 'estratégia & marca' },
    { id: 'vis', label: 'Identidade visual', sub: 'sistema gráfico' },
  ];

  /* ---- build nav (part → group → buttons) + panels ---- */
  PARTS.forEach((part) => {
    const items = SECTIONS.filter((s) => s.part === part.id);
    if (!items.length) return;
    const ph = document.createElement('div');
    ph.className = 'part-header';
    ph.innerHTML = `<span class="pdot">◆</span><span><span class="plabel">${part.label}</span><span class="psub">${part.sub}</span></span>`;
    nav.appendChild(ph);

    let lastGroup = null;
    items.forEach((s) => {
      if (s.group !== lastGroup) {
        const g = document.createElement('div');
        g.className = 'nav-label';
        g.textContent = s.group;
        nav.appendChild(g);
        lastGroup = s.group;
      }
      const b = document.createElement('button');
      b.dataset.id = s.id;
      b.innerHTML = `<span class="idx">${s.idx}</span><span class="txt">${s.label}</span>`;
      b.addEventListener('click', () => go(s.id));
      nav.appendChild(b);

      const p = document.createElement('section');
      p.className = 'panel';
      p.dataset.id = s.id;
      p.innerHTML = s.render();
      main.appendChild(p);
    });
  });

  /* ---- navigation ---- */
  function go(id) {
    const s = SECTIONS.find((x) => x.id === id) || SECTIONS[0];
    document.querySelectorAll('.nav button').forEach((b) =>
      b.classList.toggle('active', b.dataset.id === s.id));
    document.querySelectorAll('.panel').forEach((p) =>
      p.classList.toggle('active', p.dataset.id === s.id));
    crumbEl.textContent = s.crumb;
    titleEl.textContent = s.title;
    subEl.textContent = s.sub;
    history.replaceState(null, '', '#' + s.id);
    main.scrollTop = 0;
    document.querySelector('.main').scrollTo({ top: 0 });
    wireInteractions();
    // hook direto p/ a camada hi-fi (sem MutationObserver — evita laços)
    if (typeof window.__onNavigate === 'function') window.__onNavigate();
  }

  /* ---- interactive demos (re-wire after each render) ---- */
  function wireInteractions() {
    // copy color
    document.querySelectorAll('.copybtn').forEach((btn) => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = '1';
      btn.addEventListener('click', () => {
        const v = btn.dataset.copy || '#______';
        navigator.clipboard && navigator.clipboard.writeText(v).catch(() => {});
        const orig = btn.textContent;
        btn.classList.add('copied');
        btn.textContent = 'copiado!';
        setTimeout(() => { btn.classList.remove('copied'); btn.textContent = orig; }, 1100);
      });
    });

    // logo light/dark
    document.querySelectorAll('[data-logo-seg]').forEach((seg) => {
      if (seg.dataset.wired) return;
      seg.dataset.wired = '1';
      const stage = seg.closest('.box').querySelector('[data-logo-stage]');
      seg.querySelectorAll('button').forEach((b) => {
        b.addEventListener('click', () => {
          seg.querySelectorAll('button').forEach((x) => x.classList.remove('on'));
          b.classList.add('on');
          const dark = b.dataset.bg === 'dark';
          stage.classList.toggle('dark', dark);
          const pos = stage.querySelector('[data-logo-pos]');
          const neg = stage.querySelector('[data-logo-neg]');
          if (pos && neg) {
            pos.style.display = dark ? 'none' : '';
            neg.style.display = dark ? '' : 'none';
          }
        });
      });
    });

    // live font preview
    document.querySelectorAll('[data-fontprev-input]').forEach((inp) => {
      if (inp.dataset.wired) return;
      inp.dataset.wired = '1';
      const box = inp.closest('.fontprev');
      const out = box.querySelector('[data-fontprev-out]');
      inp.addEventListener('input', () => { out.textContent = inp.value || ' '; });
      box.querySelectorAll('[data-fontsize-seg] button').forEach((b) => {
        b.addEventListener('click', () => {
          box.querySelectorAll('[data-fontsize-seg] button').forEach((x) => x.classList.remove('on'));
          b.classList.add('on');
          out.style.fontSize = b.dataset.size + 'px';
        });
      });
    });
  }

  /* ---- search ---- */
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    document.querySelectorAll('.nav button').forEach((b) => {
      const hit = !q || b.textContent.toLowerCase().includes(q);
      b.style.display = hit ? '' : 'none';
    });
    // hide group labels with no visible buttons
    document.querySelectorAll('.nav-label').forEach((g) => {
      let n = g.nextElementSibling, anyVisible = false;
      while (n && !n.classList.contains('nav-label') && !n.classList.contains('part-header')) {
        if (n.tagName === 'BUTTON' && n.style.display !== 'none') anyVisible = true;
        n = n.nextElementSibling;
      }
      g.style.display = anyVisible ? '' : 'none';
    });
    // hide part headers with no visible groups
    document.querySelectorAll('.part-header').forEach((ph) => {
      let n = ph.nextElementSibling, anyVisible = false;
      while (n && !n.classList.contains('part-header')) {
        if (n.tagName === 'BUTTON' && n.style.display !== 'none') anyVisible = true;
        n = n.nextElementSibling;
      }
      ph.style.display = anyVisible ? '' : 'none';
    });
  });
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const first = [...document.querySelectorAll('.nav button')].find((b) => b.style.display !== 'none');
      if (first) go(first.dataset.id);
    }
  });

  /* ---- expose annotation toggle for the tweaks panel ---- */
  window.__setAnnotations = (on) => {
    document.querySelectorAll('[data-annot-target]').forEach((el) =>
      el.setAttribute('data-annot', on ? 'on' : 'off'));
  };

  /* ---- init ---- */
  const start = (location.hash || '').replace('#', '');
  go(SECTIONS.find((s) => s.id === start) ? start : SECTIONS[0].id);
})();

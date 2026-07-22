/* ============================================================
   HI-FI — capa manifesto + parênteses animados.
   Roda depois de app.js (painéis já montados).
   ============================================================ */
(function () {
  /* ---------- 1. CAPA: hero do manifesto ---------- */
  const capa = document.querySelector('.panel[data-id="capa"]');
  if (capa) {
    capa.innerHTML = `
      <div class="hero">
        <div class="hero-manifesto">
          <span class="hp hp-l" aria-hidden="true"><img class="hp-simbolo hp-paren" src="assets/logos/parenteses-esq-roxo.svg" alt=""></span>
          <h2 class="hero-line">Tudo começa<br>com <em>energia</em></h2>
          <span class="hp hp-r" aria-hidden="true"><img class="hp-simbolo hp-paren" src="assets/logos/parenteses-dir-roxo.svg" alt=""></span>
        </div>
        <p class="hero-intro">Manual da marca <b>eixos</b>. Guia de uso exclusivo da equipe.</p>
        <div class="hero-cards">
          <button class="hero-card" data-goto="pos-posicionamento">
            <span class="hc-dot">◆</span>
            <span class="hc-tt">Posicionamento</span>
            <span class="hc-sb">Propósito, manifesto, estrutura, cultura, personalidade e tom de voz.</span>
            <span class="hc-go">Começar →</span>
          </button>
          <button class="hero-card" data-goto="conceito">
            <span class="hc-dot">◆</span>
            <span class="hc-tt">Identidade visual</span>
            <span class="hc-sb">Construção, cores, tipografia, layouts e eventos.</span>
            <span class="hc-go">Começar →</span>
          </button>
        </div>
        <div class="hero-meta">
          <span class="chip">Motora · Branding e Design</span>
          <span class="chip">Brandbook · Dez 2026</span>
          <span class="chip">Identidade visual · Fev 2026</span>
        </div>
      </div>`;
    capa.querySelectorAll('[data-goto]').forEach((b) => {
      b.addEventListener('click', () => {
        const btn = document.querySelector(`.nav button[data-id="${b.dataset.goto}"]`);
        if (btn) btn.click();
      });
    });
  }

  /* ---------- 2. (removido a pedido) marca decorativa " ( ) " por seção ---------- */
  const main = document.querySelector('.main');
  const titleEl = document.getElementById('pageTitle');

  function isCapa() {
    const p = document.querySelector('.panel.active');
    return p && p.dataset.id === 'capa';
  }
  function playHero() {
    const h = document.querySelector('.hero');
    if (h) { h.classList.remove('play'); void h.offsetWidth; h.classList.add('play'); }
  }
  function retrigger() {
    // esconde a marca/título-grande na capa (hero cuida da abertura)
    const capaActive = isCapa();
    document.querySelector('.crumb').style.display = capaActive ? 'none' : '';
    const cs = document.querySelector('.crumb-simbolo');
    if (cs) cs.style.display = capaActive ? 'none' : '';
    titleEl.style.display = capaActive ? 'none' : '';
    document.getElementById('pageSub').style.display = capaActive ? 'none' : '';
    if (capaActive) {
      playHero(); // re-dispara o hero ao voltar pra capa
    }
  }

  // troca de painel: chamada DIRETA por app.js via window.__onNavigate
  // (sem MutationObserver — observers que reagem a mutações de classe são a
  // principal causa de laços infinitos / "página sem resposta").
  window.__onNavigate = retrigger;
  retrigger();

  /* ---------- 3. hero: dispara animação dos parênteses ao carregar ---------- */
  requestAnimationFrame(() => { if (isCapa()) playHero(); });

  /* ---------- 4. robustez: quando a aba/iframe está oculta, a timeline
     de animação congela no frame 0 (opacity:0) — escondendo o conteúdo.
     Marcamos `anim-paused` para mostrar o estado final visível, e
     re-disparamos as animações quando a página volta a ficar visível. ---------- */
  function syncAnimPaused() {
    document.body.classList.toggle('anim-paused', document.hidden);
  }
  document.addEventListener('visibilitychange', () => {
    syncAnimPaused();
    if (!document.hidden && isCapa()) playHero();
  });
  syncAnimPaused();
})();

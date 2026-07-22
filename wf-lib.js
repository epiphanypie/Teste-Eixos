/* ============================================================
   Biblioteca de primitivos do wireframe (compartilhada).
   Exposta em window para sections-pos.js e sections-vis.js.
   ============================================================ */
window.T = {
  lines(n = 3, widths) {
    const w = widths || Array.from({ length: n }, (_, i) =>
      i === n - 1 ? 'm' : (i % 3 === 0 ? 'l' : i % 3 === 1 ? 'm' : 's'));
    return `<div class="tlines">${w.map(x => `<div class="tline ${x}"></div>`).join('')}</div>`;
  },
  img(tag, h = 140) {
    return `<div class="imgph" style="min-height:${h}px"><span class="tag">${tag}</span></div>`;
  },
  annot(text) {
    return `<div class="annot-wrap" data-annot-target><span class="annot">${text}</span></div>`;
  },
  feat(text) { return `<span class="feature-tag">${text}</span>`; },
  body(text) { return `<p class="copytext">${text}</p>`; },
  logo(src, alt, h = 120, bg = 'transparent') {
    return `<div class="logo-real" style="background:${bg}"><img src="${src}" alt="${alt}" style="height:${h}px"></div>`;
  },
  swatch(name, hex, sub) {
    const dark = window.isDark(hex);
    return `
      <div class="swatch">
        <div class="fill" style="background:${hex}; color:${dark ? '#fff' : '#1a1a1a'}">
          <span class="hexname">${name}</span>
        </div>
        <div class="meta">
          <span class="name">${sub || ''}</span>
          <button class="copybtn" data-copy="${hex}">${hex} ⧉</button>
        </div>
      </div>`;
  },
  // before/after pair — reused by tom de voz and do's & don'ts
  beforeAfter(before, after, labelB = 'Evite', labelA = 'eixos diz') {
    return `
      <div class="grid cols-2" style="align-items:stretch">
        <div class="dd no"><div class="hd"><span class="badge">✕</span> ${labelB}</div><p class="quote">"${before}"</p></div>
        <div class="dd ok"><div class="hd"><span class="badge">✓</span> ${labelA}</div><p class="quote">"${after}"</p></div>
      </div>`;
  },
};

window.isDark = function (hex) {
  const c = hex.replace('#', '');
  if (c.length < 6) return false;
  const r = parseInt(c.slice(0, 2), 16), g = parseInt(c.slice(2, 4), 16), b = parseInt(c.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) < 150;
};

window.eventRender = function (name) {
  const T = window.T;
  return `
    <div class="grid cols-2 flow">
      ${T.img('marcas ' + name, 200)}
      <div class="box flow">
        <p class="copytext">Cada evento sazonal organizado pela eixos apresenta uma sub-marca própria, desdobrada da marca mãe. As peças de divulgação e a ambientação seguem a segmentação da identidade visual, sobretudo nas cores principais por editoria.</p>
        <div class="lbl" style="margin-top:6px">Hierarquia de cores</div>
        ${T.img('hierarquia de cores do evento', 80)}
      </div>
    </div>`;
};

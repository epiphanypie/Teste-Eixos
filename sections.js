/* ============================================================
   Conteúdo do Manual de Identidade Visual — agência eixos
   (extraído do PDF: Motora Design, Fev/2023 · atualização 05/2026)
   Fidelidade: WIREFRAME low-fi, agora com conteúdo + estrutura REAIS.
   Imagens/logo seguem como placeholders rotulados até os
   arquivos originais serem anexados.
   ============================================================ */

(function () {
const T = window.T;

window.VIS_SECTIONS = [
  /* ============ 01 · CONSTRUÇÃO ============ */
  {
    id: 'conceito', idx: '04', label: 'Conceito', group: '01 · Construção',
    crumb: 'Construção', title: 'Conceito',
    sub: 'A ideia por trás da marca e dos parênteses.',
    render: () => `
      <div class="flow">
        <div class="box flow">
          ${T.body('A eixos é uma agência de notícias independente, nativa digital, que produz conteúdo relevante, confiável e didático sobre energia no Brasil. A marca reflete competência, objetividade e credibilidade.')}
          ${T.body('O símbolo de parênteses no logotipo está associado ao mundo das notícias, proporcionando uma organização dinâmica e sofisticada. A tipografia simples e minimalista reforça a neutralidade, confiança e inovação do meio jornalístico digital.')}
        </div>
        <div class="box flow">
          <div class="lbl">7 eixos temáticos da paleta</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            ${['gás', 'offshore', 'transição', 'energia renovável', 'combustíveis & bioenergia', 'hidrogênio', 'vagas & carreiras']
        .map(t => `<span class="chip">${t}</span>`).join('')}
          </div>
        </div>
      </div>`
  },
  {
    id: 'assinaturas', idx: '05', label: 'Assinaturas', group: '01 · Construção',
    crumb: 'Construção', title: 'Assinaturas',
    sub: 'Quatro variações. Só o símbolo pode ser usado junto a outra variação.',
    render: () => `
      <div class="flow">
        <div class="box flow">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap">
            <div class="lbl" style="margin:0">Pré-visualização</div>
            <div style="display:flex; align-items:center; gap:10px">
              ${T.feat('Toggle positivo / negativo')}
              <div class="seg" data-logo-seg>
                <button class="on" data-bg="light">Positivo</button>
                <button data-bg="dark">Negativo</button>
              </div>
            </div>
          </div>
          <div class="logo-stage" data-logo-stage>
            <img data-logo-pos src="assets/logos/eixos-azul.png" alt="Assinatura principal eixos — positivo" style="height:90px; max-width:62%; object-fit:contain">
            <img data-logo-neg src="assets/logos/eixos-principal-branco.svg" alt="Assinatura principal eixos — negativo" style="height:90px; max-width:62%; object-fit:contain; display:none">
          </div>
          ${T.annot('Alterna positivo (colorido) / negativo (branco) sobre fundo escuro')}
        </div>
        <div class="grid cols-4">
          ${[
        ['Principal', 'layouts corporativos: contratos, timbrado, propostas', 'assets/logos/eixos-azul.png'],
        ['Secundária', 'primeiro contato / público novo', 'assets/logos/agencia-eixos-azul.png'],
        ['eixos pro', 'produto premium (newsletter paga)', 'assets/logos/eixos-pro-preto.png'],
        ['Símbolo', 'marca d\'água, cantos, tamanhos reduzidos', 'assets/logos/simbolo-azul.png'],
      ].map(([t, d, src]) => `
            <div class="box alt" style="padding:14px">
              <div class="lbl" style="margin-bottom:8px">${t}</div>
              <div class="logo-real" style="min-height:80px"><img src="${src}" alt="${t}" style="max-height:46px; max-width:100%; object-fit:contain"></div>
              <div class="hint">${d}</div>
            </div>`).join('')}
        </div>
      </div>`
  },
  {
    id: 'grid-marca', idx: '10', label: 'Grid', group: '01 · Construção',
    crumb: 'Construção', title: 'Grid de construção',
    sub: 'Proporções a partir da tipografia: medida X (haste do "I" / traço do parêntese).',
    render: () => `
      <div class="grid cols-2 flow">
        <div class="box" style="padding:0; overflow:hidden"><img src="assets/grid/grid-1.svg" alt="Grid de construção da marca" style="width:100%; display:block"></div>
        <div class="box flow">
          ${T.body('A construção do grid segue as proporções da tipografia. As medidas partem da largura da haste do "I" e do traço do parêntese — a medida X. O "y" corresponde ao counter do "O".')}
          ${T.body('Para criar novas assinaturas, entre em contato com a Motora.')}
        </div>
      </div>`
  },
  {
    id: 'arejamento', idx: '11', label: 'Arejamento', group: '01 · Construção',
    crumb: 'Construção', title: 'Arejamento',
    sub: 'Espaço vazio mínimo entre o logo e qualquer outro elemento.',
    render: () => `
      <div class="grid cols-2 flow">
        ${T.img('diagrama de área de proteção', 200)}
        <div class="box flow">
          ${T.body('A área de arejamento da marca é determinada pelo tamanho do counter (espaço branco interno) do "O".')}
          ${T.body('Para o símbolo, a área corresponde a duas vezes a espessura do traço do parêntese (X).')}
        </div>
      </div>`
  },
  {
    id: 'usos-indevidos', idx: '12', label: 'Usos indevidos', group: '01 · Construção',
    crumb: 'Construção', title: 'Usos indevidos',
    sub: 'Preserve sempre os elementos e a estrutura da marca.',
    render: () => `
      <div class="flow">
        <div class="annot-wrap" data-annot-target>
          <span class="annot">Correto à esquerda, incorreto à direita ${T.feat('Certo vs. errado')}</span>
        </div>
        ${[
        '01. Não criar perspectivas falsas. Não achatar ou alongar a forma.',
        '02. Não criar novas assinaturas. Não alterar a disposição dos textos nem inventar símbolos.',
        '03. Não alterar as combinações de cor. Use sempre as combinações indicadas por editoria.',
      ].map(t => `
          <div class="grid cols-2" style="align-items:stretch">
            <div class="dd ok"><div class="hd"><span class="badge">✓</span> Correto</div>${T.img('uso correto', 110)}</div>
            <div class="dd no"><div class="hd"><span class="badge">✕</span> Evite</div>${T.img('uso incorreto', 110)}<div class="hint">${t}</div></div>
          </div>`).join('')}
      </div>`
  },
  {
    id: 'alinhamento', idx: '13', label: 'Alinhamento', group: '01 · Construção',
    crumb: 'Construção', title: 'Alinhamento da marca',
    sub: 'Preferenciais: à esquerda e à direita. Secundário: centralizado.',
    render: () => `
      <div class="flow">
        <div class="grid cols-3">
          ${[
        ['Principal', 'esq./dir. preferencial · centralizado secundário'],
        ['Secundária', 'esq./dir. preferencial · centralizado secundário'],
        ['Símbolo', 'esq./dir. preferencial · centralizado NÃO recomendado'],
      ].map(([t, d]) => `
            <div class="box flow" style="padding:14px">
              <div class="lbl" style="margin-bottom:6px">${t}</div>
              ${T.img('exemplo de alinhamento', 110)}
              <div class="hint">${d}</div>
            </div>`).join('')}
        </div>
      </div>`
  },
  {
    id: 'reducao', idx: '17', label: 'Redução', group: '01 · Construção',
    crumb: 'Construção', title: 'Redução / tamanho mínimo',
    sub: 'Tamanhos mínimos definidos pela altura do logotipo.',
    render: () => `
      <div class="grid cols-2 flow">
        ${T.img('tamanhos mínimos por assinatura', 200)}
        <div class="box flow">
          ${T.body('Em qualquer versão da assinatura, os tamanhos mínimos foram definidos com base na altura do logotipo. Em caso de dúvida sobre o limite de redução em determinado suporte, realize testes para encontrar o tamanho mínimo ideal.')}
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:16px">
            <span class="chip">≈ 1–2 mm impresso</span><span class="chip">≈ 6 px digital</span>
          </div>
        </div>
      </div>`
  },

  /* ============ 02 · CORES ============ */
  {
    id: 'paleta', idx: '18', label: 'Paleta', group: '02 · Cores',
    crumb: 'Cores', title: 'Paleta de cores',
    sub: 'Cores principais institucionais, eixos pro e a dupla de cores de cada editoria.',
    render: () => `
      <div class="flow">
        <div class="annot-wrap" data-annot-target>
          <span class="annot">Clique no HEX → copia pra área de transferência ${T.feat('Copiar em 1 clique')}</span>
        </div>
        <div>
          <div class="lbl">Principais institucionais</div>
          <div class="grid cols-4">
            ${T.swatch('Azul', '#00306E', 'PANTONE 541 C')}
            ${T.swatch('Roxo', '#7A5CF7', 'PANTONE 2366 C')}
            ${T.swatch('Preto', '#000000', '')}
            ${T.swatch('Branco', '#FFFFFF', '')}
          </div>
        </div>
        <div>
          <div class="lbl">eixos pro</div>
          <div class="grid cols-4">
            ${T.swatch('Preto', '#191919', 'newsletter premium')}
            ${T.swatch('Cinza', '#808080', 'prata no impresso')}
          </div>
        </div>
        <div>
          <div class="lbl">Eixos temáticos — principal & sobretom (mais escuro)</div>
          <div class="grid cols-4">
            ${T.swatch('Azul céu', '#659DED', 'principal · 2171 C')}
            ${T.swatch('Azul céu', '#4A4687', 'sobretom · 2117 C')}
            ${T.swatch('Verde', '#BADD66', 'principal · 366 C')}
            ${T.swatch('Verde', '#89A532', 'sobretom · 2276 C')}
            ${T.swatch('Amarelo', '#FFD278', 'principal · 7402 C')}
            ${T.swatch('Amarelo', '#F2AA19', 'sobretom · 142 C')}
            ${T.swatch('Rosa', '#FF9685', 'principal · 2339 C')}
            ${T.swatch('Rosa', '#E05C4B', 'sobretom · 2348 C')}
            ${T.swatch('Vermelho', '#FC6147', 'principal · 171 C')}
            ${T.swatch('Vermelho', '#B1231F', 'sobretom · 201 C')}
            ${T.swatch('Violeta', '#B055FF', 'principal · 264 C')}
            ${T.swatch('Violeta', '#7744AD', 'sobretom · 2095 C')}
          </div>
        </div>
      </div>`
  },
  {
    id: 'figura-fundo', idx: '20', label: 'Figura e fundo', group: '02 · Cores',
    crumb: 'Cores', title: 'Figura e fundo',
    sub: 'Contraste das cores com preto e branco na construção dos layouts.',
    render: () => `
      <div class="flow">
        <div class="box flow">
          ${T.body('Em fundos brancos, prefira o tom mais escuro nos textos e o tom mais claro para elementos coloridos pontuais. Em fundo preto, aplique apenas a cor mais clara (principal) de cada editoria.')}
        </div>
        <div class="grid cols-3">
          <div class="dd ok"><div class="hd"><span class="badge">✓</span> Fundo branco</div>${T.img('tom escuro no texto', 110)}</div>
          <div class="dd ok"><div class="hd"><span class="badge">✓</span> Fundo preto</div>${T.img('só cor principal clara', 110)}</div>
          <div class="dd no"><div class="hd"><span class="badge">✕</span> Sobretom</div>${T.img('não usar como fundo / sobre escuro', 110)}</div>
        </div>
        ${T.annot('Os 3 "não" do manual (sobretom como fundo, sobre escuro, baixo contraste) viram cards certo/errado')}
      </div>`
  },
  {
    id: 'aplicacao-cor', idx: '25', label: 'Aplicação da marca', group: '02 · Cores',
    crumb: 'Cores', title: 'Aplicação da marca',
    sub: 'Fundos claros, escuros, sobre editorias, eixos pro e fora da paleta.',
    render: () => `
      <div class="grid cols-2 flow">
        ${[
        ['Fundos claros', 'principal, secundária e monocromática. Evite a marca inteira na cor da editoria.'],
        ['Fundos escuros', 'colorida ou monocromática com a cor principal das editorias.'],
        ['Sobre cores das editorias', 'preferência por marca em preto ou branco, conforme contraste.'],
        ['eixos pro', 'somente fundo preto, branco e cinza. Em cinza, mantenha monocromática.'],
        ['Fora da paleta', 'use a versão preta ou branca, observando os contrastes.'],
        ['Tons de cinza', 'use a versão positiva (preta) preenchida.'],
      ].map(([t, d]) => `
          <div class="box flow" style="padding:16px">
            <div class="lbl" style="margin-bottom:6px">${t}</div>
            ${T.img('exemplo de aplicação', 100)}
            <div class="hint">${d}</div>
          </div>`).join('')}
      </div>`
  },
  {
    id: 'monocromia', idx: '30', label: 'Monocromia', group: '02 · Cores',
    crumb: 'Cores', title: 'Monocromia',
    sub: 'Preto e branco sobre fundos em escala de cinza.',
    render: () => `
      <div class="flow">
        <div class="box flow">
          ${T.body('Para aplicar a marca em monocromia sobre fundo em escala de cinza, observe onde o contraste é mais visível — casos de código de barras, documentos fotocopiados ou impressos em P&B.')}
          <div style="display:flex; gap:0; border:2px solid var(--line); border-radius:10px; overflow:hidden; margin-top:16px">
            ${[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(p => `
              <div style="flex:1; height:46px; background:rgba(0,0,0,${p / 100}); display:grid; place-items:center; color:${p >= 60 ? '#fff' : '#000'}; font-size:11px">${p}%</div>`).join('')}
          </div>
        </div>
        <div class="grid cols-2">
          <div class="dd ok"><div class="hd"><span class="badge">✓</span> ≤ 50% preto</div><div class="hint">Marca na versão positiva (preta).</div></div>
          <div class="dd ok"><div class="hd"><span class="badge">✓</span> ≥ 60% preto</div><div class="hint">Marca na versão negativa (branca).</div></div>
        </div>
      </div>`
  },
  {
    id: 'blocos', idx: '31', label: 'Blocos de cor', group: '02 · Cores',
    crumb: 'Cores', title: 'Blocos de cor',
    sub: 'Orientam se a peça é institucional ou de um eixo temático.',
    render: () => `
      <div class="grid cols-2 flow">
        <div class="box flow">
          <div class="lbl">Institucional</div>
          <div style="height:90px; background:#7A5CF7; border-radius:10px"></div>
          <div class="hint">Layouts institucionais usam o roxo da paleta.</div>
        </div>
        <div class="box flow">
          <div class="lbl">Editorial</div>
          <div style="height:90px; background:linear-gradient(90deg,#659DED,#BADD66,#FFD278,#FF9685); border-radius:10px"></div>
          <div class="hint">Layouts de editoria usam a cor principal do eixo temático.</div>
        </div>
      </div>`
  },

  /* ============ 03 · ELEMENTOS ============ */
  {
    id: 'tipografia', idx: '32', label: 'Tipografia', group: '03 · Elementos',
    crumb: 'Elementos', title: 'Tipografia — Compasso',
    sub: 'Compasso em todas as peças. Extrabold para títulos; Regular/Light para texto.',
    render: () => `
      <div class="flow">
        <div class="fontprev">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:4px">
            <div class="lbl" style="margin:0">Preview ao vivo</div>
            ${T.feat('Digite e teste')}
          </div>
          <div class="controls">
            <input type="text" data-fontprev-input placeholder="Digite um texto…" value="energia em movimento">
            <div class="seg" data-fontsize-seg>
              <button data-size="28">P</button><button class="on" data-size="44">M</button><button data-size="72">G</button>
            </div>
          </div>
          <div class="preview" data-fontprev-out style="font-size:44px">energia em movimento</div>
          ${T.annot('Fonte real Compasso já carregada — digite acima e veja ao vivo')}
        </div>
        <div class="grid cols-2">
          <div class="box flow">
            <div class="lbl">Compasso Extrabold — títulos</div>
            <div class="font-sample" style="font-weight:800; font-size:48px; line-height:1.05">Aa Bb Cc</div>
            <div class="font-sample" style="font-weight:800; font-size:30px">eixos 0123456789</div>
          </div>
          <div class="box flow">
            <div class="lbl">Compasso Regular &amp; Light — texto</div>
            <div class="font-sample" style="font-weight:400; font-size:24px">O futuro da energia começa aqui.</div>
            <div class="font-sample" style="font-weight:300; font-size:24px">O futuro da energia começa aqui.</div>
          </div>
        </div>
      </div>`
  },

  /* ============ 04 · LAYOUTS ============ */
  {
    id: 'imagens', idx: '33', label: 'Uso de imagens', group: '04 · Layouts',
    crumb: 'Layouts', title: 'Uso de imagens',
    sub: 'Direção fotográfica coesa, alinhada ao posicionamento da eixos.',
    render: () => `
      <div class="flow">
        <div class="grid cols-3">
          <div class="box" style="padding:0; overflow:hidden"><img src="assets/events/card-linkedin.png" alt="foto tratada · fundo escuro" style="width:100%; display:block"></div>
          ${T.img('P&B com filtro preto/azul escuro', 140)}
          ${T.img('foto recortada · assunto em destaque', 140)}
        </div>
        <div class="box flow">
          ${T.body('As imagens podem ser aplicadas pouco visíveis como plano de fundo, em P&B e com filtro preto ou azul escuro de 70–80% de opacidade. Também é possível usar fotos recortadas destacando um assunto ou pessoa.')}
          ${T.body('Consulte os direcionamentos fotográficos do Brandbook para manter coesão.')}
          ${T.annot('Galeria pode abrir cada imagem em tela cheia no hi-fi')}
        </div>
      </div>`
  },
  {
    id: 'aplicacao-layout', idx: '34', label: 'Aplicação em layouts', group: '04 · Layouts',
    crumb: 'Layouts', title: 'Aplicação da marca em layouts',
    sub: 'Proporções entre marca, símbolo e texto nas composições.',
    render: () => `
      <div class="grid cols-2 flow">
        ${[
        ['Marca + símbolo na horizontal', 'altura do símbolo = 1,25× a altura da marca.'],
        ['Layout que destaca o texto', 'altura da marca ≈ metade da altura de x do texto.'],
        ['Destaque para marca e texto', 'altura da assinatura = 1,5× a altura de x do texto.'],
        ['Símbolo ao fim de frase', 'altura do símbolo = 1,8× a altura de x do texto.'],
      ].map(([t, d]) => `
          <div class="box flow" style="padding:16px">
            <div class="lbl" style="margin-bottom:6px">${t}</div>
            ${T.img('diagrama de proporção', 100)}
            <div class="hint">${d}</div>
          </div>`).join('')}
      </div>`
  },
  {
    id: 'grid-layout', idx: '38', label: 'Grid modular', group: '04 · Layouts',
    crumb: 'Layouts', title: 'Grid modular',
    sub: 'Grid de 12 módulos (subgrid de 24) e área de respiro.',
    render: () => `
      <div class="grid cols-2 flow">
        ${T.img('grid modular 12×12 · subgrid 24', 220)}
        <div class="box flow">
          ${T.body('Use a referência dos módulos para criar retângulos e posicionar caixas de texto. Em layouts quadrados, divida altura e largura em 12 módulos; em composições com mais elementos, use um subgrid de 24.')}
          ${T.body('Respeite sempre a área de respiro: pelo menos meio módulo dentro do layout.')}
        </div>
      </div>`
  },
  {
    id: 'exemplos', idx: '41', label: 'Exemplos', group: '04 · Layouts',
    crumb: 'Layouts', title: 'Exemplos',
    sub: 'Composições reais aplicando o sistema visual.',
    render: () => `
      <div class="grid cols-2 flow">
        <div class="box" style="padding:0; overflow:hidden"><img src="assets/events/gasweek-azul.png" alt="exemplo gas week" style="width:100%; display:block"></div>
        <div class="box" style="padding:0; overflow:hidden"><img src="assets/events/banner-11.png" alt="exemplo offshore week" style="width:100%; display:block"></div>
        <div class="box" style="padding:0; overflow:hidden"><img src="assets/events/banner-4.png" alt="exemplo diálogos da transição" style="width:100%; display:block"></div>
        <div class="box" style="padding:0; overflow:hidden"><img src="assets/events/card-linkedin.png" alt="exemplo card social" style="width:100%; display:block"></div>
      </div>`
  },

  /* ============ 05 · EVENTOS ============ */
  {
    id: 'gasweek', idx: '45', label: 'gas week', group: '05 · Eventos',
    crumb: 'Eventos', title: 'gas week',
    sub: 'Sub-marca sazonal. Editoria de gás — vermelho como cor principal.',
    render: () => `
      <div class="flow">
        <div class="box flow">
          ${T.body('Cada evento sazonal apresenta uma sub-marca própria, desdobrada da marca mãe. A gas week usa a cor da editoria de gás (vermelho) e a padronagem de parênteses concêntricos.')}
        </div>
        <div class="grid cols-2">
          <div class="box" style="padding:0; overflow:hidden"><img src="assets/events/gasweek-vermelho.png" alt="gas week — banner vermelho" style="width:100%; display:block"></div>
          <div class="box" style="padding:0; overflow:hidden"><img src="assets/events/gasweek-azul.png" alt="gas week — banner azul institucional" style="width:100%; display:block"></div>
        </div>
        ${T.annot('Banners reais da gas week 2026 — versão editoria (vermelho) e institucional (azul)')}
      </div>`
  },
  {
    id: 'offshore', idx: '46', label: 'offshore week', group: '05 · Eventos',
    crumb: 'Eventos', title: 'offshore week',
    sub: 'Sub-marca sazonal. Editoria offshore — azul + padronagem de ondas.',
    render: () => `
      <div class="flow">
        <div class="box flow">
          ${T.body('A offshore week usa o azul da editoria com a padronagem de parênteses em camadas. As peças trazem sempre realização eixos e os patrocinadores.')}
        </div>
        <div class="grid cols-2">
          <div class="box" style="padding:0; overflow:hidden"><img src="assets/events/banner-8.png" alt="offshore week — banner horizontal" style="width:100%; display:block"></div>
          <div class="box" style="padding:0; overflow:hidden"><img src="assets/events/banner-11.png" alt="offshore week — layout dividido" style="width:100%; display:block"></div>
        </div>
        ${T.annot('Duas composições reais da offshore week 2024')}
      </div>`
  },
  {
    id: 'transicao', idx: '47', label: 'diálogos da transição', group: '05 · Eventos',
    crumb: 'Eventos', title: 'diálogos da transição',
    sub: 'Padronagem própria: parênteses como raios de sol e moinhos eólicos.',
    render: () => `
      <div class="grid cols-2 flow">
        <div class="box" style="padding:0; overflow:hidden"><img src="assets/events/banner-4.png" alt="diálogos da transição — banner" style="width:100%; display:block"></div>
        <div class="box flow">
          ${T.body('A identidade do evento "diálogos da transição" tem estrutura diferente das demais: para destacar a temática da transição energética, os parênteses fazem referência a raios de sol e moinhos de geração de energia eólica.')}
          ${T.body('Padronagem em espiral, moldura concêntrica e a cor da editoria de transição (amarelo/laranja).')}
        </div>
      </div>`
  },

  /* ============ RECURSOS ============ */
  {
    id: 'downloads', idx: '—', label: 'Downloads', group: 'Recursos',
    crumb: 'Recursos', title: 'Downloads de assets',
    sub: 'Central de arquivos — preenchida com os originais da eixos.',
    render: () => `
      <div class="flow">
        <div class="grid cols-2">
          ${[
        ['Assinaturas', 'principal · secundária · pro · símbolo (SVG/PNG)'],
        ['Tipografia Compasso', 'Extrabold · Regular · Light + licença'],
        ['Paleta', 'ASE · HEX · CSS'],
        ['Templates de evento', 'gas week · offshore · transição'],
      ].map(([t, s]) => `
            <div class="box" style="display:flex; align-items:center; justify-content:space-between; gap:12px">
              <div>
                <div style="font-family:var(--font-head); font-size:21px">${t}</div>
                <div style="font-size:13px; color:var(--ink-faint)">${s}</div>
              </div>
              <span class="btn accent">↓ Baixar</span>
            </div>`).join('')}
        </div>
        ${T.annot('Botões reais no hi-fi, apontando para os arquivos que você subir')}
      </div>`
  },
  {
    id: 'creditos', idx: '48', label: 'Créditos', group: 'Recursos',
    crumb: 'Recursos', title: 'Créditos',
    sub: 'Sobre a autoria deste manual.',
    render: () => `
      <div class="box flow">
        ${T.body('A marca e identidade visual apresentadas neste manual foram desenvolvidas pela Motora Branding e Design em Fevereiro/2023.')}
        <div style="display:flex; gap:8px; flex-wrap:wrap">
          <span class="chip">contato@motoradesign.com</span>
          <span class="chip">www.motoradesign.com</span>
          <span class="chip">Salvador-BA · São Paulo-SP</span>
        </div>
      </div>`
  },
];
window.VIS_SECTIONS.forEach((s) => { s.part = 'vis'; });
})();


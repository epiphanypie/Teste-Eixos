/* ============================================================
   POSICIONAMENTO — conteúdo real do Brandbook eixos
   (Motora Design, Dez/2023 · atualização 11/2024)
   Fidelidade: wireframe low-fi, texto REAL.
   ============================================================ */
(function () {
const T = window.T;

window.POS_SECTIONS = [
  /* capa unificada (porta de entrada das duas partes) */
  {
    id: 'capa', idx: '—', part: 'pos', label: 'Início', group: 'Início',
    crumb: 'Manual da marca', title: 'Manual da marca eixos',
    sub: 'Posicionamento e identidade visual num só lugar. Guia de uso exclusivo da equipe.',
    render: () => `
      <div class="grid cols-2 flow">
        <div class="box" style="display:grid; place-items:center; min-height:240px">${T.logo('assets/logos/agencia-eixos-azul.png', 'Agência eixos', 88)}</div>
        <div class="box flow">
          <div class="lbl">Sobre este guia</div>
          ${T.body('Este guia é de uso exclusivo da equipe da eixos, não sendo permitida a sua reprodução sem autorização. Reúne o projeto estratégico de posicionamento (Brandbook) e o projeto gráfico (Manual de Identidade Visual).')}
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:8px">
            <span class="chip">Motora · Branding e Design</span>
            <span class="chip">Brandbook · Dez 2023</span>
            <span class="chip">Manual visual · Fev 2023</span>
          </div>
          ${T.annot('Busca global na sidebar leva direto a qualquer tópico →')}
        </div>
      </div>
      <div class="spacer"></div>
      <div class="grid cols-2">
        <div class="box flow">
          <div class="part-tag">◆ Posicionamento</div>
          <div class="hint">Propósito, manifesto, estrutura, cultura, personalidade e tom de voz.</div>
        </div>
        <div class="box flow">
          <div class="part-tag">◆ Identidade visual</div>
          <div class="hint">Construção, cores, tipografia, layouts e eventos.</div>
        </div>
      </div>`
  },

  /* ---------- 01 · POSICIONAMENTO ---------- */
  {
    id: 'pos-posicionamento', idx: '06', part: 'pos', label: 'Posicionamento', group: '01 · Posicionamento',
    crumb: 'Posicionamento', title: 'Posicionamento',
    sub: 'Propósito, proposta de valor e visão de futuro da eixos.',
    render: () => `
      <div class="grid cols-3">
        ${[
        ['NOSSO PROPÓSITO', 'Informar e engajar todas as pessoas nas discussões sobre energia.'],
        ['Nossa proposta de valor', 'Abastecer cidadãos, lideranças e gestores com conteúdo relevante, confiável e didático sobre energia no Brasil.'],
        ['Nossa visão', 'Ser o veículo de imprensa líder no debate sobre energia no Brasil.'],
      ].map(([t, d]) => `
          <div class="box flow" style="width:326px; height:244px">
            <div class="lbl">${t}</div>
            <p class="copytext lead">${d}</p>
          </div>`).join('')}
      </div>`
  },
  {
    id: 'pos-manifesto', idx: '07', part: 'pos', label: 'Manifesto', group: '01 · Posicionamento',
    crumb: 'Posicionamento', title: 'Manifesto de marca',
    sub: '"Tudo começa com energia."',
    render: () => `
      <div class="box flow manifesto">
        ${T.body('eixos nasceu da percepção de que energia e política estão presentes em todas as atividades humanas. Tudo começa com energia. Todos fazemos e somos afetados pela política.')}
        ${T.body('Em um mundo ameaçado pelas mudanças climáticas, a política energética não é mais assunto apenas de especialistas. É de interesse de todos saber como são formuladas as leis e regras que afetam a produção e o consumo da energia elétrica, do gás, do petróleo, do hidrogênio e de todas as fontes.')}
        ${T.body('eixos se dedica a tornar acessíveis e permitir que todos participem das decisões políticas que afetam seus negócios e as suas vidas. Somos a agência de notícias líder em petróleo, gás e energia no Brasil.')}
        ${T.body('Nossa missão é engajar a população nas discussões e fazer com que cada vez mais pessoas fiquem bem-informadas, tenham voz e defendam ativamente não só os seus interesses, mas o de todo o planeta.')}
      </div>`
  },

  /* ---------- 02 · IDENTIDADE DA MARCA ---------- */
  {
    id: 'pos-quemsomos', idx: '09', part: 'pos', label: 'Quem somos', group: '02 · Identidade da marca',
    crumb: 'Identidade da marca', title: 'Quem somos',
    sub: 'A agência, o slogan e os pilares que sustentam a marca.',
    render: () => `
      <div class="flow">
        <div class="box flow">
          ${T.body('Somos uma agência de notícias independente, nativa digital, totalmente dedicada à cobertura e ampliação dos debates sobre um assunto que move o país: a energia. Desde 2017, construímos a equipe de jornalistas que mais entende do assunto para informar a população em primeira mão sobre as movimentações nas áreas de energia, gás e petróleo no Brasil.')}
          ${T.body('Assumimos, ainda, o desafio de democratizar e ampliar os diálogos sobre transição energética — um assunto urgente frente à crise climática. Os assuntos giram em torno de 5 eixos: gás, offshore, onshore, transição energética e combustíveis.')}
        </div>
        <div class="grid cols-2">
          <div class="box flow" style="display:flex; flex-direction:column; justify-content:center">
            <div class="lbl">Slogan</div>
            <p class="slogan">O futuro da energia começa aqui.</p>
          </div>
          <div class="box flow">
            <div class="lbl">Pilares</div>
            <div style="display:flex; gap:8px; flex-wrap:wrap">
              ${['Energia', 'Transição energética', 'Liderança', 'Comunidade', 'Acesso', 'Política', 'Didática', 'Objetividade']
        .map(t => `<span class="chip">${t}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>`
  },
  {
    id: 'pos-pro', idx: '10', part: 'pos', label: 'eixos pro', group: '02 · Identidade da marca',
    crumb: 'Identidade da marca', title: 'eixos pro',
    sub: 'Conteúdo premium para tomadores de decisão do setor energético.',
    render: () => `
      <div class="grid cols-2 flow">
        <div class="box flow">
          ${T.body('Brasília ainda mais perto de você: os bastidores das tomadas de decisão que afetam o mercado de energia no Brasil, antes de virarem notícia. Um conteúdo exclusivo com informações essenciais para garantir maior previsibilidade aos tomadores de decisão.')}
          ${T.body('Nossa equipe especializada monitora os principais temas de política e regulação e antecipa todos os movimentos — um serviço desenhado para empresas de energia, bancos, fundos de investimento, agências e órgãos governamentais.')}
        </div>
        <div class="box flow" style="justify-content:center">
          <div class="part-tag">◆ Newsletter paga</div>
          <div class="hint">Marca e paleta próprias, derivadas da marca mãe. Tem sua seção dedicada na Identidade visual.</div>
        </div>
      </div>`
  },

  /* ---------- 03 · ESTRUTURA ---------- */
  {
    id: 'pos-arquitetura', idx: '12', part: 'pos', label: 'Arquitetura de marca', group: '03 · Estrutura',
    crumb: 'Estrutura', title: 'Arquitetura de marca',
    sub: 'Marca → editorias. As editorias jamais geram uma nova marca a ser gerenciada.',
    render: () => `
      <div class="flow">
        <div class="grid cols-2">
          <div class="box flow">
            <div class="part-tag">Nível 1 · Marca</div>
            <p class="copytext"><b>eixos</b> — serviço principal, maior importância no portfólio. Portal de notícias gratuito.</p>
            <p class="copytext"><b>eixos pro</b> — newsletter paga sobre política energética; marca e paleta próprias.</p>
          </div>
          <div class="box flow">
            <div class="part-tag">Nível 2 · Editorias</div>
            <p class="copytext">Podem ter nomes proprietários, mas não devem jamais gerar uma nova marca. Devem apresentar sempre <b>eixos</b> como autora.</p>
          </div>
        </div>
        <div class="box flow">
          <div class="lbl">Editorias</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            ${['Gás', 'Offshore', 'Energias renováveis', 'Transição', 'Combustíveis e bioenergia', 'Hidrogênio']
        .map(t => `<span class="chip">${t} — newsletter, eventos e iniciativas</span>`).join('')}
          </div>
        </div>
        <div class="box flow">
          <div class="lbl">Árvore de decisão — criar (ou não) uma submarca</div>
          ${T.img('fluxograma: produto jornalístico? autoral/patrocinado? paga/gratuita?', 150)}
          ${T.annot('Fluxograma do brandbook — vira diagrama interativo navegável no hi-fi')}
        </div>
      </div>`
  },
  {
    id: 'pos-portfolio', idx: '14', part: 'pos', label: 'O que fazemos', group: '03 · Estrutura',
    crumb: 'Estrutura', title: 'O que fazemos',
    sub: 'Portfólio organizado por níveis de participação no debate.',
    render: () => `
      <div class="grid cols-2 flow">
        ${[
        ['Portal eixos', 'Reúne todo o portfólio. Facilita o acesso e a busca de qualquer conteúdo, com foco em política e transição energética.'],
        ['Newsletters gratuitas', 'Boletins periódicos por área de interesse, parte da rotina matinal do leitor. Leitura rápida, com links para aprofundar.'],
        ['Newsletters pagas', 'Conteúdo estratégico exclusivo para tomadores de decisão: bastidores, documentos inéditos e insights de fontes confiáveis.'],
        ['Audiovisual', 'Lives, entrevistas curtas, podcasts, videocasts e explicativos — em tom amigável e casual, quebrando protocolos do setor.'],
        ['Eventos', 'Próprios ou patrocinados, com curadoria cuidadosa de convidados e equilíbrio entre presenças masculinas e femininas no palco.'],
      ].map(([t, d]) => `
          <div class="box flow">
            <div class="lbl">${t}</div>
            <p class="copytext">${d}</p>
          </div>`).join('')}
      </div>`
  },
  {
    id: 'pos-cliente', idx: '16', part: 'pos', label: 'Cliente ideal', group: '03 · Estrutura',
    crumb: 'Estrutura', title: 'Cliente ideal',
    sub: 'Dois públicos: o tomador de decisão e o leitor casual politizado.',
    render: () => `
      <div class="grid cols-2 flow">
        <div class="box flow">
          <div class="part-tag">Primário · 47 anos</div>
          ${T.body('Diretor de uma grande multinacional de energia. Sério, com muitas responsabilidades, precisa estar sempre bem-informado para tomar decisões estratégicas. Lê eixos logo pela manhã.')}
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px">
            <span class="chip">Maior medo: decisão errada</span>
            <span class="chip">Maior desejo: reconhecimento no setor</span>
          </div>
        </div>
        <div class="box flow">
          <div class="part-tag">Secundário · 40 anos</div>
          ${T.body('Leitor casual, politizado, fora da área de energia. Pragmático e organizado, quer entender como o setor e o governo afetam sua vida — do preço da energia em casa à gasolina do carro.')}
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px">
            <span class="chip">Investe na bolsa</span>
            <span class="chip">Acompanha o mercado p/ investir melhor</span>
          </div>
        </div>
      </div>`
  },

  /* ---------- 04 · CULTURA ---------- */
  {
    id: 'pos-historia', idx: '19', part: 'pos', label: 'História', group: '04 · Cultura',
    crumb: 'Cultura', title: 'História da eixos',
    sub: 'De uma revista impressa à epbr, e da epbr à eixos.',
    render: () => `
      <div class="box flow">
        ${T.body('No começo dos anos 2000, Felipe Maciel e Felipe Grandin se conheceram numa revista impressa especializada em energia. Atentos à digitalização da imprensa, viam na tecnologia uma forma de acelerar o acesso à informação — e o formato impresso foi perdendo o sentido.')}
        ${T.body('Eles abriram uma consultoria de Business Intelligence, a E&P Brasil, e a primeira newsletter nasceu como estratégia de prospecção. O formato se mostrou valioso; com Gustavo Guadarde somando ao grupo e os assinantes crescendo, decidiram pivotar e oficializar uma agência de notícias: a epbr.')}
        ${T.body('De 2017 até aqui, a empresa firmou presença como agência especializada, independente e nativa digital, pioneira em consolidar a newsletter como produto jornalístico relevante. Hoje, a epbr apresenta sua nova fase, com novo nome e marca: eixos.')}
      </div>`
  },
  {
    id: 'pos-valores', idx: '21', part: 'pos', label: 'Valores', group: '04 · Cultura',
    crumb: 'Cultura', title: 'Valores',
    sub: 'Quatro compromissos que orientam o jornalismo da eixos.',
    render: () => `
      <div class="grid cols-2 flow">
        ${[
        ['01. Mediação e confiança', 'Somos apartidários. Damos espaço de fala a visões diversas, ainda que discordemos. Nosso compromisso é com a confiabilidade das fontes e a qualidade didática da informação.'],
        ['02. Nativos digitais e dinâmicos', 'Não somos engessados e não temos medo de arriscar. Exploramos diferentes formatos e mídias para melhorar a experiência de consumir notícias.'],
        ['03. Liderança colaborativa', 'Trabalhamos de forma colaborativa, num espaço confortável para jornalistas exporem ideias e experimentarem formatos. Abrimos espaço para opiniões diversas.'],
        ['04. Especialidade e agilidade', 'Mais que um portal, somos uma escola. Formamos jornalistas especialistas, sensíveis para identificar pautas antes de todos — rápidos e objetivos.'],
      ].map(([t, d]) => `
          <div class="box flow">
            <div class="lbl">${t}</div>
            <p class="copytext">${d}</p>
          </div>`).join('')}
      </div>`
  },
  {
    id: 'pos-cultura', idx: '23', part: 'pos', label: 'Nossa cultura', group: '04 · Cultura',
    crumb: 'Cultura', title: 'Nossa cultura',
    sub: 'Especialidade, flexibilidade, inovação e colaboração.',
    render: () => `
      <div class="grid cols-2 flow">
        ${[
        ['Especialidade', '"Formamos pessoas para fazer o que ninguém mais faz." Treinamentos constantes, revisão de textos e mentalidade de tornar cada jornalista um expert.'],
        ['Flexibilidade', 'Trabalho 100% remoto ou híbrido, com equipe diversa. Estilo leve, descontraído e casual — sem controle de horários, mas rigorosos com prazos.'],
        ['Inovação', 'Não temos medo de errar nem de testar tecnologias. Damos liberdade para propor pautas e formatos, e evoluímos a partir do feedback dos leitores.'],
        ['Colaboração', 'Comunicação constante, reunião geral de pauta toda segunda, projetos especiais conjuntos. Ética e solidariedade acima da exclusividade a qualquer custo.'],
      ].map(([t, d]) => `
          <div class="box flow">
            <div class="lbl">${t}</div>
            <p class="copytext">${d}</p>
          </div>`).join('')}
      </div>`
  },

  /* ---------- 05 · PERSONALIDADE ---------- */
  {
    id: 'pos-persona', idx: '26', part: 'pos', label: 'Brand persona', group: '05 · Personalidade',
    crumb: 'Personalidade', title: 'Brand persona — Júlia',
    sub: '"Oi, tudo bem? Eu sou a Júlia, tenho 40 anos e sou jornalista."',
    render: () => `
      <div class="grid cols-2 flow">
        ${T.img('retrato da persona Júlia', 220)}
        <div class="box flow">
          ${T.body('Desde adolescente me interesso por política; na faculdade de jornalismo decidi que essa seria a minha especialização. Entendo a escrita como ferramenta para comunicar o cenário político de forma didática.')}
          ${T.body('Acredito no poder da comunicação para engajar as pessoas em discussões que influenciam suas vidas, mas que podem soar inacessíveis. Por isso falo de forma simples e acessível, com textos curtos e objetivos, evitando jargões.')}
          ${T.body('Me preocupo com pautas ambientais e sociais. Sou boa de argumento, dialogo com respeito e paciência; meu limite é a intolerância e o preconceito.')}
        </div>
      </div>`
  },
  {
    id: 'pos-arquetipos', idx: '28', part: 'pos', label: 'Arquétipos', group: '05 · Personalidade',
    crumb: 'Personalidade', title: 'Arquétipos',
    sub: 'Sábio, Explorador e Fora da Lei — entre independência, estabilidade, ego e pertencimento.',
    render: () => `
      <div class="flow">
        ${T.img('diagrama de eixos: Independência ↔ Estabilidade · Superioridade/Ego ↔ Pertencimento', 170)}
        <div class="grid cols-3">
          ${[
        ['Sábio', 'Valoriza o conhecimento e o diálogo. Na eixos: na coleta e checagem de fontes e na entrega objetiva e segura do conteúdo.'],
        ['Explorador', 'Busca liberdade e novas experiências. Na eixos: na inquietação e na experimentação de mídias, canais e formatos.'],
        ['Fora da lei', 'Quebra regras e protocolos. Na eixos: na vontade de fazer diferente num setor tradicional — nos cenários, nas roupas, no tom das conversas.'],
      ].map(([t, d]) => `
            <div class="box flow">
              <div class="lbl">${t}</div>
              <p class="copytext">${d}</p>
            </div>`).join('')}
        </div>
      </div>`
  },
  {
    id: 'pos-tomdevoz', idx: '30', part: 'pos', label: 'Tom de voz', group: '05 · Personalidade',
    crumb: 'Personalidade', title: 'Tom de voz',
    sub: 'A voz se adapta ao contexto, mas algumas qualidades estão sempre presentes.',
    render: () => `
      <div class="flow">
        <div class="box flow">
          <div class="lbl">Como nos referimos a nós mesmos</div>
          <p class="copytext">Escrevemos o nome da marca em minúsculas sempre que possível, destacando-a em <b>negrito</b>. Manter essa grafia é intencional — e importante para o público.</p>
        </div>

        <div class="annot-wrap" data-annot-target>
          <span class="annot">Antes / depois reais do brandbook ${T.feat('Certo vs. errado')}</span>
        </div>

        <div class="box flow">
          <div class="part-tag">A voz da eixos É</div>
          <div class="lbl">Especialista, mas acessível</div>
          ${T.beforeAfter('A Acelen entrou com pedido no Cade para que sejam adotadas medidas preventivas contra a Petrobras.', 'A Acelen entrou com pedido no Conselho Administrativo de Defesa Econômica (Cade) para que sejam adotadas medidas preventivas contra a Petrobras.')}
          <div class="lbl" style="margin-top:14px">Objetiva e direta</div>
          ${T.beforeAfter('Uma nova plataforma de petróleo está em processo de construção na cidade de Santos.', 'Nova plataforma de petróleo em construção em Santos-SP.')}
          <div class="lbl" style="margin-top:14px">Amigável e democrática</div>
          ${T.beforeAfter('Vamos entrevistar agora o senhor Senador Roberto. Senador, agradecemos a sua presença aqui hoje.', 'Olá pessoal, o nosso bate-papo agora será com o Senador Roberto. Senador, obrigado pela companhia.')}
        </div>

        <div class="box flow">
          <div class="part-tag" style="color:oklch(0.58 0.16 28); border-color:oklch(0.58 0.16 28)">A voz NÃO é</div>
          <div class="grid cols-2">
            ${[
        ['Formal e distante', 'Respeitosa e profissional, sem soar excessivamente formal. Tratamos por "você" quando há abertura.'],
        ['Jovem e informal', 'Casual e próxima, mas sem memes, gírias ou palavrões. Levamos cada assunto a sério.'],
        ['Parcial e enviesada', 'Imparcial na escolha de quem convidamos. Opinião só no espaço dedicado a artigos.'],
        ['Sensacionalista', 'Responsável e ponderada. Evitamos "urgente", "catástrofe", "desastre" e a caça a cliques.'],
      ].map(([t, d]) => `
              <div class="dd no" style="border-style:dashed"><div class="hd" style="font-size:18px"><span class="badge">✕</span> ${t}</div><p class="copytext" style="font-size:15px">${d}</p></div>`).join('')}
          </div>
        </div>

        <div class="box flow">
          <div class="lbl">Glossário — palavras que combinam conosco</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            ${['Transição energética', 'Descarbonização', 'Economia de baixo carbono']
        .map(t => `<span class="chip">${t}</span>`).join('')}
          </div>
        </div>
      </div>`
  },
  {
    id: 'pos-imagens', idx: '33', part: 'pos', label: 'Direção de imagens', group: '05 · Personalidade',
    crumb: 'Personalidade', title: 'Direção de imagens',
    sub: 'Dois recortes: imagens ilustrativas para notícias e imagens institucionais.',
    render: () => `
      <div class="flow">
        <div class="grid cols-2">
          <div class="box flow">
            <div class="lbl">1 · Ilustrativas para notícias</div>
            <p class="copytext">Priorize uma única pessoa em primeiro plano; desfoque fundos irrelevantes; boa qualidade, iluminação e contraste. Evite fotos pixeladas, aéreas distantes ou sem foco central.</p>
          </div>
          <div class="box flow">
            <div class="lbl">2 · Institucionais</div>
            <p class="copytext">Associe energias renováveis, sustentabilidade e esperança: eólica e solar, paisagens brasileiras com verde e céu azul. Retratos dos jornalistas da cintura para cima, relaxados, sorrindo — camisa social com ou sem blazer, jamais terno e gravata.</p>
          </div>
        </div>
        <div class="box flow">
          <div class="annot-wrap" data-annot-target>
            <span class="annot">Os 5 "evite" do brandbook ${T.feat('Certo vs. errado')}</span>
          </div>
          <div class="grid cols-3">
            ${['Foto aérea muito distante', 'Imagem pixelada / baixa qualidade', 'Imagem desfocada', 'Jornalista de terno e gravata', 'Sem foco central, muita informação']
        .map(t => `<div class="dd no" style="padding:12px"><div class="hd" style="font-size:16px"><span class="badge">✕</span></div><p class="copytext" style="font-size:14px; margin:0">${t}</p></div>`).join('')}
          </div>
        </div>
        ${T.annot('Direção editorial (quais fotos escolher). O tratamento gráfico fica em Identidade visual → Layouts.')}
      </div>`
  },
];
})();

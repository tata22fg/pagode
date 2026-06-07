


// Pega os artistas do arquivo data.js
const artistas = window.ARTISTAS || [];

// Objeto que guarda o estado atual do site
const estado = {
  paginaAtual: 'home',
  filtroTipo: 'todos',
  filtroDecada: 'todas',
  ordenacao: 'nome',
  busca: ''
};

// Lista de vídeos para exibir na página de contato
const videos = [
  { id: 'bOhasdCq1OU', titulo: 'Grupo Revelação - Deixa Alagar',          artista: 'Grupo Revelação' },
  { id: 'x99goMBV47M', titulo: 'Thiaguinho - Ousadia e Alegria',           artista: 'Thiaguinho'      },
  { id: 'cDVR_Tf56pE', titulo: 'Exaltasamba - Ta vendo Aquela Lua',        artista: 'Exaltasamba'     },
  { id: 'xVgrbIw1rCc', titulo: 'Zeca Pagodinho - Deixa a Vida Me Levar',   artista: 'Zeca Pagodinho'  },
];


// Função para pegar um elemento do HTML pelo ID ou seletor
function pegarElemento(seletor, raiz = document) {
  return raiz.querySelector(seletor);
}

// Função para pegar vários elementos do HTML
function pegarTodosElementos(seletor, raiz = document) {
  return Array.from(raiz.querySelectorAll(seletor));
}

// Função para escapar caracteres 
function escaparTexto(texto = '') {
  const mapa = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#039;',
    '"': '&quot;'
  };
  return String(texto).replace(/[&<>'"]/g, caractere => mapa[caractere]);
}

// Remove acentos e converte para minúsculas
function normalizarTexto(texto) {
  return String(texto || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Função para destacar a palavra buscada nos resultados
function destacarBusca(texto) {
  const palavraBusca = estado.busca.trim();
  if (!palavraBusca) return escaparTexto(texto);
  
  const regex = new RegExp(`(${palavraBusca.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return escaparTexto(texto).replace(regex, '<mark>$1</mark>');
}

// Função para pegar a página atual pela URL
function pegarPaginaDaURL() {
  const hash = (location.hash || '#/').replace('#/', '');
  return hash || 'home';
}

// Função para pegar a imagem do artista 
function pegarImagemArtista(artista) {
  return artista.imagem || `https://wx.mlcdn.com.br/ponzi/production/portaldalu/108838_00.jpg?ims=fit-in/960x`;
}


// Menu do topo
function criarNavegacao() {
  return `
    <header class="navbar">
      <div class="container nav-inner">
        <a class="brand" href="#/">
          <div class="brand-mark">🥁</div>
          <div>
            <div class="brand-title gradient-text-gold">PagodeZone</div>
            <div class="mini-bars">
              <span class="bar" style="height:8px"></span>
              <span class="bar" style="height:14px"></span>
              <span class="bar" style="height:10px"></span>
              <span class="bar" style="height:16px"></span>
            </div>
          </div>
        </a>
        <nav class="nav-links">
          ${criarLinkNav('home',    '🏠 Início')}
          ${criarLinkNav('artistas','🎤 Artistas')}
          ${criarLinkNav('busca',   '🔎 Busca')}
          ${criarLinkNav('contato', '📬 Contato')}
        </nav>
        <button class="mobile-toggle" id="mobileToggle">☰</button>
      </div>
      <div class="mobile-menu" id="mobileMenu">
        ${criarLinkNav('home',    '🏠 Início')}
        ${criarLinkNav('artistas','🎤 Artistas')}
        ${criarLinkNav('busca',   '🔎 Busca')}
        ${criarLinkNav('contato', '📬 Contato')}
      </div>
    </header>
  `;
}

// Função auxiliar para criar um link de navegação
function criarLinkNav(rota, label) {
  const href = rota === 'home' ? '' : rota;
  const ativo = estado.paginaAtual === rota ? 'active' : '';
  return `<a class="nav-link ${ativo}" href="#/${href}">${label}</a>`;
}

// Fim da página
function criarRodape() {
  return `
    <footer class="footer">
      <div class="section-divider"></div>
      <div class="container footer-grid">
        <div>
          <a class="brand" href="#/">
            <div class="brand-mark">🥁</div>
            <div class="brand-title gradient-text-gold">PagodeZone</div>
          </a>
          <p>A maior plataforma de pagode do Brasil. Enciclopédia de artistas, busca rápida, músicas, história e comunidade para quem vive esse ritmo.</p>
          <div class="eq">
            <span class="equalizer-bar" style="height:9px"></span>
            <span class="equalizer-bar" style="height:16px"></span>
            <span class="equalizer-bar" style="height:12px"></span>
            <span class="equalizer-bar" style="height:19px"></span>
          </div>
        </div>
        <div>
          <h4>Navegação</h4>
          <a href="#/">Início</a>
          <a href="#/artistas">Artistas</a>
          <a href="#/busca">Busca</a>
          <a href="#/contato">Contato</a>
        </div>
        <div>
          <h4>Links externos</h4>
          <a href="https://www.youtube.com/results?search_query=pagode" target="_blank">YouTube Pagode</a>
          <a href="https://open.spotify.com/search/pagode" target="_blank">Spotify Pagode</a>
          <a href="https://pt.wikipedia.org/wiki/Pagode_(música)" target="_blank">História do Pagode</a>
        </div>
      </div>
      <div class="container copyright">
        <span>© 2025 PagodeZone</span>
        <span>Pagode é cultura, pagode é vida!</span>
      </div>
    </footer>
  `;
}

// Animação de fundo
function criarNotasFltuantes() {
  const notas = ['♪', '♫', '♬', '♩', '🎵', '🎶', '🎸', '🥁'];
  const cores = ['#FFB800', '#E63946', '#2DC653', '#7B2D8B'];
  
  let html = '<div class="floating-notes">';
  for (let i = 0; i < 12; i++) {
    const esquerda = (i * 17) % 96;
    const topo = (i * 31) % 92;
    const cor = cores[i % 4];
    const atraso = (i % 5) * 0.45;
    html += `<span class="floating-note" style="left:${esquerda}%;top:${topo}%;color:${cor};animation-delay:${atraso}s">${notas[i % notas.length]}</span>`;
  }
  html += '</div>';
  return html;
}

// Barras animadas
function criarEqualizador(quantidade = 16, altura = 50) {
  let html = `<div class="eq" style="height:${altura}px;justify-content:center">`;
  for (let i = 0; i < quantidade; i++) {
    const alturaBar = Math.round(altura * (0.25 + ((i * 7) % 10) / 13));
    const atraso = i * 0.08;
    html += `<span class="equalizer-bar" style="height:${alturaBar}px;animation-delay:${atraso}s;width:5px"></span>`;
  }
  html += '</div>';
  return html;
}

// Cartão de artista
function criarCartaoArtista(artista) {
  const tipo = artista.tipo === 'solo' ? 'type-solo' : 'type-grupo';
  const label = artista.tipo === 'solo' ? 'Solo' : 'Grupo';
  
  let musicas = '';
  for (let i = 0; i < 2 && i < artista.musicas.length; i++) {
    musicas += `<span class="chip">♪ ${escaparTexto(artista.musicas[i])}</span>`;
  }
  
  return `
    <article class="card-pagode artist-card" data-open="${artista.id}">
      <div class="artist-image">
        <img src="${escaparTexto(pegarImagemArtista(artista))}" alt="${escaparTexto(artista.nome)}" loading="lazy">
        <div class="artist-overlay">
          <div style="font-size:2rem">▶</div>
          <div>Ver Perfil</div>
        </div>
        <span class="type-badge ${tipo}">${label}</span>
      </div>
      <div class="artist-body">
        <h3>${escaparTexto(artista.nome)}</h3>
        <p>${escaparTexto(artista.descricao)}</p>
        <div class="chips">${musicas}</div>
      </div>
    </article>
  `;
}

// Seção de artistas
function criarSecaoArtistas(subtitulo, titulo, lista, mostrarVerTodos) {
  let cards = '';
  for (let i = 0; i < lista.length; i++) {
    cards += criarCartaoArtista(lista[i]);
  }
  
  return `
    <section class="section">
      <div class="container">
        <div class="section-title-row">
          <div>
            ${subtitulo ? `<div class="section-kicker">${subtitulo}</div>` : ''}
            <h2>${titulo}</h2>
          </div>
          ${mostrarVerTodos ? '<a class="btn-ghost hide-mobile" href="#/artistas">Ver todos ›</a>' : ''}
        </div>
        <div class="grid grid-4">
          ${cards}
        </div>
        ${mostrarVerTodos ? '<div style="text-align:center;margin-top:2rem"><a class="btn-gold" href="#/artistas">👥 Ver Todos os Artistas</a></div>' : ''}
      </div>
    </section>
  `;
}

// Card de informação
function criarCardInfo(icone, label, valor, cor) {
  return `
    <div class="info-card">
      <div class="info-icon" style="color:${cor};background:${cor}20">${icone}</div>
      <div>
        <div style="color:${cor};font-family:Montserrat;font-weight:800;font-size:.78rem">${label}</div>
        <div>${valor}</div>
      </div>
    </div>
  `;
}

// janela pop-up com detalhes do artista
function criarModal(artista) {
  // áudio 
  let secaoAudio = '';
  if (artista.musicasAudio && artista.musicasAudio.length > 0) {
    secaoAudio = `<div class="modal-section-title" style="color:#2DC653">Escute Agora</div>
                  <div class="audio-player" data-audio="${escaparTexto(artista.musicasAudio[0].url || '')}">
                    <div class="audio-top">
                      <div>
                        <div class="audio-title">${escaparTexto(artista.musicasAudio[0].titulo || 'Pagode ao vivo')}</div>
                        <div class="audio-artist">${escaparTexto(artista.nome)}</div>
                      </div>
                      <button class="play-btn">▶</button>
                    </div>
                    <input class="audio-range" type="range" min="0" max="100" value="0">
                    <div class="audio-meta">
                      <span class="current">0:00</span>
                      <span class="duration">0:00</span>
                    </div>
                  </div>`;
  }
  
  // Lista de músicas
  let musicas = '';
  for (let i = 0; i < artista.musicas.length; i++) {
    musicas += `<div class="chip" style="border-radius:.45rem;color:var(--cream)">♪ ${escaparTexto(artista.musicas[i])}</div>`;
  }
  
  // Lista de curiosidades
  let curiosidades = '';
  for (let i = 0; i < artista.curiosidades.length; i++) {
    curiosidades += `<li><span style="color:var(--red)">✦</span>${escaparTexto(artista.curiosidades[i])}</li>`;
  }
  
  return `
    <div class="modal" id="modal">
      <div class="modal-box">
        <div class="modal-cover">
          <img src="${escaparTexto(pegarImagemArtista(artista))}" alt="${escaparTexto(artista.nome)}">
          <button class="modal-close" id="modalClose">×</button>
          <h2>${escaparTexto(artista.nome)}</h2>
        </div>
        <div class="modal-body">
          <div class="chips">
            <span class="chip" style="color:#2DC653">📍 ${escaparTexto(artista.estado || 'Brasil')}</span>
            <span class="chip">📅 Anos ${escaparTexto(artista.decada || '')}</span>
            <span class="chip">${artista.tipo === 'solo' ? 'Solo' : 'Grupo'}</span>
          </div>
          <p>${escaparTexto(artista.descricao)}</p>
          <div class="modal-section-title">🎵 Principais Músicas</div>
          <div class="grid grid-2">${musicas}</div>
          ${secaoAudio}
          <div class="modal-section-title" style="color:#E63946">✦ Curiosidades</div>
          <ul class="modal-list">${curiosidades}</ul>
        </div>
      </div>
    </div>
  `;
}


// Página inicial
function criarPaginaHome() {
  // Pega os primeiros artistas para destaque
  const destaque = artistas.slice(0, 8);
  const grupos = artistas.filter(a => a.tipo === 'grupo').slice(0, 4);
  const solos = artistas.filter(a => a.tipo === 'solo').slice(0, 4);
  
  // Tabela de história do pagode
  const tabelaHistoria = `
    <section class="section section-dark2">
      <div class="container">
        <h2 style="text-align:center;margin-bottom:2rem">
          <span class="gradient-text-gold">História do Pagode</span><br>
          <span style="font-size:.6em">Por Décadas</span>
        </h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Década</th>
                <th>Artistas</th>
                <th>Características</th>
                <th>Impacto</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="font-bebas" style="font-size:1.4rem;color:#7B2D8B">Anos 70</span></td>
                <td>Fundo de Quintal, Almir Guineto, Jorge Aragão</td>
                <td>Pagode de raiz, roda de samba, instrumentos acústicos</td>
                <td style="color:#7B2D8B;font-weight:800">Criação do estilo moderno de pagode</td>
              </tr>
              <tr>
                <td><span class="font-bebas" style="font-size:1.4rem;color:#E63946">Anos 80</span></td>
                <td>Zeca Pagodinho, Raça Negra, Leci Brandão</td>
                <td>Popularização, letras românticas, arranjos elaborados</td>
                <td style="color:#E63946;font-weight:800">Pagode chega às rádios e TVs</td>
              </tr>
              <tr>
                <td><span class="font-bebas" style="font-size:1.4rem;color:#FFB800">Anos 90</span></td>
                <td>Exaltasamba, Grupo Revelação, Soweto, Molejo</td>
                <td>Pagode romântico, grupos, grandes produções</td>
                <td style="color:#FFB800;font-weight:800">Explosão comercial do pagode</td>
              </tr>
              <tr>
                <td><span class="font-bebas" style="font-size:1.4rem;color:#2DC653">Anos 2000</span></td>
                <td>Thiaguinho, Péricles, Belo, Sorriso Maroto</td>
                <td>Fusão com pop, videoclipes, shows grandiosos</td>
                <td style="color:#2DC653;font-weight:800">Pagode conquista o Brasil inteiro</td>
              </tr>
              <tr>
                <td><span class="font-bebas" style="font-size:1.4rem;color:#FF6B35">Anos 2010+</span></td>
                <td>Ferrugem, Dilsinho, Mumuzinho</td>
                <td>Streaming, redes sociais, fusão com funk</td>
                <td style="color:#FF6B35;font-weight:800">Bilhões de plays nas plataformas digitais</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
  
  return `
    ${criarNavegacao()}
    <main>
      <section class="hero">
        ${criarNotasFltuantes()}
        <div class="container hero-content fade-up">
          <div class="badge">⚡ A Maior Plataforma de Pagode do Brasil</div>
          <h1>
            <span class="gradient-text-gold">Pagode</span><br>
            <span>Zone</span>
          </h1>
          <p>Enciclopédia completa de artistas, busca rápida e conteúdo interativo. Mergulhe na história do melhor ritmo do Brasil! 🎵</p>
          ${criarEqualizador(16, 50)}
          <div class="hero-actions">
            <a class="btn-gold"  href="#/artistas">👥 Ver Artistas</a>
            <a class="btn-ghost" href="#/busca">🔎 Buscar</a>
          </div>
          <div class="scroll-indicator"><span></span></div>
        </div>
      </section>

      <section class="section section-dark2">
        <div class="container stats-grid">
          <div class="stat-card">
            <div class="stat-icon">🎤</div>
            <div class="stat-value" style="color:#FFB800">38</div>
            <div class="stat-label">Artistas</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🎵</div>
            <div class="stat-value" style="color:#E63946">300+</div>
            <div class="stat-label">Músicas</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🎉</div>
            <div class="stat-value" style="color:#7B2D8B">∞</div>
            <div class="stat-label">Diversão</div>
          </div>
        </div>
      </section>

      ${criarSecaoArtistas('⭐ DESTAQUES', 'Artistas em Destaque', destaque, true)}
      ${criarSecaoArtistas('', '<span style="color:#7B2D8B">Grupos</span> <span>Inesquecíveis</span>', grupos, false)}
      ${criarSecaoArtistas('', '<span style="color:#E63946">Vozes</span> <span>do Pagode</span>', solos, false)}
      ${tabelaHistoria}
    </main>
    ${criarRodape()}
  `;
}

// Lista de todos os artistas
function criarPaginaArtistas() {
  const decadas = ['todas', '1970', '1980', '1990', '2000', '2010'];
  
  let botoesDeca = '';
  for (let i = 0; i < decadas.length; i++) {
    const ativo = estado.filtroDecada === decadas[i] ? 'active' : '';
    const label = decadas[i] === 'todas' ? 'Todas' : decadas[i];
    botoesDeca += `<button class="pill decada ${ativo}" data-decada="${decadas[i]}">${label}</button>`;
  }
  
  return `
    ${criarNavegacao()}
    <main>
      <section class="page-hero">
        <div class="container">
          <div class="section-kicker" style="justify-content:center">🎤 ENCICLOPÉDIA</div>
          <h1><span class="gradient-text-gold">Artistas</span> <span>do Pagode</span></h1>
          <p>Conheça nomes clássicos, grupos inesquecíveis e vozes atuais do pagode brasileiro.</p>
        </div>
      </section>

      <section class="filters">
        <div class="container filter-line">
          <div class="filter-group">
            <button class="pill tipo ${estado.filtroTipo === 'todos' ? 'active' : ''}" data-tipo="todos">Todos</button>
            <button class="pill tipo ${estado.filtroTipo === 'solo'  ? 'active' : ''}" data-tipo="solo">Solo</button>
            <button class="pill tipo ${estado.filtroTipo === 'grupo' ? 'active' : ''}" data-tipo="grupo">Grupo</button>
          </div>
          <div class="filter-group">${botoesDeca}</div>
          <select class="field" id="ordenacao" style="max-width:160px">
            <option value="nome"   ${estado.ordenacao === 'nome'   ? 'selected' : ''}>Nome</option>
            <option value="decada" ${estado.ordenacao === 'decada' ? 'selected' : ''}>Década</option>
          </select>
          <span style="color:var(--text-muted);font-size:.9rem" id="artistCount"></span>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="grid grid-5" id="artistGrid"></div>
          <div class="empty" id="artistEmpty" style="display:none">Nenhum artista encontrado com esses filtros.</div>
        </div>
      </section>
    </main>
    ${criarRodape()}
  `;
}

// Função para filtrar artistas
function obterArtistasFiltratos() {
  let lista = [...artistas];
  
  // Filtra por tipo
  if (estado.filtroTipo !== 'todos') {
    lista = lista.filter(a => a.tipo === estado.filtroTipo);
  }
  
  // Filtra por década
  if (estado.filtroDecada !== 'todas') {
    lista = lista.filter(a => a.decada === estado.filtroDecada);
  }
  
  // Ordena a lista
  if (estado.ordenacao === 'decada') {
    lista.sort((a, b) => String(a.decada).localeCompare(String(b.decada)));
  } else {
    lista.sort((a, b) => a.nome.localeCompare(b.nome));
  }
  
  return lista;
}

// Função para renderizar a grade de artistas
function renderizarGridArtistas() {
  const grid = pegarElemento('#artistGrid');
  if (!grid) return;
  
  const lista = obterArtistasFiltratos();
  
  let html = '';
  for (let i = 0; i < lista.length; i++) {
    html += criarCartaoArtista(lista[i]);
  }
  grid.innerHTML = html;
  
  // Atualiza o contador de artistas
  const contador = pegarElemento('#artistCount');
  const vazio = pegarElemento('#artistEmpty');
  
  if (contador) {
    contador.textContent = `${lista.length} artista${lista.length !== 1 ? 's' : ''}`;
  }
  if (vazio) {
    vazio.style.display = lista.length ? 'none' : 'block';
  }
  
  // Conecta os cliques nos cartões
  conectarAbridoresDeModal();
}


function criarPaginaBusca() {
  const filtros = [
    ['todos',   'Todos',        '☰'],
    ['artista', 'Artistas Solo','🎙️'],
    ['grupo',   'Grupos',       '👥'],
    ['musica',  'Músicas',      '🎵'],
  ];
  
  let filtroPills = '';
  for (let i = 0; i < filtros.length; i++) {
    const ativo = estado.filtroBusca === filtros[i][0] ? 'active' : '';
    filtroPills += `<button class="pill busca-filter ${ativo}" data-busca="${filtros[i][0]}">${filtros[i][2]} ${filtros[i][1]}</button>`;
  }
  
  return `
    ${criarNavegacao()}
    <main>
      <section class="page-hero">
        <div class="container">
          <div class="section-kicker" style="color:#2DC653;justify-content:center">🔎 BUSCA RÁPIDA</div>
          <h1><span class="gradient-text-gold">Encontre</span> <span>seu Pagodeiro</span></h1>
          <div class="search-box">
            <div class="search-input-wrap">
              <span style="color:var(--gold);font-size:1.3rem">🔎</span>
              <input class="search-input" id="searchInput" placeholder="Busque artistas, músicas, curiosidades..." value="${escaparTexto(estado.busca)}">
              <button class="clear-btn" id="clearSearch" style="display:${estado.busca ? 'block' : 'none'}">×</button>
            </div>
            <div class="suggestions" id="suggestions" style="display:none"></div>
          </div>
          <div class="filter-group" style="justify-content:center;margin-top:1rem">
            ${filtroPills}
          </div>
        </div>
      </section>

      <section class="section" style="padding-top:2rem">
        <div class="container">
          <div style="display:flex;justify-content:space-between;margin-bottom:1.2rem">
            <p id="searchCount" style="color:var(--text-muted)"></p>
          </div>
          <div id="searchResults" class="grid" style="gap:.75rem"></div>
          <div class="empty" id="searchEmpty" style="display:none">
            <div style="font-size:4rem">🔍</div>
            <p>Nenhum resultado encontrado.</p>
            <small>Tente buscar por outro nome ou música.</small>
          </div>
        </div>
      </section>
    </main>
    ${criarRodape()}
  `;
}

// Função para buscar artistas
function obterResultadosBusca() {
  const busca = normalizarTexto(estado.busca.trim());
  let lista = [...artistas];
  
  // Filtra por tipo de busca
  if (estado.filtroBusca === 'artista') lista = lista.filter(a => a.tipo === 'solo');
  if (estado.filtroBusca === 'grupo')   lista = lista.filter(a => a.tipo === 'grupo');
  
  // Se não tiver busca, retorna todos
  if (!busca) return lista;
  
  // Filtra pela busca
  return lista.filter(a => {
    if (estado.filtroBusca === 'musica') {
      // Busca apenas em músicas
      for (let i = 0; i < a.musicas.length; i++) {
        if (normalizarTexto(a.musicas[i]).includes(busca)) return true;
      }
      return false;
    }
    
    // Busca em nome, descrição, músicas e curiosidades
    if (normalizarTexto(a.nome).includes(busca)) return true;
    if (normalizarTexto(a.descricao).includes(busca)) return true;
    
    for (let i = 0; i < a.musicas.length; i++) {
      if (normalizarTexto(a.musicas[i]).includes(busca)) return true;
    }
    
    for (let i = 0; i < a.curiosidades.length; i++) {
      if (normalizarTexto(a.curiosidades[i]).includes(busca)) return true;
    }
    
    return false;
  });
}

// Função para criar um cartão de resultado de busca
function criarCartaoBusca(artista) {
  const tipo = artista.tipo === 'solo' ? 'type-solo' : 'type-grupo';
  const label = artista.tipo === 'solo' ? 'Solo' : 'Grupo';
  
  let musicas = '';
  for (let i = 0; i < 4 && i < artista.musicas.length; i++) {
    musicas += `<span class="chip">♪ ${destacarBusca(artista.musicas[i])}</span>`;
  }
  
  return `
    <article class="card-pagode result-card" data-open="${artista.id}">
      <div style="position:relative">
        <img src="${escaparTexto(pegarImagemArtista(artista))}" alt="${escaparTexto(artista.nome)}">
        <span class="type-badge ${tipo}" style="bottom:-5px;top:auto;right:-5px">${label}</span>
      </div>
      <div>
        <h3>${destacarBusca(artista.nome)}</h3>
        <div class="meta-line">
          <span style="color:#2DC653">📍 ${escaparTexto(artista.estado || 'Brasil')}</span>
          <span>📅 Anos ${escaparTexto(artista.decada || '')}</span>
        </div>
        <p>${destacarBusca(artista.descricao)}</p>
        <div class="chips">${musicas}</div>
      </div>
    </article>
  `;
}

// Função para renderizar os resultados de busca
function renderizarBusca() {
  const lista = obterResultadosBusca();
  const busca = estado.busca.trim();
  
  // Atualiza o contador
  const contador = pegarElemento('#searchCount');
  if (contador) {
    if (busca) {
      contador.textContent = `${lista.length} resultado${lista.length !== 1 ? 's' : ''} para "${busca}"`;
    } else {
      contador.textContent = `${lista.length} artistas disponíveis`;
    }
  }
  
  // Renderiza os cartões
  const resultados = pegarElemento('#searchResults');
  if (resultados) {
    let html = '';
    for (let i = 0; i < lista.length; i++) {
      html += criarCartaoBusca(lista[i]);
    }
    resultados.innerHTML = html;
  }
  
  // Mostra ou esconde a mensagem de vazio
  const vazio = pegarElemento('#searchEmpty');
  if (vazio) {
    vazio.style.display = lista.length ? 'none' : 'block';
  }
  
  // Conecta os cliques nos cartões
  conectarAbridoresDeModal();
}

// Função para gerar sugestões de busca
function obterSugestoes() {
  const busca = normalizarTexto(estado.busca.trim());
  if (!busca) return [];
  
  const nomes = artistas.map(a => a.nome);
  const musicas = [];
  for (let i = 0; i < artistas.length; i++) {
    for (let j = 0; j < artistas[i].musicas.length; j++) {
      musicas.push(artistas[i].musicas[j]);
    }
  }
  
  const todos = [...nomes, ...musicas];
  const filtrados = [];
  
  for (let i = 0; i < todos.length; i++) {
    if (normalizarTexto(todos[i]).includes(busca) && filtrados.length < 6) {
      filtrados.push(todos[i]);
    }
  }
  
  return filtrados;
}


function criarPaginaContato() {
  const generos = ['Pagode Romântico', 'Pagode Festivo', 'Pagode Clássico', 'Pagode Moderno'];
  const tipos   = ['fã', 'músico', 'produtor', 'jornalista'];
  
  let generoRadios = '';
  for (let i = 0; i < generos.length; i++) {
    generoRadios += `<label><input type="radio" name="genero" value="${generos[i]}"> ${generos[i]}</label>`;
  }
  
  let tipoRadios = '';
  for (let i = 0; i < tipos.length; i++) {
    tipoRadios += `<label><input type="radio" name="tipo" value="${tipos[i]}" ${i === 0 ? 'checked' : ''}> ${tipos[i]}</label>`;
  }
  
  let videoCards = '';
  for (let i = 0; i < videos.length; i++) {
    const v = videos[i];
    videoCards += `
      <div class="video-card">
        <div class="video-frame">
          <iframe src="https://www.youtube.com/embed/${v.id}" title="${escaparTexto(v.titulo)}" allowfullscreen loading="lazy"></iframe>
        </div>
        <div class="video-caption">
          <div style="color:var(--gold);font-family:Montserrat;font-weight:800;font-size:.78rem">${escaparTexto(v.artista)}</div>
          <div style="color:var(--text-soft);font-size:.78rem">${escaparTexto(v.titulo)}</div>
        </div>
      </div>
    `;
  }
  
  return `
    ${criarNavegacao()}
    <main>
      <section class="page-hero">
        <div class="container">
          <div class="section-kicker" style="justify-content:center">📬 FALE CONOSCO</div>
          <h1><span class="gradient-text-gold">Contato</span> <span>& Comunidade</span></h1>
          <p>Tem sugestões, dúvidas ou quer fazer parte da maior comunidade de pagode do Brasil? Entre em contato!</p>
        </div>
      </section>

      <section class="section">
        <div class="container grid grid-2" style="align-items:start;gap:3rem">
          <div>
            <h2 style="color:var(--gold);font-size:2.8rem">Envie uma Mensagem</h2>
            <div class="success" id="successMsg">✅ Mensagem enviada com sucesso! Obrigado!</div>
            <form id="contactForm" class="grid" novalidate>
              <div class="form-grid">
                <div>
                  <label class="label">Nome *</label>
                  <input class="field" name="nome" placeholder="Seu nome">
                  <p class="error-text" data-error="nome"></p>
                </div>
                <div>
                  <label class="label">E-mail *</label>
                  <input class="field" name="email" type="email" placeholder="seu@email.com">
                  <p class="error-text" data-error="email"></p>
                </div>
              </div>
              <div class="form-grid">
                <div>
                  <label class="label">CPF</label>
                  <input class="field" name="CPF" type="tel" placeholder="73246736724-33">
                </div>
                <div>
                  <label class="label">Assunto</label>
                  <select class="field" name="assunto">
                    <option value="">Selecione um assunto</option>
                    <option>Sugestão de artista</option>
                    <option>Reportar erro</option>
                    <option>Parceria</option>
                    <option>Outro</option>
                  </select>
                </div>
              </div>
              <div>
                <label class="label">Estilo de Pagode Favorito</label>
                <div class="option-row">${generoRadios}</div>
              </div>
              <div>
                <label class="label">Você é</label>
                <div class="option-row">${tipoRadios}</div>
              </div>
              <div class="option-row">
                <label><input type="checkbox" name="newsletter"> Quero receber a newsletter do PagodeZone</label>
                <label><input type="checkbox" name="whatsapp"> Aceito contato via WhatsApp</label>
              </div>
              <div>
                <label class="label">Mensagem *</label>
                <textarea class="field" name="mensagem" rows="5" placeholder="Escreva sua mensagem aqui..."></textarea>
                <p class="error-text" data-error="mensagem"></p>
              </div>
              <button class="btn-gold" type="submit">📨 Enviar Mensagem</button>
            </form>
          </div>

          <aside>
            <h2 style="color:var(--red);font-size:2.8rem">Informações</h2>
            ${criarCardInfo('✉️', 'E-mail',      'chicoamaotata@pagodezone.com.br',  '#FFB800')}
            ${criarCardInfo('📞', 'WhatsApp',    '(67) 676767-6767',            '#2DC653')}
            ${criarCardInfo('📍', 'Localização', 'Rio de Janeiro, RJ — Brasil', '#E63946')}

            <h3 style="color:var(--gold);font-size:1.8rem">🗺️ Berço do Pagode</h3>
            <div class="map-embed">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d470400.73838878644!2d-43.77563378789154!3d-22.913158070918755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9bde559108a05b%3A0x50dc426c672fd24e!2sRio%20de%20Janeiro%2C%20RJ!5e0!3m2!1spt-BR!2sbr!4v1779311327920!5m2!1spt-BR!2sbr"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen>
              </iframe>
            </div>
            <small style="display:block;margin-top:1rem;font-size:1rem;color:var(--text-soft);font-family:Nunito">cidade que deu ao mundo o pagode</small>

            <h3 style="color:var(--green);font-size:1.8rem;margin-top:2rem">🔗 Links Úteis</h3>
            <ul class="modal-list">
              <li><span style="color:var(--gold)">→</span><a target="_blank" href="https://www.youtube.com/results?search_query=pagode">YouTube Pagode</a></li>
              <li><span style="color:var(--gold)">→</span><a target="_blank" href="https://open.spotify.com/search/pagode">Playlists de Pagode</a></li>
              <li><span style="color:var(--gold)">→</span><a target="_blank" href="https://pt.wikipedia.org/wiki/Pagode_(música)">História do Pagode</a></li>
            </ul>
          </aside>
        </div>
      </section>

      <section class="section section-dark2">
        <div class="container">
          <div style="display:flex;align-items:center;gap:1rem;margin-bottom:2rem">
            <span style="font-size:2rem;color:var(--red)">▶</span>
            <h2><span style="color:var(--red)">Vídeos</span> <span>do Pagode</span></h2>
          </div>
          <div class="grid grid-4">${videoCards}</div>
        </div>
      </section>
    </main>
    ${criarRodape()}
  `;
}

// Página 404 
function criarPagina404() {
  return `
    ${criarNavegacao()}
    <main>
      <section class="page-hero">
        <h1><span class="gradient-text-gold">404</span></h1>
        <p>Página não encontrada.</p>
        <a class="btn-gold" href="#/">Voltar para o início</a>
      </section>
    </main>
    ${criarRodape()}
  `;
}


// Função para conectar os cliques nos cartões de artista
function conectarAbridoresDeModal() {
  const cartoes = pegarTodosElementos('[data-open]');
  
  for (let i = 0; i < cartoes.length; i++) {
    cartoes[i].onclick = function() {
      const idArtista = this.dataset.open;
      
      // Procura o artista com esse ID
      let artistaSelecionado = null;
      for (let j = 0; j < artistas.length; j++) {
        if (String(artistas[j].id) === String(idArtista)) {
          artistaSelecionado = artistas[j];
          break;
        }
      }
      
      if (!artistaSelecionado) return;
      
      // Adiciona o modal ao final da página
      document.body.insertAdjacentHTML('beforeend', criarModal(artistaSelecionado));
      
      // Conecta os eventos do modal
      const modal = pegarElemento('#modal');
      const botaoFechar = pegarElemento('#modalClose');
      
      if (botaoFechar) {
        botaoFechar.onclick = function() {
          modal.remove();
        };
      }
      
      if (modal) {
        modal.onclick = function(evento) {
          if (evento.target.id === 'modal') {
            modal.remove();
          }
        };
      }
      
      // Conecta os eventos do player de áudio
      conectarPlayerAudio();
    };
  }
}

// Função para controlar o player de áudio
function conectarPlayerAudio() {
  const audioPlayers = pegarTodosElementos('.audio-player');
  
  for (let i = 0; i < audioPlayers.length; i++) {
    const player = audioPlayers[i];
    const audioUrl = player.dataset.audio;
    
    if (!audioUrl) continue;
    
    // Cria um elemento de áudio
    let audio = new Audio(audioUrl);
    
    const playBtn = pegarElemento('.play-btn', player);
    const audioRange = pegarElemento('.audio-range', player);
    const currentTime = pegarElemento('.current', player);
    const duration = pegarElemento('.duration', player);
    
    // Atualiza a duração quando o áudio é carregado
    audio.addEventListener('loadedmetadata', function() {
      audioRange.max = Math.floor(audio.duration);
      duration.textContent = formatarTempo(Math.floor(audio.duration));
    });
    
    // Atualiza o tempo atual
    audio.addEventListener('timeupdate', function() {
      audioRange.value = Math.floor(audio.currentTime);
      currentTime.textContent = formatarTempo(Math.floor(audio.currentTime));
    });
    
    // Botão de play/pause
    if (playBtn) {
      playBtn.onclick = function(evento) {
        evento.preventDefault();
        if (audio.paused) {
          audio.play();
          playBtn.textContent = '⏸';
        } else {
          audio.pause();
          playBtn.textContent = '▶';
        }
      };
    }
    
    // Controle de progresso
    if (audioRange) {
      audioRange.oninput = function() {
        audio.currentTime = audioRange.value;
      };
    }
    
    // Pausa quando termina
    audio.addEventListener('ended', function() {
      playBtn.textContent = '▶';
    });
  }
}

// Função para formatar tempo em mm:ss
function formatarTempo(segundos) {
  const minutos = Math.floor(segundos / 60);
  const secs = segundos % 60;
  return `${minutos}:${secs < 10 ? '0' : ''}${secs}`;
}

// Função para processar o formulário de contato
function processarFormularioContato() {
  const form = pegarElemento('#contactForm');
  if (!form) return;
  
  form.onsubmit = function(evento) {
    evento.preventDefault();
    
    let temErro = false;
    
    // Limpa os erros anteriores
    const erros = pegarTodosElementos('[data-error]');
    for (let i = 0; i < erros.length; i++) {
      erros[i].textContent = '';
    }
    
    const camposComErro = pegarTodosElementos('.error', form);
    for (let i = 0; i < camposComErro.length; i++) {
      camposComErro[i].classList.remove('error');
    }
    
    // Valida os campos obrigatórios
    const nome = form.nome;
    const email = form.email;
    const mensagem = form.mensagem;
    
    if (!nome.value.trim()) {
      mostrarErro('nome', 'Nome é obrigatório', nome);
      temErro = true;
    }
    
    if (!email.value.trim() || !email.value.includes('@')) {
      mostrarErro('email', 'E-mail inválido', email);
      temErro = true;
    }
    
    if (!mensagem.value.trim()) {
      mostrarErro('mensagem', 'Mensagem é obrigatória', mensagem);
      temErro = true;
    }
    
    // Se não tiver erros, mostra mensagem de sucesso
    if (!temErro) {
      const msgSucesso = pegarElemento('#successMsg');
      if (msgSucesso) {
        msgSucesso.classList.add('show');
        form.reset();
        
        // Remove a mensagem após 5 segundos
        setTimeout(function() {
          if (msgSucesso) msgSucesso.classList.remove('show');
        }, 5000);
      }
    }
  };
}

// Função auxiliar para mostrar erro
function mostrarErro(nomeCampo, mensagem, elemento) {
  const erroElement = pegarElemento(`[data-error="${nomeCampo}"]`);
  if (erroElement) {
    erroElement.textContent = mensagem;
  }
  elemento.classList.add('error');
}

// Função para executar após renderizar a página
function aposRenderizar() {
  // Menu mobile
  const botaoMenu = pegarElemento('#mobileToggle');
  const menuMobile = pegarElemento('#mobileMenu');
  
  if (botaoMenu) {
    botaoMenu.onclick = function() {
      menuMobile.classList.toggle('open');
    };
  }
  
  // Conecta os cliques nos cartões
  conectarAbridoresDeModal();
  
  // Efeito de navbar ao fazer scroll
  window.onscroll = function() {
    const navbar = pegarElemento('.navbar');
    if (navbar) {
      if (scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  };
  
  // Eventos específicos de cada página
  if (estado.paginaAtual === 'artistas') {
    renderizarGridArtistas();
    
    // Conecta os filtros de tipo
    const botoesT = pegarTodosElementos('.tipo');
    for (let i = 0; i < botoesT.length; i++) {
      botoesT[i].onclick = function() {
        estado.filtroTipo = this.dataset.tipo;
        renderizar();
      };
    }
    
    // Conecta os filtros de década
    const botoesDeca = pegarTodosElementos('.decada');
    for (let i = 0; i < botoesDeca.length; i++) {
      botoesDeca[i].onclick = function() {
        estado.filtroDecada = this.dataset.decada;
        renderizar();
      };
    }
    
    // Conecta o select de ordenação
    const selectOrdenacao = pegarElemento('#ordenacao');
    if (selectOrdenacao) {
      selectOrdenacao.onchange = function(evento) {
        estado.ordenacao = evento.target.value;
        renderizarGridArtistas();
      };
    }
  }
  
  if (estado.paginaAtual === 'busca') {
    renderizarBusca();
    
    const inputBusca = pegarElemento('#searchInput');
    const sugestoes = pegarElemento('#suggestions');
    const botaoLimpar = pegarElemento('#clearSearch');
    
    // Evento de digitação no campo de busca
    if (inputBusca) {
      inputBusca.oninput = function(evento) {
        estado.busca = evento.target.value;
        botaoLimpar.style.display = estado.busca ? 'block' : 'none';
        renderizarBusca();
        
        // Mostra sugestões
        const sug = obterSugestoes();
        let html = '';
        for (let i = 0; i < sug.length; i++) {
          html += `<button>${destacarBusca(sug[i])}</button>`;
        }
        sugestoes.innerHTML = html;
        sugestoes.style.display = sug.length ? 'block' : 'none';
        
        // Conecta cliques nas sugestões
        const botoesSug = pegarTodosElementos('button', sugestoes);
        for (let i = 0; i < botoesSug.length; i++) {
          botoesSug[i].onmousedown = (function(indice) {
            return function() {
              estado.busca = sug[indice];
              inputBusca.value = sug[indice];
              sugestoes.style.display = 'none';
              renderizarBusca();
            };
          })(i);
        }
      };
      
      inputBusca.onfocus = function() {
        inputBusca.oninput({ target: inputBusca });
      };
      
      inputBusca.onblur = function() {
        setTimeout(function() {
          sugestoes.style.display = 'none';
        }, 180);
      };
    }
    
    // Botão para limpar a busca
    if (botaoLimpar) {
      botaoLimpar.onclick = function() {
        estado.busca = '';
        inputBusca.value = '';
        renderizarBusca();
        botaoLimpar.style.display = 'none';
      };
    }
    
    // Conecta os filtros de busca
    const botoesFiltro = pegarTodosElementos('.busca-filter');
    for (let i = 0; i < botoesFiltro.length; i++) {
      botoesFiltro[i].onclick = function() {
        estado.filtroBusca = this.dataset.busca;
        renderizar();
      };
    }
  }
  
  if (estado.paginaAtual === 'contato') {
    processarFormularioContato();
  }
}


// Função principal que renderiza a página
function renderizar() {
  // Pega a página atual da URL
  estado.paginaAtual = pegarPaginaDaURL();
  
  // Valida se a página existe
  const paginasValidas = ['home', 'artistas', 'busca', 'contato'];
  if (!paginasValidas.includes(estado.paginaAtual)) {
    estado.paginaAtual = '404';
  }
  
  // Mapeia qual função criar para cada página
  const paginas = {
    'home':     criarPaginaHome,
    'artistas': criarPaginaArtistas,
    'busca':    criarPaginaBusca,
    'contato':  criarPaginaContato,
  };
  
  // Renderiza a página
  const app = pegarElemento('#app');
  if (paginas[estado.paginaAtual]) {
    app.innerHTML = paginas[estado.paginaAtual]();
  } else {
    app.innerHTML = criarPagina404();
  }
  
  // Executa as funções após renderizar
  aposRenderizar();
  
  // Volta para o topo da página
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Conecta o evento de mudança de URL
window.addEventListener('hashchange', renderizar);

// Renderiza a página inicial
renderizar();

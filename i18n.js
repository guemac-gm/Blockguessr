// ---------- Language (English default / Português) ----------
  let LANG = 'en';
  try { const saved = localStorage.getItem('blockguess_lang'); if (saved === 'pt' || saved === 'en') LANG = saved; } catch (_) {}
  const locale = () => LANG === 'en' ? 'en-US' : 'pt-BR';
  const EXACT = new Map(Object.entries({
    'Banco de localizações':'Location bank',
    'Adicionar ao banco':'Add to bank','＋ Adicionar ao banco':'＋ Add to bank','Importar para o banco':'Import to bank','Importado para o banco':'Imported to bank',
    'Adicionar localização':'Add location','Testar':'Test','＋ Adicionar localização':'＋ Add location','Nome da localização':'Location name','Editar':'Edit','Excluir':'Delete','Salvar alterações':'Save changes','Cancelar edição':'Cancel edit',
    'Editando:':'Editing:','Se não selecionar novas imagens, as atuais serão mantidas.':'If you don’t select new images, the current ones are kept.',
    'Localização atualizada.':'Location updated.','Outra localização igual já existe no banco.':'Another identical location is already in the bank.',
    'Localização não encontrada no banco.':'Location not found in the bank.','Não foi possível salvar as alterações.':'Couldn’t save the changes.',
    'Não foi possível conectar ao Supabase.':'Couldn’t connect to Supabase.','Sala multiplayer':'Multiplayer room','Entrar na sala':'Join room','Jogadores':'Players','Ninguém na sala ainda.':'Nobody in the room yet.','Conectando…':'Connecting…',
    'Anfitrião':'Host','Senha':'Password','Desbloquear':'Unlock','Senha incorreta.':'Wrong password.','Criar / reiniciar sala':'Create / reset room',
    'Número de rodadas':'Number of rounds','Iniciar jogo':'Start game','Enviar pacote (.json) para o banco online':'Upload pack (.json) to the online bank',
    'Enviar banco local para o online':'Upload local bank to online','Seu nome':'Your name','Digite seu nome':'Type your name','Cancelar':'Cancel',
    'Distância':'Distance','Classificação final':'Final standings','Voltar à sala':'Back to room','Aguardando o anfitrião…':'Waiting for the host…',
    'Multiplayer só funciona na página publicada.':'Multiplayer only works on the published page.',
    'Faça login no claude.ai e peça acesso de colaborador ao dono da página.':'Sign in to claude.ai and ask the page owner for contributor access.',
    'Nenhuma sala criada ainda.':'No room created yet.','Jogo em andamento.':'Game in progress.','Jogo terminado.':'Game finished.',
    'Sala pronta. Aguardando o anfitrião iniciar.':'Room ready. Waiting for the host to start.','Faltam localizações no banco online.':'Not enough locations in the online bank.',
    'Apenas o dono da página pode enviar imagens.':'Only the page owner can upload images.',
    'Adivinhe onde no planeta esta paisagem foi encontrada.':'Guess where on Earth this landscape was found.',
    'Jogar':'Play','Criar desafio':'Create challenge','＋ Criar um desafio':'＋ Create a challenge',
    'Importar pacote de jogo':'Import game pack','Banco de localizações':'Location bank',
    'Carregando banco…':'Loading bank…','Jogar 5 aleatórias':'Play 5 random',
    'Cada panorama que você salvar entra aqui. O jogo sorteia cinco locais diferentes e soma a pontuação no final.':'Every panorama you save goes in here. The game picks five different locations and adds up the score at the end.',
    'Desafios publicados':'Published challenges','Desafios disponíveis para todo mundo que acessar este site.':'Challenges available to everyone who visits this site.',
    'Carregando desafios publicados…':'Loading published challenges…','Pacote carregado':'Loaded pack','Jogar agora':'Play now',
    'Recordes neste navegador':'High scores in this browser','Resultados locais deste dispositivo.':'Local results from this device.',
    'Limpar':'Clear','Ainda não há resultados. Seja o primeiro!':'No results yet. Be the first!',
    'Editor de desafio':'Challenge editor','Monte seu desafio':'Build your challenge','Voltar':'Back',
    'Nome do desafio':'Challenge name','Distância máxima (Dmax, em km)':'Maximum distance (Dmax, in km)',
    'Adicionar rodada':'Add round','Nome / identificação da rodada':'Round name / label',
    'Latitude correta':'Correct latitude','Longitude correta':'Correct longitude',
    'Ou clique no mapa para marcar o local correto':'Or click the map to mark the correct location',
    'Formato das imagens':'Image format',
    'Seis faces do panorama do Minecraft (panorama_0…5)':'Six Minecraft panorama faces (panorama_0…5)',
    'Uma imagem panorâmica 360° (equiretangular, proporção 2:1)':'One 360° panoramic image (equirectangular, 2:1 ratio)',
    'Uma imagem comum / screenshot':'A regular image / screenshot',
    'Selecione as seis imagens de uma vez. Se os arquivos estiverem nomeados':'Select all six images at once. If the files are named',
    'até':'to',
    ', o site organiza automaticamente: frente, direita, trás, esquerda, cima e baixo (padrão do panorama Java). Se não tiverem esses nomes, a ordem de seleção será usada.':', the site arranges them automatically: front, right, back, left, top and bottom (Java panorama standard). If they have other names, the selection order is used.',
    'Seis faces do panorama':'Six panorama faces','Imagem equiretangular 360°':'360° equirectangular image',
    'Imagem contínua com 360° na horizontal e 180° na vertical, normalmente 2:1.':'Continuous image covering 360° horizontally and 180° vertically, usually 2:1.',
    'Screenshot / imagem':'Screenshot / image','A imagem aparece sem navegação 360°.':'The image is shown without 360° navigation.',
    '＋ Salvar localização no banco':'＋ Save location to bank','Locais desta montagem':'Locations in this setup',
    'Limpar lista':'Clear list','Adicione a primeira localização acima.':'Add the first location above.',
    'Adicione a primeira rodada acima.':'Add the first round above.',
    'Banco salvo neste navegador':'Bank saved in this browser','Carregando…':'Loading…','Exportar banco':'Export bank',
    'Suas localizações salvas aparecerão aqui.':'Your saved locations will appear here.',
    'O banco fica salvo neste navegador e neste dispositivo. Para usar em outro computador, exporte um pacote e importe nele.':'The bank is saved in this browser on this device. To use it on another computer, export a pack and import it there.',
    'As imagens e localizações ficam armazenadas no banco local deste navegador. Para compartilhar desafios com outras pessoas, a etapa de hospedagem precisará de um banco de dados online. O pacote JSON continua disponível para backup e transferência.':'Images and locations are stored in this browser’s local bank. To share challenges with other people, hosting will need an online database. The JSON pack is still available for backup and transfer.',
    'Exportar pacote de jogo':'Export game pack','Jogar locais desta montagem':'Play locations from this setup',
    'Desafio':'Challenge','Desafio carregado':'Challenge loaded','PONTUAÇÃO TOTAL':'TOTAL SCORE',
    'Arraste para olhar · scroll para zoom':'Drag to look around · scroll to zoom','Carregando panorama…':'Loading panorama…',
    'Mapa':'Map','Latitude do palpite':'Guess latitude','Longitude do palpite':'Guess longitude',
    'Você também pode digitar latitude e longitude manualmente.':'You can also type latitude and longitude manually.',
    'Seu palpite':'Your guess','Rodada':'Round','Confirmar palpite':'Confirm guess',
    'Depois de confirmar, não será possível alterar o palpite desta rodada.':'Once confirmed, you can’t change your guess for this round.',
    'Pontuação':'Score','Próxima rodada':'Next round','Desafio concluído':'Challenge complete','Mandou bem!':'Nice job!',
    'Veja seu resultado final.':'See your final result.','Pontuação final':'Final score','Jogar novamente':'Play again','Tela inicial':'Home',
    'Ex.: Vila perto do spawn':'E.g.: Village near spawn','Ex.: 40.7128':'E.g.: 40.7128','Ex.: -74.0060':'E.g.: -74.0060',
    'Navegação principal':'Main navigation','Bússola da câmera':'Camera compass',
    'Aumentar zoom':'Zoom in','Diminuir zoom':'Zoom out','Mostrar o mundo inteiro':'Show the whole world',
    'Mapa-múndi com fronteiras de países':'World map with country borders',
    'Mapa offline · ruas detalhadas exigem internet':'Offline map · detailed streets need internet',
    'Esri · ruas, cidades e países':'Esri · streets, cities and countries','OpenStreetMap · ruas e nomes':'OpenStreetMap · streets and names',
    'Remover':'Remove','Jogador':'Player','GUESS ENVIADO':'GUESS SENT','Palpite confirmado':'Guess confirmed','Ver resultado final':'See final result',
    'Imagem de referência':'Reference image','Imagem carregada.':'Image loaded.',
    'Panorama 360° carregado. Arraste na direção que quer olhar.':'360° panorama loaded. Drag toward where you want to look.',
    'Seu navegador não habilitou o visualizador 360°. Exibindo uma das faces do cubo.':'Your browser didn’t enable the 360° viewer. Showing one face of the cube.',
    'Seu navegador não habilitou o visualizador 360°. Imagem carregada.':'Your browser didn’t enable the 360° viewer. Image loaded.',
    'Não foi possível exibir a imagem neste navegador.':'The image can’t be displayed in this browser.',
    'Mapa detalhado carregado.':'Detailed map loaded.',
    'Mapa básico offline ativo. Para ruas e nomes detalhados, ative Google Maps ou abra o HTML com internet.':'Basic offline map active. For detailed streets and names, enable Google Maps or open the HTML with internet.',
    'Qual é o seu nome?':'What is your name?','Lendo imagens…':'Reading images…',
    'Banco indisponível':'Bank unavailable','Não foi possível abrir o banco neste navegador.':'Couldn’t open the bank in this browser.',
    'Não foi possível acessar o banco local.':'Couldn’t access the local bank.',
    'Ainda não há localizações salvas. Adicione imagens e coordenadas acima.':'No saved locations yet. Add images and coordinates above.',
    'Excluir esta localização do banco?':'Delete this location from the bank?','Erro ao excluir localização.':'Error deleting location.',
    'Não foi possível iniciar uma partida aleatória.':'Couldn’t start a random game.','O banco ainda está vazio.':'The bank is still empty.',
    'Não foi possível exportar o banco.':'Couldn’t export the bank.','A distância máxima precisa ser maior que zero.':'The maximum distance must be greater than zero.',
    'Informe latitude entre -90 e 90 e longitude entre -180 e 180.':'Enter a latitude between -90 and 90 and a longitude between -180 and 180.',
    'Selecione exatamente seis imagens do panorama.':'Select exactly six panorama images.',
    'A imagem 360° deve ter proporção próxima de 2:1.':'The 360° image must have a ratio close to 2:1.',
    'Essa localização já estava no banco; não foi duplicada.':'This location was already in the bank; it wasn’t duplicated.',
    'Adicione pelo menos uma rodada antes de exportar ou jogar.':'Add at least one round before exporting or playing.',
    'Esse arquivo não parece ser um pacote BlockGuess de mapa-múndi válido. Crie/exporte novamente o desafio nesta versão.':'This file doesn’t look like a valid BlockGuess world-map pack. Create/export the challenge again in this version.',
    'O pacote tem uma distância máxima inválida.':'The pack has an invalid maximum distance.',
    'Não foi possível importar o pacote.':'Couldn’t import the pack.',
    'Catálogo não publicado.':'Catalog not published.','Ainda não há desafios publicados.':'No published challenges yet.',
    'O catálogo de desafios aparece quando este site estiver publicado. Também é possível importar um pacote JSON acima.':'The challenge catalog appears once this site is published. You can also import a JSON pack above.',
    'Nome de arquivo inválido no catálogo.':'Invalid file name in the catalog.','Não foi possível baixar este desafio.':'Couldn’t download this challenge.',
    'Erro ao abrir desafio publicado.':'Error opening published challenge.','Desafio Minecraft':'Minecraft Challenge',
    'Clique no mapa para soltar seu pin ou informe uma latitude e longitude válidas.':'Click the map to drop your pin or enter a valid latitude and longitude.',
    'Remover todas as rodadas?':'Remove all rounds?','Apagar os recordes salvos neste navegador?':'Delete the high scores saved in this browser?',
    'Selecione uma imagem.':'Select an image.','O arquivo precisa ser uma imagem.':'The file must be an image.',
    'Não foi possível ler a imagem.':'Couldn’t read the image.','Uma das imagens do panorama não pôde ser aberta.':'One of the panorama images couldn’t be opened.',
    'Este navegador não oferece IndexedDB. Abra o BlockGuess no Chrome ou Edge.':'This browser doesn’t support IndexedDB. Open BlockGuess in Chrome or Edge.',
    'Não foi possível abrir o banco de localizações.':'Couldn’t open the location bank.',
    'O banco está aberto em outra aba. Feche as outras abas do BlockGuess e tente novamente.':'The bank is open in another tab. Close other BlockGuess tabs and try again.',
    'Falha ao acessar o banco de localizações.':'Failed to access the location bank.',
    'Não foi possível salvar as imagens no banco.':'Couldn’t save the images to the bank.','O salvamento foi cancelado.':'Saving was cancelled.',
    'Não foi possível remover a localização.':'Couldn’t remove the location.','A remoção foi cancelada.':'Removal was cancelled.',
    'Não foi possível carregar a API do Google Maps. Verifique a conexão e a chave.':'Couldn’t load the Google Maps API. Check your connection and key.',
    'O Google Maps demorou demais para responder.':'Google Maps took too long to respond.',
    ' Usando o mapa alternativo.':' Using the fallback map.',
    'CANADÁ':'CANADA','ESTADOS UNIDOS':'UNITED STATES','MÉXICO':'MEXICO','BRASIL':'BRAZIL','EUROPA':'EUROPE','ÁFRICA':'AFRICA','RÚSSIA':'RUSSIA','ÍNDIA':'INDIA','AUSTRÁLIA':'AUSTRALIA',
    'ISLÂNDIA':'ICELAND','SUÉCIA':'SWEDEN','FINLÂNDIA':'FINLAND','NORUEGA':'NORWAY','ESPANHA':'SPAIN','FRANÇA':'FRANCE','ALEMANHA':'GERMANY','POLÔNIA':'POLAND','ITÁLIA':'ITALY','GRÉCIA':'GREECE','UCRÂNIA':'UKRAINE','TURQUIA':'TURKEY','ARGÉLIA':'ALGERIA','MARROCOS':'MOROCCO','EGITO':'EGYPT','NIGÉRIA':'NIGERIA','ETIÓPIA':'ETHIOPIA','R.D. CONGO':'DR CONGO','TANZÂNIA':'TANZANIA','ÁFRICA DO SUL':'SOUTH AFRICA','ARÁBIA SAUDITA':'SAUDI ARABIA','IRÃ':'IRAN','PAQUISTÃO':'PAKISTAN','CAZAQUISTÃO':'KAZAKHSTAN','MONGÓLIA':'MONGOLIA','JAPÃO':'JAPAN','COREIA DO SUL':'SOUTH KOREA','VIETNÃ':'VIETNAM','TAILÂNDIA':'THAILAND','INDONÉSIA':'INDONESIA','NOVA ZELÂNDIA':'NEW ZEALAND','AMÉRICA CENTRAL':'CENTRAL AMERICA','COLÔMBIA':'COLOMBIA',
    'Cidade do México':'Mexico City','Brasília':'Brasilia','Londres':'London','Berlim':'Berlin','Roma':'Rome','Madri':'Madrid','Lisboa':'Lisbon','Estocolmo':'Stockholm','Moscou':'Moscow','Cairo':'Cairo','Nairóbi':'Nairobi','Joanesburgo':'Johannesburg','Riad':'Riyadh','Nova Délhi':'New Delhi','Singapura':'Singapore','Pequim':'Beijing','Xangai':'Shanghai','Tóquio':'Tokyo','Seul':'Seoul','Jacarta':'Jakarta',
    'Entrar como admin':'Sign in as admin','Sair do admin':'Exit admin','Senha de admin':'Admin password','Entrar':'Enter','Jogar single player':'Play single player','Banco online':'Online bank','Enviando…':'Uploading…','Localização salva no banco online.':'Location saved to the online bank.','Clique no pin vermelho pra abrir no Google Maps':'Click the red pin to open it in Google Maps'
  }));
  const RULES = [
    [/O banco precisa ter pelo menos 5 localizações\. Atualmente há (\d+)\./g,'The bank needs at least 5 locations. There are currently $1.'],
    [/(\d+)\/(\d+) já chutaram/g,'$1/$2 guessed'],
    [/Você está na sala como /g,'You are in as '],
    [/Banco online: (\d+) localizações/g,'Online bank: $1 locations'],
    [/Enviando (\d+)\/(\d+)…/g,'Uploading $1/$2…'],
    [/Banco online atualizado: (\d+) novas, (\d+) já existiam\./g,'Online bank updated: $1 new, $2 already there.'],
    [/Localização salva no banco \((\d+) no total\)\./g,'Location saved to the bank ($1 total).'],
    [/Latitude\/longitude inválidas na rodada (\d+)\./g,'Invalid latitude/longitude in round $1.'],
    [/Imagens ausentes na rodada (\d+)\./g,'Missing images in round $1.'],
    [/A rodada (\d+) precisa de seis faces\./g,'Round $1 needs six faces.'],
    [/Formato de imagem desconhecido na rodada (\d+)\./g,'Unknown image format in round $1.'],
    [/(\d+) nova\(s\) localização\(ões\) adicionada\(s\) ao banco\./g,'$1 new location(s) added to the bank.'],
    [/Não foi possível copiar os locais para o banco: /g,'Couldn’t copy the locations to the bank: '],
    [/erro de armazenamento/g,'storage error'],
    [/Você concluiu 1 rodadas\./g,'You completed 1 round.'],
    [/Você concluiu (\d+) rodadas\./g,'You completed $1 rounds.'],
    [/, desafio concluído!/g,', challenge complete!'],
    [/Local selecionado: /g,'Selected location: '],
    [/Rodada (\d+) de (\d+)/g,'Round $1 of $2'],
    [/Rodada sem nome/g,'Unnamed round'],
    [/Rodada (\d+)/g,'Round $1'],
    [/Local sem nome/g,'Unnamed location'],
    [/\b1 localização salva/g,'1 location saved'],[/(\d+) localizações salvas/g,'$1 locations saved'],
    [/\b1 localização disponível/g,'1 location available'],[/(\d+) localizações disponíveis/g,'$1 locations available'],
    [/\b1 localização\b/g,'1 location'],[/(\d+) localizações/g,'$1 locations'],
    [/ · salvo neste navegador/g,' · saved in this browser'],
    [/ · temporário nesta aba/g,' · temporary in this tab'],
    [/ · modo temporário/g,' · temporary mode'],
    [/Partida aleatória · 5 locais/g,'Random game · 5 locations'],
    [/panorama cúbico/g,'cube panorama'],[/panorama 360°/g,'360° panorama'],[/imagem comum/g,'regular image'],
  ];
  function tr(str) {
    if (LANG !== 'en' || str == null) return str;
    const s = String(str), t = s.trim();
    if (!t) return s;
    if (EXACT.has(t)) return s.replace(t, EXACT.get(t));
    let out = s;
    for (const [re, rp] of RULES) out = out.replace(re, rp);
    return out;
  }
  const _alert = window.alert.bind(window), _confirm = window.confirm.bind(window);
  window.alert = (m) => _alert(tr(m));
  window.confirm = (m) => _confirm(tr(m));
  const I18N_ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  function i18nText(node) {
    const v = node.nodeValue;
    if (!v || !/[A-Za-zÀ-ú]/.test(v)) return;
    if (LANG === 'en') {
      if (node.__en === v) return;
      const t = tr(v);
      if (t !== v) { node.__pt = v; node.__en = t; node.nodeValue = t; }
    } else if (node.__pt !== undefined && node.__en === v) {
      node.nodeValue = node.__pt; delete node.__pt; delete node.__en;
    }
  }
  function i18nWalk(root) {
    if (!root) return;
    if (root.nodeType === 3) { i18nText(root); return; }
    if (root.nodeType !== 1 || root.tagName === 'SCRIPT' || root.tagName === 'STYLE') return;
    I18N_ATTRS.forEach(a => {
      if (!root.hasAttribute(a)) return;
      const cur = root.getAttribute(a);
      root.__ptAttr = root.__ptAttr || {};
      if (LANG === 'en') {
        const t = tr(cur);
        if (t !== cur) { root.__ptAttr[a] = cur; root.setAttribute(a, t); }
      } else if (root.__ptAttr[a] !== undefined) { root.setAttribute(a, root.__ptAttr[a]); delete root.__ptAttr[a]; }
    });
    root.childNodes.forEach(i18nWalk);
  }
  function setLanguage(next) {
    LANG = next === 'pt' ? 'pt' : 'en';
    try { localStorage.setItem('blockguess_lang', LANG); } catch (_) {}
    document.documentElement.lang = LANG === 'en' ? 'en' : 'pt-BR';
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === LANG));
    i18nWalk(document.body);
    document.body.querySelectorAll('select option').forEach(i18nWalk);
  }
  new MutationObserver(muts => {
    if (LANG !== 'en') return;
    muts.forEach(m => {
      if (m.type === 'characterData') i18nText(m.target);
      else m.addedNodes.forEach(i18nWalk);
    });
  }).observe(document.body, {childList:true, subtree:true, characterData:true});
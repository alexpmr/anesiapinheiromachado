/*
 * ============================================================
 *  DADOS DO SITE — edite este arquivo para adicionar conteúdo
 * ============================================================
 *
 *  FOTOS: coloque o arquivo de imagem na pasta  fotos/
 *  e adicione (ou edite) um item em GALERIA, por exemplo:
 *
 *    {
 *      src: "fotos/1922-caudron.jpg",
 *      titulo: "Anesia no Caudron G.3",
 *      ano: "1922",
 *      credito: "Acervo da família"
 *    },
 *
 *  Um item SEM "src" aparece como espaço reservado ("Foto em breve").
 *
 *  DOCUMENTOS: coloque o arquivo (PDF ou imagem) em  documentos/
 *  e preencha "arquivo" no item correspondente em DOCUMENTOS.
 *  Para mostrar uma miniatura, preencha também "miniatura".
 *
 *  CONDECORAÇÕES: adicione itens em CONDECORACOES (veja o comentário lá).
 */

var GALERIA = [
  {
    src: "fotos/anesia-super-260.jpg",
    titulo: "Na cabine do Navion Super 260, com as bandeiras dos países visitados",
    ano: "c. 1951",
    credito: "Acervo da família"
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/9/9b/An%C3%A9sia_Pinheiro_Machado_%281922%29.jpg",
    titulo: "Diante do Caudron G.3 do voo São Paulo–Rio",
    ano: "1922",
    credito: "Domínio público · Wikimedia Commons"
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Foto_da_For%C3%A7a_Publica_do_Estado_de_S%C3%A3o_Paulo_com_An%C3%A9is_Pinheiro_Machado.jpg",
    titulo: "Com o aviador Reynaldo Gonçalves, da Força Pública de São Paulo",
    ano: "1922",
    credito: "Revista A Cigarra · Arquivo Público do Estado de São Paulo · CC BY-SA 4.0"
  },
  {
    src: "https://www.smithsonianeducation.org/scitech/impacto/images/aviation/avimage07a_large.jpg",
    titulo: "Diante do Caudron G.3 “Bandeirante”",
    ano: "1922",
    credito: "Smithsonian Education · Impacto"
  },
  {
    src: "https://brasilianafotografica.bn.gov.br/brasiliana/bitstream/handle/20.500.12156.1/13073/Anesia%20Pinheiro%20Machado%20-%20XIII%20-%20cx%2014.jpg.jpg?sequence=9&isAllowed=y",
    titulo: "De óculos de voo, diante da hélice de um biplano",
    ano: "anos 1920",
    credito: "Museu Aeroespacial (MUSAL) · Brasiliana Fotográfica"
  },
  {
    src: "https://brasilianafotografica.bn.gov.br/brasiliana/bitstream/handle/20.500.12156.1/13073/Anesia%20Pinheiro%20Machado%20-%20XII%20-%20cx%2014.jpg.jpg?sequence=8&isAllowed=y",
    titulo: "Em traje de montaria, com um cavalo",
    ano: "anos 1920",
    credito: "Museu Aeroespacial (MUSAL) · Brasiliana Fotográfica"
  },
  {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/La_aviadora_An%C3%A9sia_Pinheiro_Machado.jpg/960px-La_aviadora_An%C3%A9sia_Pinheiro_Machado.jpg",
    titulo: "Anesia nos Estados Unidos",
    ano: "c. 1948",
    credito: "Smithsonian Institution Archives · sem restrições conhecidas"
  },
  {
    src: "fotos/anesia-dionne-colorida.jpg",
    titulo: "Com Donald Dionne, instrutor-chefe da Pan American, em cores",
    ano: "1943",
    credito: "Smithsonian Institution Archives (data do arquivo: c. 1948) · colorização de Benjamin Thomas"
  },
  {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Left_to_right-_Anesia_Pinheiro_Machado_%281904-1999%29_and_Donald_Dionne_%288492316156%29.jpg/960px-Left_to_right-_Anesia_Pinheiro_Machado_%281904-1999%29_and_Donald_Dionne_%288492316156%29.jpg",
    titulo: "Com Donald Dionne, instrutor-chefe da Pan American",
    ano: "1943",
    credito: "Smithsonian Institution Archives (data do arquivo: c. 1948) · sem restrições conhecidas"
  },
  {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Left_to_right-_Anesia_Pinheiro_Machado_%281902-1999%29_and_Pilot_Dean_E._Robinson_%288492315930%29.jpg/960px-Left_to_right-_Anesia_Pinheiro_Machado_%281902-1999%29_and_Pilot_Dean_E._Robinson_%288492315930%29.jpg",
    titulo: "Com o piloto Dean E. Robinson, da Pan American",
    ano: "c. 1948",
    credito: "Smithsonian Institution Archives · sem restrições conhecidas"
  },
  {
    src: "https://www.smithsonianeducation.org/scitech/impacto/images/aviation/avimage08_large.jpg",
    titulo: "Na cabine aberta, de óculos de voo",
    ano: "anos 1940",
    credito: "Smithsonian Education · Impacto"
  },
  {
    src: "https://brasilianafotografica.bn.gov.br/brasiliana/bitstream/handle/20.500.12156.1/13073/Sem%20Identifica%c3%a7%c3%a3o%20-%20XIV%20-%20cx%2014.jpg.jpg?sequence=10&isAllowed=y",
    titulo: "De macacão de voo, junto a um biplano",
    ano: "",
    credito: "Museu Aeroespacial (MUSAL) · Brasiliana Fotográfica"
  },
  { titulo: "Infância em Itapetininga", ano: "c. 1910" },
  { titulo: "O brevê nº 77", ano: "1922" },
  { titulo: "Chegada ao Campo dos Afonsos", ano: "1922" },
  { titulo: "Nos filmes mudos", ano: "1924–1925" },
  { titulo: "Semana da Asa", ano: "1940" },
  { titulo: "Voo pelas Américas", ano: "1951" },
  { titulo: "Decana Mundial, Istambul", ano: "1954" },
  { titulo: "O Bandeirante “Anesia Pinheiro Machado”, Austrália", ano: "1978" },
  { titulo: "Com a família", ano: "" }
];

var DOCUMENTOS = [
  {
    titulo: "Recorte do jornal A Noite",
    descricao: "Matéria de 15 de maio de 1940 sobre a exibição acrobática de Anesia para Elizabeth L. McQueen.",
    ano: "1940",
    tipo: "Recorte de jornal",
    arquivo: "https://upload.wikimedia.org/wikipedia/commons/f/fc/An%C3%A9sia_Pinheiro_Machado_-_recorte_do_jornal_A_NOITE.jpg",
    miniatura: "https://upload.wikimedia.org/wikipedia/commons/f/fc/An%C3%A9sia_Pinheiro_Machado_-_recorte_do_jornal_A_NOITE.jpg",
    credito: "Biblioteca Nacional Digital · CC BY-SA 4.0"
  },
  {
    titulo: "“Flying High: Her Specialty”",
    descricao: "Reportagem do Evening Star (Washington), 3 de outubro de 1961, reproduzida pelo Smithsonian.",
    ano: "1961",
    tipo: "Reportagem",
    arquivo: "https://www.smithsonianeducation.org/scitech/impacto/graphic/aviation/anesia.html"
  },
  { titulo: "Brevê nº 77 do Aeroclube do Brasil", descricao: "Licença FAI de piloto-aviador.", ano: "1922", tipo: "Brevê" },
  { titulo: "Carta de Santos Dumont", descricao: "Felicitações pelo voo São Paulo–Rio de Janeiro.", ano: "1922", tipo: "Carta" },
  { titulo: "Licença de piloto comercial (EUA)", descricao: "Com habilitações de instrutora e voo por instrumentos.", ano: "1943", tipo: "Licença" },
  { titulo: "Diploma de Decana Mundial", descricao: "Federação Aeronáutica Internacional, Istambul.", ano: "1954", tipo: "Diploma" },
  { titulo: "Prêmio Edward Warner", descricao: "Organização da Aviação Civil Internacional (OACI).", ano: "1989", tipo: "Diploma" }
];

/*  CONDECORAÇÕES: "grupo" separa as seções; "imagem" (opcional) é a foto da medalha em fotos/.
 *  Fonte principal: currículo do site original da família (1998). */
var CONDECORACOES = [
  { grupo: "Títulos e prêmios internacionais", nome: "Decana Mundial da Aviação Feminina", ano: "1954", orgao: "Federação Aeronáutica Internacional (FAI)", descricao: "Proclamada na Conferência de Istambul, após três anos de pesquisa, por ter o brevê mais antigo do mundo ainda em atividade de voo." },
  { grupo: "Títulos e prêmios internacionais", nome: "Diploma Paul Tissandier", ano: "1954", orgao: "FAI · Paris, 21 de setembro", descricao: "“Doyenne des aviatrices du monde, pratiquant encore comme pilote.”" },
  { grupo: "Títulos e prêmios internacionais", nome: "Tiny Broadwick Award", ano: "1966", orgao: "OX 5 Club of America", descricao: "Organização internacional de antigos pilotos." },
  { grupo: "Títulos e prêmios internacionais", nome: "Medalha Amelia Earhart", ano: "1967", orgao: "The Ninety-Nines", descricao: "Organização internacional de aviadoras." },
  { grupo: "Títulos e prêmios internacionais", nome: "Woman of the Year", ano: "", orgao: "Silver Wings Fraternity", descricao: "Diploma da fraternidade de pilotos licenciados há mais de 25 anos." },
  { grupo: "Títulos e prêmios internacionais", nome: "Citações da USAF e da Air Force Association", ano: "1972", orgao: "Estados Unidos", descricao: "Citações da Força Aérea dos Estados Unidos e da Associação da Força Aérea, em março de 1972." },
  { grupo: "Títulos e prêmios internacionais", nome: "Prêmio Edward Warner", ano: "1989", orgao: "Organização da Aviação Civil Internacional (OACI)", descricao: "A mais alta distinção da aviação civil internacional." },
  { grupo: "Títulos e prêmios internacionais", nome: "Doutora Honoris Causa", ano: "", orgao: "Universidade de Morón, Argentina", descricao: "Em Direito Aeronáutico e Espacial." },

  { grupo: "Condecorações militares brasileiras", nome: "Medalha do Atlântico Sul", ano: "1950", orgao: "Ministério da Aeronáutica" },
  { grupo: "Condecorações militares brasileiras", nome: "Medalha de Guerra", ano: "1951", orgao: "Ministério da Guerra" },
  { grupo: "Condecorações militares brasileiras", nome: "Ordem do Mérito Aeronáutico", ano: "1956", orgao: "Ministério da Aeronáutica", descricao: "Oficial em 1956, Comendador em 1967 e Grande Oficial em 6 de abril de 1972." },
  { grupo: "Condecorações militares brasileiras", nome: "Mérito Naval", ano: "1956", orgao: "Ministério da Marinha", descricao: "Grau de Oficial, dezembro de 1956." },
  { grupo: "Condecorações militares brasileiras", nome: "Mérito Santos-Dumont", ano: "1957", orgao: "Ministério da Aeronáutica", descricao: "Medalha de prata." },
  { grupo: "Condecorações militares brasileiras", nome: "Medalha do Pacificador", ano: "1960", orgao: "Ministério da Guerra" },
  { grupo: "Condecorações militares brasileiras", nome: "Medalha Almirante Tamandaré", ano: "1962", orgao: "Ministério da Marinha" },
  { grupo: "Condecorações militares brasileiras", nome: "Ordem do Mérito Militar", ano: "1963", orgao: "Ministério da Guerra", descricao: "Cavaleiro em 1963, Oficial em agosto de 1974." },
  { grupo: "Condecorações militares brasileiras", nome: "Mérito das Forças Armadas", ano: "1987", orgao: "EMFA", descricao: "Cavaleiro em junho de 1987, Oficial em junho de 1988." },
  { grupo: "Condecorações militares brasileiras", nome: "Distinção do Mérito Judiciário Militar", ano: "", orgao: "Justiça Militar" },
  { grupo: "Condecorações militares brasileiras", nome: "Medalha PM de Brasília", ano: "", orgao: "Polícia Militar do Distrito Federal" },

  { grupo: "Condecorações militares estrangeiras", nome: "Medalha da Aeronáutica", ano: "1952", orgao: "França", descricao: "Setembro de 1952." },
  { grupo: "Condecorações militares estrangeiras", nome: "Cruz Peruana al Mérito Aeronáutico", ano: "1956", orgao: "Força Aérea do Peru", descricao: "Grau de Oficial, setembro de 1956." },
  { grupo: "Condecorações militares estrangeiras", nome: "Medalha do Ministério da Defesa", ano: "", orgao: "Paraguai" },
  { grupo: "Condecorações militares estrangeiras", nome: "Cruz de Aviação", ano: "1976", orgao: "Força Aérea da Venezuela", descricao: "10 de dezembro de 1976, como hóspede oficial da Semana da Aviação venezuelana." },

  { grupo: "Condecorações civis brasileiras", nome: "Ordem Nacional do Mérito", ano: "1959", orgao: "Governo Federal", descricao: "Grau de Cavaleiro, 7 de setembro de 1959." },
  { grupo: "Condecorações civis brasileiras", nome: "Medalha da Constituição", ano: "1965", orgao: "Assembleia Legislativa de São Paulo", descricao: "9 de julho de 1965." },
  { grupo: "Condecorações civis brasileiras", nome: "Medalha Valor Cívico", ano: "1965", orgao: "Governo do Estado de São Paulo", descricao: "17 de novembro de 1965." },
  { grupo: "Condecorações civis brasileiras", nome: "Medalha Santos Dumont", ano: "1967", orgao: "Governo de Minas Gerais", descricao: "22 de outubro de 1967." },
  { grupo: "Condecorações civis brasileiras", nome: "Ordem do Mérito Rio Branco", ano: "1970", orgao: "Ministério das Relações Exteriores", descricao: "Grau de Comendador, 20 de abril de 1970." },
  { grupo: "Condecorações civis brasileiras", nome: "Medalha de Brasília", ano: "1992", orgao: "Governo do Distrito Federal", descricao: "21 de abril de 1992." },
  { grupo: "Condecorações civis brasileiras", nome: "Medalhas Caetano de Faria, Marechal Hermes e Souza Aguiar", ano: "", orgao: "Ministério da Justiça" },
  { grupo: "Condecorações civis brasileiras", nome: "Medalha Imperatriz Leopoldina", ano: "", orgao: "Instituto Histórico e Geográfico de São Paulo" },
  { grupo: "Condecorações civis brasileiras", nome: "Medalhas Marechal Rondon e Couto de Magalhães", ano: "", orgao: "Sociedade Geográfica Brasileira" },
  { grupo: "Condecorações civis brasileiras", nome: "Medalhas José Bonifácio", ano: "", orgao: "Sociedade de Heráldica e Medalhística de São Paulo", descricao: "Medalha Cultural e Cívica e Medalha do Centenário do Patriarca." },
  { grupo: "Condecorações civis brasileiras", nome: "Medalha M.M.D.C.", ano: "", orgao: "Movimento Constitucionalista de São Paulo" },
  { grupo: "Condecorações civis brasileiras", nome: "Réplica da medalha de São Bento", ano: "1922", orgao: "Presente de Alberto Santos Dumont", descricao: "Seu amuleto pela vida toda." },
  { grupo: "Condecorações civis brasileiras", nome: "Prêmio da Prefeitura do Rio de Janeiro", ano: "1922", orgao: "Pelo voo do Centenário" },

  { grupo: "Condecorações civis estrangeiras", nome: "Orden al Mérito Bernardo O’Higgins", ano: "1951", orgao: "Chile", descricao: "Grau de Oficial, abril de 1951." },
  { grupo: "Condecorações civis estrangeiras", nome: "Orden Nacional del Mérito", ano: "1958", orgao: "Paraguai", descricao: "Grau de Oficial." },
  { grupo: "Condecorações civis estrangeiras", nome: "Grande Colar da Ordem Pioneira da Rosa dos Ventos", ano: "1967", orgao: "International Committee of Aerospace Activities · Alemanha", descricao: "14 de setembro de 1967." },

  { grupo: "Cidadanias honorárias", nome: "Cidadã Carioca", ano: "1957", orgao: "Câmara do Distrito Federal", descricao: "Decreto nº 13.591, de 20 de agosto de 1957." },
  { grupo: "Cidadanias honorárias", nome: "Cidadã Paulistana", ano: "1958", orgao: "Câmara Municipal de São Paulo", descricao: "Resolução nº 13, de 1958." },
  { grupo: "Cidadanias honorárias", nome: "Keokuk (Iowa) e Sallisaw (Oklahoma)", ano: "1969", orgao: "Estados Unidos", descricao: "21 e 26 de julho de 1969." },
  { grupo: "Cidadanias honorárias", nome: "Estado do Missouri", ano: "1970", orgao: "Estados Unidos", descricao: "6 de agosto de 1970." },
  { grupo: "Cidadanias honorárias", nome: "Baton Rouge (Louisiana)", ano: "1971", orgao: "Estados Unidos", descricao: "10 de julho de 1971." },
  { grupo: "Cidadanias honorárias", nome: "Atchison (Kansas)", ano: "1978", orgao: "Estados Unidos", descricao: "“Distinguished Honorary Citizen”, na cidade natal de Amelia Earhart." },

  { grupo: "Brevês e licenças de piloto", nome: "Brevê internacional nº 77", ano: "1922", orgao: "FAI · Aeroclube do Brasil", descricao: "9 de abril de 1922." },
  { grupo: "Brevês e licenças de piloto", nome: "Piloto privado nº 271 e comercial nº 146", ano: "1940", orgao: "DAC", descricao: "1º de julho e 15 de agosto de 1940." },
  { grupo: "Brevês e licenças de piloto", nome: "Piloto instrutor", ano: "1942", orgao: "Aeroclube do Brasil (nº 76) e DAC (nº 60)", descricao: "26 de setembro e 20 de outubro de 1942." },
  { grupo: "Brevês e licenças de piloto", nome: "Licenças americanas", ano: "1943", orgao: "CAA · Estados Unidos", descricao: "Licença nº 361.625 (3 de julho de 1943): piloto comercial, instrutora de voo, voo por instrumentos e Link Trainer." },
  { grupo: "Brevês e licenças de piloto", nome: "Piloto civil no México e na Costa Rica", ano: "1944", orgao: "México nº 725 (1944) · Costa Rica nº 177 (1951)" },
  { grupo: "Brevês e licenças de piloto", nome: "Piloto honorária, aviação civil", ano: "", orgao: "Argentina (1951), Uruguai (1956), Paraguai (1957), Aero Club Argentino" },
  { grupo: "Brevês e licenças de piloto", nome: "Piloto militar honorária", ano: "", orgao: "Nicarágua, Chile (1951), China, FAB (1956), Itália (1983)", descricao: "E Piloto de Guerra honorária da Força Aérea do Chile, 12 de dezembro de 1985." }
];

var LINHA_DO_TEMPO = [
  { ano: "1902", texto: "Nasce em 5 de junho em Itapetininga (SP), filha de Gustavo Gomes Pinheiro Machado e Aurélia de Vasconcelos Pinheiro Machado." },
  { ano: "1921", data: "dez", texto: "Começa a estudar aviação em São Paulo, com o instrutor Fritz Roesler." },
  { ano: "1922", data: "17 mar", texto: "Primeiro voo solo, num biplano Caudron G.3." },
  { ano: "1922", data: "9 abr", texto: "Recebe o brevê internacional nº 77 do Aeroclube do Brasil (FAI)." },
  { ano: "1922", data: "23 abr", texto: "Primeira aviadora a levar passageiro no Brasil." },
  { ano: "1922", data: "18 mai", texto: "Recorde feminino de altitude: 4.124 metros." },
  { ano: "1922", data: "set", texto: "Voo do Centenário da Independência, São Paulo–Rio de Janeiro, em quatro dias, num Caudron G.3 de motor Gnome-Rhône de 120 hp. Recebe carta e medalha de Santos Dumont." },
  { ano: "1924", data: "jul", texto: "Participa da Revolução de 1924 ao lado de Joaquim e Juarez Távora e Índio do Brasil; é presa e proibida de voar. Atua no filme mudo Hei de Vencer." },
  { ano: "1925", texto: "Interpreta a aviadora Laura na comédia Quando Elas Querem." },
  { ano: "1927", texto: "Primeira repórter aeronáutica do Brasil, com seção no suplemento dominical de O Paiz (até 1928)." },
  { ano: "1931", texto: "Torna-se representante no Brasil da Women’s International Association of Aeronautics. Entra para o serviço público." },
  { ano: "1939", texto: "Volta a voar, indo a Porto Seguro receber Gago Coutinho." },
  { ano: "1940", texto: "Licenças de piloto privado nº 271 e comercial nº 146; disputa as primeiras provas femininas da Semana da Asa." },
  { ano: "1942", texto: "Licença de piloto instrutor; visita oficial ao Paraguai como sócia fundadora da Inter-American Escadrille." },
  { ano: "1943", texto: "Curso da CAA em Houston e da Pan American em Nova York; licenças americanas de piloto comercial, instrutora e voo por instrumentos." },
  { ano: "1944", texto: "Instrutora de Link Trainer da Panair do Brasil (até 1948) e do CPOR da Aeronáutica no Galeão (até 1947)." },
  { ano: "1951", data: "fev", texto: "Voo de Nova York ao Rio, mais de 17.000 km, levando mensagens da OEA; cruza os Andes pelo Paso del Aconcagua." },
  { ano: "1952", texto: "Participa da Revoada da Amizade à Argentina." },
  { ano: "1954", data: "set", texto: "Proclamada Decana Mundial da Aviação Feminina pela FAI, em Istambul; Diploma Paul Tissandier." },
  { ano: "1956", texto: "Voo internacional pelo cinquentenário do 14-Bis, com conferências sobre Santos Dumont; réplicas doadas ao Smithsonian." },
  { ano: "1957", texto: "Recebe o título de Cidadã Carioca." },
  { ano: "1959", texto: "Assume o comando do Corpo Feminino da Patrulha Aérea Civil." },
  { ano: "1961", texto: "Delegada da Sociedade Interplanetária Brasileira no congresso da Federação Astronáutica Internacional, em Washington." },
  { ano: "1962", texto: "Integra a missão que entrega ao Aero Clube do Porto, em Portugal, um avião brasileiro." },
  { ano: "1967", texto: "Medalha Amelia Earhart, das Ninety-Nines, e Grande Colar da Ordem Pioneira da Rosa dos Ventos." },
  { ano: "1970", texto: "Cidadã honorária do Missouri e Comendadora da Ordem do Mérito Rio Branco." },
  { ano: "1972", texto: "Grande Oficial da Ordem do Mérito Aeronáutico; citações da USAF e da Air Force Association." },
  { ano: "1973", texto: "Centenário de Santos Dumont: entrega ao presidente da França a réplica do escrínio com o coração do inventor; cratera lunar recebe o nome dele." },
  { ano: "1975", texto: "Convidada de honra da abertura do Ano Internacional da Mulher, em Washington." },
  { ano: "1976", texto: "Planta a “Árvore do Brasil” na Floresta Internacional da Amizade, em Atchison (Kansas); recebe a Cruz de Aviação da Venezuela." },
  { ano: "1978", texto: "Na Austrália, é madrinha do primeiro Bandeirante do país, batizado com o seu nome." },
  { ano: "1980", texto: "Leva a memorabilia de Santos Dumont a museus de San Diego e Tóquio." },
  { ano: "1989", texto: "Recebe o Prêmio Edward Warner da OACI." },
  { ano: "1992", texto: "Medalha de Brasília; publicada a biografia Anesia, de Augusto de Lima Neto." },
  { ano: "1997", texto: "Homenageada pelo 30º Festival de Brasília do Cinema Brasileiro." },
  { ano: "1998", texto: "Alex Pinheiro Machado Rodrigues lança o primeiro site dedicado a ela." },
  { ano: "1999", data: "10 mai", texto: "Morre no Rio de Janeiro. Suas cinzas estão no Museu de Cabangu, em Santos Dumont (MG)." },
  { ano: "2000", texto: "Criado o troféu Anesia Pinheiro Machado de Segurança de Voo." },
  { ano: "2001", texto: "Lançamento do documentário Anesia, um Voo no Tempo, de Ludmila Ferolla." }
];

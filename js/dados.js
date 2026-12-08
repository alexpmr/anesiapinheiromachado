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
 *      titulo: "Anésia no Caudron G.3",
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
 *  CONDECORAÇÕES: adicione itens em CONDECORACOES. "imagem" é
 *  opcional (foto da medalha, na pasta fotos/).
 */

var GALERIA = [
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/9/9b/An%C3%A9sia_Pinheiro_Machado_%281922%29.jpg",
    titulo: "Diante do Caudron G.3 do voo São Paulo–Rio",
    ano: "1922",
    credito: "Domínio público · Wikimedia Commons"
  },
  {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/La_aviadora_An%C3%A9sia_Pinheiro_Machado.jpg/960px-La_aviadora_An%C3%A9sia_Pinheiro_Machado.jpg",
    titulo: "Anésia nos Estados Unidos",
    ano: "c. 1948",
    credito: "Smithsonian Institution Archives · sem restrições conhecidas"
  },
  {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Left_to_right-_Anesia_Pinheiro_Machado_%281904-1999%29_and_Donald_Dionne_%288492316156%29.jpg/960px-Left_to_right-_Anesia_Pinheiro_Machado_%281904-1999%29_and_Donald_Dionne_%288492316156%29.jpg",
    titulo: "Com Donald Dionne, instrutor-chefe da Pan American",
    ano: "c. 1948",
    credito: "Smithsonian Institution Archives · sem restrições conhecidas"
  },
  {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Left_to_right-_Anesia_Pinheiro_Machado_%281902-1999%29_and_Pilot_Dean_E._Robinson_%288492315930%29.jpg/960px-Left_to_right-_Anesia_Pinheiro_Machado_%281902-1999%29_and_Pilot_Dean_E._Robinson_%288492315930%29.jpg",
    titulo: "Com o piloto Dean E. Robinson, da Pan American",
    ano: "c. 1948",
    credito: "Smithsonian Institution Archives · sem restrições conhecidas"
  },
  { titulo: "Infância em Itapetininga", ano: "c. 1910" },
  { titulo: "O brevê nº 77", ano: "1922" },
  { titulo: "Chegada ao Campo dos Afonsos", ano: "1922" },
  { titulo: "Nos filmes mudos", ano: "1924–1925" },
  { titulo: "Semana da Asa", ano: "1940" },
  { titulo: "Voo pelas Américas", ano: "1951" },
  { titulo: "Decana Mundial, Istambul", ano: "1954" },
  { titulo: "Com a família", ano: "" }
];

var DOCUMENTOS = [
  {
    titulo: "Recorte do jornal A Noite",
    descricao: "Matéria de 15 de maio de 1940 sobre a exibição acrobática de Anésia para Elizabeth L. McQueen.",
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

var CONDECORACOES = [
  {
    nome: "Medalha de São Bento (réplica de ouro)",
    ano: "1922",
    orgao: "Presente de Alberto Santos Dumont",
    descricao: "Réplica da medalha que Santos Dumont recebera da Princesa Isabel. Anésia a chamava de seu amuleto e a levou consigo por toda a vida."
  },
  {
    nome: "Prêmio do Conselho Municipal do Rio de Janeiro",
    ano: "1922",
    orgao: "Conselho Municipal do Distrito Federal",
    descricao: "Homenagem pelo voo do Centenário, com sessão solene no Theatro São Pedro."
  },
  {
    nome: "Decana Mundial da Aviação Feminina",
    ano: "1954",
    orgao: "Federação Aeronáutica Internacional (FAI)",
    descricao: "Título proclamado na conferência da FAI em Istambul, Turquia."
  },
  {
    nome: "Diploma Paul Tissandier",
    ano: "1954",
    orgao: "Federação Aeronáutica Internacional (FAI)",
    descricao: "Concedido a quem contribui de forma notável para a aviação."
  },
  {
    nome: "Cidadã honorária do Missouri",
    ano: "1970",
    orgao: "Governador Warren Hearnes, EUA",
    descricao: "Título concedido pelo estado americano do Missouri."
  },
  {
    nome: "Prêmio Edward Warner",
    ano: "1989",
    orgao: "Organização da Aviação Civil Internacional (OACI)",
    descricao: "A mais alta distinção da aviação civil internacional."
  },
  {
    nome: "Piloto honorária",
    ano: "",
    orgao: "Força Aérea Brasileira e nações sul-americanas",
    descricao: "Título de piloto honorária da aviação militar e civil de vários países da América do Sul."
  },
  {
    nome: "Cidadã honorária do Rio de Janeiro e de São Paulo",
    ano: "",
    orgao: "Câmaras municipais",
    descricao: "Títulos de cidadania honorária das duas cidades."
  },
  {
    nome: "Condecorações militares e civis",
    ano: "",
    orgao: "Brasil e outros países",
    descricao: "Só o Brasil concedeu-lhe seis condecorações militares e seis civis. Detalhes e fotos das medalhas serão adicionados a partir do acervo da família."
  }
];

var LINHA_DO_TEMPO = [
  { ano: "1904", texto: "Nasce em 5 de junho em Santo Antônio da Boa Vista, atual Itaí (SP). Cresce em Itapetininga." },
  { ano: "1921", texto: "Aos 17 anos muda-se para São Paulo para aprender a voar com o instrutor Fritz Roesler." },
  { ano: "1922", data: "17 mar", texto: "Primeiro voo solo, num biplano Caudron G.3." },
  { ano: "1922", data: "9 abr", texto: "Recebe o brevê nº 77 do Aeroclube do Brasil (FAI), a segunda mulher brevetada do país." },
  { ano: "1922", data: "23 abr", texto: "Primeira brasileira a voar levando passageiro." },
  { ano: "1922", data: "18 mai", texto: "Recorde feminino de altitude: 4.124 metros." },
  { ano: "1922", data: "5 set", texto: "Voo do Centenário da Independência, São Paulo–Rio de Janeiro, em quatro dias. Recebe a medalha de Santos Dumont." },
  { ano: "1924", texto: "Participa da Revolta Paulista lançando panfletos sobre as tropas legalistas; é detida e proibida de voar. Atua no filme mudo Hei de Vencer." },
  { ano: "1925", texto: "Interpreta a aviadora Laura na comédia Quando Elas Querem." },
  { ano: "1927", texto: "Coluna sobre aviação no jornal O Paiz (até 1928)." },
  { ano: "1940", texto: "Licenças de piloto privado e comercial; disputa as primeiras provas femininas da Semana da Asa." },
  { ano: "1942", texto: "Licença de piloto instrutor pelo Aeroclube do Brasil." },
  { ano: "1943", texto: "Curso da CAA em Houston e da Pan American em Nova York; licença americana de piloto comercial e instrutora de voo por instrumentos." },
  { ano: "1951", texto: "Voo de Nova York ao Rio de Janeiro, mais de 17.000 km, e travessia dos Andes de Santiago a Mendoza." },
  { ano: "1954", texto: "Proclamada Decana Mundial da Aviação Feminina pela FAI, em Istambul." },
  { ano: "1956", texto: "Cinquentenário do 14-Bis: leva réplicas das aeronaves de Santos Dumont ao Smithsonian." },
  { ano: "1959", texto: "Assume o comando do Corpo Feminino da Patrulha Aérea Civil." },
  { ano: "1961", texto: "Delegada do Brasil no 12º congresso da Federação Astronáutica Internacional, em Washington." },
  { ano: "1970", texto: "Recebe o título de cidadã honorária do Missouri." },
  { ano: "1989", texto: "Recebe o Prêmio Edward Warner da OACI." },
  { ano: "1997", texto: "Homenageada pelo 30º Festival de Brasília do Cinema Brasileiro." },
  { ano: "1999", texto: "Morre no Rio de Janeiro, aos 94 anos. Suas cinzas estão no Museu de Cabangu, em Santos Dumont (MG)." },
  { ano: "2000", texto: "Criado o troféu Anésia Pinheiro Machado de Segurança de Voo." },
  { ano: "2001", texto: "Lançamento do documentário Anésia, um Voo no Tempo, de Ludmila Ferolla." }
];

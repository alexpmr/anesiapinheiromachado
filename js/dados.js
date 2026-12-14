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
  { src: "fotos/restauradas/familia-infancia.jpg", original: "fotos/familia-infancia.jpg", titulo: "Infância em Itapetininga", ano: "c. 1910", credito: "Acervo da família" },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/9/9b/An%C3%A9sia_Pinheiro_Machado_%281922%29.jpg",
    titulo: "Diante do Caudron G.3 do voo São Paulo–Rio",
    ano: "1922",
    credito: "Domínio público · Wikimedia Commons"
  },
  { src: "fotos/restauradas/familia-caudron-g3.jpg", original: "fotos/familia-caudron-g3.jpg", titulo: "O biplano Caudron G.3", ano: "1922", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-flores-caudron-1922.jpg", original: "fotos/familia-flores-caudron-1922.jpg", titulo: "Com flores, diante do Caudron, entre autoridades", ano: "1922", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-multidao.jpg", original: "fotos/familia-multidao.jpg", titulo: "Festejada pela multidão depois de um voo", ano: "anos 1920", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-recepcao-1.jpg", original: "fotos/familia-recepcao-1.jpg", titulo: "Recepção em sua homenagem", ano: "anos 1920", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-recepcao-2.jpg", original: "fotos/familia-recepcao-2.jpg", titulo: "Entre amigos e admiradores", ano: "anos 1920", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-tres-cavalheiros.jpg", original: "fotos/familia-tres-cavalheiros.jpg", titulo: "Com seu querido amigo, Santos Dumont", ano: "anos 1920", credito: "Acervo da família" },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Foto_da_For%C3%A7a_Publica_do_Estado_de_S%C3%A3o_Paulo_com_An%C3%A9is_Pinheiro_Machado.jpg",
    titulo: "Com o aviador Reynaldo Gonçalves, da Força Pública de São Paulo",
    ano: "1922",
    credito: "Revista A Cigarra · Arquivo Público do Estado de São Paulo · CC BY-SA 4.0"
  },
  { src: "fotos/restauradas/familia-cabine-anos-1920.jpg", original: "fotos/familia-cabine-anos-1920.jpg", titulo: "Na cabine, de capacete e óculos de voo", ano: "anos 1920", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-biplano-a-pm.jpg", original: "fotos/familia-biplano-a-pm.jpg", titulo: "No biplano de prefixo A-PM", ano: "anos 1920", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-retrato-oculos.jpg", original: "fotos/familia-retrato-oculos.jpg", titulo: "Retrato de gola alta, com os óculos de voo", ano: "anos 1920", credito: "Acervo da família" },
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
  { src: "fotos/restauradas/familia-cavaleiros-biplano.jpg", original: "fotos/familia-cavaleiros-biplano.jpg", titulo: "A cavalo, com outro cavaleiro, diante de um biplano", ano: "anos 1920", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-asa-biplano.jpg", original: "fotos/familia-asa-biplano.jpg", titulo: "Na asa de um biplano, de jaqueta de couro", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-retrato-jaqueta.jpg", original: "fotos/familia-retrato-jaqueta.jpg", titulo: "Retrato de jaqueta de couro", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-monoplano-hangar.jpg", original: "fotos/familia-monoplano-hangar.jpg", titulo: "Monoplano diante de um hangar", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-voo-de-dorso.jpg", original: "fotos/familia-voo-de-dorso.jpg", titulo: "Acrobacia: voo de dorso sobre o litoral", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-curva-acrobatica.jpg", original: "fotos/familia-curva-acrobatica.jpg", titulo: "Acrobacia: curva fechada sobre o litoral", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-instrutora-painel.jpg", original: "fotos/familia-instrutora-painel.jpg", titulo: "Como instrutora, diante de um painel de instrumentos", ano: "anos 1940", credito: "Acervo da família" },
  { src: "fotos/familia-retrato-3x4.jpg", titulo: "Retrato 3×4, o mesmo da licença mexicana", ano: "1944", credito: "Acervo da família" },
  {
    src: "fotos/anesia-dionne-colorida.jpg",
    titulo: "Com Donald Dionne, instrutor-chefe da Pan American, em cores",
    ano: "1943",
    credito: "Smithsonian Institution Archives (data do arquivo: c. 1948) · colorização de Benjamin Thomas"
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
  { src: "fotos/restauradas/familia-navion-pt-agh.jpg", original: "fotos/familia-navion-pt-agh.jpg", titulo: "O Navion Super 260 PT-AGH, do voo pelas Américas", ano: "1951", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-cabine-oculos-escuros.jpg", original: "fotos/familia-cabine-oculos-escuros.jpg", titulo: "Na cabine, de óculos escuros", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-cerimonia-gala.jpg", original: "fotos/familia-cerimonia-gala.jpg", titulo: "Em cerimônia de gala com o presidente Juscelino Kubitschek", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-cumprimentos.jpg", original: "fotos/familia-cumprimentos.jpg", titulo: "Cumprimentando autoridades", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-cerimonia-1.jpg", original: "fotos/familia-cerimonia-1.jpg", titulo: "Em cerimônia oficial", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-cerimonia-2.jpg", original: "fotos/familia-cerimonia-2.jpg", titulo: "Homenageada entre colegas", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-condecoracao.jpg", original: "fotos/familia-condecoracao.jpg", titulo: "Recebendo uma condecoração de um oficial da Marinha", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-quadro-medalhas.jpg", original: "fotos/familia-quadro-medalhas.jpg", titulo: "Quadro com suas medalhas", ano: "", credito: "Acervo da família" },
  { src: "fotos/familia-insignia-volo.jpg", titulo: "Insígnia de asas “VOLO”", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-exposicao-santos-dumont.jpg", original: "fotos/familia-exposicao-santos-dumont.jpg", titulo: "Em exposição, junto ao selo de 1969 em homenagem a Santos Dumont e aos astronautas da Apollo 11 e a uma maquete do 14-Bis", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-casal.jpg", original: "fotos/familia-casal.jpg", titulo: "Seus pais, Aurélia de Vasconcelos e Gustavo Gomes Pinheiro Machado", ano: "", credito: "Acervo da família" },
  { src: "fotos/restauradas/familia-senhor-oculos.jpg", original: "fotos/familia-senhor-oculos.jpg", titulo: "Com um senhor de óculos", ano: "", credito: "Acervo da família" },
  { src: "fotos/familia-anos-1990.jpg", titulo: "Com o Comandante Omar Fontana, da Transbrasil", ano: "anos 1990", credito: "Acervo da família" },
  { src: "fotos/familia-retrato-asas.jpg", titulo: "Com as asas de piloto e suas condecorações", ano: "", credito: "Acervo da família" },
  { src: "fotos/familia-capacete-anesia.jpg", titulo: "De macacão, com o capacete “ANESIA”", ano: "", credito: "Acervo da família" },
  { titulo: "Nos filmes mudos", ano: "1924–1925" },
  { titulo: "Decana Mundial, Istambul", ano: "1954" },
  { titulo: "O Bandeirante “Anesia Pinheiro Machado”, Austrália", ano: "1978" },
  { titulo: "Com a família", ano: "" }
];

var DOCUMENTOS = [
  { titulo: "Caderneta dos Pilotos", descricao: "A caderneta de voo do seu aprendizado, do Aeródromo Civil (Campinas), com os voos de dezembro de 1921 a 1924.", ano: "1921–1924", tipo: "Caderneta de voo", arquivo: "documentos/caderneta-pilotos-capa.jpg", miniatura: "documentos/mini/caderneta-pilotos-capa.jpg", credito: "Acervo da família" },
  { titulo: "Primeiros voos de instrução", descricao: "Voos no Caudron de 22 de dezembro de 1921 a 1º de fevereiro de 1922, com a assinatura do tenente Reynaldo Gonçalves.", ano: "1921–1922", tipo: "Caderneta de voo", arquivo: "documentos/caderneta-pilotos-1921.jpg", miniatura: "documentos/mini/caderneta-pilotos-1921.jpg", credito: "Acervo da família" },
  { titulo: "As provas do brevê", descricao: "“Fiz as provas do Brevet perante a commissão do Aero Club Brasileiro”: anotação de 9 de abril de 1922.", ano: "1922", tipo: "Caderneta de voo", arquivo: "documentos/caderneta-brevet-1922.jpg", miniatura: "documentos/mini/caderneta-brevet-1922.jpg", credito: "Acervo da família" },
  { titulo: "Brevê nº 77 do Aeroclube do Brasil", descricao: "Caderneta de Piloto-Aviador Internacional da FAI, diploma nº 77, de 9 de abril de 1922.", ano: "1922", tipo: "Brevê", arquivo: "documentos/breve-fai-77-1922.jpg", miniatura: "documentos/mini/breve-fai-77-1922.jpg", credito: "Acervo da família" },
  { titulo: "O voo do Centenário: etapas 1 e 2", descricao: "São Paulo–Taubaté (1h40, altura máxima de 600 m) e Taubaté–Guaratinguetá, em 5 de setembro de 1922.", ano: "1922", tipo: "Caderneta de voo", arquivo: "documentos/caderneta-centenario-1.jpg", miniatura: "documentos/mini/caderneta-centenario-1.jpg", credito: "Acervo da família" },
  { titulo: "O voo do Centenário: etapas 3 a 5", descricao: "Guaratinguetá–Cruzeiro (6 de setembro), Cruzeiro–Pinheiro e Pinheiro–Rio (8 de setembro de 1922).", ano: "1922", tipo: "Caderneta de voo", arquivo: "documentos/caderneta-centenario-2.jpg", miniatura: "documentos/mini/caderneta-centenario-2.jpg", credito: "Acervo da família" },
  { titulo: "Notas sobre o voo do Centenário", descricao: "O primeiro voo interestadual feminino, “feito em 3 dias, com uma duração total de vôo de 4 horas e 55 minutos”, num Caudron G.3 de 120 HP.", ano: "1922", tipo: "Nota manuscrita", arquivo: "documentos/caderneta-centenario-nota-1.jpg", miniatura: "documentos/mini/caderneta-centenario-nota-1.jpg", credito: "Acervo da família" },
  { titulo: "Vento contrário e nevoeiro na serra", descricao: "Nunca passou dos mil metros de altitude, com vento sempre contrário e nevoeiro nas gargantas da serra na última etapa.", ano: "1922", tipo: "Nota manuscrita", arquivo: "documentos/caderneta-centenario-nota-2.jpg", miniatura: "documentos/mini/caderneta-centenario-nota-2.jpg", credito: "Acervo da família" },
  { titulo: "Nota final, assinada por Anesia", descricao: "O fim das anotações sobre o voo, com a assinatura dela.", ano: "1922", tipo: "Nota manuscrita", arquivo: "documentos/caderneta-centenario-nota-3.jpg", miniatura: "documentos/mini/caderneta-centenario-nota-3.jpg", credito: "Acervo da família" },
  { titulo: "Carta de Santos Dumont", descricao: "Rio, 9 de setembro de 1922: felicitações pelo “lindo vôo São Paulo–Rio” e a oferta de uma medalha igual à que o acompanhava sempre.", ano: "1922", tipo: "Carta", arquivo: "documentos/carta-santos-dumont-1922.jpg", miniatura: "documentos/mini/carta-santos-dumont-1922.jpg", credito: "Acervo da família" },
  { titulo: "A medalha de Santos Dumont", descricao: "Medalha de São Bento oferecida por Santos Dumont, benta pelo Papa e igual à que a Princesa Isabel lhe deu no seu primeiro voo.", ano: "1922", tipo: "Medalha", arquivo: "documentos/medalha-santos-dumont.jpg", miniatura: "documentos/mini/medalha-santos-dumont.jpg", credito: "Acervo da família" },
  { titulo: "Licença para dirigir automóvel", descricao: "3ª Delegacia Auxiliar de São Paulo, 1924.", ano: "1924", tipo: "Licença", arquivo: "documentos/licenca-dirigir-1924.jpg", miniatura: "documentos/mini/licenca-dirigir-1924.jpg", credito: "Acervo da família" },
  { titulo: "Licença FAI nº 8", descricao: "Licença civil de piloto da Federação Aeronáutica Internacional, com o brevê nº 77, de 1925.", ano: "1925", tipo: "Licença", arquivo: "documentos/licenca-fai-1925.jpg", miniatura: "documentos/mini/licenca-fai-1925.jpg", credito: "Acervo da família" },
  { titulo: "Carteira de sócia do Aero Clube do Brasil", descricao: "Sócia efetiva, admitida em 24 de maio de 1939.", ano: "1939", tipo: "Carteira", arquivo: "documentos/aeroclube-socia-1939.jpg", miniatura: "documentos/mini/aeroclube-socia-1939.jpg", credito: "Acervo da família" },
  { titulo: "Provas Aéreas Femininas da Semana da Asa", descricao: "Capa do regulamento do Aero Club do Brasil para as primeiras provas femininas, em 1940.", ano: "1940", tipo: "Regulamento", arquivo: "documentos/regulamento-semana-da-asa-1940.jpg", miniatura: "documentos/mini/regulamento-semana-da-asa-1940.jpg", credito: "Acervo da família" },
  { titulo: "Regulamento: as manobras acrobáticas", descricao: "Página do regulamento das provas femininas de 1940.", ano: "1940", tipo: "Regulamento", arquivo: "documentos/regulamento-manobras-1940.jpg", miniatura: "documentos/mini/regulamento-manobras-1940.jpg", credito: "Acervo da família" },
  { titulo: "Regulamento: a pontuação", descricao: "Página do regulamento das provas femininas de 1940.", ano: "1940", tipo: "Regulamento", arquivo: "documentos/regulamento-pontuacao-1940.jpg", miniatura: "documentos/mini/regulamento-pontuacao-1940.jpg", credito: "Acervo da família" },
    { titulo: "Caderneta de voo", descricao: "Caderneta da carta nº 146 de piloto de aeronave mercante, do Departamento de Aeronáutica Civil, 19 de agosto de 1940.", ano: "1940", tipo: "Caderneta de voo", arquivo: "documentos/caderneta-de-voo-1940.jpg", miniatura: "documentos/mini/caderneta-de-voo-1940.jpg", credito: "Acervo da família" },
  { titulo: "Licença desportiva FAI nº 8", descricao: "Comissão Desportiva do Aero Club do Brasil, Rio de Janeiro, 16 de junho de 1941. Registra o nascimento em Itapetininga, em 5 de junho de 1902.", ano: "1941", tipo: "Licença", arquivo: "documentos/licenca-desportiva-fai-1941.jpg", miniatura: "documentos/mini/licenca-desportiva-fai-1941.jpg", credito: "Acervo da família" },
  { titulo: "Carteira de jornalista profissional", descricao: "Sindicato dos Jornalistas Profissionais do Rio de Janeiro, 1941.", ano: "1941", tipo: "Carteira", arquivo: "documentos/carteira-jornalista-1941.jpg", miniatura: "documentos/mini/carteira-jornalista-1941.jpg", credito: "Acervo da família" },
  { titulo: "Licença de piloto comercial (EUA)", descricao: "Airman Rating Record nº 361.625, de 3 de julho de 1943: monomotor terrestre de 90 a 270 hp, instrutora de voo (13 de julho) e voo por instrumentos (18 de agosto).", ano: "1943", tipo: "Licença", arquivo: "documentos/licenca-caa-eua-1943.jpg", miniatura: "documentos/mini/licenca-caa-eua-1943.jpg", credito: "Acervo da família" },
  { titulo: "Licença de piloto privado (México)", descricao: "Licença nº 725, de 12 de janeiro de 1944, concedida com base na licença americana nº 361.625. Idiomas: espanhol e inglês.", ano: "1944", tipo: "Licença", arquivo: "documentos/licenca-mexico-1944.jpg", miniatura: "documentos/mini/licenca-mexico-1944.jpg", credito: "Acervo da família" },
  { titulo: "Carteiras de associações de aviação", descricao: "Ninety-Nines, Women Flyers of America, National Aeronautic Association, Aero Club del Perú e Unión Argentina de Aviadores Civiles, entre 1944 e 1955.", ano: "1944–1955", tipo: "Carteira", arquivo: "documentos/carteiras-associacoes.jpg", miniatura: "documentos/mini/carteiras-associacoes.jpg", credito: "Acervo da família" },
  { titulo: "Licença de piloto comercial (Costa Rica)", descricao: "Dirección General de Aviación, licença nº 177, com habilitações de instrumentos e instrutora.", ano: "1951", tipo: "Licença", arquivo: "documentos/licenca-costa-rica-1951.jpg", miniatura: "documentos/mini/licenca-costa-rica-1951.jpg", credito: "Acervo da família" },
  { titulo: "Passe do aeroporto de Lima", descricao: "Corporación Peruana de Aeropuertos, Limatambo, 27 a 31 de março de 1951, para a piloto do avião PT-AGH.", ano: "1951", tipo: "Carteira", arquivo: "documentos/passe-aeroporto-lima-1951.jpg", miniatura: "documentos/mini/passe-aeroporto-lima-1951.jpg", credito: "Acervo da família" },
  { titulo: "Nota sobre o Navion Super 260", descricao: "Anesia conta o voo Nova York–Rio pelo Pacífico, cruzando os Andes no Aconcágua, como delegada da OEA com mensagens do secretário-geral Lleras Camargo aos presidentes.", ano: "1951", tipo: "Nota manuscrita", arquivo: "documentos/nota-navion-1951.jpg", miniatura: "documentos/mini/nota-navion-1951.jpg", credito: "Acervo da família" },
  { titulo: "Licença de piloto comercial nº 325", descricao: "Ministério da Aeronáutica, Diretoria de Aeronáutica Civil, Rio de Janeiro, 16 de outubro de 1952.", ano: "1952", tipo: "Licença", arquivo: "documentos/licenca-piloto-comercial-1952.jpg", miniatura: "documentos/mini/licenca-piloto-comercial-1952.jpg", credito: "Acervo da família" },
  { titulo: "Diploma Paul Tissandier", descricao: "Federação Aeronáutica Internacional, Paris, 21 de setembro de 1954: “Doyenne des aviatrices du monde”.", ano: "1954", tipo: "Diploma", arquivo: "documentos/diploma-paul-tissandier-1954.jpg", miniatura: "documentos/mini/diploma-paul-tissandier-1954.jpg", credito: "Acervo da família" },
  { titulo: "Licença de piloto honorária (Uruguai)", descricao: "Dirección de Aeronáutica Civil, Montevidéu, 23 de novembro de 1956.", ano: "1956", tipo: "Licença", arquivo: "documentos/licenca-uruguai-1956.jpg", miniatura: "documentos/mini/licenca-uruguai-1956.jpg", credito: "Acervo da família" },
  { titulo: "Carteira de imprensa de O Aeronauta", descricao: "Redatora do jornal O Aeronauta, “um jornal a serviço da aviação”, 1959–1960.", ano: "1959", tipo: "Carteira", arquivo: "documentos/carteira-imprensa-1959.jpg", miniatura: "documentos/mini/carteira-imprensa-1959.jpg", credito: "Acervo da família" },
    { titulo: "Tiny Broadwick Award", descricao: "Placa do OX5 Club of America: suas atividades “encorajaram mulheres do mundo inteiro a participar da aeronáutica”.", ano: "1966", tipo: "Placa", arquivo: "documentos/tiny-broadwick-1966.jpg", miniatura: "documentos/mini/tiny-broadwick-1966.jpg", credito: "Acervo da família" },
  { titulo: "Prêmio Edward Warner", descricao: "Organização da Aviação Civil Internacional (OACI).", ano: "1989", tipo: "Diploma" },
  { titulo: "Capa da revista aerea", descricao: "“La voz aeronáutica en la América Latina”, com sua foto de 1922.", ano: "1992", tipo: "Revista", arquivo: "documentos/capa-revista-aerea-1992.jpg", miniatura: "documentos/mini/capa-revista-aerea-1992.jpg", credito: "Acervo da família" },
  { titulo: "Heroínas en…", descricao: "Artigo de 50º aniversário, com foto autografada e dedicada por Anesia.", ano: "", tipo: "Revista", arquivo: "documentos/capa-heroinas-autografada.jpg", miniatura: "documentos/mini/capa-heroinas-autografada.jpg", credito: "Acervo da família" },
  { titulo: "Revista da Folha: Mulheres do século", descricao: "Entre as 40 brasileiras notáveis que mudaram a história do país.", ano: "", tipo: "Revista", arquivo: "documentos/capa-revista-folha-mulheres-do-seculo.jpg", miniatura: "documentos/mini/capa-revista-folha-mulheres-do-seculo.jpg", credito: "Acervo da família" }
];

/*  CONDECORAÇÕES: "grupo" separa as seções; "imagem" (opcional) é a foto da medalha em fotos/.
 *  Fonte principal: currículo do site original da família (1998). */
var CONDECORACOES = [
  { grupo: "Títulos e prêmios internacionais", nome: "Decana Mundial da Aviação Feminina", ano: "1954", orgao: "Federação Aeronáutica Internacional (FAI)", descricao: "Proclamada na Conferência de Istambul, após três anos de pesquisa, por ter o brevê mais antigo do mundo ainda em atividade de voo." },
  { grupo: "Títulos e prêmios internacionais", nome: "Diploma Paul Tissandier", ano: "1954", orgao: "FAI · Paris, 21 de setembro", descricao: "“Doyenne des aviatrices du monde, pratiquant encore comme pilote.”" },
  { grupo: "Títulos e prêmios internacionais", nome: "Tiny Broadwick Award", ano: "1966", orgao: "OX 5 Club of America", descricao: "Por incentivar mulheres do mundo inteiro a participar da aeronáutica." },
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
  { grupo: "Brevês e licenças de piloto", nome: "Licenças americanas", ano: "1943", orgao: "CAA · Estados Unidos", descricao: "Licença nº 361.625 (3 de julho de 1943): piloto comercial, instrutora de voo (13 de julho), voo por instrumentos (18 de agosto) e Link Trainer." },
  { grupo: "Brevês e licenças de piloto", nome: "Piloto civil no México e na Costa Rica", ano: "1944", orgao: "México nº 725 (1944) · Costa Rica nº 177 (1951)", descricao: "Piloto privado no México (12 de janeiro de 1944); piloto comercial na Costa Rica, com habilitações de instrumentos e instrutora (1951)." },
  { grupo: "Brevês e licenças de piloto", nome: "Licença de piloto comercial nº 325", ano: "1952", orgao: "Diretoria de Aeronáutica Civil", descricao: "16 de outubro de 1952." },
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
  { ano: "1922", data: "set", texto: "Voo do Centenário da Independência, São Paulo–Rio de Janeiro, de 5 a 8 de setembro, em cinco etapas e 4h55 de voo, num Caudron G.3 de 120 hp. Recebe carta e medalha de Santos Dumont." },
  { ano: "1924", data: "jul", texto: "Participa da Revolução de 1924 ao lado de Joaquim e Juarez Távora e Índio do Brasil; é presa e proibida de voar. Atua no filme mudo Hei de Vencer." },
  { ano: "1925", texto: "Interpreta a aviadora Laura na comédia Quando Elas Querem." },
  { ano: "1927", texto: "Primeira repórter aeronáutica do Brasil, com seção no suplemento dominical de O Paiz (até 1928)." },
  { ano: "1931", texto: "Torna-se representante no Brasil da Women’s International Association of Aeronautics. Entra para o serviço público." },
  { ano: "1939", texto: "Volta a voar, indo a Porto Seguro receber Gago Coutinho." },
  { ano: "1940", texto: "Licenças de piloto privado nº 271 e comercial nº 146; disputa as primeiras provas femininas da Semana da Asa." },
  { ano: "1942", texto: "Licença de piloto instrutor; visita oficial ao Paraguai como sócia fundadora da Inter-American Escadrille." },
  { ano: "1943", texto: "Curso da CAA em Houston e da Pan American em Nova York; licença americana nº 361.625 (3 de julho), com habilitações de instrutora (13 de julho) e voo por instrumentos (18 de agosto)." },
  { ano: "1944", texto: "Licença de piloto privado nº 725 no México (12 de janeiro)." },
  { ano: "1944", texto: "Instrutora de Link Trainer da Panair do Brasil (até 1948) e do CPOR da Aeronáutica no Galeão (até 1947)." },
  { ano: "1951", data: "fev", texto: "Voo de Nova York ao Rio, mais de 17.000 km, levando mensagens da OEA; cruza os Andes pelo Paso del Aconcagua." },
  { ano: "1952", texto: "Participa da Revoada da Amizade à Argentina." },
  { ano: "1954", data: "set", texto: "Proclamada Decana Mundial da Aviação Feminina pela FAI, em Istambul; Diploma Paul Tissandier." },
  { ano: "1956", data: "23 nov", texto: "Licença de piloto honorária do Uruguai." },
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
  { ano: "2001", texto: "Lançamento do documentário Anesia, um Voo no Tempo, de Ludmila Ferolla." },
  { ano: "2026", data: "9 dez", texto: "O INCAER descerra seu quadro na Galeria de Patronos e a escolhe como patrona da cadeira nº 21 do seu Conselho Superior." }
];

/*  REPORTAGENS: notícias e reportagens sobre Anesia (mais recentes primeiro).
 *  "titulo" é a manchete original; "resumo" é traduzido em js/i18n/. "imagem" é opcional. */
var REPORTAGENS = [
  {
    titulo: "INCAER empossa três novos membros do Conselho Superior e homenageia pioneira da aviação brasileira",
    veiculo: "Força Aérea Brasileira (FAB)",
    data: "11 de dezembro de 2026",
    resumo: "Em cerimônia em Brasília, em 9 de dezembro de 2026, o Instituto Histórico-Cultural da Aeronáutica descerrou o quadro de Anesia na Galeria de Patronos e a escolheu como patrona da nova cadeira nº 21 do seu Conselho Superior.",
    url: "https://www.fab.mil.br/noticias/institucional/27136/2026/12/incaer-empossa-tres-novos-membros-do-conselho-superior-e-homenageia-pioneira-da-aviacao-brasileira/"
  },
  {
    titulo: "Flying High: Her Specialty",
    veiculo: "Evening Star (Washington)",
    data: "3 de outubro de 1961",
    resumo: "Reportagem americana sobre a aviadora brasileira, reproduzida pelo Smithsonian.",
    url: "https://www.smithsonianeducation.org/scitech/impacto/graphic/aviation/anesia.html"
  },
  {
    titulo: "Recorte do jornal A Noite",
    veiculo: "A Noite (Rio de Janeiro)",
    data: "15 de maio de 1940",
    resumo: "Matéria de 15 de maio de 1940 sobre a exibição acrobática de Anesia para Elizabeth L. McQueen.",
    imagem: "https://upload.wikimedia.org/wikipedia/commons/f/fc/An%C3%A9sia_Pinheiro_Machado_-_recorte_do_jornal_A_NOITE.jpg",
    url: "https://upload.wikimedia.org/wikipedia/commons/f/fc/An%C3%A9sia_Pinheiro_Machado_-_recorte_do_jornal_A_NOITE.jpg",
    credito: "Biblioteca Nacional Digital · CC BY-SA 4.0"
  }
];

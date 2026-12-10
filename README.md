# Anesia Pinheiro Machado

Site estático sobre a vida de **Anesia Pinheiro Machado** (1902–1999), pioneira da aviação brasileira e Decana Mundial da Aviação Feminina. Visual inspirado na aviação dos anos 1950.

Não precisa de instalação nem de compilação: basta abrir `index.html` no navegador ou publicar a pasta em qualquer hospedagem estática (GitHub Pages, Netlify, etc.).

## Estrutura

```
index.html        Página principal (História, Linha do Tempo, Fotos, Condecorações, Documentos, Legado, Fontes, Contato)
css/estilo.css    Estilo visual
js/dados.js       ← CONTEÚDO EDITÁVEL: fotos, documentos, condecorações e linha do tempo
js/main.js        Monta as seções a partir de dados.js
img/              Ilustrações originais do site (avião, asas)
fotos/            Coloque aqui as fotografias
documentos/       Coloque aqui os documentos (PDF ou imagens)
```

## Como adicionar fotos

1. Copie a imagem para a pasta `fotos/` (ex.: `fotos/1922-chegada-rio.jpg`).
2. Em `js/dados.js`, na lista `GALERIA`, edite um dos espaços reservados (itens sem `src`) ou crie um novo:

```js
{ src: "fotos/1922-chegada-rio.jpg", titulo: "Chegada ao Campo dos Afonsos", ano: "1922", credito: "Acervo da família" },
```

## Como adicionar documentos

1. Copie o arquivo para `documentos/` (ex.: `documentos/breve-77.pdf`).
2. Em `js/dados.js`, na lista `DOCUMENTOS`, preencha `arquivo` (e, se quiser, `miniatura` com uma imagem).

## Imagens e direitos

As fotos atuais vêm do Wikimedia Commons e só foram usadas imagens que permitem reutilização:
domínio público, "sem restrições de direitos autorais conhecidas" (Smithsonian Institution Archives) e CC BY-SA 4.0 (recorte do jornal *A Noite*, Biblioteca Nacional). Os créditos aparecem no site.
Por enquanto essas imagens são carregadas direto do Wikimedia; se preferir, baixe-as para `fotos/` e troque o endereço em `js/dados.js`.

## Contato

Alex Pinheiro Machado · alexpmr@gmail.com

## Idiomas

O site está em português (raiz) e traduzido em inglês (`en/`), espanhol (`es/`), francês (`fr/`), italiano (`it/`) e alemão (`de/`). O seletor fica no canto superior direito do menu.

- Os textos das páginas estão em cada `index.html` da pasta do idioma.
- Os textos de `js/dados.js` (fotos, documentos, condecorações, linha do tempo) são traduzidos em `js/i18n/<idioma>.js`, um dicionário "texto em português" → "tradução". Ao adicionar uma foto ou documento em `js/dados.js`, ele aparece em todos os idiomas; sem tradução, a legenda aparece em português até ser incluída no dicionário.

## Estatísticas de acesso (`/stats/`)

O painel público de estatísticas fica em `https://anesiapinheiromachado.com.br/stats/` (sem senha, fora dos buscadores). Precisa de PHP 8 com SQLite, como na hospedagem Hostinger; não funciona em hospedagem só estática (GitHub Pages, Netlify).

- **O que coleta:** cada página vista (endereço, título, idioma da página), de onde veio a visita (site de origem), país/estado/cidade aproximados pelo IP, navegador, sistema, tipo de aparelho, largura da tela e o tempo com a página visível na tela. Não usa cookies; robôs e navegadores automatizados são ignorados.
- **Como coleta:** a linha `<script src="/stats/beacon.js" defer></script>` antes de `</body>` em cada `index.html` (raiz e pastas de idioma). Página nova precisa da mesma linha.
- **Onde ficam os dados:** num banco SQLite na pasta `anesia-stats`, criada sozinha ao lado do `public_html` no servidor (fora do site e fora do Git). A base de localização (db-ip.com) é baixada sozinha uma vez por mês.
- **Configuração:** `stats/config.php` (nome, domínio, pasta dos dados e cores). Os demais arquivos de `stats/` vêm prontos do pacote do Mountain Bike Brasília e não devem ser editados aqui.
- **Não contar o próprio navegador:** abra `/stats/`, vá em "Sobre estes dados" e clique em "Não contar os acessos deste navegador" (repita em cada navegador/aparelho).

(function () {
  "use strict";

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  /* ---------- Menu (celular) ---------- */
  var botao = document.querySelector(".menu-botao");
  var lista = document.getElementById("menu-lista");
  botao.addEventListener("click", function () {
    var aberto = lista.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", aberto);
  });
  lista.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      lista.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Ampliação de imagens ---------- */
  var dialogo = document.getElementById("ampliacao");
  var dImg = dialogo.querySelector("img");
  var dLegenda = dialogo.querySelector(".ampliacao-legenda");
  function ampliar(src, legenda) {
    dImg.src = src;
    dImg.alt = legenda;
    dLegenda.textContent = legenda;
    dialogo.showModal();
  }
  dialogo.querySelector(".ampliacao-fechar").addEventListener("click", function () { dialogo.close(); });
  dialogo.addEventListener("click", function (e) { if (e.target === dialogo) dialogo.close(); });

  /* ---------- Linha do tempo ---------- */
  var linha = document.getElementById("linha-lista");
  (window.LINHA_DO_TEMPO || []).forEach(function (item) {
    var li = el("li", "escala");
    var etiqueta = el("div", "escala-ano");
    etiqueta.appendChild(el("span", "ano", item.ano));
    if (item.data) etiqueta.appendChild(el("span", "data", item.data));
    li.appendChild(etiqueta);
    li.appendChild(el("p", "escala-texto", item.texto));
    linha.appendChild(li);
  });

  /* ---------- Galeria ---------- */
  var galeria = document.getElementById("galeria");
  (window.GALERIA || []).forEach(function (foto, i) {
    var fig = el("figure", "foto" + (foto.src ? "" : " vazia"));
    fig.style.setProperty("--giro", ((i % 5) - 2) * 0.8 + "deg");
    var legenda = foto.titulo + (foto.ano ? " (" + foto.ano + ")" : "");
    if (foto.src) {
      var b = el("button", "foto-botao");
      b.type = "button";
      b.setAttribute("aria-label", "Ampliar: " + legenda);
      var img = el("img");
      img.src = foto.src;
      img.alt = foto.titulo;
      img.loading = "lazy";
      b.appendChild(img);
      b.addEventListener("click", function () {
        ampliar(foto.src, legenda + (foto.credito ? " · " + foto.credito : ""));
      });
      fig.appendChild(b);
    } else {
      var ph = el("div", "foto-espaco");
      ph.innerHTML = '<img src="img/biplano.svg" alt=""><span>Foto em breve</span>';
      fig.appendChild(ph);
    }
    var cap = el("figcaption");
    cap.appendChild(el("span", "foto-titulo", foto.titulo));
    if (foto.ano) cap.appendChild(el("span", "foto-ano", foto.ano));
    if (foto.credito) cap.appendChild(el("small", "foto-credito", foto.credito));
    fig.appendChild(cap);
    galeria.appendChild(fig);
  });

  /* ---------- Condecorações ---------- */
  var medalhas = document.getElementById("medalhas");
  var grupoAtual = null;
  (window.CONDECORACOES || []).forEach(function (m) {
    if (m.grupo && m.grupo !== grupoAtual) {
      grupoAtual = m.grupo;
      medalhas.appendChild(el("h3", "medalhas-grupo", m.grupo));
    }
    var art = el("article", "medalha" + (m.grupo && m.grupo.indexOf("Títulos") !== 0 ? " compacta" : ""));
    if (m.imagem) {
      var img = el("img", "medalha-img");
      img.src = m.imagem;
      img.alt = m.nome;
      art.appendChild(img);
    } else {
      art.appendChild(el("div", "medalha-disco", m.ano || "★"));
    }
    art.appendChild(el("h3", null, m.nome));
    if (m.orgao) art.appendChild(el("p", "medalha-orgao", m.orgao));
    if (m.descricao) art.appendChild(el("p", null, m.descricao));
    medalhas.appendChild(art);
  });

  /* ---------- Documentos ---------- */
  var docs = document.getElementById("documentos-lista");
  (window.DOCUMENTOS || []).forEach(function (d) {
    var art = el("article", "documento" + (d.arquivo ? "" : " pendente"));
    var topo = el("div", "documento-topo");
    topo.appendChild(el("span", "documento-tipo", d.tipo || "Documento"));
    if (d.ano) topo.appendChild(el("span", "documento-ano", d.ano));
    art.appendChild(topo);
    if (d.miniatura) {
      var b = el("button", "documento-mini");
      b.type = "button";
      b.setAttribute("aria-label", "Ampliar: " + d.titulo);
      var img = el("img");
      img.src = d.miniatura;
      img.alt = d.titulo;
      img.loading = "lazy";
      b.appendChild(img);
      b.addEventListener("click", function () {
        ampliar(d.miniatura, d.titulo + (d.credito ? " · " + d.credito : ""));
      });
      art.appendChild(b);
    }
    art.appendChild(el("h3", null, d.titulo));
    if (d.descricao) art.appendChild(el("p", null, d.descricao));
    if (d.credito) art.appendChild(el("small", "documento-credito", d.credito));
    if (d.arquivo) {
      var a = el("a", "documento-link", "Abrir documento →");
      a.href = d.arquivo;
      a.target = "_blank";
      a.rel = "noopener";
      art.appendChild(a);
    } else {
      art.appendChild(el("span", "selo-breve", "Em breve"));
    }
    docs.appendChild(art);
  });
})();

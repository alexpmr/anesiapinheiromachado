(function () {
  "use strict";

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  /* ---------- Idiomas ----------
   * As páginas traduzidas (en/, es/, fr/, it/, de/) carregam js/dados.js
   * e depois js/i18n/<idioma>.js, que define window.TRADUCAO: um dicionário
   * "texto em português" -> "texto traduzido". Texto sem tradução aparece
   * em português. window.RAIZ ("../") corrige caminhos locais nas subpastas.
   */
  var TR = window.TRADUCAO || {};
  var RAIZ = window.RAIZ || "";
  function t(s) { return s && TR[s] ? TR[s] : s; }
  /* Alguns acervos (ex.: Brasiliana Fotográfica) bloqueiam imagens quando recebem o endereço do site como referência. */
  function semReferencia(img) { img.referrerPolicy = "no-referrer"; return img; }
  function caminho(s) { return s && !/^(https?:)?\/\//.test(s) ? RAIZ + s : s; }

  var idiomas = document.querySelector(".idiomas");
  if (idiomas) {
    document.addEventListener("click", function (e) {
      if (idiomas.open && !idiomas.contains(e.target)) idiomas.open = false;
    });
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
  var dImg = semReferencia(dialogo.querySelector("img"));
  var dLegenda = dialogo.querySelector(".ampliacao-legenda");
  var dAlternar = el("button", "ampliacao-alternar");
  dAlternar.type = "button";
  dLegenda.parentNode.insertBefore(dAlternar, dLegenda.nextSibling);
  var dFontes = null, dMostrandoOriginal = false;
  function rotuloAlternar() {
    dAlternar.textContent = dMostrandoOriginal ? t("Ver foto restaurada") : t("Ver original sem restauração");
    dImg.src = dMostrandoOriginal ? dFontes.original : dFontes.restaurada;
  }
  dAlternar.addEventListener("click", function () { dMostrandoOriginal = !dMostrandoOriginal; rotuloAlternar(); });
  function ampliar(src, legenda, original) {
    dImg.src = src;
    dImg.alt = legenda;
    dLegenda.textContent = legenda;
    dFontes = original ? { restaurada: src, original: original } : null;
    dMostrandoOriginal = false;
    dAlternar.hidden = !original;
    if (original) rotuloAlternar();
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
    if (item.data) etiqueta.appendChild(el("span", "data", t(item.data)));
    li.appendChild(etiqueta);
    li.appendChild(el("p", "escala-texto", t(item.texto)));
    linha.appendChild(li);
  });

  /* ---------- Galeria ---------- */
  var galeria = document.getElementById("galeria");
  (window.GALERIA || []).forEach(function (foto, i) {
    var fig = el("figure", "foto" + (foto.src ? "" : " vazia"));
    fig.style.setProperty("--giro", ((i % 5) - 2) * 0.8 + "deg");
    var titulo = t(foto.titulo), credito = t(foto.credito);
    var ano = t(foto.ano);
    var legenda = titulo + (ano ? " (" + ano + ")" : "");
    if (foto.src) {
      var b = el("button", "foto-botao");
      b.type = "button";
      b.setAttribute("aria-label", t("Ampliar") + ": " + legenda);
      var img = el("img");
      semReferencia(img);
      img.src = caminho(foto.src);
      img.alt = titulo;
      img.loading = "lazy";
      b.appendChild(img);
      b.addEventListener("click", function () {
        ampliar(caminho(foto.src), legenda + (credito ? " · " + credito : "") + (foto.original ? " · " + t("Foto restaurada") : ""), foto.original ? caminho(foto.original) : null);
      });
      fig.appendChild(b);
    } else {
      var ph = el("div", "foto-espaco");
      ph.innerHTML = '<img src="' + RAIZ + 'img/biplano.svg" alt="">';
      ph.appendChild(el("span", null, t("Foto em breve")));
      fig.appendChild(ph);
    }
    var cap = el("figcaption");
    cap.appendChild(el("span", "foto-titulo", titulo));
    if (ano) cap.appendChild(el("span", "foto-ano", ano));
    if (credito) cap.appendChild(el("small", "foto-credito", credito));
    fig.appendChild(cap);
    galeria.appendChild(fig);
  });

  /* ---------- Condecorações ---------- */
  var medalhas = document.getElementById("medalhas");
  var grupoAtual = null;
  (window.CONDECORACOES || []).forEach(function (m) {
    if (m.grupo && m.grupo !== grupoAtual) {
      grupoAtual = m.grupo;
      medalhas.appendChild(el("h3", "medalhas-grupo", t(m.grupo)));
    }
    var art = el("article", "medalha" + (m.grupo && m.grupo.indexOf("Títulos") !== 0 ? " compacta" : ""));
    if (m.imagem) {
      var img = el("img", "medalha-img");
      semReferencia(img);
      img.src = caminho(m.imagem);
      img.alt = t(m.nome);
      art.appendChild(img);
    } else {
      art.appendChild(el("div", "medalha-disco", m.ano || "★"));
    }
    art.appendChild(el("h3", null, t(m.nome)));
    if (m.orgao) art.appendChild(el("p", "medalha-orgao", t(m.orgao)));
    if (m.descricao) art.appendChild(el("p", null, t(m.descricao)));
    medalhas.appendChild(art);
  });

  /* ---------- Reportagens ---------- */
  var reps = document.getElementById("reportagens-lista");
  if (reps) (window.REPORTAGENS || []).forEach(function (r) {
    var art = el("article", "reportagem");
    var topo = el("div", "reportagem-topo");
    topo.appendChild(el("span", "reportagem-veiculo", t(r.veiculo)));
    if (r.data) topo.appendChild(el("span", "reportagem-data", t(r.data)));
    art.appendChild(topo);
    var rTitulo = t(r.titulo), rCredito = t(r.credito);
    if (r.imagem) {
      var b = el("button", "reportagem-imagem");
      b.type = "button";
      b.setAttribute("aria-label", t("Ampliar") + ": " + rTitulo);
      var img = semReferencia(el("img"));
      img.src = caminho(r.imagem);
      img.alt = rTitulo;
      img.loading = "lazy";
      b.appendChild(img);
      b.addEventListener("click", function () {
        ampliar(caminho(r.imagem), rTitulo + (rCredito ? " · " + rCredito : ""));
      });
      art.appendChild(b);
    }
    art.appendChild(el("h3", null, rTitulo));
    if (r.resumo) art.appendChild(el("p", null, t(r.resumo)));
    if (rCredito) art.appendChild(el("small", "documento-credito", rCredito));
    if (r.url) {
      var a = el("a", "reportagem-link", t("Ler reportagem") + " →");
      a.href = r.url;
      a.target = "_blank";
      a.rel = "noopener";
      art.appendChild(a);
    }
    reps.appendChild(art);
  });

  /* ---------- Documentos ---------- */
  var docs = document.getElementById("documentos-lista");
  (window.DOCUMENTOS || []).forEach(function (d) {
    var dTitulo = t(d.titulo), dCredito = t(d.credito);
    var art = el("article", "documento" + (d.arquivo ? "" : " pendente"));
    var topo = el("div", "documento-topo");
    topo.appendChild(el("span", "documento-tipo", t(d.tipo || "Documento")));
    if (d.ano) topo.appendChild(el("span", "documento-ano", d.ano));
    art.appendChild(topo);
    if (d.miniatura) {
      var b = el("button", "documento-mini");
      b.type = "button";
      b.setAttribute("aria-label", t("Ampliar") + ": " + dTitulo);
      var img = el("img");
      semReferencia(img);
      img.src = caminho(d.miniatura);
      img.alt = dTitulo;
      img.loading = "lazy";
      b.appendChild(img);
      b.addEventListener("click", function () {
        ampliar(caminho(d.miniatura), dTitulo + (dCredito ? " · " + dCredito : ""));
      });
      art.appendChild(b);
    }
    art.appendChild(el("h3", null, dTitulo));
    if (d.descricao) art.appendChild(el("p", null, t(d.descricao)));
    if (dCredito) art.appendChild(el("small", "documento-credito", dCredito));
    if (d.arquivo) {
      var a = el("a", "documento-link", t("Abrir documento") + " →");
      a.href = caminho(d.arquivo);
      a.target = "_blank";
      a.rel = "noopener";
      art.appendChild(a);
    } else {
      art.appendChild(el("span", "selo-breve", t("Em breve")));
    }
    docs.appendChild(art);
  });
})();

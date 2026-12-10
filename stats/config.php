<?php
// Configuração do painel /stats deste site. É o único arquivo que muda de um site para outro.
return [
    'nome'        => 'Anesia Pinheiro Machado',       // aparece no topo do painel; também é tirado do começo/fim dos títulos das páginas
    'dominio'     => 'anesiapinheiromachado.com.br',  // sem www; visitas vindas do próprio site não contam como origem
    'pasta_dados' => 'anesia-stats',                  // pasta criada ao lado do public_html para o banco e a base de localização
    'chave_local' => 'stats_nostats',                 // localStorage que marca "não contar este navegador" (igual ao do script de coleta)
    'cor'         => '#c9a443',                       // cor de destaque: o ouro do site (--ouro em css/estilo.css)
    'cor_borda'   => '#7a5b18',                       // tom mais escuro do ouro (--ouro-escuro)
    'cor_link'    => '#b5302b',                       // vermelho dos links do site (--vermelho), contraste 6,1:1 sobre branco
    'icone'       => '',                               // ícone da aba do painel (caminho no site; '' = nenhum)
];

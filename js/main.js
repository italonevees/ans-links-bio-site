/* =========================================================
   main.js — comportamento da página de links da A Nova Saúde
   Carregado no fim do <body>, depois do links.js e do HTML.
   ========================================================= */

// ===== 1. Preenche os botões com os links do links.js =====
// Cada botão no HTML tem data-link="nome" (o mesmo nome usado em LINKS).
{
  document.querySelectorAll('[data-link]').forEach((botao) => {
    const nome = botao.dataset.link;
    let href = '';

    if (nome === 'suporte') {
      href = SUPORTE.numero ? linkWhatsApp() : '';
    } else {
      const item = LINKS[nome];
      if (item && item.url) href = item.semUtm ? item.url : montarLink(item.url, item.content);
    }

    if (href) {
      botao.href = href;
      botao.target = '_blank';                  // abre em nova aba
      botao.rel = 'noopener noreferrer';        // segurança: a aba nova não controla a nossa
    } else {
      botao.classList.add('sem-link');          // link ainda não definido: marca como provisório
    }
  });
}

// ===== 2. Campanha ativa: só aparece se CAMPANHA.ativa = true =====
{
  const bloco = document.getElementById('campanha');
  if (CAMPANHA.ativa && bloco) {
    bloco.querySelector('.camp-rotulo').textContent = CAMPANHA.rotulo;
    bloco.querySelector('.camp-titulo').textContent = CAMPANHA.titulo;
    bloco.querySelector('.camp-texto').textContent = CAMPANHA.texto;
    bloco.querySelector('.camp-img').src = CAMPANHA.imagem;
    bloco.querySelector('.camp-img').alt = CAMPANHA.titulo;
    const botao = bloco.querySelector('.camp-botao');
    botao.textContent = CAMPANHA.botao;
    botao.href = montarLink(CAMPANHA.url, CAMPANHA.campanha, CAMPANHA.campanha);
    botao.target = '_blank';
    botao.rel = 'noopener noreferrer';
    bloco.hidden = false;                       // mostra o bloco
  }
}

// ===== 3. Carrossel: duplica as capas para o loop ficar contínuo =====
// A animação (no style.css) anda até -50%. Com a lista duplicada,
// nesse ponto a 2ª cópia está onde a 1ª começou: parece infinito.
{
  const trilho = document.getElementById('trilho');
  trilho.innerHTML += trilho.innerHTML;   // 1ª cópia + 2ª cópia, lado a lado
  // a 2ª cópia é só visual: leitores de tela ignoram
  [...trilho.children].slice(trilho.children.length / 2).forEach((li) => li.setAttribute('aria-hidden', 'true'));
}

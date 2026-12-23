<p align="center">
  <img src="docs/readme/capa.webp" alt="Página de links da A Nova Saúde, com o Dr. William Araujo, fundador" width="100%">
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-semântico-0D4A8A?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-puro-1A6CB5?style=flat-square&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-vanilla-04B4FC?style=flat-square&logo=javascript&logoColor=white">
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-deploy-002A40?style=flat-square&logo=vercel&logoColor=white">
  <img alt="Lighthouse" src="https://img.shields.io/badge/Lighthouse-99%20·%20100%20·%20100%20·%20100-22D07A?style=flat-square&logo=lighthouse&logoColor=white">
</p>

> **Resumo**
> 1. **O quê:** a página que abre no link da bio do Instagram da A Nova Saúde, feita à mão em HTML, CSS e JavaScript e hospedada na Vercel.
> 2. **Por quê:** transformar o clique na bio num caminho organizado e premium, sem desperdiçar nenhum visitante.
> 3. **Para quem:** principalmente quem segue a A Nova Saúde mas ainda não é aluno, e também quem já é aluno.
> 4. **Como:** um botão principal para a plataforma, aula gratuita e grupo VIP para quem ainda não compra, suporte para quem já é aluno, além das marcas parceiras e da campanha do momento.
> 5. **Medição:** UTM automática em todos os botões, inclusive nos parceiros, com olhada semanal e análise mensal para saber quanto a bio vende.

**Princípio do projeto:** toda mudança na página passa por este documento. Se não serve ao [objetivo](#1-por-que-a-página-existe), não entra.

<p align="center">
  <img src="docs/readme/telas.webp" alt="Três telas da página no celular: topo com o Dr. William e a plataforma; aula gratuita, grupo VIP e suporte; parceiros e vitrine de capas" width="100%">
</p>

---

## Índice

| Estratégia | Marca | Medição e engenharia | Operação |
|---|---|---|---|
| 1. [Por que a página existe](#1-por-que-a-página-existe) | 5. [Como falamos](#5-como-falamos) | 8. [Como medimos](#8-como-medimos) | 12. [Como manter e atualizar](#12-como-manter-e-atualizar) |
| 2. [Para quem](#2-para-quem) | 6. [Como a página se parece](#6-como-a-página-se-parece) | 9. [Arquitetura](#9-arquitetura) | 13. [Decisões de projeto](#13-decisões-de-projeto) |
| 3. [O que a pessoa vê](#3-o-que-a-pessoa-vê-de-cima-para-baixo) | 7. [Regras do que pode entrar](#7-regras-do-que-pode-entrar) | 10. [Qualidade: performance e segurança](#10-qualidade-performance-e-segurança) | |
| 4. [Para onde cada botão leva](#4-para-onde-cada-botão-leva) | | 11. [Rodar no seu computador](#11-rodar-no-seu-computador) | |

---

## 1. Por que a página existe

| | |
|---|---|
| **Onde vive** | Link da bio do **perfil da A Nova Saúde** no Instagram |
| **Marca** | A Nova Saúde, comunidade fundada pelo Dr. William Araujo |
| **Hospedagem** | Vercel, domínio `.vercel.app` |

**Problema:** o clique na bio cai num lugar genérico, e quem chega não sabe o que fazer.

**Objetivo:** **maximizar e reter quem clica na bio**, guiando cada pessoa para o próximo passo certo num ambiente com a cara da marca.

- **Principal:** levar a pessoa para a **plataforma A Nova Saúde**.
- **De apoio:**
  - **aula gratuita** (webinário do Dr. William) para quem ainda não compra, que já conduz para outro produto;
  - **grupo VIP** para manter por perto quem ainda não comprou, avisando primeiro das novidades e ações;
  - **suporte** para quem já é aluno ou tem dúvida;
  - **marcas parceiras** (VermeFree e Botanika);
  - **vitrine de ações:** lançamentos e campanhas entram num espaço próprio, que liga e desliga com uma linha de código.

**Estratégia em uma frase:** cercar a pessoa por todos os lados, para que cada tipo de visitante encontre um caminho.

<p align="center"><img src="docs/readme/ecossistema.webp" alt="Diagrama: do Instagram para a página de links e dela para sete caminhos, divididos entre quem ainda não é aluno e quem já é aluno, cada um com o seu resultado" width="100%"></p>

**Meta:** definida a partir da linha de base (ver [Como medimos](#8-como-medimos)).

---

## 2. Para quem

Os seguidores do perfil da A Nova Saúde, em dois grupos:

| Grupo | Peso | O que procura | Caminho na página |
|---|---|---|---|
| **Ainda não é aluno** | **principal** | entender o que é a A Nova Saúde e se vale entrar | plataforma → aula gratuita → grupo VIP |
| **Já é aluno** | secundário | suporte, novidades, marcas indicadas | suporte → parceiros → campanha ativa |

---

## 3. O que a pessoa vê, de cima para baixo

Um funil curto, do clique mais importante para o menos importante.

| # | Bloco | Por que está aqui |
|---|---|---|
| 1 | **Topo:** foto do Dr. William em pé, que se apaga no azul, com o título "Faça parte da comunidade mais saudável do Brasil" | Autoridade e promessa no primeiro segundo |
| 2 | **Plataforma:** print da área de cursos, 3 benefícios e o botão principal | Objetivo nº 1, por isso é o bloco mais forte |
| 3 | **Campanha ativa** *(só quando houver)* | Ação com prazo pede urgência, então fica logo abaixo do principal. Sem campanha, o bloco some |
| 4 | **Aula gratuita** | Segunda chance para quem não clicou no principal |
| 5 | **Grupo VIP** | Quem não comprou nem viu a aula fica por perto e recebe as próximas ações |
| 6 | **Fale com nosso time** | Dá ao aluno com dúvida um caminho direto, fora do direct |
| 7 | **Marcas parceiras** | Secundário, vem depois dos caminhos da marca |
| 8 | **Carrossel de capas** | Mostra a variedade de conteúdos e reforça a autoridade |
| 9 | **Rodapé:** Instagram do Dr., CRM e o aviso educativo | Fechamento e conformidade |

---

## 4. Para onde cada botão leva

| Botão | Intenção | Destino | Prioridade | `utm_content` | Sucesso = |
|---|---|---|---|---|---|
| Quero entrar para A Nova Saúde | Converter em aluno | página da plataforma | 1º | `plataforma` | venda |
| Campanha ativa *(variável)* | Vender a ação do momento | por campanha | 1º–2º | nome da ação | venda |
| Assista a uma aula gratuita | Capturar quem ainda não compra | webinário | 2º | `aula-gratuita` | inscrição e venda do produto seguinte |
| Entre para o grupo VIP | Reter quem ainda não comprou | grupo VIP | 2º–3º | `grupo-vip` | entrada no grupo e venda nas ações seguintes |
| Fale com nosso time | Suporte e dúvidas de compra | WhatsApp | 3º | — | conversa com "Vim pela bio" |
| Conhecer a VermeFree | Indicar o parceiro | loja | 4º | `vermefree` | venda com a UTM da A Nova Saúde |
| Conhecer a Botanika | Indicar o parceiro | loja | 4º | `botanika` | venda com a UTM da A Nova Saúde |
| @drwilliamaraujo (rodapé) | Conectar com o Dr. e reforçar a autoridade | Instagram | 5º | — | — |

Todos os destinos ficam num lugar só: [`js/links.js`](js/links.js). Botão sem link definido não vai ao ar quebrado: ele não leva a lugar nenhum e ganha uma etiqueta visível, que denuncia o erro antes de publicar.

---

## 5. Como falamos

- **Tom:** direto, premium e com autoridade médica, sem exagero.
- **Prova social:** "+4.900 alunos ativos", que é a base real da plataforma. Atualizar quando mudar.
- **Frases-chave:** "Faça parte da comunidade mais saudável do Brasil." · "Trilhas, aulas e comunidade em um só lugar." · "Assista a uma aula gratuita." · "Fale com nosso time."
- **Saúde (publicidade médica, regras do CFM):** não prometer cura nem resultado, não usar antes e depois, manter o CRM visível e o aviso "Conteúdo educativo. Não substitui a consulta médica."

---

## 6. Como a página se parece

<p align="center"><img src="docs/readme/marca.webp" alt="Paleta de cores, tipografia e hierarquia dos botões da página" width="100%"></p>

- **Base:** a identidade das artes do Instagram da A Nova Saúde, porque é de lá que vem o clique.
- **Cores:** azul-escuro `#0D4A8A` (fundo), azul médio `#1A6CB5` e branco. O ciano `#04B4FC`, cor do átomo do logo, aparece só nos destaques.
- **Fontes:** Playfair Display nos títulos e Inter no corpo.
- **Alinhamento:** à esquerda. Só a frase do carrossel e o rodapé são centralizados.
- **Exceção proposital:** o degradê do topo (foto → azul).
- **Parceiros:** cada marca usa as próprias cores (VermeFree em verde, Botanika em azul-royal).

---

## 7. Regras do que pode entrar

Uma página de links perde força quando vira uma lista de tudo. Antes de adicionar algo:

1. **Serve ao [objetivo](#1-por-que-a-página-existe)?** Ajuda quem ainda não é aluno a entrar, ou ajuda o aluno? Se não ajuda nenhum dos dois, não entra.
2. **Um único botão cheio**, o da plataforma.
3. **No máximo uma campanha ativa por vez.**
4. **Página curta.** Se entra um bloco novo, avaliar se outro deve sair.
5. **Todo link novo entra pelo `links.js`**, então já nasce com UTM.

---

## 8. Como medimos

**Objetivo da medição:** saber quanto a bio gera, do clique até a venda, em cada botão, inclusive nos parceiros.

<p align="center"><img src="docs/readme/rastreio.webp" alt="Fluxo da UTM: clique no botão, links.js monta a UTM, URL final com os parâmetros, destino; e onde os números são lidos" width="100%"></p>

**Padrão de UTM** (sempre igual, em minúsculo e sem acento). Ninguém digita: o [`js/links.js`](js/links.js) monta sozinho.

| Parâmetro | Valor |
|---|---|
| `utm_source` | `instagram` |
| `utm_medium` | `bio` |
| `utm_campaign` | `ans-links`, ou o nome da ação quando houver campanha ativa (ex.: `zero-toxinas-dez26`) |
| `utm_content` | o nome do botão, conforme a [tabela de botões](#4-para-onde-cada-botão-leva) |

**Casos especiais**
- **Link que já tem parâmetros** (ex.: o `cmpid` da Botanika): o código mantém o que existe e só troca as UTMs antigas pelas da bio.
- **Parceiros:** VermeFree e Botanika registram a UTM nas vendas e repassam os números.
- **WhatsApp:** o link `wa.me` não guarda UTM. Por isso ele abre com a mensagem pronta "Olá! Vim pela bio da A Nova Saúde.", e o time conta as conversas que chegam assim.
- **Visitas:** Vercel Analytics, que não usa cookies.

**Linha de base:** antes de trocar a bio, anotar os toques no link da bio dos últimos 30 dias (Insights do Instagram). A meta nasce da comparação com esse número.

<p align="center"><img src="docs/readme/rotina.webp" alt="Ciclo de medição (linha de base, semanal, mensal, decisão, histórico) e o passo a passo para ligar e desligar uma campanha" width="100%"></p>

| Ritmo | O que olhar |
|---|---|
| **Semanal** | Cliques por botão e o que mudou no perfil na semana |
| **Mensal** | Cliques × vendas por botão, parceiros e campanha ativa, e o que ajustar na página |

---

## 9. Arquitetura

Site estático: sem framework, sem build e sem banco de dados. Rápido, barato e simples de manter.

<p align="center"><img src="docs/readme/arquitetura.webp" alt="Arquitetura: links.js e main.js alimentam o index.html, que recebe o visual de style.css e fonts; e o caminho VS Code, git push, GitHub, Vercel, no ar" width="100%"></p>

| Camada | Ferramenta | Para quê |
|---|---|---|
| Estrutura | **HTML5** semântico | conteúdo e blocos, comentados em português |
| Visual | **CSS3** puro (variáveis, flexbox, grid, `@keyframes`, `mask-image`) | cores, layout, degradê, carrossel infinito |
| Dados | **`js/links.js`** | todos os links, UTMs, suporte e campanha num lugar só |
| Comportamento | **`js/main.js`** (JavaScript puro) | aplica links e UTMs, liga a campanha, duplica o carrossel |
| Fontes | **Locais** em `fonts/` (Playfair Display + Inter, só caracteres do português) | sem depender do Google e sem "pulo" do texto |
| Imagens | **WebP** (Python + Pillow) | cerca de 45% mais leves que JPG |
| Compartilhamento | **Open Graph** + `og.jpg` (1200×630) | cartão com imagem e título no WhatsApp e no direct |
| Segurança | **`vercel.json`** | CSP, HSTS, anti-iframe, Permissions-Policy, cache ([SEGURANCA.md](SEGURANCA.md)) |
| Editor | **VS Code** + **Live Server** | editar e ver ao vivo |
| Versionamento | **Git + GitHub** | histórico e backup |
| Hospedagem | **Vercel** | publica sozinha a cada push |
| Medição | **UTMs** + **Vercel Analytics** | ver [Como medimos](#8-como-medimos) |
| Apoio | **Claude** | código, copy, imagens e documentação |

```
ans-links-bio-site/
├── index.html      → estrutura e conteúdo da página
├── css/
│   └── style.css   → todo o visual: cores, layout, degradê, animações, @font-face
├── js/
│   ├── links.js    → TODOS os links, UTMs, suporte e campanha ativa (editar aqui)
│   └── main.js     → aplica os links/UTMs, liga a campanha, carrossel
├── fonts/          → Playfair Display e Inter (.woff2)
├── img/            → fotos, logo, print da plataforma, parceiros (WebP)
│   ├── og.jpg      → imagem de compartilhamento (fica em JPG: nem todo app lê WebP no cartão)
│   └── capas/      → capas dos produtos (carrossel)
├── docs/readme/    → imagens deste README (não vão para o site)
├── vercel.json     → cabeçalhos de segurança e cache
├── .gitignore      → o que NUNCA sobe para o GitHub (senhas, chaves, arquivos do Mac, material interno)
├── .vercelignore   → o que sobe para o GitHub mas NÃO vira página pública (README, SEGURANCA, docs)
├── SEGURANCA.md    → explica o vercel.json, linha por linha
└── README.md       → este documento
```

**Por que o JavaScript está separado em dois arquivos:** o `links.js` só tem dados, então trocar um link não arrisca quebrar a lógica. O `main.js` só tem lógica e quase nunca muda.

---

## 10. Qualidade: performance e segurança

<p align="center"><img src="docs/readme/qualidade.webp" alt="Notas do Lighthouse: 99 em Performance e 100 em Acessibilidade, Boas práticas e SEO; métricas e cabeçalhos de segurança" width="100%"></p>

**Decisões que levaram a esses números**

| Técnica | Onde | Efeito |
|---|---|---|
| Imagens em WebP | `img/` | página de ~622 KB para ~358 KB |
| `fetchpriority="high"` na foto do topo | `index.html` | o navegador baixa primeiro o que aparece primeiro |
| `loading="lazy"` no resto | `index.html` | print, parceiros e capas só baixam quando a pessoa rola |
| `width` e `height` em todas as imagens | `index.html` | o espaço fica reservado e nada "pula" (mudança de layout = 0) |
| Fontes locais com `preload` | `fonts/` + `index.html` | texto em 0,8 s, sem esperar o Google |
| Nenhum script ou estilo dentro do HTML | `index.html` | permite uma CSP rígida, que bloqueia código injetado |
| Links externos com `noopener noreferrer` | `main.js` | a página de destino não controla a aba da página |
| Cache por tipo de arquivo | `vercel.json` | fontes por 1 ano, imagens por 30 dias, CSS e JS por 1 hora |

**Regra de ouro da segurança:** tudo que for de fora (pixel do Meta, Google Analytics, vídeo embutido) precisa ter o domínio liberado na CSP do `vercel.json`. Se não estiver liberado, o navegador bloqueia sem avisar. Detalhes em [SEGURANCA.md](SEGURANCA.md).

**O que é público por natureza:** tudo que a página usa (HTML, CSS, JS, imagens) o navegador precisa baixar, então qualquer pessoa vê. Senha ou token nunca entra nesses arquivos.

---

## 11. Rodar no seu computador

Não precisa instalar nada além do VS Code.

1. Clonar o repositório: `git clone` e abrir a pasta no VS Code.
2. Instalar a extensão **Live Server** e clicar em **Go Live**. A página abre no navegador e atualiza sozinha a cada salvamento.
3. Para testar como no celular: F12 › ícone de celular (modo dispositivo).
4. Para medir: F12 › aba **Lighthouse** › Mobile › Analyze.

> No Live Server, os cabeçalhos do `vercel.json` não se aplicam. Eles só valem na Vercel.

---

## 12. Como manter e atualizar

**Para achar um bloco:** cada um está marcado no `index.html` com um comentário `<!-- ===== NOME ===== -->`. O visual fica em `css/style.css`, com o mesmo nome no comentário.

| Quero… | Como fazer |
|---|---|
| Trocar o link de um botão | No `js/links.js`, trocar só a `url` dele (link limpo, sem UTM). A UTM é montada sozinha |
| Colocar uma campanha no ar | No `js/links.js`, preencher `CAMPANHA` e mudar `ativa: true`. Para tirar do ar: `ativa: false` (passo a passo no [diagrama da rotina](#8-como-medimos)) |
| Adicionar um produto novo | Capa em `img/capas/` em **.webp** (240×353; converter em squoosh.app, qualidade 80) e uma linha no carrossel |
| Trocar uma imagem | Usar um nome de arquivo novo (ex.: `hero-v2.webp`), porque as imagens ficam 30 dias no cache do celular |
| Adicionar uma ferramenta externa (pixel, analytics) | Liberar o domínio na CSP do `vercel.json` (ver [SEGURANCA.md](SEGURANCA.md)) |
| Atualizar a prova social | Trocar o número de alunos no topo e no card da plataforma |

Toda decisão nova que mude a estratégia entra em [Decisões de projeto](#13-decisões-de-projeto).

---

## 13. Decisões de projeto

As escolhas que definiram a página, e o porquê de cada uma.

| Decisão | Por quê |
|---|---|
| Estrutura curta, inspirada na bio do Dr. William | Página de links perde força quando vira lista; cada bloco tem um papel no funil |
| Identidade das artes do Instagram, não a do site | A página conversa com o lugar de onde vem o clique |
| Topo com a foto do fundador que se apaga no azul | Autoridade e promessa no primeiro segundo, com acabamento premium |
| Plataforma acima de tudo, com um único botão cheio | Hierarquia clara: o objetivo nº 1 nunca disputa atenção |
| Aula gratuita e grupo VIP como segunda e terceira chance | Captura e retém quem ainda não está pronto para comprar |
| Parceiros como indicação, sem cupom | Mantém o foco na A Nova Saúde e mede a venda pela UTM |
| Bloco de campanha que liga e desliga | A bio vira vitrine de cada ação sem redesenhar a página |
| Links e UTMs centralizados em `js/links.js` | Um lugar só para trocar links; UTM sem erro de digitação |
| HTML, CSS e JS separados, sem nada embutido | Código organizado e base para uma CSP rígida |
| Site estático na Vercel | Rápido, sem custo de servidor e publicado a cada push |
| Imagens WebP, fontes locais e carregamento priorizado | Abre rápido no 4G: menos gente desiste antes de clicar |
| Cabeçalhos de segurança no `vercel.json` | Bloqueia código injetado, força HTTPS e impede a página de ser embutida |
| Open Graph com imagem própria | O link compartilhado vira um cartão com a cara da marca |
| `.gitignore` e `.vercelignore` | Nada sensível no repositório; documentação fora do site público |


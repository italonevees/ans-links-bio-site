/* =========================================================
   links.js — TODOS os destinos da página num lugar só.
   Para trocar um link: mude só a linha dele aqui.
   A UTM é montada sozinha (função montarLink, no fim do arquivo).
   Padrão de UTM: ver README.md › "Como medimos".
   ========================================================= */

// 1) UTM padrão da página (vale para todos os botões)
const UTM_PADRAO = {
  utm_source: 'instagram',
  utm_medium: 'bio',
  utm_campaign: 'ans-links',
};

// 2) Destinos. "url" = link limpo. "content" = nome do botão na UTM (utm_content).
//    url vazia ('') = link ainda não definido: o botão fica marcado como provisório.
const LINKS = {
  plataforma:   { url: 'https://anovasaude.com.br/a-nova-saude-ans-bio-pv', content: 'plataforma' },
  aulaGratuita: { url: '', content: 'aula-gratuita' },                       // ⏳ link do webinário
  grupoVip:     { url: '', content: 'grupo-vip' },                           // ⏳ link do grupo VIP
  vermefree:    { url: 'https://l.vermefree.com.br/vermefree-vf-stories', content: 'vermefree' },
  botanika:     { url: 'https://botanikabrasil.com.br/collections/todos-de-a-z?cmpid=6af329351b72ea4a0fa524d0', content: 'botanika' },
  instagram:    { url: 'https://www.instagram.com/drwilliamaraujo/', semUtm: true },
};

// 3) Suporte pelo WhatsApp: WhatsApp não guarda UTM, então medimos pela mensagem pronta.
const SUPORTE = {
  numero: '',   // ⏳ só números, com 55 + DDD. Ex.: '5571999999999'
  mensagem: 'Olá! Vim pela bio da A Nova Saúde.',
};

// 4) Campanha ativa: troque os dados e mude "ativa" para true. Para tirar do ar: false.
const CAMPANHA = {
  ativa: false,
  rotulo: 'Campanha do mês',
  titulo: 'Protocolo Zero Toxinas',
  texto: '+2.300 alunos · bônus Manual da Desparasitação',
  imagem: 'img/capas/protocolo-zero-toxina.webp',
  botao: 'Quero o Zero Toxinas',
  url: 'https://anovasaude.com.br/lp/pv16-07-protocolo-zero-toxinas-vendas/',
  campanha: 'zero-toxinas-dez26',   // vira o utm_campaign desta ação
};

// ---------------------------------------------------------
// Monta o link final: pega a url limpa e acrescenta (ou substitui) as UTMs.
// URLSearchParams cuida de "?" e "&" sozinho, e mantém outros parâmetros (ex.: cmpid).
function montarLink(url, content, campanha) {
  const destino = new URL(url);
  const utm = { ...UTM_PADRAO, utm_content: content };
  if (campanha) utm.utm_campaign = campanha;
  for (const [chave, valor] of Object.entries(utm)) destino.searchParams.set(chave, valor);
  return destino.toString();
}

function linkWhatsApp() {
  return 'https://wa.me/' + SUPORTE.numero + '?text=' + encodeURIComponent(SUPORTE.mensagem);
}

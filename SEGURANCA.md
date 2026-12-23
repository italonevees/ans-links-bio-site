# Segurança da página · A Nova Saúde

Este guia explica o arquivo `vercel.json`. Ele **só vale quando a página estiver na Vercel**: no localhost e na prévia nada muda.

> JSON não aceita comentários, por isso a explicação fica aqui.

## Cabeçalhos de segurança (valem para todas as páginas: `"source": "/(.*)"`)

| Cabeçalho | O que faz | Por que importa |
|---|---|---|
| `Content-Security-Policy` (CSP) | Lista branca do que o navegador pode carregar | Se alguém injetar um script de fora, o navegador **bloqueia** |
| `Strict-Transport-Security` (HSTS) | Obriga HTTPS por 2 anos | Sempre com cadeado, sem versão "http" insegura |
| `X-Frame-Options: DENY` | Proíbe a página dentro de iframe | Ninguém "embute" a página num site falso para enganar o clique |
| `X-Content-Type-Options: nosniff` | O navegador respeita o tipo de cada arquivo | Evita que uma imagem seja executada como script |
| `Referrer-Policy` | Manda só o domínio (não o caminho completo) para os sites de destino | Privacidade, sem atrapalhar as UTMs (que vão no link) |
| `Permissions-Policy` | Desliga câmera, microfone, localização, pagamento | A página não usa, então ninguém pode usar |
| `Cross-Origin-Opener-Policy` | Isola a aba da página | Outra aba não consegue mexer na nossa |

### A CSP, parte por parte

| Regra | Liberado | Para quê |
|---|---|---|
| `default-src 'self'` | só nossos arquivos | padrão: tudo bloqueado, menos o que é nosso |
| `script-src 'self'` | `js/links.js` e `js/main.js` | **nenhum** script inline ou de fora |
| `style-src 'self'` | só o `css/style.css` | |
| `font-src 'self'` | só as fontes da pasta `fonts/` (Playfair e Inter, guardadas no projeto) | |
| `img-src 'self' data:` | nossas imagens | |
| `connect-src 'self'` | Vercel Analytics (mesmo domínio) | |
| `object-src 'none'`, `base-uri 'self'`, `form-action 'none'`, `frame-ancestors 'none'` | nada | fecha portas que a página não usa |

**Regra de ouro:** se um dia adicionarem algo de fora (pixel do Meta, Google Analytics, vídeo do YouTube), **o domínio dele precisa entrar na CSP**, senão o navegador bloqueia em silêncio. Sempre que algo "não carregar" depois do deploy, olhe o Console do navegador (F12 › Console): a mensagem de CSP diz o que foi bloqueado.

## Cache (velocidade)

| Arquivos | Guardado no celular por | Por quê |
|---|---|---|
| `img/` | 30 dias | imagens quase não mudam |
| `fonts/` | 1 ano | fonte nunca muda; se trocar, mude o nome do arquivo |
| `css/` e `js/` | 1 hora | mudam mais (links, campanha); 1h garante que a mudança chega rápido |

> Trocou uma imagem e ela não atualizou? Mude o nome do arquivo (ex.: `hero-v2.jpg`) e atualize no HTML.

## Outras proteções já no código

- Links externos com `rel="noopener noreferrer"` (aplicado pelo `main.js`).
- Nenhum script inline: todo JS está em arquivos (por isso a CSP pode ser rígida).
- Nenhuma senha, token ou dado de cliente no código. **Nunca** colocar.

## Como testar depois de publicar

1. Abrir **securityheaders.com**, colar o endereço `.vercel.app` → meta: nota **A** ou **A+**.
2. Abrir a página no Chrome › F12 › Console → **nenhum erro vermelho** de CSP.
3. Clicar em cada botão → abre em nova aba, com a UTM no endereço.

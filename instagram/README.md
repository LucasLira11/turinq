# Turinq no Instagram — identidade visual

As peças prontas estão em `exportar/` (PNG no tamanho certo para postar). Elas saem de
`pecas.html`: para mudar um texto, edite lá e rode `npm run instagram` (ou
`npm run instagram -- post-01` para gerar só uma). Na primeira vez, num computador novo:
`npx playwright install chromium`.

`exportar/previa-perfil.png` mostra como o perfil fica com os 9 primeiros posts.

## O conceito: "Visor"

O site da Turinq é um plano-sequência: a esfera do logo vira um globo, mergulha no território
e termina nas telas. No Instagram, **cada post é um quadro desse filme**, visto por um visor de
mapa. É isso que faz alguém reconhecer a Turinq no feed antes de ler o nome:

| Elemento | Como aparece | De onde vem no site |
|---|---|---|
| Cantos de visor | 4 cantos em L, na cor de acento, a 48 px da borda | o enquadramento do "filme" |
| HUD | linha mono em caixa alta no topo e na base: minutagem, coordenadas, contador `01/05` | timecode `00:12 · 20+ anos` e o HUD do mergulho |
| Curvas de nível | linhas verde-água ao fundo, com uma curva "mestra" a cada cinco | relevo do ato Território |
| Faceta ▲ | o marcador de toda lista | `FacetBullet` do site |
| Objetos 3D | esfera, esfera aberta, globo de pontos, relevo, telas, facetas | capturados do próprio site (`assets/3d/`) |
| Palavra em realce | o fim da frase em verde-água (escuro) ou aço (claro) | os títulos do site |

## Cores

| Nome | Hex | Uso |
|---|---|---|
| Noite | `#0B0E16` | fundo dos posts escuros (geotecnologia, chamadas) |
| Papel | `#F2F3F6` | fundo dos posts claros (sindical, processo) |
| Prata | `#E9ECF2` | variação do claro (números) |
| Tinta | `#1A1D29` | texto no claro |
| Marca | `#4E5472` | números grandes, logo no claro |
| Aço | `#3F6A8A` | acento no claro |
| GIS | `#7FD1C7` | acento no escuro: realce, cantos, curvas. **Nunca como texto sobre o claro** (pouco contraste) |

Regra do grid: escuro e claro se alternam em **diagonal** (ver a prévia). Assim o perfil inteiro
vira um padrão, e não uma pilha de posts soltos.

## Tipografia (as mesmas do site)

- **Unbounded** SemiBold — títulos. Grande (76–124 px numa peça de 1080), entrelinha apertada,
  no máximo 4 linhas.
- **Manrope** — texto corrido, 32–38 px. Nunca abaixo de 28 px: no celular fica ilegível.
- **JetBrains Mono** — HUD, rótulos e contadores, caixa alta e espaçada.

## Formatos e áreas seguras

| Peça | Tamanho | Cuidado |
|---|---|---|
| Post e carrossel | 1080 × 1350 (4:5) | o grid do perfil mostra 3:4 e corta as laterais: nada importante a menos de 96 px da borda |
| Story | 1080 × 1920 | os 250 px de cima e os 340 px de baixo ficam livres (nome do perfil e campo de resposta) |
| Capa de Reels | 1080 × 1920 | o grid mostra só o meio: título entre 290 e 1630 px de altura |
| Foto de perfil | 1080 × 1080 | aparece em círculo pequeno: só o monograma |
| Capa de destaque | 1080 × 1920 | só o círculo central aparece: ícone no meio |

## O que chama atenção (e por que cada peça é como é)

1. **Carrossel panorâmico** (`carrossel-gis-1…5`): as curvas de nível e o globo atravessam de um
   slide para o outro. Quem vê o globo cortado no primeiro slide arrasta para ver o resto — e o
   Instagram entrega mais o post que é arrastado.
2. **Gancho no primeiro slide**: uma pergunta ou número grande (`4 sinais…`, `Um mapa que responde
   perguntas`). O primeiro slide só precisa fazer a pessoa arrastar.
3. **Conteúdo para salvar**: o carrossel sindical é uma lista útil para a diretoria ("Salve para
   mostrar à diretoria"). Salvamentos e compartilhamentos pesam mais que curtidas.
4. **O 3D do site no feed**: nenhum concorrente tem esses objetos. Eles são a assinatura visual.
5. **Uma chamada só por peça**: WhatsApp. Sem listas de contatos.

## Pilares de conteúdo

| Pilar | Tom | Fundo | Exemplos |
|---|---|---|---|
| Geotecnologia | educativo, "o território como dado" | Noite | carrossel GIS, projeto de rastreamento |
| Área sindical | prático, fala com a diretoria | Papel | post sindical, carrossel dos 4 sinais |
| Sites e sistemas | confiança, "software que dura" | Papel/Prata | números, processo |
| Bastidores (Reels) | humano, mostra o 3D sendo feito | Noite | capa de Reels |

Ritmo sugerido: 2 posts por semana (um escuro, um claro) + stories 3× por semana.

## Ordem de publicação dos 9 primeiros

Do primeiro ao último (o último fica no topo do perfil):

1. `post-01-apresentacao`
2. `carrossel-gis-1…5` (5 imagens num post)
3. `post-03-sindical`
4. `post-02-numeros`
5. `carrossel-sindical-1…6` (6 imagens num post)
6. `post-04-projeto`
7. Reels de bastidores: vídeo pronto `reels-bastidores.mp4` (30 s, sem som) com a capa `capa-reels`
8. `post-05-processo`
9. `post-06-chamada`

## Stories e destaques

Cada destaque precisa de pelo menos um story. Os 13 stories já vêm separados por destaque:

| Destaque | Stories |
|---|---|
| Sites | `story-11-site-novo` (adesivo Link para o site), `story-08-servicos` |
| Sindical | `story-12-cliente-sindiserf` e `story-13-sindiserf-site` (cliente real; prints de sindiserfrj.org.br em `assets/clientes/`), `story-04-enquete` (adesivo Enquete), `story-02-pergunta` (adesivo Perguntas), `story-07-dica-sindical` |
| GIS | `story-05-quiz-gis` (adesivo Quiz), depois `story-06-resposta-gis` |
| Projetos | `story-09-projeto`, `story-10-bastidores` |
| Contato | `story-03-whatsapp` (adesivo Link para wa.me/5522997793222) |
| — | `story-01-novo-post`, depois de cada post |

## Reels

`reels-bastidores.mp4` é a home do site gravada quadro a quadro em 1080×1920, terminando na tela `reels-final`.
Para gravar de novo: `npm run build && npx next start -p 3100`, então `node instagram/gerar-reels.mjs 810 /tmp/quadros` e
`ffmpeg -framerate 30 -i /tmp/quadros/f%04d.jpg -loop 1 -t 3.5 -framerate 30 -i instagram/exportar/reels-final.png -f lavfi -t 31 -i anullsrc=r=44100:cl=stereo -filter_complex "[0:v]format=yuv420p[a];[1:v]format=yuv420p,fps=30[b];[a][b]xfade=transition=fade:duration=0.6:offset=26.4[v]" -map "[v]" -map 2:a -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a aac -shortest -movflags +faststart instagram/exportar/reels-bastidores.mp4`.

## Legendas prontas

**post-01 · apresentação**
> Do site institucional ao mapa do território. 🌐
> Há mais de 20 anos a Turinq desenvolve sites, sistemas e soluções em geotecnologia — com atuação especial na área sindical.
> A partir de hoje, a gente mostra aqui o que acontece por trás das telas.
> 👉 Fale com quem desenvolve: link na bio.

**carrossel-gis**
> Um mapa pode responder perguntas: onde, quanto e o que muda. 🗺️
> Arraste para ver 4 jeitos de transformar localização em decisão — de mapas web interativos a sistemas com base GIS.
> Tem um território para entender? Chama no WhatsApp (link na bio).

**post-03 · sindical**
> O site da sua entidade trabalha por ela — ou dá trabalho? 📣
> Notícias publicadas pela própria equipe, filiação online, convênios organizados e a migração do site antigo sem perder o histórico.
> Fale com a Turinq: link na bio.

**post-02 · números**
> Mais de 20 anos escrevendo software que dura.
> 20+ anos de mercado · 15+ projetos entregues · 98% de satisfação · 5+ especialistas.

**carrossel-sindical**
> 4 sinais de que o site do sindicato parou no tempo — e a saída para cada um. 👇
> Salve e mostre para a diretoria. Se a sua entidade se reconheceu em algum, a gente conversa (link na bio).

**post-04 · projeto**
> Saber onde cada transporte está, agora. 📍
> Um dos projetos da Turinq: aplicativo de monitoramento e localização de transportes, otimizado com Inteligência Artificial.

**post-05 · processo**
> Do primeiro esboço ao sistema no ar: diagnóstico, projeto, entrega e suporte. Depois do lançamento, seguimos junto.

**post-06 · chamada**
> Vamos mapear o seu próximo projeto? WhatsApp (22) 99779-3222 · turinq.tecnologia@gmail.com — ou toque no link da bio.

Hashtags (3 a 5 por post, no fim da legenda): `#geotecnologia #gis #arcgis #sindicato
#desenvolvimentoweb #sistemasweb #portalsindical #tecnologia`.

## Bio sugerida

```
Turinq · Tecnologia e Desenvolvimento
Sites, sistemas e geotecnologia há 20+ anos.
▲ Portais sindicais ▲ Sistemas sob medida ▲ GIS
↓ Fale com quem desenvolve
```
Link: WhatsApp (`wa.me/5522997793222`) ou o site, quando o domínio estiver no ar.
Botões de contato do perfil: WhatsApp (22) 99779-3222 e e-mail turinq.tecnologia@gmail.com.

## Antes de postar, confira

- Nenhuma peça tem número inventado: os números que aparecem (20+, 15+, 98%, 5+) são os do
  site. Se tiver um dado real de projeto para mostrar, ele pode entrar no slide 4 do carrossel GIS.
- Coordenadas `22.00°S · 43.00°W` são as do mergulho do site (Sudeste do Brasil).

## Arquivos

- `pecas.html`, `estilo.css` — as peças e o estilo (edite aqui)
- `grade.html` — prévia do perfil
- `gerar.mjs` — gera os PNGs (`npm run instagram`)
- `gerar-curvas.mjs` — refaz as curvas de nível (`node instagram/gerar-curvas.mjs`)
- `gerar-logos.mjs` — exporta o logo do site em SVG (`node --experimental-strip-types instagram/gerar-logos.mjs`)
- `assets/3d/` — objetos 3D capturados do site, com fundo transparente
- `exportar/` — as imagens finais

# Portfólio | Pedro Henrique Oliveira

Site de portfólio pessoal: projetos, stack e trajetória como desenvolvedor
front-end.

Construído com **React 19 + TypeScript + Vite + Tailwind CSS v4**.

---

## Rodando localmente

```bash
npm install     # só na primeira vez
npm run dev     # http://localhost:5173
```

| Comando           | O que faz                                               |
| ----------------- | ------------------------------------------------------- |
| `npm run dev`     | Servidor de desenvolvimento com hot reload              |
| `npm run build`   | Checa os tipos e gera a versão de produção em `dist/`   |
| `npm run preview` | Serve o `dist/` localmente, pra conferir antes de subir |
| `npm run lint`    | Só a checagem de tipos, sem gerar arquivo               |

---

## Como deixar o site com a sua cara

### 1. O conteúdo

**Praticamente tudo que aparece na tela mora em um arquivo só:**
[`src/data/content.ts`](src/data/content.ts).

Nome, frases, projetos, stack, trajetória e links: todos saem dali. Nenhum
texto está escrito dentro dos componentes. Edite esse arquivo e o site inteiro
se atualiza sozinho.

> Por que assim? Porque separar **dados** de **apresentação** é o que permite
> você atualizar o portfólio em dois minutos, um ano depois, sem reler nenhum
> componente React. É a mesma ideia por trás de um CMS, só que num arquivo.

Comece por estes campos:

| Onde                | O que trocar                                                    |
| ------------------- | --------------------------------------------------------------- |
| `site`              | Seu nome, cargo, cidade, e-mail                                  |
| `site.nameLines`    | Como o nome quebra em linhas no topo. Ajuste pro **seu** nome |
| `about`             | Seus parágrafos, números de destaque e ficha técnica             |
| `stack` e `marquee` | As tecnologias que você realmente usa                            |
| `projects`          | Seus projetos (`links: []` esconde os links e mostra um aviso)   |
| `timeline`          | Sua trajetória. `current: true` marca o que está em andamento   |
| `certifications`    | Certificações, exibidas no fim da seção Trajetória               |
| `socials`           | GitHub, LinkedIn, e-mail                                         |

Não esqueça de trocar também o `<title>` e as meta tags em
[`index.html`](index.html), que é o que aparece no Google e ao compartilhar o link.

### 2. As cores e o tema

**No Tailwind v4 não existe `tailwind.config.js`.** A configuração toda vive num
bloco `@theme` dentro de [`src/styles/global.css`](src/styles/global.css), em
CSS puro:

```css
@theme {
  --color-ink: #0d1628;    /* fundo azul-marinho → bg-ink, text-ink */
  --color-paper: #e9e0c9;  /* texto creme        → text-paper       */
  --color-accent: #b8894e; /* bronze  → bg-accent, text-accent, border-accent */
  --color-forest: #15321f; /* verde-garrafa da faixa de stack       */
}
```

Paleta de alfaiataria: azul-marinho, verde-garrafa, dourado envelhecido e creme.
**Uma única cor quente (o dourado) sobre bases frias e escuras**, e ela só
aparece no que importa. É a economia do dourado que faz ele valer alguma coisa;
espalhado por tudo, viraria amarelo.

Cada variável ali **vira uma classe utilitária automaticamente**. Trocar
`--color-accent` repinta cada detalhe de destaque da página de uma vez, inclusive
as variações de opacidade tipo `text-accent/80`.

O mesmo vale para a tipografia (`--text-hero` → `text-hero`), o espaçamento
(`--spacing-gutter` → `px-gutter`) e as animações (`--animate-marquee` →
`animate-marquee`).

### 3. As capas dos projetos

Cada projeto tem um campo `swatch: ['#cor1', '#cor2']` que gera a capa abstrata
por CSS: sem imagem, sem download, sem layout shift.

As cores foram escolhidas dentro da paleta da marca: dourado sobre marrom,
verde sobre verde-escuro, creme sobre madeira. Se colocar cores de fora dela, a
seção de projetos descola do resto do site.

Projetos com prints usam o swatch como moldura e mostram as telas por cima.
Coloque os arquivos em `public/projects/<id>/` (webp, na largura em que foram
capturados) e preencha no projeto:

- `images`: lista de `{ src, alt, width, height }`, a primeira é a principal;
- `device`: `'phone'` mostra até 3 telas lado a lado, `'tablet'` mostra até 2.

O `alt` descreve o que a tela mostra, e `width`/`height` evitam layout shift.
Nenhum print pode mostrar dado real de cliente.

---

## Estrutura

```
src/
├── data/content.ts         ← TODO o conteúdo do site
├── styles/global.css       ← @theme do Tailwind: cores, fontes, escalas, animações
├── hooks/
│   ├── useReveal.ts         ← anima elementos ao entrar na tela
│   ├── useActiveSection.ts  ← destaca a seção atual no menu
│   └── useScrollProgress.ts ← barra de progresso do topo
├── utils/
│   ├── emphasize.tsx        ← transforma *texto* em ênfase, sem usar innerHTML
│   └── delays.ts            ← escadinha de atrasos das animações
├── components/             ← só .tsx; o estilo vive nas classes
└── App.tsx                 ← monta as seções na ordem
```

### Os três utilitários próprios

O Tailwind cobre quase tudo, mas três coisas se repetiam demais para ficarem
escritas por extenso em cada componente. Elas estão no fim do `global.css`,
declaradas com `@utility`, a forma oficial do v4 de estender o framework
(aceitam variantes normalmente: `hover:wonk`, `md:reveal`):

| Classe        | O que faz                                                            |
| ------------- | -------------------------------------------------------------------- |
| `reveal`      | Elemento nasce deslocado e sobe quando entra na tela                  |
| `wonk`        | Liga o eixo *WONK* da fonte Fraunces (as formas mais expressivas)     |
| `glow-accent` | O brilho quente radial usado no topo e no rodapé                      |

---

## Decisões técnicas

- **Sem biblioteca de animação.** As transições são CSS puro disparado por um
  atributo (`data-visible`) que um único `IntersectionObserver` aplica. Menos
  JavaScript no bundle e nenhuma re-renderização do React durante o scroll.
- **O hero é a exceção, e não por acaso.** Ele anima no carregamento
  (`animate-*`), não no scroll. O nome fica dentro de um `overflow-hidden` e
  começa deslocado para fora dele, e o `IntersectionObserver` leva o recorte
  dos ancestrais em conta, então um elemento totalmente clipado **nunca**
  intersecta e a revelação nunca dispararia. Ele já está na primeira dobra;
  animar no load é o certo aqui.
- **Nada de nome de classe montado em runtime.** O Tailwind lê os arquivos-fonte
  e gera só as classes que encontra escritas por extenso, e `delay-${i * 75}`
  nunca funcionaria. Por isso [`utils/delays.ts`](src/utils/delays.ts) guarda as
  classes literais numa lista e indexa por ela.
- **Valor que vem dos dados vai em `style`, não em classe.** As cores de capa dos
  projetos (`swatch`) mudam por projeto, então viram `style={{ backgroundImage }}`
  em [`Projects.tsx`](src/components/Projects.tsx). Classe do Tailwind precisa ser
  estática; valor dinâmico é problema do inline style.
- **Acessibilidade não é opcional.** HTML semântico, `aria-labelledby` nas
  seções, foco visível, link de pular navegação (que aparece de verdade ao
  receber foco) e suporte a `prefers-reduced-motion`: quem desligou animação no
  sistema operacional vê a página parada.

---

## Publicando

### Vercel (mais simples)

Importe o repositório em [vercel.com/new](https://vercel.com/new). Ele detecta
o Vite sozinho. Nada a configurar.

### GitHub Pages

Como o repositório **não** se chama `pedrinzz10.github.io`, o site fica numa
subpasta, então é preciso avisar o Vite disso em
[`vite.config.ts`](vite.config.ts):

```ts
base: '/portifolio-site/',
```

Sem essa linha, o CSS e o JS são procurados na raiz do domínio e a página abre
em branco. Depois disso, `npm run build` e publique a pasta `dist/`.

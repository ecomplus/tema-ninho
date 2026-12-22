# Ninho — loja demo do nicho de bebê e infantil

Cópia do starter [`ecomplus/store`](https://github.com/ecomplus/store)
tematizada para **enxoval, quarto, passeio e alimentação** de bebê.

> **Página de segmento escrita; demo ainda NÃO publicada.**
> `/segmentos/bebe-e-infantil` (Bebê e infantil) já existe em `www.e-com.plus`, na branch
> `feature/beleza`, e aponta para `tema-ninho.web.app` — que ainda responde
> 404. **Publicar a demo antes de subir o site**, senão a página institucional
> sai com link morto.
>
> Não há marca em `src/config/brands.ts`: aquele arquivo é a camada das
> variantes `/demo/<slug>`, que é outra coisa. Nome, logo e domínio aqui são
> placeholders.

## A tese do tema: o eixo é FASE, não departamento

O catálogo infantil é organizado por departamento — enxoval, passeio,
alimentação — porque é assim que o **estoque** é organizado. Só que ninguém
compra assim. Quem compra pergunta *"meu filho tem 4 meses, o que serve
agora?"*, e a resposta atravessa todos os departamentos ao mesmo tempo.

A `FaseSection` é esse eixo transversal, e a etiqueta `.ui-fase` reaparece no
card para que o cliente aprenda o vocabulário numa tela e o reconheça nas
outras.

Os cortes seguem viradas de uso reais, não uma régua bonita:

| Fase | O que muda |
|---|---|
| Gestante | monta a lista |
| 0 a 3 meses | enxoval e berço |
| 3 a 6 meses | entra alimentação |
| 6 a 12 meses | senta e engatinha |
| 1 a 2 anos | já anda |

## O que é diferente aqui

| Peça | O que muda |
|---|---|
| `sections/FaseSection.astro` | Faixa de fases, com rolagem horizontal e `snap` no mobile. |
| `components/ProductCard.vue` | Etiqueta de fase **sobre a foto**, legível na varredura. |
| `components/ProductCard.vue` | Segundo botão: **lista de presentes**, ao lado do "adicionar". |
| `assets/style.css` | Botão em **pílula**, sem caixa alta — uppercase em tema infantil lê como aviso. |
| `tailwind.config.js` | Raio **0.875rem** (o maior do conjunto), neutro quente, fundo `#fdfbf7`. |

### Por que o botão de lista de presentes

Quem navega loja de bebê muitas vezes **não está comprando** — está montando a
lista do chá. Sem esse caminho no card a visita se perde. É a única variante do
conjunto com duas ações concorrentes na vitrine.

### Por que não é rosa e azul

A paleta pastel clássica do nicho é dividida por gênero, que hoje é atrito de
compra, e ela **some contra foto de enxoval**, que já é quase toda em tom
claro. O verde-sálvia dá contorno à foto; a terracota fica só para a ação.

O fundo é creme e não branco porque berçário fotografado em luz natural puxa
amarelo, e um fundo frio ao lado disso deixa a foto encardida.

## De onde vêm os dados

- **A especificação vem do cadastro.** Card, ficha do produto e filtros leem
  `product.specifications` por `src/lib/specs.ts` (fase, material, medida). Produto sem a chave
  simplesmente não mostra o dado. Na demo quem preenche é
  `demo-catalog/specs-curadas.mjs`.
- **A busca fica no nicho só na loja 1011**, que a demo divide com outros quinze
  temas. O recorte mora em `src/lib/escopo-demo.ts` e não vale em outra loja:
  lá a busca cobre o catálogo inteiro. Relacionados seguem a categoria do
  próprio produto em qualquer loja.
- As fases moram em `src/lib/fases.ts` e a faixa da home filtra por
  `specifications.fase`.

## Pendências conhecidas

- **A lista de presentes é explicação, não recurso.** `/p/lista-de-presentes`
  descreve o fluxo. Criar e compartilhar lista depende de aplicativo.

## Rodar

```bash
npm i
npm run dev                                   # http://localhost:3000
BUILD_OUTPUT=static npx cloudcommerce build --codebase ssr
```

## Armadilhas herdadas do conjunto

- `/s/<termo>` **não funciona no build estático** — usar `/s?q=<termo>`.
- Ícone que não casa **some em silêncio** no UnoCSS. No Solar não existe
  `gift`, só `gift-linear`, `gift-bold` etc. Na dúvida, forma prefixada:
  `i-solar-<nome>`.
- **Botão dentro de `<a>` navega ao clicar** — a linha de compra fica fora do
  `ALink`, e a moldura do card passou para a div que envolve os dois.
- `cloudcommerce build` **regenera o `firebase.json`** — buildar primeiro,
  escrever a config depois.

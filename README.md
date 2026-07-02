# efood

Clone funcional do projeto **efood** (React + Vite), consumindo a API
`https://api-ebac.vercel.app/api/efood/restaurantes` via AJAX (`fetch`).

## O que está implementado

- Listagem de restaurantes buscada via AJAX assim que a página carrega (`src/services/api.js` + `useEffect` em `src/App.jsx`).
- Modal de cardápio: ao clicar em "Ver cardápio" de um restaurante, abre um modal com a lista de pratos e o botão **Adicionar ao carrinho** em cada item (`src/components/RestaurantModal.jsx`).
- Modal de compra (o que você pediu no item 2): ao abrir o carrinho, o usuário passa pelo fluxo **carrinho → entrega → pagamento → confirmação do pedido**, tudo dentro do mesmo modal (`src/components/CartModal.jsx`).
- Estado do carrinho gerenciado via **Redux Toolkit** (`src/store/cartSlice.js` + `src/store/index.js`), com `Provider` configurado em `src/main.jsx`. As ações `addItem`, `removeItem`, `changeQuantidade` e `clearCart` alimentam o carrinho, e o valor total é sempre a soma do preço × quantidade de cada produto (`selectCartTotal`).

## Rodando localmente

```bash
npm install
npm run dev
```

## Sobre o layout do Figma

O link do Figma que você enviou exige login para ser visualizado, então não
consegui abrir o arquivo original. Construí a interface seguindo o padrão
visual clássico do projeto efood (cards de restaurante, modal de cardápio,
fluxo de carrinho/entrega/pagamento), com uma identidade visual própria
(vinho + dourado + serifada Fraunces). Se quiser que eu ajuste cores, fontes
ou espaçamentos para bater exatamente com o seu Figma, me mande um print das
telas ou exporte os tokens de cor/tipografia de lá que eu adapto o CSS.

## Passos 3, 4 e 5 — subir para o GitHub e fazer o deploy

Eu não tenho acesso à sua conta do GitHub nem da Vercel, então esses passos
precisam ser feitos por você (é rápido). Depois de baixar/copiar esta pasta:

### 3. Subir para o repositório

Se ainda não tem um repositório:

```bash
cd efood
git init
git add .
git commit -m "efood: listagem, modal de cardápio e modal de compra via AJAX"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/efood.git
git push -u origin main
```

Se já tem um repositório existente, copie os arquivos de `src/`,
`package.json`, `vite.config.js`, `index.html` e `vercel.json` para dentro
dele, e depois:

```bash
git add .
git commit -m "Adiciona modal de compra e integração com API via AJAX"
git push
```

### 4. Fazer o deploy na Vercel

Opção mais simples (interface web):
1. Acesse https://vercel.com/new
2. Importe o repositório do GitHub que você acabou de subir
3. A Vercel detecta automaticamente que é um projeto Vite (build command
   `npm run build`, output `dist`) — o `vercel.json` incluso já reforça isso
4. Clique em **Deploy**

Ou via CLI:

```bash
npm i -g vercel
vercel --prod
```

### 5. Link do projeto

Depois do deploy, a Vercel te dá uma URL do tipo
`https://efood-seu-usuario.vercel.app` — é esse link que você envia na
plataforma da EBAC.

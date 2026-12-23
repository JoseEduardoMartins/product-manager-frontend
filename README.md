# Product Manager — Front

Loja em Next.js 14 (App Router) + Tailwind + react-hook-form/zod, consumindo a
[product-manager-backend](https://github.com/JoseEduardoMartins/product-manager-backend).

## Rodando localmente

```bash
nvm use                    # Node 18 (.nvmrc)
npm install
cp .env.example .env.local # NEXT_PUBLIC_API_URL da API
npm run dev                # http://localhost:3001 (a API usa a 3000)
```

## O que já funciona

- Vitrine (`/`, `/products`, `/products/:id`) com produtos reais da API
- Cadastro → confirmação por código → login (com volta para a página pedida)
- Sessão restaurada no reload (`GET /auth/me`) e logout
- `/customer/*` e `/cart` exigem login (middleware)
- Perfil: edição dos dados pessoais e do endereço (país → estado → cidade)

Ainda são só telas: carrinho, pedidos, favoritos e configurações.

## Scripts

```bash
npm test
npm run lint
npm run build
```

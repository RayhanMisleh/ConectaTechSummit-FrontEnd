# ConectaTech Summit · Frontend

SPA construida em Next.js 15 para cumprir os fluxos descritos em `../Requisitos.md`: landing inspiracional, autenticação, listagem de eventos e dashboard privado.

## Stack

- Next.js 15 (App Router) e React 19
- TypeScript, Zod e React Hook Form
- TailwindCSS v4 + Radix UI customizado
- Contexto de autenticação com JWT persistido em `localStorage`

## Scripts

```bash
pnpm install # ou npm install --legacy-peer-deps
npm run dev   # http://localhost:3000
npm run lint  # eslint-config-next + tailwindcss
npm run build # build de produção
```

## Ambiente

1. Copie o exemplo para `.env.local`:

```bash
cp .env.example .env.local
```

2. Ajuste `NEXT_PUBLIC_API_BASE_URL` para apontar ao backend (por padrão `http://localhost:3333`).
3. Certifique-se de que o backend (`../ConectaTechSummit-BackEnd`) está em execução antes de testar chamadas autenticadas.

## Estrutura

- `app/(public)` – landing (`page.tsx`), `/login`, `/register`, `/events`
- `app/(protected)` – rotas guardadas via `AuthGuard` (dashboard, futuras páginas admin)
- `providers/auth-provider.tsx` + `hooks/use-auth.ts` – mantém token, utilizador e helpers (`login`, `register`, `logout`)
- `lib/api.ts` – cliente REST com tipagem e tratamento de erros/sessão
- `components/` – formulários de auth, cards de eventos/inscrições, cabeçalho responsivo, hero com partículas GL
- `docs/architecture.md`, `docs/product-backlog.md`, `docs/kanban.md` – documentação exigida

## Fluxos Principais

| Página | Endpoint | Notas |
| --- | --- | --- |
| `/events` | `GET /eventos` + `POST /eventos/:id/inscrever` | Botões usam toasts e spinner; bloqueiam ações duplicadas. |
| `/login` / `/register` | `POST /utilizadores/login` / `POST /utilizadores/registo` | Validação Zod, feedback instantâneo e redirecionamento após sucesso. |
| `/dashboard` | `GET /utilizador/inscricoes` + `DELETE /inscricoes/:id` | Cards mostram estado e permitem cancelamento com confirmação. |

## Próximos Passos

1. Implementar UI/Admin para criação de eventos (`US-06` no backlog).
2. Adicionar testes E2E (ex.: Playwright) cobrindo login e inscrições.
3. Publicar instruções de deploy integradas (frontend + backend) quando o backend for exposto.

# Frontend Architecture Plan

## Goals
- Preserve existing landing hero and branding while extending the app into a full SPA.
- Provide public routes (Landing, Login, Register, Events) and protected routes (Dashboard) backed by JWT authentication.
- Decouple API access through a typed client (`lib/api.ts`) that reads `NEXT_PUBLIC_API_BASE_URL` from `.env` to talk to the backend project.

## Route Map (Next.js App Router)
| Route | Access | Description |
| --- | --- | --- |
| `/` | Public | Landing hero (current design) + CTA buttons to register/login and explore events. |
| `/login` | Public | Form with email/password (React Hook Form + Zod) calling `POST /utilizadores/login`. Stores JWT + user profile in auth context. |
| `/register` | Public | Form with name/email/password calling `POST /utilizadores/registo`. Auto-login on success. |
| `/events` | Public | Fetches `GET /eventos`, lists cards with summary, date, capacity, and `Inscrever-se` button. Display loading/empty states. |
| `/dashboard` | Private | Shows authenticated user's registrations (`GET /utilizador/inscricoes`), allows cancel (`DELETE /inscricoes/:id`). Includes profile summary and quick links. |

Protected routes will live under `app/(protected)/dashboard/page.tsx` with middleware verifying a JWT stored in `httpOnly` cookies or, for now, client-side guard using Zustand/context + route redirect.

## State & Data Flow
- `providers/auth-provider.tsx`: React context storing `{ user, token, isLoading }`. Persists via `localStorage` + initializes from `/session` ping when available.
- `hooks/use-auth.ts`: helper hook returning login/register/logout functions that delegate to `lib/api.ts` and update context.
- API client handles attaching `Authorization: Bearer <token>` headers and error normalization.
- Toast feedback via existing `components/ui/sonner` helpers.

## Component Strategy
- Reuse existing `Header`, `Hero`, `Button`, typography styles.
- Create generic `EventCard`, `RegistrationCard`, and `AuthForm` components under `components/events` and `components/auth` to keep pages slim.
- Add skeleton loaders using `components/ui/skeleton` during fetches.

## Styling & Layout
- Enhance `app/layout.tsx` with `<ThemeProvider>` and `AuthProvider` wrappers.
- Keep `GL` background on landing only (lazy loaded) to avoid performance impact on forms.
- Share container layout via `components/layout/page-shell.tsx` for consistent spacing.

## API Contracts Consumed by Front
- `POST /utilizadores/registo` → `{ token, user }`.
- `POST /utilizadores/login` → `{ token, user }`.
- `GET /eventos` → `Event[]`.
- `POST /eventos/:id/inscrever` → `{ mensagem, inscricao }`.
- `GET /utilizador/inscricoes` → `Inscricao[]`.
- `DELETE /inscricoes/:id` → `{ mensagem }`.

All requests hit `${NEXT_PUBLIC_API_BASE_URL}`. Errors bubble up as `{ message, statusCode }` for UI display.

## Next Steps
1. Implement providers (`auth-provider`, `query-provider` if needed).
2. Add routes/pages and wire forms.
3. Integrate actual backend once scaffolded and configure `.env.local` for the base URL.

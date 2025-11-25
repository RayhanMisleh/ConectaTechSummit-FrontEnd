# Product Backlog · ConectaTech Summit

| ID | História de Utilizador | Prioridade | Critérios de Aceitação | Entregável |
| --- | --- | --- | --- | --- |
| US-01 | Como visitante, quero ver a lista completa de eventos públicos para escolher em quais participar. | Alta | Lista consome `GET /eventos`, mostra vagas restantes, datas e botão "Inscrever-se". Suporta estados de loading/erro. | Página `/events` com cards responsivos. |
| US-02 | Como visitante, quero criar uma conta para guardar inscrições e aceder ao dashboard. | Alta | Formulário de registo valida dados, chama `POST /utilizadores/registo`, faz login automático e redireciona para `/dashboard`. | Página `/register`. |
| US-03 | Como utilizador autenticado, quero autenticar-me para gerir os meus eventos. | Alta | Formulário de login valida credenciais, chama `POST /utilizadores/login`, mantém token local e redireciona. Feedback de erro claro. | Página `/login` + contexto de auth. |
| US-04 | Como utilizador autenticado, quero consultar todos os eventos em que estou inscrito para acompanhar estado e cancelar se necessário. | Alta | Dashboard usa `GET /utilizador/inscricoes`, mostra estado (Pendente, Confirmada, Cancelada) e permite `DELETE /inscricoes/:id`. | Página `/dashboard`. |
| US-05 | Como utilizador autenticado, quero inscrever-me num evento para garantir a minha vaga. | Alta | Botão "Inscrever-se" envia `POST /eventos/:id/inscrever`, mostra toasts de sucesso/falha, atualiza contadores/local storage. | Interação na página `/events`. |
| US-06 | Como administrador, quero criar e atualizar eventos para manter a agenda atualizada. | Média | Endpoints protegidos (`POST/PUT/DELETE /eventos`) acessíveis apenas com token de admin. Formulários podem ser feitos via Postman inicialmente. | API backend estruturada com middleware admin. |
| US-07 | Como gestor, quero ver um quadro Kanban para acompanhar progresso da equipa. | Média | Documento `docs/kanban.md` descreve fases, critérios de passagem e tarefas ativas. | Kanban em markdown. |
| US-08 | Como equipa técnica, quero ter documentação de arquitetura e configuração para acelerar onboarding. | Média | `docs/architecture.md`, READMEs com passos de setup, `.env.example` para FE/BE. | Documentação atualizada. |
| US-09 | Como participante, quero contactar a organização facilmente. | Baixa | Secção "Contactos" no landing com CTA e-mail/WhatsApp. | Nova secção em `/`. |

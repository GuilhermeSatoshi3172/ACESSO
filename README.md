# ACESSO

Backend do projeto ACESSO.

## Estrutura atual

- `backend/app/repositories/`: acesso e operações com o banco de dados.
- `backend/app/services/`: validação básica e regras de negócio que chamam os repositories.
- Routes: ainda não implementadas.

## Configuração

1. Instale as dependências: `pip install -r requirements.txt`.
2. Configure `DATABASE_URL` no arquivo `.env` com a conexão do banco.
3. Não inclua credenciais reais neste arquivo nem no controle de versão.

## Integração

Os services usam os parâmetros definidos nos repositories e retornam seus resultados.
Configure `DATABASE_URL` com a connection string PostgreSQL do Supabase. O arquivo
`.env` não deve ser preenchido com credenciais reais no controle de versão.

Antes de publicar endpoints, revise o esquema real do Supabase e padronize o
tratamento de erros e os retornos dos repositories. No momento, alguns repositories
convertem erros em `None` e há divergências nos nomes de tabelas/colunas, que podem
impedir operações específicas. O total do pedido também deve ser calculado no
backend, nunca aceito diretamente do navegador.

## Frontend

O frontend React está em migração gradual. As páginas HTML antigas permanecem
disponíveis em `frontend/html/` até que suas substituições sejam verificadas.

```powershell
cd frontend
npm install
npm run dev
npm run build
```

O build de produção é gerado em `frontend/dist/`. Para a Vercel, use `frontend`
como diretório raiz, `npm run build` como comando de build e `dist` como diretório
de saída. Quando os endpoints do backend estiverem definidos, configure
`VITE_API_URL` no ambiente da Vercel; o frontend ainda não chama endpoints.
`frontend/.env.example` serve como referência e não contém credenciais.

As páginas React estão disponíveis em `/`, `/login`, `/cadastro`, `/loja-login`,
`/loja-cadastro`, `/lojas`, `/lojas/:lojaId`, `/carrinho`, `/checkout`,
`/lojista`, `/admin/login` e `/admin`;
`frontend/vercel.json` mantém essas rotas diretas funcionando na Vercel. As lojas,
produtos, carrinho e checkout são demonstrativos. O carrinho existe somente em
memória, agrupa os itens por loja e não cria pedidos nem processa pagamentos.
O painel do lojista também usa produtos, estoque e pedidos fictícios em memória;
suas ações não são persistidas. Os arquivos legados do painel continuam
acessíveis em `/html/painelLojista.html`. Clientes e lojistas usam contas
demonstrativas guardadas no `localStorage`; após cadastro ou login, a sessão da
aba guarda o e-mail e recupera nome e perfil da conta correspondente. O painel
do lojista exige essa sessão e redireciona para `/loja-login` quando ela está
ausente ou inválida. Sair encerra a sessão.
O painel administrativo exige o login demonstrativo em `/admin/login`; use
`admin@example.test` / `admin123`. A sessão fica no `sessionStorage` da aba,
persiste durante atualizações e é encerrada ao sair ou fechar a aba. Isso é
somente uma proteção demonstrativa de navegação no frontend: as credenciais,
contas e sessões são controladas pelo navegador e não oferecem autenticação ou
autorização real contra manipulação local ou chamadas diretas a um backend. O
painel administrativo reutiliza as lojas e produtos demonstrativos compartilhados
e mantém usuários fictícios independentes, sem relacioná-los a lojas. As
exclusões alteram somente o estado em memória da tela; ao recarregar, os dados
originais voltam.

### Acompanhamento de segurança: `deepmerge-ts`

Em 28/11/2026, `npm audit` reportou severidade alta para
`deepmerge-ts@7.1.5`, dependência de `flowbite-react@0.12.17`
(`construapp-frontend → flowbite-react → deepmerge-ts`). O advisory
[GHSA-ggr8-5vv4-36mx](https://github.com/advisories/GHSA-ggr8-5vv4-36mx)
descreve esgotamento de pilha ao mesclar grafos JavaScript recursivos; afeta
versões anteriores à `8.0.0`, corrigidas a partir da `8.0.0`.

O helper de merge é incluído pelo Flowbite na resolução de temas, mas o frontend
atual não recebe objetos de tema cíclicos controlados por usuários; JSON comum
não representa ciclos. Assim, não foi identificado um caminho remoto evidente
para acionar o problema no fluxo atual, embora o `npm audit` continue reportando
a dependência como vulnerável.

As versões `flowbite-react@0.12.17` e `deepmerge-ts@7.1.5` são mantidas
temporariamente. Na análise, não foi identificada uma atualização compatível do
Flowbite React; `npm audit fix --force` propõe um downgrade breaking para
`flowbite-react@0.10.2`. Um override para `deepmerge-ts@8.x` também atravessaria
uma versão major da dependência e não foi validado com o Flowbite. Nenhum
downgrade ou override foi aplicado. Reavalie antes da publicação em produção ou
quando houver uma atualização compatível do Flowbite React.

## Status

Este README descreve apenas a camada de repositories; endpoints e regras de
negócio serão documentados quando estiverem implementados.
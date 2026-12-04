# ACESSO
Backend do projeto ACESSO.

## Estrutura atual

- `backend/app/repositories/`: acesso e operações com o banco de dados.
- `backend/app/Services/`: validação e regras de negócio que chamam os repositories.
- `backend/app/Routes/`: endpoints HTTP organizados por clientes, lojas e administração.
- `backend/main.py`: criação do app Flask e registro das rotas.

## Configuração

1. Instale as dependências: `pip install -r requirements.txt`.
2. Copie `.env.example` para `.env` e preencha `DATABASE_URL`.
3. Configure `APP_SECRET_KEY` com um segredo longo e privado; é obrigatório em produção.
4. Configure `FRONTEND_ORIGINS` com as origens autorizadas pelo CORS.
5. Não inclua credenciais reais no controle de versão; `.env` está no `.gitignore`.

## API do backend

Inicie com `python -m backend.main`. A API usa o prefixo `/api/v1`; `GET /api/v1/health`
verifica se o app está ativo.

**Endpoints principais**

- Catálogo público: `GET /lojas`, `GET /lojas/<id>`, `GET /lojas/<id>/produtos`, `GET /produtos` e `GET /categorias`.
- Autenticação: `POST /auth/login`, `POST /auth/cadastro/lojista` e `GET /auth/me`.
- Cliente: cadastro, endereços, carrinho e criação/cancelamento de pedidos em `/clientes`.
- Lojista: cadastro de produto, estoque e pedidos em `/lojas`; leituras públicas de loja/produtos não exigem login.
- Administração: listagens e remoções em `/admin`, somente para perfil administrador.

O login aceita `tipo` como `cliente`, `lojista` ou `admin`, verifica hash bcrypt e retorna
token Bearer assinado com validade de oito horas. Rotas privadas verificam o perfil e o
vínculo do usuário com seu carrinho/loja. `APP_SECRET_KEY` deve ser estável e privada; em
produção é obrigatória. Use HTTPS em produção. O primeiro administrador é criado localmente
com `python -m backend.bootstrap_admin`; o comando não expõe a senha e recusa criar outro
admin se já existir um. O cadastro de lojista cria usuário, endereço e loja na mesma transação.

As consultas foram alinhadas ao schema informado: tabelas `loja`/`produtos`, colunas
`preco_produto`, `peso_produto`, `numero_casa`, `complementos` e `valor_total`. Não se grava
descrição porque essa coluna não existe. O backend obtém preço do produto e calcula o total;
na criação do pedido, confere o estoque, grava pedido/itens e baixa estoque atomicamente.
O checkout cria pedido pendente; pagamento não está integrado. Erros de validação, sessão,
permissão, registro inexistente e conflitos de integridade retornam `400`, `401`, `403`,
`404` e `409`, respectivamente.

**Verificação**

Build do frontend, smoke tests, conexão PostgreSQL (`SELECT 1`), leituras públicas/privadas e
testes de sessão/perfil passaram. Login inválido foi conferido contra o banco. Testes de login
válido e autorização usaram repositórios simulados; nenhuma conta, pedido ou produto foi
criado/alterado durante os testes. No banco consultado há cliente, mas ainda não há lojista
ou admin; crie essas contas para testar os painéis com perfis reais. Teste escritas em dados
controlados antes da entrega/publicação.

## Frontend

O app React carrega lojas/produtos do backend, envia cadastros, autentica clientes e lojistas,
sincroniza o carrinho e cria pedidos pendentes. Não há integração de pagamento.
Em desenvolvimento, a URL padrão é
`http://127.0.0.1:5000`; em produção configure `VITE_API_URL` no ambiente de build
da Vercel. O backend permite CORS para `localhost:5173` por padrão; configure
`FRONTEND_ORIGINS` para permitir a origem de produção.

```powershell
cd frontend
npm install
npm run dev
npm run build
```

O build de produção é gerado em `frontend/dist/`. Para a Vercel, use `frontend`
como diretório raiz, `npm run build` como comando de build e `dist` como diretório
de saída. `frontend/.env.example` contém apenas a URL local da API. Os arquivos
HTML antigos permanecem no repositório, mas não são incluídos no build React.

As páginas React estão disponíveis em `/`, `/login`, `/cadastro`, `/loja-login`,
`/loja-cadastro`, `/lojas`, `/lojas/:lojaId`, `/carrinho`, `/checkout`,
`/lojista`, `/admin/login` e `/admin`; `frontend/vercel.json` mantém essas rotas
diretas funcionando na Vercel. Os painéis de lojista/admin exigem sessão do backend. Nunca
coloque `APP_SECRET_KEY` em variáveis `VITE_*`, pois elas são públicas no bundle. Os arquivos
demonstrativos legados permanecem no repositório, mas não são importados pelo app nem incluídos
no build. O checkout cria pedido pendente, mas não processa cobrança.
 
Para apresentações, abra `/?apresentacao=1`. Esse modo mostra quatro produtos
ilustrativos com imagens SVG locais e preços fictícios; não consulta nem grava no banco,
e os botões de compra ficam desativados. A rota `/` continua usando somente o catálogo real.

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

As rotas, autenticação simulada, leituras da API e build foram validados. O cadastro
de cliente e de loja, o carrinho e os pedidos estão ligados ao backend, mas não foram
executados contra dados reais durante os testes para evitar criar ou alterar registros.
Faça testes controlados antes da entrega final.
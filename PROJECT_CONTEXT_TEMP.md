# Contexto temporário do projeto

> Levantamento estático do repositório em 30/11/2026. Não foram executados
> fluxos da aplicação nem alterados arquivos preexistentes ou dados. “ConstruApp”
> é o nome usado na solicitação; no código da interface aparece principalmente
> a marca **Obraê**, e o README identifica o projeto como **ACESSO**. A relação
> entre esses nomes precisa ser confirmada.

## 1. Objetivo e funcionalidades

Pelo frontend, o objetivo é apresentar uma vitrine/marketplace demonstrativo
para materiais de construção, com navegação por categorias e lojas, contas de
cliente e lojista, carrinho, checkout simulado e áreas de administração da loja
e da plataforma. A interface e os dados de produtos, lojas, pedidos e usuários
usam conteúdo de demonstração.

O repositório também contém uma camada Python de acesso a PostgreSQL e funções
de serviço para operações de clientes, lojas e administração. Essa camada não
está conectada ao frontend e não constitui, no estado observado, uma API HTTP
funcional.

## 2. Tecnologias e versões

### Frontend

Versões conforme `frontend/package.json` e `frontend/package-lock.json`:

- React e React DOM **19.3.1**.
- React Router **7.18.7** (`react-router`).
- Vite **8.4.0** e `@vitejs/plugin-react` **6.3.0**.
- Tailwind CSS **4.3.5**, integrado pelo plugin do Vite.
- Flowbite React **0.12.17**.
- JavaScript com módulos ES; os componentes da aplicação estão em JSX.
- CSS próprio global e CSS Modules.
- Configuração de publicação para Vercel em `frontend/vercel.json`.

O `package.json` requer Node.js **>=22.12.0**. Não foi identificada uma versão
fixada de Node.js (por exemplo, em arquivo de versão).

### Backend

`requirements.txt` fixa versões de Python packages, mas não declara a versão do
interpretador Python. Entre as dependências diretamente relacionadas ao código
encontrado estão Flask **3.1.3**, psycopg2 **2.9.13**, python-dotenv **1.2.4** e
bcrypt **5.0.0**. O arquivo também lista FastAPI **0.162.0**, SQLAlchemy
**2.0.49**, supabase **2.31.0** e várias outras dependências; a presença no
manifesto, por si só, não comprova uso pelo fluxo atual.

O módulo `backend/app/database.py` conecta com PostgreSQL via `psycopg2` usando
`DATABASE_URL`, carregada de `.env` com `python-dotenv`. O README menciona
Supabase como hospedagem PostgreSQL, mas não há cliente Supabase sendo usado nos
módulos inspecionados.

## 3. Arquitetura atual do frontend

- Aplicação React de página única inicializada em `frontend/src/main.jsx`,
  montada em `BrowserRouter` e envolvida por `CartProvider`.
- `frontend/src/routes/AppRoutes.jsx` declara as rotas React. Rotas desconhecidas
  redirecionam à vitrine.
- `frontend/src/contexts/CartContext.jsx` mantém o carrinho em estado React
  compartilhado; não o persiste.
- `frontend/src/data/` fornece os dados fictícios da vitrine, lojas, painel do
  lojista e administração.
- `frontend/src/services/demoAuth.js` implementa autenticação local
  demonstrativa. `frontend/src/services/http.js` é um helper de requisições
  configurável, mas não é chamado pelos fluxos atuais.
- `frontend/src/utils/` contém cálculo/resumo do carrinho, totais do checkout e
  formatação monetária.
- Componentes comuns e por domínio ficam em `frontend/src/components/`; páginas
  ficam em `frontend/src/pages/`; estilos específicos ficam em
  `frontend/src/styles/`.
- O Vite tem múltiplos HTML de entrada: o app React em `frontend/index.html` e
  páginas estáticas legadas em `frontend/html/`. Assim, React e páginas HTML/JS
  antigas coexistem; a existência dos arquivos legados não significa que sejam
  equivalentes às telas React.

## 4. Estrutura de pastas e componentes principais

- `frontend/src/components/storefront/`: cabeçalho, busca, navegação de
  categorias, oferta, benefícios, promoção e navegação móvel da vitrine.
- `frontend/src/components/products/`: cartão, grade e ilustração de produto.
- `frontend/src/components/stores/`: cartão de loja e listagem de produtos.
- `frontend/src/components/auth/` e `frontend/src/hooks/`: campos e senha,
  identidade de sessão, guardas de rota e formulário de autenticação.
- `frontend/src/components/cart/` e `checkout/`: item/link do carrinho e resumo
  do checkout.
- `frontend/src/components/shopPanel/`: abas de estoque, pedidos e materiais,
  formulários e modais do painel do lojista.
- `frontend/src/components/admin/`: navegação, coleção de registros, lista e
  confirmação de exclusão.
- `frontend/src/pages/`: páginas gerais e subpastas `cliente/`,
  `lojista/` e `administrador/`.
- `frontend/src/data/`: `demoProducts.js`, `demoStores.js`,
  `demoShopPanel.js` e `demoAdmin.js`.
- `frontend/src/services/`, `contexts/`, `utils/`, `styles/`: serviços,
  estado compartilhado, funções utilitárias e estilos CSS Modules.
- `frontend/html/`, `frontend/js/` e `frontend/css/`: versão estática legada da
  vitrine, autenticação e painel do lojista.
- `backend/app/Services/`: validação e funções de aplicação.
- `backend/app/repositories/`: SQL e operações com o banco.
- `backend/app/Routes/`: arquivo `routes_admin.py`; não foi encontrada
  implementação de endpoints nele.

## 5. Rotas existentes

Rotas da aplicação React declaradas em `frontend/src/routes/AppRoutes.jsx`:

| Rota | Tela / comportamento observado |
| --- | --- |
| `/` | Vitrine demonstrativa, busca, categorias, oferta e produtos. |
| `/login` | Login demonstrativo de cliente. |
| `/cadastro` | Cadastro demonstrativo de cliente. |
| `/loja-login` | Login demonstrativo de lojista. |
| `/loja-cadastro` | Cadastro demonstrativo de lojista. |
| `/lojas` | Listagem de lojas fictícias. |
| `/lojas/:lojaId` | Produtos da loja; loja inexistente mostra estado de não encontrada. |
| `/carrinho` | Carrinho agrupado por loja. |
| `/checkout` | Etapas demonstrativas de entrega, pagamento e revisão. |
| `/lojista` | Painel demonstrativo; exige sessão local de lojista e redireciona a `/loja-login` se inválida/ausente. |
| `/admin/login` | Login administrativo demonstrativo. |
| `/admin` | Painel administrativo; exige sessão local e redireciona a `/admin/login` se inválida/ausente. |

O README informa que `frontend/vercel.json` faz rewrite dessas rotas para o app.
Há ainda páginas estáticas legadas em `/html/index.html`,
`/html/login.html`, `/html/cadastro.html`, `/html/loja-login.html`,
`/html/loja-cadastro.html` e `/html/painelLojista.html`; o Vite as lista como
entradas do build. O painel estático legado não é a mesma implementação que
`/lojista`.

## 6. Autenticações demonstrativas

### Cliente e lojista

- Os cadastros React validam campos obrigatórios, tamanho mínimo de senha,
  igualdade entre senha e confirmação; o cadastro de cliente exige aceite dos
  termos, e o de lojista coleta dados de endereço e CNPJ.
- Contas são armazenadas no `localStorage`, em chaves distintas para clientes e
  lojistas (`obrae.demo.accounts` e `obrae.demo.shop-accounts`). O e-mail é
  normalizado e os cadastros verificam duplicidade de e-mail e, para lojistas,
  de CNPJ.
- A senha é transformada no navegador com PBKDF2/SHA-256, salt aleatório e
  150.000 iterações. Isso é uma implementação local de demonstração, não
  autenticação de servidor.
- O login grava apenas o e-mail na sessão da aba (`sessionStorage`). Nome e
  perfil são recuperados da conta salva. As sessões de cliente e lojista têm
  chaves diferentes; logout remove a respectiva chave.
- O cadastro direciona cliente à `/` e lojista a `/lojista`. O painel do
  lojista tem guarda de rota. As páginas de cliente não exigem login para
  navegar, carrinho ou checkout; mostrar uma sessão nessas páginas não é uma
  autorização de acesso.
- O checkbox “Manter conectado” no login de cliente existe na interface, mas o
  código de autenticação não o usa: a sessão é armazenada em `sessionStorage`.

### Administrador

- Credenciais fixas e visíveis no código demonstrativo: `admin@example.test` /
  `admin123`.
- Login grava a identidade em `sessionStorage`; o guarda protege apenas a
  navegação frontend para `/admin`. Logout remove a sessão.
- Não há validação de credenciais, sessão ou permissões no backend.

### Versão legada

O script `frontend/js/auth.js` compartilha as chaves de contas locais para
clientes e lojistas, mas navega nas páginas HTML legadas e não cria a mesma
sessão de `sessionStorage` usada pelo React. O painel estático legado apresenta
dados fixos e seu script não contém tratamento para o botão de sair observado
no HTML. Portanto, esses caminhos não devem ser considerados um fluxo unificado
com o React.

## 7. Carrinho multiloja e checkout demonstrativo

- A vitrine e páginas de loja adicionam ao carrinho itens identificados por
  `storeId` + `productId`. O contexto aumenta a quantidade de um item já
  existente ou cria uma linha nova.
- `frontend/src/utils/cart.js` valida a relação loja-produto nos dados
  demonstrativos, agrupa linhas por loja e calcula subtotal por loja e total
  geral em centavos. A interface permite alterar quantidade e remover linhas.
- O carrinho não persiste após recarregar ou abrir outra aba; não consulta
  estoque e não envia dados a uma API.
- O checkout usa endereço fictício pré-preenchido. A alteração de CEP aceita
  oito dígitos e atualiza apenas o estado local da tela; não consulta serviço de
  CEP.
- Opções fixas de entrega: padrão, expressa e retirada. Opções de pagamento:
  Pix com desconto demonstrativo de 5%, cartão de crédito com parcelamentos
  ilustrativos e cartão na entrega. Totais são calculados no frontend.
- Não há integração com gateway, coleta de dados de cartão, criação de pedido,
  agendamento de cobrança ou limpeza do carrinho. A confirmação informa que
  nenhuma transação ocorreu e mantém os produtos no carrinho.
- O checkout não tem guarda de autenticação de cliente.

## 8. Painéis do lojista e administrativo

### Lojista React (`/lojista`)

Tem abas de **Estoque**, **Pedidos** e **Materiais**. Permite, apenas em estado
local da página, adicionar/editar/remover produtos, alternar disponibilidade
para venda (não permite disponibilizar com quantidade zero), levar materiais
fictícios ao estoque, consultar detalhes, alterar status de pedido e simular
cancelamento. Os dados iniciais são fixos em `demoShopPanel.js`; alterações não
são persistidas e não alteram a vitrine nem pedidos reais.

O painel é genérico: o código obtém a sessão de lojista para identidade e
guarda, mas os dados apresentados não são associados à loja criada ou à conta
autenticada.

### Administração (`/admin`)

Tem seções de usuários fictícios, lojas compartilhadas com a vitrine e anúncios
derivados das relações loja-produto. Permite excluir localmente um usuário,
loja (e os anúncios que dependem dela na tela) ou anúncio de uma loja, com
confirmação. Estado e exclusões reiniciam ao recarregar. Os usuários fictícios
são independentes das contas cadastradas no navegador e não têm vínculo
implementado com lojas.

## 9. Integrações com backend: existentes e pendentes

### Existente no código

- `frontend/src/services/http.js` expõe `request(path, options)`, usa
  `VITE_API_URL`, `fetch`, cabeçalhos JSON e tratamento de resposta/erro. O
  helper exige caminho relativo válido e URL base configurada.
- `frontend/.env.example` contém `VITE_API_URL=` sem valor.
- `backend/app/database.py` carrega `DATABASE_URL` e abre conexão PostgreSQL.
- Serviços de clientes, lojas e administração chamam funções de repositório que
  contêm operações SQL para cadastro/consulta/alteração/exclusão, carrinho,
  pedidos, endereços, produtos e estoque.
- O serviço Python usa bcrypt para gerar hashes de senha.

### Ainda não integrado ou não comprovado como funcional

- Nenhum uso/importação do helper HTTP foi encontrado nos fluxos React; lojas,
  autenticação, carrinho, checkout e painéis usam dados locais.
- Não foram encontrados endpoints Flask/FastAPI implementados: `backend/main.py`
  está vazio e `backend/app/Routes/routes_admin.py` contém imports, sem rotas.
  Também não há autenticação/autorizações de API ou contrato frontend-backend.
- Não foi encontrado esquema ou migration do banco no escopo inspecionado.
  Nomes de tabelas/colunas nos repositórios variam (por exemplo, `loja`/`lojas`,
  `produto`/`produtos`, `pedido`/`pedidos`); precisam ser comparados com o
  esquema real antes de integrar.
- Cadastro e login React não enviam dados ao backend; checkout também não cria
  pedido.

O README descreve a configuração de `VITE_API_URL` como etapa futura, mas ter a
variável/helper disponível não significa que exista integração em execução.

## 10. Limitações técnicas e de segurança conhecidas

- Todas as contas, sessões e autorizações demonstrativas dependem do navegador e
  podem ser modificadas pelo próprio usuário. Hash local de senha não substitui
  autenticação/armazenamento de credenciais no servidor.
- A senha administrativa demonstrativa está em código e é apresentada na
  própria tela de login. Nenhum painel oferece controle de acesso de backend.
- Carrinho, checkout, pedidos, lojas e alterações dos painéis não são
  persistentes nem transacionais.
- Não há validação no servidor de preços, estoque, totais, identidade ou
  permissões. Os cálculos do checkout são exclusivamente no cliente.
- O helper HTTP depende de `VITE_API_URL`, atualmente vazio no exemplo, e não há
  consumidor identificado.
- O README registra que `npm audit`, em 28/11/2026, reportou severidade alta
  para `deepmerge-ts@7.1.5`, dependência transitiva de
  `flowbite-react@0.12.17`, associada ao advisory GHSA-ggr8-5vv4-36mx. O README
  diz que não identificou caminho remoto evidente no fluxo atual e que não
  aplicou downgrade/override por incompatibilidade não validada. Isso é uma
  observação registrada no README, não uma nova auditoria realizada neste
  levantamento; reavaliar antes de produção.
- O código dos repositórios aparenta inconsistências de SQL e de passagem de
  parâmetros. Exemplos observáveis: uso de tabelas com nomes diferentes entre
  funções e algumas chamadas a `cursor.execute` com parâmetro escalar entre
  parênteses em vez de tupla unitária. Há também SQL de atualização de endereço
  com vírgula antes de `WHERE` e sem commit aparente. O impacto exato depende do
  esquema e dos fluxos pretendidos; essas funções não foram executadas.
- Há duas versões de autenticação/painel (React e HTML/JS legado), com diferenças
  de sessão e interação, o que pode causar confusão durante desenvolvimento.

## 11. Funcionalidades implementadas no código observado

“Implementada” aqui significa comportamento presente no frontend/camada de
código inspecionada; não implica persistência, operação real ou validação
end-to-end:

- Rotas e telas React para vitrine, cadastro/login demonstrativos, lojas,
  carrinho, checkout e painéis.
- Vitrine com catálogo estático, busca por texto, filtro por categoria,
  navegação e avisos/toasts.
- Três lojas fictícias com catálogos demonstrativos e navegação por loja.
- Cadastro/login local de cliente e lojista, incluindo hash local da senha e
  sessão por aba; login local administrativo fixo.
- Carrinho em memória multiloja com agrupamento, atualização de quantidade,
  remoção e resumo monetário.
- Fluxo de checkout visual com endereço/CEP local, opções e totais
  demonstrativos, revisão e confirmação sem transação.
- Painel do lojista com manutenção local de produtos/estoque, catálogo de
  materiais e simulação de status/cancelamento de pedidos.
- Painel administrativo com listagens fictícias e exclusões locais de usuários,
  lojas e anúncios.
- Páginas antigas em HTML/CSS/JS para vitrine, autenticação e painel básico do
  lojista.
- Camada de serviço/repositório Python com funções de negócio e comandos SQL
  escritos para diversas operações, sem prova de integração executável.

## 12. Pendências identificáveis no código

- Implementar e documentar endpoints HTTP, contratos, respostas e autenticação
  de servidor; conectar os fluxos React ao backend.
- Definir o esquema PostgreSQL real e alinhar nomes de tabelas/colunas; validar
  e corrigir SQL e tratamento de transações/erros nos repositórios antes de uso.
- Implementar autenticação/autorização real para cliente, lojista e
  administrador, com associação entre conta e dados/loja correspondentes.
- Substituir dados demonstrativos e estado em memória por persistência para
  produtos, estoque, lojas, carrinho e pedidos, conforme o escopo do produto.
- Definir regras de preço/estoque e calcular o total autoritativamente no
  backend antes de criar pedido; integrar entrega e provedor de pagamento
  somente se fizerem parte do produto.
- Decidir se as páginas HTML/JS antigas serão mantidas, removidas ou migradas;
  alinhar navegação, sessão e comportamento para evitar duas experiências
  divergentes.
- Confirmar dependência vulnerável do Flowbite e estratégia de atualização
  compatível antes de produção.
- Definir versão suportada do Python e esclarecer quais dependências listadas
  são realmente necessárias.
- Esclarecer branding e escopo: “ConstruApp” (solicitação), “Obraê” (frontend)
  e “ACESSO” (README/repositório).

## Dúvidas que dependem do histórico de desenvolvimento

1. ConstruApp é o nome definitivo do produto, ou “Obraê” é a marca a preservar?
   “ACESSO” é nome de repositório, nome anterior ou módulo?
2. O painel estático antigo ainda deve ser suportado ou a aplicação React é a
   implementação que deve receber novas funcionalidades?
3. O PostgreSQL/Supabase e os serviços Python representam um backend em
   desenvolvimento ativo? Qual é o esquema atual e quais operações foram
   testadas contra um banco real?
4. Há decisões já tomadas sobre pagamentos, entregas, regras comerciais,
   cadastro de lojas e associação de contas que não estejam registradas no
   código?
5. O aviso do README sobre `deepmerge-ts` já foi revisado desde 28/11/2026?

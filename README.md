# AutoCar

Sistema web de gerenciamento de solicitações de aluguel de automóveis, com perfis de Cliente e Agente.

## Tecnologias
- Frontend: React, Vite, React Router
- Backend: Node.js, Express, arquitetura MVC
- Persistência: MongoDB + Mongoose
- Autenticação: JWT + bcrypt
- Documentação: diagramas Mermaid em `docs/uml`

## Estrutura MVC

```
AutoRent/
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── models/
│   │   ├── Usuario.js
│   │   ├── Cliente.js
│   │   ├── Agente.js
│   │   ├── Automovel.js
│   │   ├── Pedido.js
│   │   └── ContratoCredito.js
│   │
│   ├── controllers/
│   │   ├── AuthController.js
│   │   ├── ClienteController.js
│   │   ├── AgenteController.js
│   │   ├── AutomovelController.js
│   │   ├── PedidoController.js
│   │   └── ContratoController.js
│   │
│   ├── middleware/
│   │   ├── auth.js
│   │   └── permissoes.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── clienteRoutes.js
│   │   ├── agenteRoutes.js
│   │   ├── automovelRoutes.js
│   │   ├── pedidoRoutes.js
│   │   └── contratoRoutes.js
│   │
│   ├── views/
│   │   ├── layouts/
│   │   ├── auth/
│   │   ├── cliente/
│   │   ├── agente/
│   │   ├── automoveis/
│   │   ├── pedidos/
│   │   └── contratos/
│   │
│   └── app.js
│
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   └── images/
│
├── docs/
│   └── uml/
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Requisitos
- Node.js 20+ e npm
- MongoDB local ou MongoDB Atlas

## Executar

### 1. Backend
```bash
cd backend
cp .env.example .env
```
Edite `backend/.env` e informe `MONGODB_URI`, `JWT_SECRET` e `PORT`.

No PowerShell, para copiar:
```powershell
Copy-Item .env.example .env
```

Instale e inicie:
```bash
npm install
npm run dev
```
API: `http://localhost:3000/api`
Verificação: `http://localhost:3000/api/health`

### 2. Frontend
Em outro terminal:
```bash
cd frontend
npm install
npm run dev
```
Abra o endereço informado pelo Vite (normalmente `http://localhost:5173`).

## Primeiro acesso
1. Crie uma conta pela tela de cadastro como Cliente ou Agente.
2. Para testar recursos de agente, crie um usuário Agente.
3. O perfil Banco pode criar contratos de crédito; o perfil Empresa não pode.


## Regras implementadas na API
- Apenas usuários autenticados acessam recursos protegidos.
- Clientes visualizam e gerenciam somente suas próprias solicitações.
- Somente Agentes avaliam solicitações.
- Solicitação cancelada não pode ser aprovada nem executada.
- Toda avaliação registra agente, data, decisão e observação.
- Cliente pode cadastrar no máximo três vínculos empregatícios.
- Contrato de crédito só pode ser criado por Agente do tipo Banco.
- Automóvel precisa ter proprietário.
- Somente agente pode cadastrar/alterar automóveis.
- Transições de status são validadas no backend.

## Observações
- A interface não substitui as validações do servidor. As regras críticas são verificadas na API.
- Use HTTPS, segredo JWT forte, controle de acesso para agentes e validação adicional de documentos antes de publicar em produção.
- O arquivo `.env` não deve ser enviado ao Git. O `.env.example` é apenas um modelo.

# Portal Sia - Expansão de Terrenos

Sistema fullstack que permite corretores submeterem oportunidades de terrenos e receberem análise automatizada via IA (Gemini). A Sia processa os dados, valida o corretor e retorna um veredito classificando o interesse comercial.

## Tecnologias

### Frontend

- Next.js 15 (App Router)
- TypeScript
- TanStack Query
- Mantine UI
- Tailwind CSS

### Backend

- n8n (automação e workflows)
- PostgreSQL
- Docker Compose

### IA

- Google Gemini (extração e classificação de dados)

## Como Executar

### Pré-requisitos

- Docker e Docker Compose instalados
- Node.js 18+ instalado

### 1. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```bash
POSTGRES_USER=admin
POSTGRES_PASSWORD=sua_senha
POSTGRES_DB=n8n
POSTGRES_NON_ROOT_USER=n8n
POSTGRES_NON_ROOT_PASSWORD=sua_senha_n8n
```

### 2. Subir Backend (n8n + PostgreSQL)

```bash
docker compose up -d
```

Acesse o n8n em: http://localhost:5678

Importe os workflows da pasta `flows/`:

- Workflow Principal: Expansão de Terrenos.json
- Sub-Workflow: Verifica Corretor.json
- Sub-Workflow: Cadastra Corretor.json
- Workflow de Tratamento de Erros.json

### 3. Executar Frontend

```bash
cd front-end
npm install
npm run dev
```

Acesse a aplicação em: http://localhost:3000

## Funcionalidades

### Frontend

- Formulário para submissão de oportunidades de terrenos
- Modal de cadastro de corretor (quando não cadastrado)
- Feedback visual do processamento da Sia
- Interface responsiva e acessível

### Backend (n8n)

- Webhook para receber dados do formulário
- Verificação automática de corretor cadastrado (Google Sheets)
- Processamento com IA Gemini para extrair: cidade, área, valor
- Classificação de prioridade baseada em cidades de operação
- Persistência de dados e logs em planilha
- Tratamento de erros centralizado

### IA (Gemini)

- Extração estruturada: localização, área (m²), valor
- Cálculo de valor por m²
- Classificação de interesse (Prioridade Alta/Baixa)
- Respostas personalizadas

## Estrutura do Projeto

```
.
├── flows/                           # Workflows do n8n
│   ├── Workflow Principal_ Expansão de Terrenos.json
│   ├── Sub-Workflow_ Verifica Corretor.json
│   ├── Sub-Workflow_ Cadastra Corretor.json
│   └── Workflow de Tratamento de Erros.json
├── front-end/
│   ├── app/
│   │   ├── api/
│   │   │   ├── register/route.ts    # Cadastro de corretor
│   │   │   └── submit/route.ts      # Submissão de terreno
│   │   ├── components/
│   │   │   ├── LandForm.tsx         # Formulário principal
│   │   │   ├── FeedbackCard.tsx     # Resultado da análise
│   │   │   └── RegistrationModal.tsx
│   │   ├── hooks/
│   │   │   ├── useSubmitLandForm.ts
│   │   │   └── useRegisterBroker.ts
│   │   └── page.tsx
│   └── Dockerfile
├── docker-compose.yml
└── init-data.sh
```

## Decisões Técnicas

**React Query**: Gerenciamento de estado assíncrono, cache automático e retry logic para as chamadas de API.

**Mantine UI + Tailwind CSS**: Mantine oferece componentes acessíveis e prontos (modais, formulários, notificações) enquanto Tailwind permite customização rápida sem sair do JSX.

**Custom Hooks**: Separação de lógica de negócio (useSubmitLandForm, useRegisterBroker) dos componentes, facilitando testes e reutilização.

**API Routes como Proxy**: As rotas `/api/submit` e `/api/register` funcionam como camada de abstração, permitindo adicionar validações, logs ou autenticação sem modificar o n8n.

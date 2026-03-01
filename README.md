# Portal Sia - Análise de Terrenos

Aplicação fullstack para análise automatizada de oportunidades de terrenos usando IA via n8n.

## Stack

**Frontend**

- Next.js 15 (App Router) + TypeScript
- TanStack Query + Mantine UI + Tailwind CSS

**Backend**

- n8n + PostgreSQL
- Docker Compose

## Setup

Configure `.env` na raiz com suas credenciais:

```bash
cp .env.example .env
```

### 1. Backend (n8n)

```bash
docker-compose up -d
```

Acesso: http://localhost:5678

### 2. Frontend

```bash
cd front-end
npm install
npm run dev
```

Acesso: http://localhost:3000

## Estrutura do Projeto

```
.
├── front-end/
│   ├── app/
│   │   ├── api/submit/route.ts      # Webhook proxy
│   │   ├── components/              # LandForm, FeedbackCard, FeatureCards
│   │   ├── hooks/                   # useSubmitLandForm (React Query)
│   │   ├── providers/               # QueryClient + MantineProvider
│   │   ├── utils/                   # capitalize, formatCurrency
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── types.ts
│   └── package.json
├── docker-compose.yml               # n8n + postgres
└── init-data.sh                     # Inicialização do banco
```

## Decisões Técnicas e Justificativas

- **React Query**: Gerenciamento de estado assíncrono e cache
- **Mantine UI**: Componentes acessíveis e customizáveis + lib de ícones integrada
- **API Route**: Proxy Next.js para segurança de credenciais

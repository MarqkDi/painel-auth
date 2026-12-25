# Painel Auth

Aplicação de estudo para autenticação de usuários e acompanhamento de
estatísticas em uma dashboard administrativa.

> **Status:** em desenvolvimento. A interface de login está em construção;
> cadastro, autenticação com o backend e dados reais da dashboard ainda
> não estão implementados.

## Escopo planejado

- Cadastro público de contas comuns e login.
- Sessões validadas pelo backend.
- Dashboard acessível somente a administradores.
- Indicadores planejados: usuários cadastrados, logins, usuários ativos
  hoje e novos cadastros hoje.

A autenticação será implementada pelo projeto. O Supabase será usado
como hospedagem do PostgreSQL, não como provedor de autenticação.

## Tecnologias

- **Frontend:** React, TypeScript, Vite, Tailwind CSS e shadcn/ui.
- **Backend:** Python e FastAPI.
- **Banco de dados:** PostgreSQL hospedado pelo Supabase.

O backend e a integração com o banco ainda estão em desenvolvimento.

## Executar o frontend localmente

É necessário ter Node.js e npm instalados.

```powershell
cd frontend
npm install
npm run dev
```

Abra no navegador o endereço informado pelo Vite, normalmente
`http://localhost:5173/`.

- Login: `/`
- Cadastro: `/register.html`
- Dashboard: `/dashboard.html`

Para encerrar o servidor de desenvolvimento, pressione `Ctrl+C` no
terminal.

## Verificações

Execute os comandos a partir da pasta `frontend`:

```powershell
npm run typecheck
npm run build
```

## Estrutura principal

```text
login-auth/
├── backend/                 # API Python/FastAPI
└── frontend/
    ├── index.html           # Entrada da página de login
    ├── register.html        # Entrada da página de cadastro
    ├── dashboard.html       # Entrada da dashboard
    └── src/
        ├── components/ui/   # Componentes de interface
        ├── pages/           # Páginas React
        ├── services/        # Comunicação HTTP com a API
        ├── auth/            # Operações de autenticação
        └── styles/          # Estilos globais e tokens
```

Este README descreve o estado inicial do projeto. Escopo, instruções de
execução e detalhes de funcionamento serão ampliados conforme as
funcionalidades forem concluídas.

# StockDash

Painel de controle simples para gerenciamento de estoque, construído com React + Vite + TypeScript e persistência via Supabase.

**Resumo**: este projeto permite adicionar, listar e gerenciar produtos (quantidade, preço e categoria). A UI está em `src/components` e a integração com Supabase fica em `src/lib/supabase.ts`.

**Principais funcionalidades**
- **Listagem de produtos**: exibe produtos cadastrados.
- **Formulário de produto**: criar/editar produtos com campos de quantidade, preço e mínimo.
- **Dashboard**: visualizações simples (gráficos) usando `recharts`.

**Tecnologias**
- React 19 + TypeScript
- Vite (dev server)
- Supabase (Postgres + autenticação)
- Tailwind CSS
- Recharts

## Pré-requisitos

- Node.js (recomendado >= 18)
- Conta e projeto no Supabase

## Variáveis de ambiente

Crie um arquivo `.env` ou `.env.local` na raiz com as variáveis abaixo (prefixo `VITE_` para que o Vite as injete no cliente):

```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

> As chaves encontram-se no painel do seu projeto Supabase (Settings → API). A aplicação usa a chave anônima do cliente.

## Banco de dados

Há um script SQL para criar a tabela de produtos e configurar políticas de RLS: [supabase-setup.sql](supabase-setup.sql). Você pode rodá-lo pelo SQL Editor do Supabase ou via psql:

```
psql -h <host> -U <user> -d <db> -f supabase-setup.sql
```

O script cria a tabela `products` com colunas: `id`, `name`, `category`, `quantity`, `price`, `min_quantity`, `created_at` e configura políticas públicas para testes. Revise as políticas antes de usar em produção.

## Instalação e execução

1. Instale dependências:

```
npm install
```

2. Inicie o servidor de desenvolvimento (o projeto já configura o Vite para usar a porta `3000`):

```
npm run dev
```

Abra: `http://localhost:3000`

## Scripts disponíveis

- `npm run dev` — inicia o servidor Vite em `0.0.0.0:3000`.
- `npm run build` — cria a build de produção.
- `npm run preview` — pré-visualiza a build.
- `npm run lint` — checa tipos com `tsc`.
- `npm run clean` — remove `dist` e `server.js`.

## Estrutura principal do projeto

- **`src/App.tsx`**: entrada da aplicação.
- **`src/main.tsx`**: bootstrap do React.
- **`src/components/Dashboard.tsx`**: painel principal com gráficos.
- **`src/components/ProductList.tsx`**: lista de produtos.
- **`src/components/ProductForm.tsx`**: formulário para criar/editar produtos.
- **`src/lib/supabase.ts`**: cliente Supabase — retorna `supabase` configurado com `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
- **`supabase-setup.sql`**: script de criação da tabela `products` e políticas RLS.

## Notas e recomendações

- O arquivo `supabase-setup.sql` habilita políticas públicas para facilitar o desenvolvimento. Em produção, restrinja permissões e use funções / policies adequadas.
- A chave anônima (`anon`) é adequada para operações cliente que o Supabase permite; não exponha chaves de serviço.
- Se quiser rodar localmente sem Supabase, você pode mockar chamadas no `src/lib/supabase.ts` durante desenvolvimento.

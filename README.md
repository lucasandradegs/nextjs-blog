# Blog pessoal — Lucas Andrade

Esse é o meu blog sobre JavaScript e React. A ideia é simples: escrever sobre o que eu estudo, do jeito que eu penso, pra fixar o conteúdo e talvez ajudar alguém no processo.

Não é uma fonte da verdade — é a minha memória em texto.

## Stack

- **[Next.js 16](https://nextjs.org)** com App Router
- **[MDX](https://mdxjs.com)** pra escrever os posts em Markdown
- **[Upstash Redis](https://upstash.com)** pra contar views e likes
- **[Tailwind CSS v4](https://tailwindcss.com)** pra estilização
- **[Vercel Analytics](https://vercel.com/analytics)** pra métricas
- **[Motion](https://motion.dev)** pras animações dos ícones

## Rodando localmente

Você vai precisar de um projeto no Upstash Redis e das variáveis de ambiente configuradas.

```bash
# clone o repo
git clone https://github.com/lucasandradegs/blog-nextjs

# instala as dependências
pnpm install

# cria o .env.local com as variáveis do Upstash
cp .env.example .env.local

# roda
pnpm dev
```

Abre o [http://localhost:3000](http://localhost:3000) e é isso.

## Variáveis de ambiente

```env
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

## Adicionando um post

Cria um arquivo `.md` dentro de `posts/` com o seguinte frontmatter:

```md
---
title: "Título do post"
date: "2026-01-01"
description: "Uma descrição curta"
---

Conteúdo aqui...
```

O blog já pega automaticamente e coloca na listagem, ordenado por data.

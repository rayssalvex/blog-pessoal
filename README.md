# Projeto 9

# 📘 Blog Pessoal Simples (Next.js App Router)

Projeto individual de um **blog pessoal minimalista** desenvolvido em **Next.js 15** utilizando o **App Router**.  
O objetivo é praticar os conceitos fundamentais de **roteamento**, **Server Components** e **Client Components**.

---

## 🚀 Conceito da Aplicação

Um blog pessoal com as seguintes funcionalidades essenciais:

1. **Página inicial** – Lista de posts do blog (**Server Component**).  
2. **Posts individuais** – Páginas dinâmicas para cada post.  
3. **Página sobre** – Página estática com informações pessoais.  
4. **Navegação global** – Layout compartilhado entre todas as páginas.  
5. **Botão de curtir** – Interatividade implementada com **Client Component**.  

---

## 🧩 Conceitos do Next.js praticados

### 1. App Router Structure
- Roteamento baseado em sistema de arquivos.  
- Páginas definidas por `page.tsx`.  
- Layouts com `layout.tsx`.  
- Rotas dinâmicas com `[slug]`.  

### 2. Server Components (padrão)
- Executados no servidor.  
- Acesso direto a APIs e banco de dados.  
- Melhor performance.  
- Sem envio de JavaScript para o cliente.  

### 3. Client Components
- Componentes interativos com estado.  
- Executam no navegador.  
- Necessários para `useState`, `useEffect` e eventos.  
- Declarados com `"use client"`.  

### 4. Layouts e Templates
- Layout compartilhado entre páginas.  
- Navegação persistente.  
- Estrutura HTML consistente.  

### 5. Roteamento Dinâmico
- Páginas baseadas em parâmetros.  
- URLs dinâmicas para posts (`/posts/[slug]`).  
- Acesso direto aos parâmetros da URL.  

---

## 📂 Estrutura da Aplicação

app/
├── layout.tsx # Layout global com navegação
├── page.tsx # Página inicial (lista de posts)
├── about/
│ └── page.tsx # Página sobre
├── posts/
│ └── [slug]/
│ └── page.tsx # Post individual dinâmico
└── components/
├── PostCard.tsx # Card do post (Server Component)
└── LikeButton.tsx # Botão curtir (Client Component)


---

## ✅ Requisitos Funcionais

### 1. Layout Global
- Navegação com links para **Home** e **Sobre**.  
- Design consistente em todas as páginas.  
- Responsivo e moderno.  

### 2. Página Inicial (Lista de Posts)
- Exibir lista de posts do blog.  
- Card para cada post com título, resumo e data.  
- Link para página completa do post.  
- Implementada como **Server Component** para melhor performance.  

### 3. Posts Individuais (Roteamento Dinâmico)
- URL no formato `/posts/[slug]`.  
- Exibir conteúdo completo do post.  
- Mostrar metadados (título, data, autor).  
- Botão de **curtir** interativo.  

### 4. Página Sobre
- Exibir informações pessoais.  
- Página estática simples.  
- Links de contato e redes sociais.  

### 5. Componente de Like (Client Component)
- Botão interativo para curtir posts.  
- Contador de likes com **estado local**.  
- Animações e feedback visual.  

### 6. Design Responsivo
- Abordagem **mobile-first**.  
- Design limpo e legível.  
- Tipografia otimizada para leitura.  

---

## 🎯 Objetivos de Aprendizado

1. Entender o **App Router** – nova estrutura de roteamento do Next.js 15.  
2. Diferenciar **Server vs Client Components** e saber quando usar cada um.  
3. Implementar **roteamento dinâmico** baseado em parâmetros.  
4. Criar **layouts compartilhados** com navegação consistente.  
5. Trabalhar com **TypeScript** em Next.js.  
6. Estruturar adequadamente um projeto **Next.js**.  
7. Implementar interatividade com **Client Components**.  

---

## 📚 Recursos Extras

### Documentação
- [Next.js 15 Docs](https://nextjs.org/docs) – Documentação oficial.  
- [App Router Guide](https://nextjs.org/docs/app/building-your-application/routing) – Guia completo sobre App Router.  
- [Server vs Client Components](https://nextjs.org/docs/app/building-your-application/rendering/composition-patterns) – Diferenças e melhores práticas.  

### Ferramentas
- **Next.js DevTools** – Extensão para Chrome.  
- **Tailwind CSS IntelliSense** – Extensão para VSCode.  

---

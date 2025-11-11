# Desafio Fullstack – Mini Kanban de Tarefas (React + Go)

## Objetivo

Implementar um mini sistema de Kanban com três colunas fixas (“A Fazer”, “Em Progresso” e “Concluídas”), integrando **frontend React** com **backend Go**.

---

## Tecnologias

- **Frontend:** React (Create React App)
- **Backend:** Go (Gorilla Mux + CORS)
- **Comunicação:** REST API (fetch)
- **Armazenamento:** Em memória (sem banco de dados)

---

## Funcionalidades

- Adicionar tarefas com título e descrição opcional
- Mover tarefas entre colunas
- Excluir tarefas
- Atualização em tempo real via API
- Feedback visual simples de erro (console)

---

## Estrutura do Projeto

---

## Como rodar o projeto

### 🔹 Backend

cd backend
go run .
Servidor iniciará em: http://localhost:8080

### 🔹 Frontend

cd frontend
npm install
npm start
App disponível em: http://localhost:3000

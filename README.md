# 🎵 Spring Music

API de gerenciamento de eventos e votação do Spring Music, desenvolvido como projeto acadêmico para facilitar a seleção de artistas com base na demanda do público.

---

## 📌 Sobre o Projeto

O **Spring Music** é uma plataforma que permite:

- **Usuários comuns (espectadores)** votarem em artistas para eventos.
- **Artistas** se cadastrarem e acompanharem sua colocação no ranking.
- **Administrador** criar, editar e gerenciar eventos.

---

## ✨ Funcionalidades Principais

### 🔐 Autenticação e Cadastro
- Cadastro de usuários com **nome completo, CPF, e-mail e senha**.
- Login com e-mail e senha.
- Três perfis de acesso: **Usuário Comum**, **Artista** e **Administrador**.

### 🗳️ Votação em Artistas
- Usuários comuns podem votar em artistas de um evento específico.
- Cada voto é **único por artista** (não pode ser desfeito).
- É possível votar em **múltiplos artistas** em um mesmo evento.

### 🎤 Cadastro de Artistas
- Após login, o artista preenche um formulário com:
    - Nome completo (ou nome do grupo)
    - Descrição da apresentação
- O artista **não pode editar ou excluir** sua participação após o envio.

### ⚙️ Gerenciamento de Eventos (Administrador)
- Criação, edição, atualização e exclusão de eventos.
- Controle total sobre as informações do evento.

### 🏆 Ranking de Artistas
- Ranking atualizado em tempo real com base nos votos.
- Resultado final fixo após o prazo de votação.
- Filtro por cidade para visualização do ranking desejado.

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

É necessário ter instalado em seu dispositivo:

- NodeJS 24.15.0;

---

### 1. Clonar o repositório
```bash
git clone https://github.com/RhuanFelix/spring-music.git
```

### 2. Instalando dependências

Para baixar as dependências do projeto, execute o seguinte comando:

```bash
npm install
```

### 3. Executando o projeto

No terminal, na pasta raíz do projeto, execute o seguinte comando para inicar o servidor do front:

```bash
npm run dev
```

---

## Repositório do Back-end

Este projeto consome uma API, para acessar o repositório do back-end, [clique aqui](https://github.com/THEdark-cript/spring-music-api.git).

---

## Desenvolvedores

Os dois projetos do Spring Music (front e back), foram desenvolvidos por:

- [Anthony Kiss](https://github.com/THEdark-cript);
- [Francisco Neto](https://github.com/Netoady);
- [Rhuan Félix](https://github.com/RhuanFelix).
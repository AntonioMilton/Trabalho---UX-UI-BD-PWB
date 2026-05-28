# CityAlert

Plataforma de reporte e acompanhamento de ocorrências urbanas. Desenvolvida como trabalho acadêmico integrando três disciplinas: **UX/UI**, **Banco de Dados** e **Programação WEB**.

---

## Sobre o projeto

O CityAlert permite que cidadãos reportem problemas urbanos (buracos, iluminação, alagamentos, etc.), acompanhem o andamento das ocorrências, votem para confirmar problemas relatados por outros usuários e comentem em ocorrências.

---

## Estrutura do repositório

```
CityAlert/
├── UX-UI/               # Mockup HTML/CSS (protótipo de alta fidelidade)
├── BD/                  # API REST com Express + banco de dados em JSON
└── Programação WEB/     # Aplicação React + Vite (frontend final)
```

---

## UX-UI — Protótipo

Mockup estático em HTML e CSS puro simulando a interface do aplicativo em formato mobile.

**Telas:**
- `index.html` — Login
- `cadastro.html` — Cadastro de usuário
- `home.html` — Feed de ocorrências
- `detalhe.html` — Detalhe de uma ocorrência
- `nova-ocorrencia.html` — Formulário de nova ocorrência
- `mapa.html` — Mapa de ocorrências
- `perfil.html` — Perfil do usuário

Para visualizar, abra qualquer arquivo `.html` diretamente no navegador.

---

## BD — Backend (API REST)

API construída com **Node.js + Express**. Os dados são persistidos em um arquivo `data/db.json` (sem banco de dados externo).

### Tecnologias

| Tecnologia | Versão |
|---|---|
| Node.js | ≥ 18 |
| Express | 4.x |
| CORS | 2.x |
| UUID | 10.x |
| Nodemon | 3.x (dev) |

### Como executar

```bash
cd BD
npm install
npm run dev      # desenvolvimento (nodemon)
# ou
npm start        # produção
```

A API sobe em `http://localhost:3001`

### Endpoints

#### Autenticação — `/api/auth`

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/auth/register` | Cadastra novo usuário |
| POST | `/api/auth/login` | Autentica e retorna dados do usuário |

#### Ocorrências — `/api/ocorrencias`

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/ocorrencias` | Lista todas (filtros: `categoria`, `status`, `bairro`) |
| GET | `/api/ocorrencias/:id` | Busca ocorrência por ID |
| POST | `/api/ocorrencias` | Cria nova ocorrência |
| PUT | `/api/ocorrencias/:id` | Atualiza título, descrição ou status |
| DELETE | `/api/ocorrencias/:id` | Remove ocorrência |
| POST | `/api/ocorrencias/:id/votar` | Vota (ou desfaz voto) em uma ocorrência |
| POST | `/api/ocorrencias/:id/comentarios` | Adiciona comentário |

#### Usuários — `/api/usuarios`

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/usuarios/:id` | Busca usuário por ID |
| GET | `/api/usuarios/:id/ocorrencias` | Lista ocorrências do usuário |

#### Health check

```
GET /api/health
```

### Categorias de ocorrência

`via` · `iluminacao` · `alagamento` · `lixo` · `arvore` · `agua` · `seguranca` · `outros`

### Status de ocorrência

`reportado` → `em_analise` → `em_andamento` → `resolvido`

---

## Programação WEB — Frontend React

Aplicação SPA (Single Page Application) responsiva, com suporte a mobile, tablet e desktop.

### Tecnologias

| Tecnologia | Versão |
|---|---|
| React | 18.x |
| Vite | 5.x |
| React Router DOM | 6.x |
| Axios | 1.x |
| Leaflet / React-Leaflet | 1.9 / 4.x |

### Como executar

> Certifique-se de que o **backend (BD)** está rodando antes de iniciar o frontend.

```bash
cd "Programação WEB"
npm install
npm run dev
```

A aplicação abre em `http://localhost:5173`

### Build para produção

```bash
npm run build
npm run preview
```

### Funcionalidades

- Autenticação (login e cadastro)
- Feed de ocorrências com busca e filtro por categoria
- Detalhe da ocorrência com timeline de andamento
- Votar para confirmar ocorrências
- Comentar em ocorrências
- Mapa interativo com marcadores por categoria (Leaflet + OpenStreetMap)
- Criar nova ocorrência com formulário em 3 etapas
- Perfil do usuário com histórico de ocorrências
- Layout responsivo: sidebar no desktop, bottom navigation no mobile

### Estrutura do frontend

```
src/
├── api/
│   └── client.js          # Axios + funções de acesso à API
├── components/
│   ├── AppShell.jsx        # Layout com sidebar (desktop) e bottom nav (mobile)
│   ├── BottomNav.jsx       # Navegação inferior mobile/tablet
│   ├── Header.jsx          # Cabeçalho das páginas
│   ├── OcorrenciaCard.jsx  # Card de ocorrência no feed
│   └── StatusBadge.jsx     # Badge de status
├── contexts/
│   └── AuthContext.jsx     # Contexto de autenticação global
├── pages/
│   ├── Login.jsx
│   ├── Cadastro.jsx
│   ├── Home.jsx
│   ├── Detalhe.jsx
│   ├── NovaOcorrencia.jsx
│   ├── Mapa.jsx
│   └── Perfil.jsx
├── styles/
│   └── global.css          # Design system + breakpoints responsivos
├── App.jsx                 # Rotas e proteção de páginas
└── main.jsx
```

---

## Credenciais de demonstração

```
E-mail:  ana@cityalert.com
Senha:   senha123
```

---

## Executando o projeto completo

1. **Terminal 1 — Backend:**
```bash
cd BD
npm install
npm run dev
```

2. **Terminal 2 — Frontend:**
```bash
cd "Programação WEB"
npm install
npm run dev
```

3. Acesse `http://localhost:5173` no navegador.

---

## Disciplinas

| Disciplina | Entrega |
|---|---|
| UX/UI | Mockup HTML/CSS em `UX-UI/` |
| Banco de Dados | API REST em `BD/` |
| Programação WEB | Aplicação React em `Programação WEB/` |

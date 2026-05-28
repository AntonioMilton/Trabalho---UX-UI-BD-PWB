# CityAlert - Backend (BD)

API REST simples em Node.js + Express usando arquivo JSON como banco de dados.

## Como rodar

```bash
npm install
npm start
```

A API sobe em `http://localhost:3001`.

## Banco de dados

Tudo é persistido em `data/db.json`. Não há dependências de banco externo - apenas o módulo `fs` nativo do Node.

## Endpoints

### Auth
- `POST /api/auth/login` - body: `{ email, senha }`
- `POST /api/auth/register` - body: `{ nome, email, senha, bairro }`

### Ocorrências
- `GET /api/ocorrencias?categoria=&status=&bairro=`
- `GET /api/ocorrencias/:id`
- `POST /api/ocorrencias`
- `PUT /api/ocorrencias/:id`
- `POST /api/ocorrencias/:id/votar` - body: `{ usuario_id }`
- `POST /api/ocorrencias/:id/comentarios` - body: `{ usuario_id, usuario_nome, texto }`
- `DELETE /api/ocorrencias/:id` - body: `{ usuario_id }`

### Usuários
- `GET /api/usuarios/:id`
- `PUT /api/usuarios/:id`
- `GET /api/usuarios/:id/ocorrencias`

## Usuário de teste

- e-mail: `ana@cityalert.com`
- senha: `senha123`

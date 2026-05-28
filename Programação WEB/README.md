# CityAlert - Frontend Web (React + Vite)

App de reporte de ocorrências urbanas. Conecta-se ao backend em `../BD`.

## Como rodar

1. Suba primeiro o backend:
   ```bash
   cd "../BD"
   npm install
   npm start
   ```
   A API ficará em `http://localhost:3001`.

2. Em outro terminal, inicie o frontend:
   ```bash
   npm install
   npm run dev
   ```
   O Vite abre em `http://localhost:5173` e faz proxy de `/api` para o backend.

## Login de teste

- e-mail: `ana@cityalert.com`
- senha: `senha123`

## Rotas

- `/login`, `/cadastro` - autenticação
- `/home` - feed de ocorrências
- `/ocorrencia/:id` - detalhe
- `/nova` - reportar nova ocorrência (multi-step)
- `/mapa` - visualização no mapa
- `/perfil` - perfil do usuário

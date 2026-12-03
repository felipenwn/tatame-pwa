# Tatame PWA

Aplicação para controle de praticantes, treinos e presenças de uma academia de Jiu-Jitsu, com autenticação JWT e autorização de usuários.

## Tecnologias

- React e Vite
- Node.js e Express
- Sequelize
- PostgreSQL
- JWT e bcryptjs
- PWA

## Segurança

- O primeiro usuário cadastrado recebe o tipo administrador.
- Os demais usuários recebem o tipo comum.
- Todas as rotas de praticantes, treinos e presenças exigem autenticação.
- Somente administradores podem remover registros.
- Cada usuário pode consultar e alterar somente os dados da própria conta.

## Pastas

- `frontend`: aplicação React/PWA.
- `backend`: API Express e modelos Sequelize.

## Publicação

- Código: https://github.com/felipenwn/tatame-pwa
- Aplicação: https://tatame-pwa.vercel.app
- API: https://tatame-api-qc0d.onrender.com

## Execução local

Crie o banco `tatamepw` no PostgreSQL e copie `backend/.env.example` para `backend/.env`. Depois execute `npm install` e `npm start` dentro de `backend`. Em outro terminal, execute `npm install` e `npm run dev` dentro de `frontend`. Cadastre o primeiro usuário para criar a conta de administrador.

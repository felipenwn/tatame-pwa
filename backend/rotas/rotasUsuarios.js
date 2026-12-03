const { Router } = require('express')
const {
    cadastrarUsuario,
    entrar,
    consultarMinhaConta,
    alterarMinhaConta
} = require('../controladores/usuarioControlador')
const { autenticar } = require('../intermediarios/autenticacao')

const rotasUsuarios = new Router()

rotasUsuarios.post('/usuario', cadastrarUsuario)
rotasUsuarios.post('/login', entrar)
rotasUsuarios.get('/usuario/me', autenticar, consultarMinhaConta)
rotasUsuarios.put('/usuario/me', autenticar, alterarMinhaConta)

module.exports = { rotasUsuarios }

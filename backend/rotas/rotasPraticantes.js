const { Router } = require('express')
const {
    listarPraticantes,
    adicionarPraticante,
    alterarPraticante,
    removerPraticante,
    buscarPraticantePorCodigo
} = require('../controladores/praticanteControlador')
const { autenticar, somenteAdministrador } = require('../intermediarios/autenticacao')

const rotasPraticantes = new Router()

rotasPraticantes.use(autenticar)

rotasPraticantes.route('/praticante')
    .get(listarPraticantes)
    .post(adicionarPraticante)
    .put(alterarPraticante)

rotasPraticantes.route('/praticante/:codigo')
    .get(buscarPraticantePorCodigo)
    .delete(somenteAdministrador, removerPraticante)

module.exports = { rotasPraticantes }

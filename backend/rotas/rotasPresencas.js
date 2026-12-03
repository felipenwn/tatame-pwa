const { Router } = require('express')
const {
    listarPresencas,
    adicionarPresenca,
    alterarPresenca,
    removerPresenca,
    buscarPresencaPorCodigo
} = require('../controladores/presencaControlador')
const { autenticar, somenteAdministrador } = require('../intermediarios/autenticacao')

const rotasPresencas = new Router()

rotasPresencas.use(autenticar)

rotasPresencas.route('/presenca')
    .get(listarPresencas)
    .post(adicionarPresenca)
    .put(alterarPresenca)

rotasPresencas.route('/presenca/:codigo')
    .get(buscarPresencaPorCodigo)
    .delete(somenteAdministrador, removerPresenca)

module.exports = { rotasPresencas }

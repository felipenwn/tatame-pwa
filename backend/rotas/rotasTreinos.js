const { Router } = require('express')
const {
    listarTreinos,
    adicionarTreino,
    alterarTreino,
    removerTreino,
    buscarTreinoPorCodigo
} = require('../controladores/treinoControlador')
const { autenticar, somenteAdministrador } = require('../intermediarios/autenticacao')

const rotasTreinos = new Router()

rotasTreinos.use(autenticar)

rotasTreinos.route('/treino')
    .get(listarTreinos)
    .post(adicionarTreino)
    .put(alterarTreino)

rotasTreinos.route('/treino/:codigo')
    .get(buscarTreinoPorCodigo)
    .delete(somenteAdministrador, removerTreino)

module.exports = { rotasTreinos }

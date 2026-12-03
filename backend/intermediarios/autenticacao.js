const jwt = require('jsonwebtoken')

const autenticar = (requisicao, resposta, proximo) => {
    const autorizacao = requisicao.headers.authorization

    if (!autorizacao || !autorizacao.startsWith('Bearer ')) {
        return resposta.status(401).json({ status: 'erro', mensagem: 'Token não informado' })
    }

    const token = autorizacao.split(' ')[1]

    try {
        requisicao.usuario = jwt.verify(token, process.env.JWT_SECRET || 'segredo_tatame_local')
        proximo()
    } catch (erro) {
        resposta.status(401).json({ status: 'erro', mensagem: 'Token inválido ou expirado' })
    }
}

const somenteAdministrador = (requisicao, resposta, proximo) => {
    if (requisicao.usuario.tipo !== 'A') {
        return resposta.status(403).json({ status: 'erro', mensagem: 'Somente administradores podem remover registros' })
    }

    proximo()
}

module.exports = { autenticar, somenteAdministrador }

const jwt = require('jsonwebtoken')
const {
    cadastrarUsuarioBanco,
    autenticarUsuarioBanco,
    buscarUsuarioBanco,
    alterarUsuarioBanco
} = require('../casosDeUso/usuarioCasosDeUso')

const cadastrarUsuario = async (requisicao, resposta) => {
    const { nome, email, senha } = requisicao.body

    if (!nome || !email || !senha) {
        return resposta.status(400).json({ status: 'erro', mensagem: 'Informe nome, e-mail e senha' })
    }

    if (senha.length < 6) {
        return resposta.status(400).json({ status: 'erro', mensagem: 'A senha deve ter pelo menos 6 caracteres' })
    }

    await cadastrarUsuarioBanco(requisicao.body)
        .then(dados => resposta.status(201).json({ status: 'sucesso', mensagem: 'Usuário cadastrado', objeto: dados }))
        .catch(erro => resposta.status(400).json({ status: 'erro', mensagem: erro }))
}

const entrar = async (requisicao, resposta) => {
    const { email, senha } = requisicao.body

    if (!email || !senha) {
        return resposta.status(400).json({ status: 'erro', mensagem: 'Informe e-mail e senha' })
    }

    await autenticarUsuarioBanco(email, senha)
        .then(usuario => {
            const token = jwt.sign(
                { codigo: usuario.codigo, tipo: usuario.tipo },
                process.env.JWT_SECRET || 'segredo_tatame_local',
                { expiresIn: '8h' }
            )

            const dados = usuario.toJSON()
            delete dados.senha
            resposta.status(200).json({ token, usuario: dados })
        })
        .catch(erro => resposta.status(401).json({ status: 'erro', mensagem: erro }))
}

const consultarMinhaConta = async (requisicao, resposta) => {
    await buscarUsuarioBanco(requisicao.usuario.codigo)
        .then(dados => resposta.status(200).json(dados))
        .catch(erro => resposta.status(400).json({ status: 'erro', mensagem: erro }))
}

const alterarMinhaConta = async (requisicao, resposta) => {
    const { nome, email } = requisicao.body

    if (!nome || !email) {
        return resposta.status(400).json({ status: 'erro', mensagem: 'Informe nome e e-mail' })
    }

    if (requisicao.body.senha && requisicao.body.senha.length < 6) {
        return resposta.status(400).json({ status: 'erro', mensagem: 'A senha deve ter pelo menos 6 caracteres' })
    }

    await alterarUsuarioBanco(requisicao.usuario.codigo, requisicao.body)
        .then(dados => resposta.status(200).json({ status: 'sucesso', mensagem: 'Dados alterados', objeto: dados }))
        .catch(erro => resposta.status(400).json({ status: 'erro', mensagem: erro }))
}

module.exports = {
    cadastrarUsuario,
    entrar,
    consultarMinhaConta,
    alterarMinhaConta
}

const bcrypt = require('bcryptjs')
const { Usuario } = require('../entidades/modelos')

const removerSenha = usuario => {
    const dados = usuario.toJSON()
    delete dados.senha
    return dados
}

const cadastrarUsuarioBanco = async corpo => {
    try {
        const email = corpo.email.trim().toLowerCase()
        const existente = await Usuario.findOne({ where: { email } })

        if (existente) {
            throw 'Já existe um usuário com este e-mail'
        }

        const quantidadeUsuarios = await Usuario.count()
        const senha = await bcrypt.hash(corpo.senha, 10)
        const usuario = await Usuario.create({
            nome: corpo.nome,
            email,
            senha,
            tipo: quantidadeUsuarios === 0 ? 'A' : 'U'
        })

        return removerSenha(usuario)
    } catch (erro) {
        throw 'Erro ao cadastrar o usuário: ' + erro
    }
}

const autenticarUsuarioBanco = async (email, senha) => {
    try {
        const usuario = await Usuario.findOne({
            where: { email: email.trim().toLowerCase() }
        })

        if (!usuario || !await bcrypt.compare(senha, usuario.senha)) {
            throw 'E-mail ou senha inválidos'
        }

        return usuario
    } catch (erro) {
        throw 'Erro ao autenticar o usuário: ' + erro
    }
}

const buscarUsuarioBanco = async codigo => {
    try {
        const usuario = await Usuario.findByPk(codigo)

        if (!usuario) {
            throw 'Usuário não encontrado'
        }

        return removerSenha(usuario)
    } catch (erro) {
        throw 'Erro ao consultar o usuário: ' + erro
    }
}

const alterarUsuarioBanco = async (codigo, corpo) => {
    try {
        const usuario = await Usuario.findByPk(codigo)

        if (!usuario) {
            throw 'Usuário não encontrado'
        }

        const email = corpo.email.trim().toLowerCase()
        const existente = await Usuario.findOne({ where: { email } })

        if (existente && existente.codigo !== codigo) {
            throw 'Já existe um usuário com este e-mail'
        }

        usuario.nome = corpo.nome
        usuario.email = email

        if (corpo.senha) {
            usuario.senha = await bcrypt.hash(corpo.senha, 10)
        }

        await usuario.save()
        return removerSenha(usuario)
    } catch (erro) {
        throw 'Erro ao alterar o usuário: ' + erro
    }
}

module.exports = {
    cadastrarUsuarioBanco,
    autenticarUsuarioBanco,
    buscarUsuarioBanco,
    alterarUsuarioBanco
}

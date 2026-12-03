import { useEffect, useState } from 'react'
import { requisicao } from '../api'

function MinhaConta({ onAtualizar }) {
  const [formulario, setFormulario] = useState({ nome: '', email: '', senha: '', tipo: '' })
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    const carregar = async () => {
      try {
        const dados = await requisicao('/usuario/me')
        setFormulario({ nome: dados.nome, email: dados.email, senha: '', tipo: dados.tipo })
      } catch (erro) {
        setMensagem(erro.message)
      }
    }
    carregar()
  }, [])

  const alterarCampo = evento => {
    setFormulario({ ...formulario, [evento.target.name]: evento.target.value })
  }

  const salvar = async evento => {
    evento.preventDefault()
    try {
      const dados = await requisicao('/usuario/me', {
        method: 'PUT',
        body: JSON.stringify({
          nome: formulario.nome,
          email: formulario.email,
          senha: formulario.senha
        })
      })
      setFormulario({ ...formulario, senha: '' })
      onAtualizar(dados.objeto)
      setMensagem('Dados alterados com sucesso')
    } catch (erro) {
      setMensagem(erro.message)
    }
  }

  return (
    <section>
      <h2 className="mb-3">Minha conta</h2>
      <form className="card card-body" style={{ maxWidth: '500px' }} onSubmit={salvar}>
        <div className="mb-3">
          <label className="form-label">Nome</label>
          <input className="form-control" name="nome" value={formulario.nome} onChange={alterarCampo} required />
        </div>
        <div className="mb-3">
          <label className="form-label">E-mail</label>
          <input className="form-control" name="email" type="email" value={formulario.email} onChange={alterarCampo} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Nova senha</label>
          <input className="form-control" name="senha" type="password" minLength="6" value={formulario.senha} onChange={alterarCampo} placeholder="Deixe vazio para manter a senha atual" />
        </div>
        <div className="mb-3">
          <label className="form-label">Tipo</label>
          <input className="form-control" value={formulario.tipo === 'A' ? 'Administrador' : 'Usuário'} disabled />
        </div>
        {mensagem && <div className="alert alert-info">{mensagem}</div>}
        <button className="btn btn-primary" type="submit">Salvar alterações</button>
      </form>
    </section>
  )
}

export default MinhaConta

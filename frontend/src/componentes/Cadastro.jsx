import { useState } from 'react'
import { requisicao } from '../api'

function Cadastro({ onVoltar }) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [sucesso, setSucesso] = useState(false)

  const enviar = async evento => {
    evento.preventDefault()
    try {
      await requisicao('/usuario', {
        method: 'POST',
        body: JSON.stringify({ nome, email, senha })
      })
      setMensagem('Usuário cadastrado. Agora faça o login.')
      setSucesso(true)
      setNome('')
      setEmail('')
      setSenha('')
    } catch (erro) {
      setMensagem(erro.message)
      setSucesso(false)
    }
  }

  return (
    <section className="card card-body mx-auto" style={{ maxWidth: '450px' }}>
      <h2 className="mb-3">Criar login</h2>
      <form onSubmit={enviar}>
        <div className="mb-3">
          <label className="form-label">Nome</label>
          <input className="form-control" value={nome} onChange={evento => setNome(evento.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">E-mail</label>
          <input className="form-control" type="email" value={email} onChange={evento => setEmail(evento.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Senha</label>
          <input className="form-control" type="password" minLength="6" value={senha} onChange={evento => setSenha(evento.target.value)} required />
        </div>
        {mensagem && <div className={sucesso ? 'alert alert-success' : 'alert alert-danger'}>{mensagem}</div>}
        <button className="btn btn-primary" type="submit">Cadastrar</button>
        <button className="btn btn-link" type="button" onClick={onVoltar}>Voltar para o login</button>
      </form>
    </section>
  )
}

export default Cadastro

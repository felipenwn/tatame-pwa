import { useState } from 'react'
import { requisicao } from '../api'

function Login({ onEntrar, onCadastro }) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mensagem, setMensagem] = useState('')

  const enviar = async evento => {
    evento.preventDefault()
    try {
      const dados = await requisicao('/login', {
        method: 'POST',
        body: JSON.stringify({ email, senha })
      })
      onEntrar(dados)
    } catch (erro) {
      setMensagem(erro.message)
    }
  }

  return (
    <section className="card card-body mx-auto" style={{ maxWidth: '450px' }}>
      <h2 className="mb-3">Entrar</h2>
      <form onSubmit={enviar}>
        <div className="mb-3">
          <label className="form-label">E-mail</label>
          <input className="form-control" type="email" value={email} onChange={evento => setEmail(evento.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Senha</label>
          <input className="form-control" type="password" value={senha} onChange={evento => setSenha(evento.target.value)} required />
        </div>
        {mensagem && <div className="alert alert-danger">{mensagem}</div>}
        <button className="btn btn-primary" type="submit">Entrar</button>
        <button className="btn btn-link" type="button" onClick={onCadastro}>Criar login</button>
      </form>
    </section>
  )
}

export default Login

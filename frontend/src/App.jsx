import { useState } from 'react'
import Praticantes from './componentes/Praticantes'
import Treinos from './componentes/Treinos'
import Presencas from './componentes/Presencas'
import Login from './componentes/Login'
import Cadastro from './componentes/Cadastro'
import MinhaConta from './componentes/MinhaConta'

const lerUsuario = () => {
  try {
    return JSON.parse(localStorage.getItem('usuario'))
  } catch {
    return null
  }
}

function App() {
  const [usuario, setUsuario] = useState(lerUsuario)
  const [pagina, setPagina] = useState(usuario ? 'praticantes' : 'login')

  const entrar = dados => {
    localStorage.setItem('token', dados.token)
    localStorage.setItem('usuario', JSON.stringify(dados.usuario))
    setUsuario(dados.usuario)
    setPagina('praticantes')
  }

  const atualizarUsuario = dados => {
    localStorage.setItem('usuario', JSON.stringify(dados))
    setUsuario(dados)
  }

  const sair = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    setUsuario(null)
    setPagina('login')
  }

  if (!usuario) {
    return (
      <div className="bg-light min-vh-100">
        <header className="bg-dark text-white py-3 mb-4">
          <div className="container">
            <h1 className="mb-0">Tatame</h1>
            <p className="mb-0">Controle de treinos de Jiu-Jitsu</p>
          </div>
        </header>
        <main className="container pb-4">
          {pagina === 'login' && <Login onEntrar={entrar} onCadastro={() => setPagina('cadastro')} />}
          {pagina === 'cadastro' && <Cadastro onVoltar={() => setPagina('login')} />}
        </main>
      </div>
    )
  }

  return (
    <div className="bg-light min-vh-100">
      <header className="bg-dark text-white py-3 mb-4">
        <div className="container">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h1 className="mb-0">Tatame</h1>
              <p className="mb-3">Controle de treinos de Jiu-Jitsu</p>
            </div>
            <div className="text-end">
              <div>{usuario.nome}</div>
              <small>{usuario.tipo === 'A' ? 'Administrador' : 'Usuário'}</small>
            </div>
          </div>
          <nav>
            <button className={pagina === 'praticantes' ? 'btn btn-primary me-2 mb-2' : 'btn btn-outline-light me-2 mb-2'} onClick={() => setPagina('praticantes')}>Praticantes</button>
            <button className={pagina === 'treinos' ? 'btn btn-primary me-2 mb-2' : 'btn btn-outline-light me-2 mb-2'} onClick={() => setPagina('treinos')}>Treinos</button>
            <button className={pagina === 'presencas' ? 'btn btn-primary me-2 mb-2' : 'btn btn-outline-light me-2 mb-2'} onClick={() => setPagina('presencas')}>Presenças</button>
            <button className={pagina === 'conta' ? 'btn btn-primary me-2 mb-2' : 'btn btn-outline-light me-2 mb-2'} onClick={() => setPagina('conta')}>Minha conta</button>
            <button className="btn btn-danger mb-2" onClick={sair}>Sair</button>
          </nav>
        </div>
      </header>
      <main className="container pb-4">
        {pagina === 'praticantes' && <Praticantes usuario={usuario} />}
        {pagina === 'treinos' && <Treinos usuario={usuario} />}
        {pagina === 'presencas' && <Presencas usuario={usuario} />}
        {pagina === 'conta' && <MinhaConta onAtualizar={atualizarUsuario} />}
      </main>
    </div>
  )
}

export default App

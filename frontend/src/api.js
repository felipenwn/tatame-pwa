const enderecoApi = import.meta.env.VITE_API_URL || 'http://localhost:3002'

export async function requisicao(caminho, opcoes = {}) {
  const token = localStorage.getItem('token')

  const resposta = await fetch(enderecoApi + caminho, {
    ...opcoes,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
      ...opcoes.headers
    }
  })

  const dados = await resposta.json()

  if (!resposta.ok) {
    throw new Error(dados.mensagem || 'Erro ao acessar a API')
  }

  return dados
}

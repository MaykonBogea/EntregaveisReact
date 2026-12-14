const GITHUB_USERNAME = 'MaykonBogea'
const GITHUB_API = 'https://api.github.com'

/**
 * Busca todos os repositórios públicos pertencentes ao usuário.
 * A API limita cada página a 100 itens; a paginação continua até a última página.
 */
export async function getPublicRepositories({ signal } = {}) {
  const repositories = []
  let page = 1

  while (true) {
    const url = new URL(`${GITHUB_API}/users/${GITHUB_USERNAME}/repos`)
    url.search = new URLSearchParams({
      type: 'owner',
      sort: 'updated',
      direction: 'desc',
      per_page: '100',
      page: String(page),
    })

    const response = await fetch(url, {
      signal,
      headers: { Accept: 'application/vnd.github+json' },
    })

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Perfil do GitHub não encontrado.')
      }
      if (response.status === 403 || response.status === 429) {
        throw new Error('Limite de requisições da API do GitHub atingido. Tente novamente mais tarde.')
      }
      throw new Error(`Falha ao consultar o GitHub (HTTP ${response.status}).`)
    }

    const pageRepositories = await response.json()
    repositories.push(...pageRepositories)

    if (pageRepositories.length < 100) break
    page += 1
  }

  return repositories
}

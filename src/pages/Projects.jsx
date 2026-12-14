import { useEffect, useMemo, useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { getPublicRepositories } from '../services/github'

function formatDate(date) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

function RepositoryCard({ repository }) {
  return (
    <article className="github-card">
      <div className="github-card-top">
        <span>{repository.fork ? 'REPOSITÓRIO DERIVADO' : 'REPOSITÓRIO'}</span>
        <span>{formatDate(repository.updated_at)}</span>
      </div>

      <div className="github-card-content">
        <div className="github-repo-title">
          <h2>{repository.name}</h2>
          <span aria-label="Repositório público">PUBLIC</span>
        </div>
        <p className="github-description">
          {repository.description || 'Este repositório não possui descrição.'}
        </p>
      </div>

      <div className="github-card-bottom">
        <div className="github-metadata">
          {repository.language && <span>{repository.language}</span>}
          <span>★ {repository.stargazers_count}</span>
          <span>⑂ {repository.forks_count}</span>
        </div>
        <a
          className="github-open-link"
          href={repository.html_url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Abrir ${repository.name} no GitHub`}
        >
          ABRIR ↗
        </a>
      </div>
    </article>
  )
}

export default function Projects() {
  const [repositories, setRepositories] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadRepositories() {
      try {
        setStatus('loading')
        setError('')
        const data = await getPublicRepositories({ signal: controller.signal })
        setRepositories(data)
        setStatus('success')
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message || 'Não foi possível carregar os repositórios.')
          setStatus('error')
        }
      }
    }

    loadRepositories()
    return () => controller.abort()
  }, [])

  const filteredRepositories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return repositories

    return repositories.filter((repository) =>
      [
        repository.name,
        repository.description,
        repository.language,
        ...(repository.topics || []),
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedQuery)),
    )
  }, [repositories, query])

  return (
    <>
      <SectionHeading
        eyebrow="ARQUIVO / GITHUB"
        title="Projetos"
        description="Repositórios públicos do meu perfil no GitHub, carregados diretamente pela API oficial."
      />

      <div className="github-toolbar">
        <label className="github-search">
          <span className="sr-only">Buscar repositórios</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por nome, descrição ou linguagem..."
          />
          <span>⌕</span>
        </label>
        {status === 'success' && (
          <span className="github-count">
            {filteredRepositories.length} DE {repositories.length} REPOSITÓRIOS
          </span>
        )}
      </div>

      {status === 'loading' && (
        <p className="state-message">Carregando repositórios do GitHub...</p>
      )}

      {status === 'error' && (
        <div className="github-error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => window.location.reload()}>
            TENTAR NOVAMENTE ↻
          </button>
        </div>
      )}

      {status === 'success' && filteredRepositories.length > 0 && (
        <div className="github-repository-grid">
          {filteredRepositories.map((repository) => (
            <RepositoryCard key={repository.id} repository={repository} />
          ))}
        </div>
      )}

      {status === 'success' && filteredRepositories.length === 0 && (
        <p className="state-message">
          {repositories.length === 0
            ? 'Nenhum repositório público encontrado neste perfil.'
            : 'Nenhum repositório corresponde à sua busca.'}
        </p>
      )}

      <div className="github-profile-link">
        <span className="eyebrow">ACOMPANHE O CÓDIGO-FONTE</span>
        <a href="https://github.com/MaykonBogea" target="_blank" rel="noreferrer">
          GITHUB.COM/MAYKONBOGEA ↗
        </a>
      </div>
    </>
  )
}

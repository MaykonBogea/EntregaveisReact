import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()
    async function loadPosts() {
      try {
        setStatus('loading')
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=8', { signal: controller.signal })
        if (!response.ok) throw new Error('Não foi possível carregar as publicações.')
        const data = await response.json()
        setPosts(data)
        setStatus('success')
      } catch (error) {
        if (error.name !== 'AbortError') setStatus('error')
      }
    }
    loadPosts()
    return () => controller.abort()
  }, [])

  return (
    <>
      <SectionHeading eyebrow="CADERNO / 02" title="Blog & notas" description="Publicações carregadas de uma API pública. Uma área para anotações, ideias e estudos." />
      {status === 'loading' && <p className="state-message">Carregando publicações...</p>}
      {status === 'error' && <p className="state-message">Não foi possível carregar os artigos. Atualize a página para tentar novamente.</p>}
      {status === 'success' && (
        <div className="post-list">
          {posts.map((post, index) => (
            <Link className="post-row" to={`/blog/${post.id}`} key={post.id}>
              <span className="post-number">{String(index + 1).padStart(2, '0')}</span>
              <div><h2>{post.title}</h2><p>{post.body.slice(0, 105)}...</p></div>
              <span className="post-arrow">↗</span>
            </Link>
          ))}
        </div>
      )}
      <p className="api-note">Fonte dos dados: JSONPlaceholder API · Conteúdo demonstrativo.</p>
    </>
  )
}
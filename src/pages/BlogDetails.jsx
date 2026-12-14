import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export default function BlogDetails() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Artigo não encontrado.')
        return response.json()
      })
      .then((data) => { setPost(data); setStatus('success') })
      .catch((error) => { if (error.name !== 'AbortError') setStatus('error') })
    return () => controller.abort()
  }, [id])

  if (status === 'loading') return <p className="state-message">Carregando artigo...</p>
  if (status === 'error') return <p className="state-message">Não foi possível encontrar este artigo. <Link to="/blog">Voltar ao blog</Link></p>

  return (
    <article className="article-page">
      <Link className="back-link" to="/blog">← VOLTAR AO BLOG</Link>
      <p className="eyebrow">PUBLICAÇÃO / {String(post.id).padStart(2, '0')}</p>
      <h1>{post.title}</h1>
      <p className="article-meta">ARTIGO DEMONSTRATIVO · JSONPLACEHOLDER</p>
      <div className="article-body"><p>{post.body}</p><p>{post.body}</p><p>{post.body}</p></div>
    </article>
  )
}
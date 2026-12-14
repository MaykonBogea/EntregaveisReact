import { Link, useParams } from 'react-router-dom'
import { getProject } from '../data/projects'
import NotFound from './NotFound'

export default function ProjectDetails() {
  const { id } = useParams()
  const project = getProject(id)
  if (!project) return <NotFound />

  return (
    <article className="detail-page">
      <Link className="back-link" to="/projetos">← VOLTAR AOS PROJETOS</Link>
      <p className="eyebrow">{project.number} / {project.category}</p>
      <h1>{project.title}</h1>
      <div className="detail-cover"><span>{project.title}</span><small>{project.year}</small></div>
      <div className="detail-columns">
        <div><p className="eyebrow">SOBRE O PROJETO</p><p className="detail-copy">{project.description}</p></div>
        <aside>
          <p className="eyebrow">INFORMAÇÕES</p>
          <div className="info-row"><span>Status</span><strong>{project.status}</strong></div>
          <div className="info-row"><span>Área</span><strong>{project.category}</strong></div>
          <p className="eyebrow stack-label">TECNOLOGIAS</p>
          <div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        </aside>
      </div>
    </article>
  )
}
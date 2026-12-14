import { Link } from 'react-router-dom'

export default function ProjectCard({ project }) {
  return (
    <Link className="project-card" to={`/projetos/${project.id}`}>
      <div className="project-card-top">
        <span>{project.number} / PROJETO</span>
        <span>{project.year}</span>
      </div>
      <div className="project-art" aria-hidden="true">
        <span className="project-art-index">{project.number}</span>
        <span className="project-art-title">{project.title}</span>
        <span className="project-art-mark">↗</span>
      </div>
      <div className="project-card-bottom">
        <div>
          <h2>{project.title}</h2>
          <p>{project.category}</p>
        </div>
        <span className="arrow-link">↗</span>
      </div>
    </Link>
  )
}
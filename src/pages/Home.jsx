import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">DESENVOLVEDOR DE SOFTWARE · BRASIL</p>
        <h1>Construindo soluções.<br /><em>Aprendendo sempre.</em></h1>
        <div className="hero-bottom">
          <p>Sou Maykon, desenvolvedor interessado em tecnologia, engenharia de software e desenvolvimento backend.</p>
          <Link className="text-link" to="/projetos">EXPLORAR PROJETOS <span>↗</span></Link>
        </div>
        <div className="hero-index"><span>PORTFÓLIO</span><span>2026 — PRESENTE</span></div>
      </section>

      <section className="home-section">
        <div className="section-bar"><span>01 — TRABALHOS SELECIONADOS</span><Link to="/projetos">VER TODOS ↗</Link></div>
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>

      <section className="statement">
        <p className="eyebrow">02 — PRINCÍPIO</p>
        <p>Transformar curiosidade em conhecimento e conhecimento em <em>software útil.</em></p>
        <Link className="text-link" to="/habilidades">CONHECER HABILIDADES ↗</Link>
      </section>
    </>
  )
}
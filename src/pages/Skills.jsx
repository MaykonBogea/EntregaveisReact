import SectionHeading from '../components/SectionHeading'

const groups = [
  { title: 'Linguagens', items: ['Java', 'Python', 'C++', 'JavaScript', 'Lua'] },
  { title: 'Banco de dados', items: ['PostgreSQL', 'MongoDB'] },
  { title: 'Desenvolvimento', items: ['APIs REST', 'React', 'Git', 'Linux'] },
  { title: 'Interesses', items: ['Backend', 'Arquitetura de software', 'Robótica', 'Sistemas'] },
]

export default function Skills() {
  return (
    <>
      <SectionHeading eyebrow="CONHECIMENTO / 03" title="Habilidades" description="Tecnologias com as quais já trabalhei e áreas que fazem parte dos meus estudos." />
      <div className="skills-layout">
        {groups.map((group, index) => (
          <section className="skill-group" key={group.title}>
            <span className="eyebrow">{String(index + 1).padStart(2, '0')} / {group.title.toUpperCase()}</span>
            <div className="skill-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
          </section>
        ))}
      </div>
      <p className="api-note">A lista representa tecnologias e áreas de contato; não indica níveis de proficiência.</p>
    </>
  )
}
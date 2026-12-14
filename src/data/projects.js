export const projects = [
  {
    id: 'oxydog',
    number: '01',
    title: 'OxyDog',
    category: 'Robótica · Python',
    year: 'Em desenvolvimento',
    summary: 'Pesquisa e desenvolvimento de funcionalidades para o robô quadrúpede Unitree Go2.',
    description:
      'Projeto de pesquisa em robótica com foco na integração de software Python ao Unitree Go2. A proposta envolve estudar a operação do robô, explorar a API/SDK oficial e desenvolver funcionalidades próprias, começando pelo controle a partir de um computador externo.',
    stack: ['Python', 'Unitree SDK2', 'CycloneDDS', 'Linux'],
    status: 'Em desenvolvimento',
  },
  {
    id: 'backend-lab',
    number: '02',
    title: 'Backend Lab',
    category: 'Backend · APIs',
    year: 'Estudos contínuos',
    summary: 'Experimentos com APIs, persistência de dados e fundamentos de backend.',
    description:
      'Espaço de experimentação para consolidar conhecimentos de desenvolvimento backend. Reúne estudos e implementações envolvendo APIs, bancos de dados relacionais e não relacionais, organização de código e boas práticas.',
    stack: ['Java', 'Python', 'PostgreSQL', 'MongoDB'],
    status: 'Em evolução',
  },
  {
    id: 'academic-projects',
    number: '03',
    title: 'Projetos acadêmicos',
    category: 'Software · Aprendizado',
    year: 'Diversos',
    summary: 'Soluções desenvolvidas durante a formação e projetos de aprendizado.',
    description:
      'Conjunto de projetos acadêmicos e experimentais criados para aplicar conceitos de lógica, programação, desenvolvimento web e modelagem de soluções. Os detalhes serão adicionados individualmente conforme cada projeto for documentado.',
    stack: ['JavaScript', 'React', 'C++', 'Python'],
    status: 'Em atualização',
  },
]

export function getProject(id) {
  return projects.find((project) => project.id === id)
}
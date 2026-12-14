import SectionHeading from '../components/SectionHeading'

export default function Contact() {
  return (
    <>
      <SectionHeading eyebrow="CONEXÕES / 04" title="Contato" description="Para conversar sobre tecnologia, projetos, colaboração ou oportunidades." />
      <div className="contact-panel">
        <p className="eyebrow">VAMOS CONVERSAR?</p>
        <h2>Uma boa ideia começa com uma conversa.</h2>
        <p>Adicione aqui seus canais profissionais para que visitantes e recrutadores possam entrar em contato.</p>
        <div className="contact-links">
          <a href="mailto:tdmaykogm@gmail.co">E-MAIL <span>↗</span></a>
          <a href="https://github.com/maykonbogea" target="_blank" rel="noreferrer">GITHUB <span>↗</span></a>
          <a href="https://www.linkedin.com/in/maykonbogea/" target="_blank" rel="noreferrer">LINKEDIN <span>↗</span></a>
        </div>
      </div>
      <p className="api-note">Antes de publicar, substitua os links pelos seus perfis e e-mail reais.</p>
    </>
  )
}
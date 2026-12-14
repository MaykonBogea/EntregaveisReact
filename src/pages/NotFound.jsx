import { Link } from 'react-router-dom'

export default function NotFound() {
  return <div className="not-found"><p className="eyebrow">ERRO / 404</p><h1>Página não encontrada.</h1><Link className="text-link" to="/">VOLTAR AO INÍCIO ↗</Link></div>
}
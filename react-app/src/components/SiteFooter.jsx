import Link from './Link.jsx'
import { WHATSAPP_NUMBER } from '../config.js'

const currentYear = new Date().getFullYear()

export default function SiteFooter() {
  return (<>
    <section className="social-section" aria-labelledby="social-title">
      <div><p className="eyebrow">SIGAMOS COMPARTIENDO</p><h2 id="social-title">Encuéntranos en redes</h2><p>Un poquito más de Lilas, también en Instagram.</p></div>
      <a className="social-link" href="https://www.instagram.com/lilasbolivia/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Lilas: @lilasbolivia (abre en otra pestaña)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>
        <span>Instagram<strong>@lilasbolivia</strong></span><span aria-hidden="true">↗</span>
      </a>
    </section>
    <footer><Link className="brand" href="/">LILAS<span>’</span></Link><p>Un poquito de felicidad en cada pedido.</p><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">Hablemos por WhatsApp ↗</a><small>© <span id="year">{currentYear}</span> Lilas. Hecho con cariño. · Fotografías ilustrativas.</small></footer>
  </>)
}

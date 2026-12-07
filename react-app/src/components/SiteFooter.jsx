import Link from './Link.jsx'
import { WHATSAPP_NUMBER } from '../config.js'

const currentYear = new Date().getFullYear()

export default function SiteFooter() {
  return (<>
    <section id="redes" className="social-section" aria-labelledby="social-title">
      <div><p className="eyebrow">SIGAMOS COMPARTIENDO</p><h2 id="social-title">Encuéntranos en redes</h2><p>Síguenos en Instagram o conversemos por WhatsApp.</p></div>
      <div className="social-links">
      <a className="social-link" href="https://www.instagram.com/lilasbolivia/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Lilas: @lilasbolivia (abre en otra pestaña)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>
        <span>Instagram<strong>@lilasbolivia</strong></span><span aria-hidden="true">↗</span>
      </a>
      <a className="social-link" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp de Lilas (abre en otra pestaña)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-13.4 7.9L3 21l1.6-4.6A9 9 0 1 1 21 11.5Z"/><path d="M8 7c0 5 4 9 9 9l1-3-3-1-1 1c-2-1-3-2-4-4l1-1-1-2Z"/></svg>
        <span>WhatsApp<strong>Escríbenos</strong></span><span aria-hidden="true">↗</span>
      </a>
      </div>
    </section>
    <footer><Link className="brand" href="/">LILAS<span>’</span></Link><p>Un poquito de felicidad en cada pedido.</p><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">Hablemos por WhatsApp ↗</a><small>© <span id="year">{currentYear}</span> Lilas. Hecho con cariño. · Fotografías ilustrativas.</small></footer>
  </>)
}

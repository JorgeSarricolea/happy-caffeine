import { useEffect } from 'react'
import './App.css'

const WHATSAPP =
  'https://wa.me/529382782535?text=' +
  encodeURIComponent('Hola Happy Caffeine ☕ quiero pedir / reservar…')
const MAPS = 'https://maps.app.goo.gl/LAXcoCnd5raKEZuR9'
const CALL = 'tel:+529382782535'
const IG = 'https://www.instagram.com/happycaffeine.cme/'
const FB = 'https://www.facebook.com/profile.php?id=61596178871741'

const specials = [
  {
    name: 'Happy Iced Latte',
    note: 'Nutella y café',
    price: '$95',
    blurb: 'El especial de temporada que ya viste en IG — frío, dulce y con sonrisa.',
  },
  {
    name: 'Espresso & filtro',
    note: 'Café de especialidad',
    price: 'Desde barra',
    blurb: 'Tu dosis diaria: extracciones limpias y granos tostados con cariño.',
  },
  {
    name: 'Para llevar / pedir',
    note: 'WhatsApp',
    price: 'Hoy',
    blurb: 'Escríbenos, arma tu orden y pásala a recoger en Centro.',
  },
]

function App() {
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])

  return (
    <div className="page">
      <div className="bean-field" aria-hidden="true" />

      <header className="top">
        <a className="brand-chip" href="#inicio">
          <img src="/brand/seal-logo.jpg" alt="" width="40" height="40" />
          <span>Happy Caffeine</span>
        </a>
        <nav className="top-nav" aria-label="Principal">
          <a href="#historia">Historia</a>
          <a href="#pedir">Pedir</a>
          <a href="#galeria">Galería</a>
          <a href="#visitar">Visitar</a>
        </nav>
        <a className="btn btn-joy btn-sm" href={WHATSAPP} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy" data-reveal="up">
            <p className="kicker">Café de especialidad · Cd. del Carmen</p>
            <h1>
              Buen café.
              <br />
              <span className="hero-joy">Momentos felices.</span>
            </h1>
            <p className="lede">
              No somos simplemente una cafetería — somos el lugar donde el buen café se
              convierte en un momento feliz.
            </p>
          </div>

          <div className="hero-stage" data-reveal="scale">
            <img
              className="hero-seal"
              src="/brand/seal-logo.jpg"
              alt="Happy Caffeine Coffee Roasters — sello con sonrisa"
              width="520"
              height="520"
            />
            <div className="hero-orbit" aria-hidden="true" />
          </div>

          <div className="hero-actions" data-reveal="up">
            <div className="cta-row">
              <a className="btn btn-joy" href="#visitar">
                Cómo llegar
              </a>
              <a className="btn btn-ghost" href={WHATSAPP} target="_blank" rel="noreferrer">
                Pedir por WhatsApp
              </a>
            </div>
            <p className="en-wink">Good coffee. Happy moments.</p>
          </div>
        </section>

        <section className="story" id="historia">
          <div className="story-texture" aria-hidden="true" />
          <div className="story-grid">
            <div className="story-copy" data-reveal="right">
              <h2>Tu nueva dosis de felicidad</h2>
              <p>
                En Centro, Ciudad del Carmen, tostamos y servimos café de especialidad con
                una sola obsesión: que cada taza se sienta como un pequeño “sí” en el día.
              </p>
              <p>
                Ven por un iced latte, un espresso limpio, o pasa a pedir por WhatsApp y
                recógelo cuando te acomode. Aquí la sonrisa no es adorno — es el brief.
              </p>
              <a className="text-link" href={IG} target="_blank" rel="noreferrer">
                Ver el día a día en Instagram →
              </a>
            </div>
            <div className="story-mark" data-reveal="left">
              <img
                src="/images/pattern.jpg"
                alt="Patrón tipográfico Happy Caffeine"
                width="960"
                height="960"
              />
            </div>
          </div>
        </section>

        <section className="order" id="pedir">
          <div className="section-head" data-reveal="up">
            <h2>Pide hoy</h2>
            <p>
              Especiales de barra y para llevar. Escríbenos por WhatsApp y lo preparamos.
            </p>
          </div>

          <div className="order-layout">
            <article className="feature-drink" data-reveal="left">
              <img
                src="/images/ig-post.jpg"
                alt="Happy Iced Latte con Nutella y café — $95"
              />
              <div className="feature-drink-copy">
                <p className="tag">Especial de temporada</p>
                <h3>Happy Iced Latte</h3>
                <p>Nutella y café · $95</p>
                <a className="btn btn-joy" href={WHATSAPP} target="_blank" rel="noreferrer">
                  Quiero este
                </a>
              </div>
            </article>

            <ul className="specials" data-reveal="right">
              {specials.map((item) => (
                <li key={item.name}>
                  <div>
                    <h3>{item.name}</h3>
                    <p className="special-note">{item.note}</p>
                    <p>{item.blurb}</p>
                  </div>
                  <span className="price">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="gallery" id="galeria">
          <div className="section-head" data-reveal="up">
            <h2>El mood</h2>
            <p>Sello, textura y lo que sale de barra — placeholders desde redes; vienen fotos reales del local.</p>
          </div>
          <div className="mosaic" data-reveal="up">
            <figure className="mosaic-a">
              <img src="/images/seal.jpg" alt="Sello Happy Caffeine" />
            </figure>
            <figure className="mosaic-b">
              <img src="/images/ig-post.jpg" alt="Happy Iced Latte" />
            </figure>
            <figure className="mosaic-c">
              <img src="/images/pattern.jpg" alt="Patrón tipográfico Happy Caffeine" />
            </figure>
          </div>
        </section>

        <section className="visit" id="visitar">
          <div className="visit-panel" data-reveal="up">
            <div>
              <h2>Visítanos</h2>
              <p className="visit-address">
                Calle 25 entre 36 y 36C, Centro
                <br />
                Ciudad del Carmen, Campeche
              </p>
              <p className="visit-hours">
                Horario del día → confírmalo por WhatsApp o llamada (en Facebook suele
                aparecer “abierto ahora”).
              </p>
              <div className="cta-row">
                <a className="btn btn-joy" href={MAPS} target="_blank" rel="noreferrer">
                  Abrir en Maps
                </a>
                <a className="btn btn-ghost" href={CALL}>
                  Llamar 938 278 2535
                </a>
                <a className="btn btn-ghost" href={WHATSAPP} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="visit-seal">
              <img src="/brand/seal-logo.jpg" alt="" width="220" height="220" />
              <p>Coffee Roasters · Carmen</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div>
          <strong>Happy Caffeine</strong>
          <p>Good coffee. Happy moments.</p>
        </div>
        <div className="foot-links">
          <a href={IG} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={FB} target="_blank" rel="noreferrer">
            Facebook
          </a>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={MAPS} target="_blank" rel="noreferrer">
            Maps
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App

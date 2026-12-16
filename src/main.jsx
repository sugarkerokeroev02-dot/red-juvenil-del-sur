import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown, ArrowUpRight, Menu, X, Users, BookOpen, Palette,
  Megaphone, HandHeart, Sprout, Landmark, Instagram, Music2,
  MoveUpRight, Heart, Globe2
} from 'lucide-react'
import './style.css'

const instagram = 'https://www.instagram.com/redjuvenildelsur20/'
const tiktok = 'https://www.tiktok.com/@redjuvenildelsur'

const actions = [
  { icon: Users, number: '01', title: 'Encuentros juveniles', text: 'Espacios para encontrarnos, dialogar, compartir experiencias y fortalecer la organización entre jóvenes.' },
  { icon: BookOpen, number: '02', title: 'Formación política', text: 'Pensamiento crítico, liderazgo y herramientas para comprender y transformar nuestras realidades.' },
  { icon: Palette, number: '03', title: 'Cultura y arte', text: 'Expresiones artísticas, memoria e identidad como formas de encuentro y construcción colectiva.' },
  { icon: Megaphone, number: '04', title: 'Movilización social', text: 'Participación y acción colectiva para hacer visibles las voces y propuestas de las juventudes.' },
  { icon: HandHeart, number: '05', title: 'Trabajo comunitario', text: 'Tejer vínculos y construir iniciativas junto a las comunidades desde las realidades de cada territorio.' },
  { icon: Sprout, number: '06', title: 'Defensa del territorio', text: 'Reconocer, cuidar y defender la vida, la memoria y las identidades de nuestros territorios.' },
  { icon: Landmark, number: '07', title: 'Incidencia política', text: 'Llevar las voces juveniles a los espacios de participación, diálogo y toma de decisiones.' },
]

function App() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <div className="topline"><span>VOZ PROPIA DEL SUR</span><span>NARIÑO · COLOMBIA</span></div>
      <header className="header">
        <a className="brand" href="#inicio" onClick={close}>
          <img src="./logo-red-juvenil.png" alt="Logo de Red Juvenil del Sur" />
          <span>RED JUVENIL<br/><b>DEL SUR</b></span>
        </a>
        <button className="menu-toggle" aria-label="Abrir menú" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        <nav className={open ? 'nav nav-open' : 'nav'}>
          <a href="#nosotros" onClick={close}>Nosotros</a>
          <a href="#acciones" onClick={close}>Líneas de acción</a>
          <a href="#territorio" onClick={close}>Territorio</a>
          <a href="#actualidad" onClick={close}>Actualidad</a>
          <a className="nav-cta" href="#contacto" onClick={close}>Conectemos <ArrowUpRight size={16}/></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-stamp"><span>JUVENTUD</span><span>·</span><span>ORGANIZACIÓN</span><span>·</span><span>TERRITORIO</span></div>
          <div className="hero-copy">
            <p className="eyebrow"><i/> UNA RED QUE NACE DESDE EL SUR</p>
            <h1>EL SUR<br/><em>TIENE</em> VOZ<span className="period">.</span></h1>
            <p className="hero-lead">Juventud que organiza,<br/>transforma y construye territorio.</p>
            <a className="yellow-button" href="#nosotros">Conoce nuestra red <ArrowUpRight size={18}/></a>
          </div>
          <div className="hero-side">
            <div className="hero-logo-wrap"><img src="./logo-red-juvenil.png" alt="Emblema Red Juvenil del Sur"/></div>
            <p>Desde los territorios de Nariño, organizamos paz, justicia y transformación.</p>
            <span className="side-mark">RJS / 01</span>
          </div>
          <a className="scroll-cue" href="#nosotros"><ArrowDown size={16}/> DESLIZA PARA CONOCER</a>
          <div className="hero-bottom"><span>ORGANIZACIÓN COMUNITARIA</span><span>IDENTIDAD · PARTICIPACIÓN · TRANSFORMACIÓN</span></div>
        </section>

        <section className="intro section-pad" id="nosotros">
          <div className="section-index">01 / QUIÉNES SOMOS</div>
          <div className="intro-content">
            <p className="eyebrow purple">UNA VOZ COLECTIVA</p>
            <h2>Somos juventud.<br/><span>Somos territorio.</span></h2>
            <div className="intro-text">
              <p>Red Juvenil del Sur es una apuesta por el encuentro, la organización y la participación de las juventudes desde los territorios de Nariño.</p>
              <p>Creemos en el liderazgo que se construye colectivamente: de abajo hacia arriba, de la vereda hacia el pueblo, del campo a la ciudad y del cabildo hasta lo nacional.</p>
            </div>
            <div className="quote-mark">“</div>
            <p className="quote">Voz propia del Sur.</p>
          </div>
        </section>

        <section className="actions section-pad" id="acciones">
          <div className="section-heading">
            <div><div className="section-index">02 / LO QUE NOS MUEVE</div><p className="eyebrow">NUESTRAS LÍNEAS DE ACCIÓN</p></div>
            <h2>Organizar para<br/><span>transformar.</span></h2>
          </div>
          <div className="action-grid">
            {actions.map(({icon: Icon, number, title, text}) => (
              <article className="action-card" key={number}>
                <div className="card-top"><span>{number}</span><Icon size={25} strokeWidth={1.7}/></div>
                <h3>{title}</h3><p>{text}</p><div className="card-line"/>
              </article>
            ))}
          </div>
        </section>

        <section className="territory" id="territorio">
          <div className="territory-inner">
            <div className="section-index">03 / DESDE LOS TERRITORIOS</div>
            <p className="eyebrow">NARIÑO, NUESTRA RAÍZ</p>
            <h2>De abajo<br/>hacia <span>arriba.</span></h2>
            <p className="territory-text">Creemos en el poder de las juventudes que se organizan desde sus comunidades. En las voces que nacen en las veredas, recorren los pueblos y se encuentran para construir otros caminos.</p>
            <div className="territory-tags"><span>VEREDAS</span><span>CAMPO</span><span>CIUDAD</span><span>CABILDO</span><span>PAÍS</span></div>
          </div>
          <div className="territory-art"><div className="sun-disc"/><div className="art-word">SUR<span>!</span></div><div className="art-caption">JUVENTUD EN MOVIMIENTO<br/>TERRITORIO VIVO</div></div>
        </section>

        <section className="social section-pad" id="actualidad">
          <div className="section-index">04 / SIGAMOS EN MOVIMIENTO</div>
          <div className="social-heading"><h2>La red también<br/>se encuentra <span>en línea.</span></h2><p>Conoce nuestras publicaciones, mensajes y actividades a través de nuestras redes sociales.</p></div>
          <div className="social-links">
            <a href={instagram} target="_blank" rel="noreferrer" className="social-card"><span className="social-icon"><Instagram/></span><span><small>SÍGUENOS EN</small><b>Instagram</b><small>@redjuvenildelsur20</small></span><ArrowUpRight className="social-arrow"/></a>
            <a href={tiktok} target="_blank" rel="noreferrer" className="social-card"><span className="social-icon"><Music2/></span><span><small>ENCUÉNTRANOS EN</small><b>TikTok</b><small>@redjuvenildelsur</small></span><ArrowUpRight className="social-arrow"/></a>
          </div>
        </section>

        <section className="closing" id="contacto">
          <div className="closing-inner">
            <p className="eyebrow">RED JUVENIL DEL SUR · NARIÑO</p>
            <h2>El futuro también<br/>se construye <span>desde aquí.</span></h2>
            <p>Una invitación a encontrarnos, organizarnos y hacer escuchar la voz propia del Sur.</p>
            <div className="closing-buttons"><a className="yellow-button" href={instagram} target="_blank" rel="noreferrer">Conecta con la red <MoveUpRight size={18}/></a><a className="text-link" href={tiktok} target="_blank" rel="noreferrer">Ver TikTok <ArrowUpRight size={16}/></a></div>
          </div>
          <div className="closing-sun">RJS</div>
        </section>
      </main>

      <footer className="footer">
        <a className="footer-brand" href="#inicio"><img src="./logo-red-juvenil.png" alt=""/><span>RED JUVENIL DEL SUR</span></a>
        <span className="footer-motto">VOZ PROPIA DEL SUR. 💛💜</span>
        <div className="footer-social"><a href={instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18}/></a><a href={tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><Music2 size={18}/></a></div>
        <small>© {new Date().getFullYear()} Red Juvenil del Sur</small>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)

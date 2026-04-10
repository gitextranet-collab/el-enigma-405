import React, { useState, useEffect, useRef } from 'react'
import VideoBackground from './components/VideoBackground'
import { Menu, X, ChevronDown, Cpu, Radar, Navigation, Settings, Mail, Phone, MapPin, ArrowRight, Youtube, Linkedin, Instagram } from 'lucide-react'
import './App.css'

/* ─────────────────────────────────────────────
   VIDEO IDS DE YOUTUBE
   Reemplazá estos IDs con los de tu canal @ZippRobotics.
   Podés usar IDs de videos normales o Shorts.
   Ejemplo: 'dQw4w9WgXcQ'
   ───────────────────────────────────────────── */
const VIDEOS = {
  hero: '',       // Video principal del hero
  about: '',      // Video de la sección Nosotros
  solutions: '',  // Video de la sección Soluciones
  contact: '',    // Video de la sección Contacto
}

/* ─────────────────────────────────────────────
   CONTENIDO DEL SITIO
   Editá los textos según tu necesidad
   ───────────────────────────────────────────── */
const CONTENT = {
  companyName: 'Zipp Robotics',
  tagline: 'Robótica Autónoma de Última Generación',
  heroSubtitle: 'Diseñamos e integramos soluciones robóticas autónomas con tecnología LiDAR para la industria argentina y latinoamericana.',
  about: {
    title: 'Nosotros',
    paragraphs: [
      'En Zipp Robotics desarrollamos soluciones de robótica autónoma que transforman la manera en que las industrias operan. Combinamos tecnología de punta en sensores LiDAR, inteligencia artificial y navegación autónoma para crear robots que trabajan de forma segura y eficiente.',
      'Somos una empresa argentina con visión global, comprometida con la innovación y la excelencia. Nuestro equipo de ingenieros y especialistas trabaja para llevar la automatización al siguiente nivel, adaptando cada solución a las necesidades específicas de nuestros clientes.',
    ],
    stats: [
      { value: '50+', label: 'Proyectos Completados' },
      { value: '99.9%', label: 'Uptime Operativo' },
      { value: '24/7', label: 'Soporte Técnico' },
      { value: '10+', label: 'Años de Experiencia' },
    ],
  },
  solutions: [
    {
      icon: 'Cpu',
      title: 'Robótica Autónoma',
      description: 'Desarrollamos robots móviles autónomos (AMR) equipados con sensores avanzados para navegación inteligente en entornos industriales y comerciales.',
    },
    {
      icon: 'Radar',
      title: 'Integración LiDAR',
      description: 'Implementamos soluciones LiDAR de alta precisión para mapeo 3D, detección de obstáculos y navegación autónoma en tiempo real.',
    },
    {
      icon: 'Navigation',
      title: 'Navegación Autónoma',
      description: 'Sistemas SLAM avanzados que permiten a los robots crear mapas y localizarse en entornos complejos sin infraestructura adicional.',
    },
    {
      icon: 'Settings',
      title: 'Consultoría e Integración',
      description: 'Asesoramiento técnico integral para la implementación de soluciones robóticas. Desde el diseño hasta la puesta en marcha.',
    },
  ],
  partners: [
    { name: 'Livox', url: 'https://www.livoxtech.com/' },
    { name: 'ROS', url: 'https://www.ros.org/' },
    { name: 'NVIDIA', url: 'https://www.nvidia.com/' },
    { name: 'DJI', url: 'https://www.dji.com/' },
    { name: 'Unitree', url: 'https://www.unitree.com/' },
  ],
  contact: {
    email: 'info@zipprobotics.com.ar',
    phone: '+54 11 0000-0000',
    address: 'Buenos Aires, Argentina',
    social: {
      youtube: 'https://www.youtube.com/@ZippRobotics',
      linkedin: '#',
      instagram: '#',
    },
  },
}

const iconMap = {
  Cpu: Cpu,
  Radar: Radar,
  Navigation: Navigation,
  Settings: Settings,
}

/* ─────────────────────────────────────────────
   NAVBAR
   ───────────────────────────────────────────── */
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Soluciones', href: '#soluciones' },
    { label: 'Partners', href: '#partners' },
    { label: 'Contacto', href: '#contacto' },
  ]

  const scrollTo = (e, href) => {
    e.preventDefault()
    setIsMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" onClick={(e) => scrollTo(e, '#hero')} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">{CONTENT.companyName}</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="text-white/80 hover:text-white text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={(e) => scrollTo(e, '#contacto')}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-colors"
            >
              Contactanos
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-white/10">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="block text-white/80 hover:text-white text-lg font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

/* ─────────────────────────────────────────────
   HERO SECTION
   ───────────────────────────────────────────── */
function HeroSection() {
  return (
    <section id="hero">
      <VideoBackground
        videoId={VIDEOS.hero}
        fallbackGradient="from-gray-950 via-gray-900 to-emerald-950"
        overlayOpacity={0.45}
      >
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight">
              {CONTENT.tagline}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
              {CONTENT.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#soluciones"
                onClick={(e) => { e.preventDefault(); document.querySelector('#soluciones')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
              >
                Nuestras Soluciones
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#contacto"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="border-2 border-white/30 hover:border-white/60 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all hover:bg-white/10 inline-flex items-center justify-center"
              >
                Contactanos
              </a>
            </div>

            {/* Scroll indicator */}
            <div className="mt-16 animate-bounce">
              <ChevronDown className="w-8 h-8 text-white/50 mx-auto" />
            </div>
          </div>
        </div>
      </VideoBackground>
    </section>
  )
}

/* ─────────────────────────────────────────────
   ABOUT SECTION
   ───────────────────────────────────────────── */
function AboutSection() {
  return (
    <section id="nosotros">
      <VideoBackground
        videoId={VIDEOS.about}
        fallbackGradient="from-gray-900 via-gray-950 to-black"
        overlayOpacity={0.6}
      >
        <div className="py-24 md:py-32 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
              {/* Text */}
              <div>
                <span className="text-emerald-400 text-sm font-semibold uppercase tracking-widest mb-4 block">
                  Sobre Nosotros
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
                  {CONTENT.about.title}
                </h2>
                {CONTENT.about.paragraphs.map((p, i) => (
                  <p key={i} className="text-white/70 text-lg leading-relaxed mb-6">
                    {p}
                  </p>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6">
                {CONTENT.about.stats.map((stat, i) => (
                  <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors">
                    <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">
                      {stat.value}
                    </div>
                    <div className="text-white/60 text-sm font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </VideoBackground>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SOLUTIONS SECTION
   ───────────────────────────────────────────── */
function SolutionsSection() {
  return (
    <section id="soluciones">
      <VideoBackground
        videoId={VIDEOS.solutions}
        fallbackGradient="from-black via-emerald-950 to-gray-950"
        overlayOpacity={0.7}
      >
        <div className="py-24 md:py-32 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-emerald-400 text-sm font-semibold uppercase tracking-widest mb-4 block">
                Qué Hacemos
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Nuestras Soluciones
              </h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                Tecnología robótica avanzada adaptada a las necesidades de cada industria.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CONTENT.solutions.map((solution, i) => {
                const Icon = iconMap[solution.icon] || Cpu
                return (
                  <div
                    key={i}
                    className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="w-14 h-14 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500/30 transition-colors">
                      <Icon className="w-7 h-7 text-emerald-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {solution.title}
                    </h3>
                    <p className="text-white/60 leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </VideoBackground>
    </section>
  )
}

/* ─────────────────────────────────────────────
   PARTNER LOGO SVG COMPONENT
   ───────────────────────────────────────────── */
function PartnerLogo({ name }) {
  // Livox - distinctive LiDAR company logo
  if (name === 'Livox') {
    return (
      <svg viewBox="0 0 160 40" className="h-8 md:h-10 w-auto">
        <text x="0" y="30" fontFamily="Inter, Arial, sans-serif" fontSize="32" fontWeight="700" fill="currentColor" letterSpacing="2">
          LIVOX
        </text>
      </svg>
    )
  }
  if (name === 'ROS') {
    return (
      <svg viewBox="0 0 100 40" className="h-8 md:h-10 w-auto">
        <text x="0" y="30" fontFamily="Inter, Arial, sans-serif" fontSize="30" fontWeight="700" fill="currentColor" letterSpacing="1">
          ROS
        </text>
      </svg>
    )
  }
  if (name === 'NVIDIA') {
    return (
      <svg viewBox="0 0 160 40" className="h-8 md:h-10 w-auto">
        <text x="0" y="30" fontFamily="Inter, Arial, sans-serif" fontSize="28" fontWeight="700" fill="currentColor" letterSpacing="3">
          NVIDIA
        </text>
      </svg>
    )
  }
  if (name === 'DJI') {
    return (
      <svg viewBox="0 0 80 40" className="h-8 md:h-10 w-auto">
        <text x="0" y="32" fontFamily="Inter, Arial, sans-serif" fontSize="34" fontWeight="800" fill="currentColor" letterSpacing="2">
          DJI
        </text>
      </svg>
    )
  }
  if (name === 'Unitree') {
    return (
      <svg viewBox="0 0 160 40" className="h-8 md:h-10 w-auto">
        <text x="0" y="30" fontFamily="Inter, Arial, sans-serif" fontSize="26" fontWeight="600" fill="currentColor" letterSpacing="2">
          Unitree
        </text>
      </svg>
    )
  }
  // Generic fallback
  return (
    <span className="text-xl md:text-2xl font-bold tracking-wide">{name}</span>
  )
}

/* ─────────────────────────────────────────────
   PARTNERS SECTION
   ───────────────────────────────────────────── */
function PartnersSection() {
  return (
    <section id="partners" className="bg-white py-24 md:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-emerald-600 text-sm font-semibold uppercase tracking-widest mb-4 block">
            Alianzas Estratégicas
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Nuestros Partners
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Trabajamos con los líderes mundiales en tecnología robótica y sensores para ofrecer las mejores soluciones.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
          {CONTENT.partners.map((partner, i) => (
            <a
              key={i}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-gray-800 transition-colors duration-300 grayscale hover:grayscale-0"
              title={partner.name}
            >
              <PartnerLogo name={partner.name} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   CONTACT SECTION
   ───────────────────────────────────────────── */
function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Contacto desde web - ${formData.name}`)
    const body = encodeURIComponent(`Nombre: ${formData.name}\nEmail: ${formData.email}\n\nMensaje:\n${formData.message}`)
    window.location.href = `mailto:${CONTENT.contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contacto">
      <VideoBackground
        videoId={VIDEOS.contact}
        fallbackGradient="from-gray-950 via-gray-900 to-emerald-950"
        overlayOpacity={0.7}
      >
        <div className="py-24 md:py-32 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 md:gap-20">
              {/* Info */}
              <div>
                <span className="text-emerald-400 text-sm font-semibold uppercase tracking-widest mb-4 block">
                  Contacto
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
                  Hablemos sobre tu proyecto
                </h2>
                <p className="text-white/70 text-lg mb-10 leading-relaxed">
                  Contanos sobre tu necesidad y te asesoramos sobre la mejor solución robótica para tu industria.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-white/50 text-sm">Email</div>
                      <a href={`mailto:${CONTENT.contact.email}`} className="text-white hover:text-emerald-400 transition-colors">
                        {CONTENT.contact.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-white/50 text-sm">Teléfono</div>
                      <a href={`tel:${CONTENT.contact.phone}`} className="text-white hover:text-emerald-400 transition-colors">
                        {CONTENT.contact.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-white/50 text-sm">Ubicación</div>
                      <span className="text-white">{CONTENT.contact.address}</span>
                    </div>
                  </div>
                </div>

                {/* Social links */}
                <div className="flex gap-4 mt-10">
                  <a href={CONTENT.contact.social.youtube} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 hover:bg-emerald-500 rounded-xl flex items-center justify-center transition-colors">
                    <Youtube className="w-5 h-5 text-white" />
                  </a>
                  <a href={CONTENT.contact.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 hover:bg-emerald-500 rounded-xl flex items-center justify-center transition-colors">
                    <Linkedin className="w-5 h-5 text-white" />
                  </a>
                  <a href={CONTENT.contact.social.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 hover:bg-emerald-500 rounded-xl flex items-center justify-center transition-colors">
                    <Instagram className="w-5 h-5 text-white" />
                  </a>
                </div>
              </div>

              {/* Form */}
              <div>
                <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-6">
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">Nombre</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
                      placeholder="tu@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">Mensaje</label>
                    <textarea
                      required
                      rows="4"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors resize-none"
                      placeholder="Contanos sobre tu proyecto..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-xl text-lg font-semibold transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
                  >
                    Enviar Mensaje
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </VideoBackground>
    </section>
  )
}

/* ─────────────────────────────────────────────
   FOOTER
   ───────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">{CONTENT.companyName}</span>
          </div>

          {/* Links */}
          <div className="flex gap-8 text-sm">
            <a href="#hero" className="text-white/50 hover:text-white transition-colors">Inicio</a>
            <a href="#nosotros" className="text-white/50 hover:text-white transition-colors">Nosotros</a>
            <a href="#soluciones" className="text-white/50 hover:text-white transition-colors">Soluciones</a>
            <a href="#partners" className="text-white/50 hover:text-white transition-colors">Partners</a>
            <a href="#contacto" className="text-white/50 hover:text-white transition-colors">Contacto</a>
          </div>

          {/* Copyright */}
          <div className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} {CONTENT.companyName}. Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────────
   MAIN APP
   ───────────────────────────────────────────── */
function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SolutionsSection />
      <PartnersSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default App

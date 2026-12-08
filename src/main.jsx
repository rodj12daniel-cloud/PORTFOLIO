import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { CodeXml, FolderKanban, GraduationCap, House, Mail, UserRound } from 'lucide-react'
import HeroSection44 from './HeroSection44'
import './tailwind.css'
import './styles.css'
import './mobile-overrides.css'
import footballImage from './images/football90.jpg'
import tokyoImage from './images/welcome to tokyo.jpg'
import mfImage from './images/mf.jpg'
import dashboardImage from './images/business-dashboard.png'

const projects = [
  {
    number: '01',
    name: 'MF Customs Brokerage',
    type: 'Freelance / Trade website',
    description: 'A clearer, more professional customs brokerage website built to make trade services easier to understand, trust, and access.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Vercel'],
    link: 'https://mf-customs-brokerage.vercel.app/index.html',
    accent: 'lime',
    image: mfImage,
    short: 'MF',
  },
  {
    number: '02',
    name: '701 Consumer Goods Trading',
    type: 'Freelance / Admin dashboard',
    description: 'A clean, responsive management system for tracking sales, orders, inventory, revenue, and monthly performance in one organized view.',
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'UI/UX Design'],
    accent: 'sky',
    image: dashboardImage,
    link: 'https://managementsystem-dusky.vercel.app/',
  },
  {
    number: '03',
    name: 'Football 90',
    type: 'Commerce / Web store',
    description: 'A football jersey e-commerce experience with club and national team collections, product browsing, and shopping cart functionality.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'Aiven'],
    link: 'https://football90-three.vercel.app/',
    accent: 'coral',
    image: footballImage,
  },
  {
    number: '04',
    name: 'Tokyo, Beyond the City',
    type: 'Travel / Landing page',
    description: 'A warm, lifestyle-driven travel experience that highlights Tokyo neighborhoods, culture, and memorable city discoveries beyond the usual tourist route.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    link: 'https://welcometotokyo.vercel.app/',
    accent: 'sky',
    image: tokyoImage,
    short: 'TOKYO',
  },
]

const skills = ['React', 'JavaScript', 'HTML & CSS', 'MongoDB', 'MySQL', 'UI/UX Design']

function Arrow({ external = false }) {
  return <span className={`arrow ${external ? 'external' : ''}`} aria-hidden="true">↗</span>
}

function BrandIcon({ name }) {
  if (name === 'facebook') {
    return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v8h4v-8h3.2l.8-4H13V9c0-.7.3-1 1-1Z" /></svg>
  }
  return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.22-3.37-1.22-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.59 2.35 1.13 2.93.86.09-.67.35-1.13.64-1.39-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.2 9.2 0 0 1 12 6.91c.85 0 1.7.12 2.5.36 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.93.68 1.88 0 1.36-.01 2.45-.01 2.78 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z" clipRule="evenodd" /></svg>
}

function NavIcon({ name }) {
  const icons = {
    home: House,
    projects: FolderKanban,
    skills: CodeXml,
    about: UserRound,
    contact: Mail,
    education: GraduationCap,
  }
  const Icon = icons[name]
  return <Icon className="nav-icon" aria-hidden="true" />
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((element) => reveal.observe(element))
    return () => reveal.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <main>
        <HeroSection44 />

        <section className="about section-pad" id="about">
          <div className="section-label reveal"><span>01</span> About</div>
          <div className="about-layout">
            <h2 className="section-heading reveal">Full-stack solutions,<br /><span>built to be useful.</span></h2>
            <div className="about-copy reveal">
              <p className="large-copy">I am a recent graduate in Information Technology from De La Salle University–Dasmariñas, specializing in Web Development.</p>
              <p>I work across the full stack, building responsive frontends, application features, and database-backed functionality. I enjoy taking a project from its first interface through the logic and data that make it work.</p>
              <p className="open-to">Open to opportunities across <strong>Full-Stack Development</strong>, <strong>Frontend Development</strong>, <strong>Backend Development</strong>, and <strong>Web Applications</strong>.</p>
            </div>
          </div>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-label reveal"><span>02</span> Selected work</div>
          <div className="work-heading reveal"><h2>MY <span>WORK</span></h2><p>A small selection of things I have built.</p></div>
          <div className="project-list">
            {projects.map((project) => (
              <article className={`project project-${project.accent} reveal`} key={project.number}>
                  <div className="project-visual">
                    {project.image ? (
                      <div className="browser-frame"><div className="browser-chrome"><i /><i /><i /><span>{project.name.toLowerCase().replaceAll(' ', '')}.vercel.app</span></div><img className="project-image" src={project.image} alt={`${project.name} website`} /></div>
                    ) : (
                      <div className="project-art"><span className="art-word">{project.short}</span><span className="art-ring" /></div>
                    )}
                </div>
                <div className="project-info">
                  <div className="project-meta"><span>{project.number}</span><span>{project.type}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                  {project.link ? (
                    <a className="project-link" href={project.link} target="_blank" rel="noreferrer">View live site <Arrow external /></a>
                  ) : (
                    <span className="project-link">Project showcase <Arrow /></span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section-pad" id="skills">
          <div className="section-label reveal"><span>03</span> Capabilities</div>
          <div className="skills-layout">
            <div className="reveal"><h2 className="section-heading">Tools for building<br /><span>end-to-end products.</span></h2><p className="skills-note">A hands-on toolkit for building across the frontend, backend, and databases.</p></div>
            <div className="skill-cloud reveal">{skills.map((skill, index) => <span key={skill} className={index === 0 || index === 3 ? 'featured-skill' : ''}><b>{String(index + 1).padStart(2, '0')}</b>{skill}</span>)}</div>
          </div>
        </section>

        <section className="resume section-pad" id="resume">
          <div className="section-label reveal"><span>04</span> Background</div>
          <div className="resume-layout reveal">
            <h2 className="section-heading">Starting with<br /><span>curiosity.</span></h2>
            <div className="resume-card"><div className="resume-year">EDU</div><div><h3>Information Technology</h3><p>De La Salle University–Dasmariñas</p><p className="muted">Specialization: Web Development</p></div><span className="resume-arrow">↗</span></div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-grid" aria-hidden="true" />
          <div className="section-label reveal"><span>05</span> Contact</div>
          <div className="contact-content reveal"><p className="eyebrow">Have a project in mind?</p><h2>Let's make<br /><em>something useful.</em></h2><a className="contact-email" href="mailto:rodj12daniel@gmail.com">rodj12daniel@gmail.com <Arrow /></a><div className="contact-links"><a href="https://www.facebook.com/rodj.rogacion.2025" target="_blank" rel="noreferrer">Facebook <Arrow external /></a><a href="#home">Back to top ↑</a></div></div>
        </section>
      </main>

      <footer><span>© Rodj Rogacion</span><span>Designed & built with intention.</span><span>Full-stack developer</span></footer>
    </div>
  )
}

const root = createRoot(document.getElementById('root'))
root.render(<StrictMode><App /></StrictMode>)

if (import.meta.hot) {
  import.meta.hot.dispose(() => root.unmount())
}

import { StrictMode, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowLeft, ArrowUp, ArrowUpRight, Asterisk, Award, ChartNoAxesCombined, ChevronDown, Code2, Database, Download, Film, GitBranch, Globe2, GraduationCap, HeartHandshake, Image, Layers3, Linkedin, Mail, Menu, MessageSquareQuote, Moon, ShoppingBag, Sparkles, Sun, X, type LucideIcon } from 'lucide-react'
import { siBootstrap, siCanva, siClaude, siCss, siFigma, siGithub, siGooglegemini, siHtml5, siJavascript, siLaravel, siMailchimp, siMeta, siMysql, siNotion, siOpenai, siPhp, siPython, siRailway, siReact, siShopify, siSquare, siTailwindcss, siWhatsapp, siWordpress, type SimpleIcon } from 'simple-icons'
import { categories, certificates, contact, faqs, footerTools, niches, profile, projects, services, technologies, testimonials, workflow, type Media, type Project, type Testimonial } from './content'
import { CaseStudy, Cover, Dialog, Lightbox, Tabs } from './gallery'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/inter'
import '@fontsource/ibm-plex-mono/latin-400.css'
import { PosterGallery, ReelGallery } from './posters'
import './styles.css'
import './coquette.css'
import './butter-pink.css'

const showCredentials = document.documentElement.dataset.style === 'coquette'
const navigation = [['home', 'Home'], ['work', 'Work'], ['about', 'About'], ['credentials', 'Credentials'], ['faq', 'FAQ']]
  .filter(([id]) => id !== 'credentials' || showCredentials)
const marquee = ['Web Development', 'UI/UX Design', 'Creative Strategy', 'Shopify', 'WordPress', 'Digital Marketing', 'Business Analytics']
const toolGroups = Object.keys(technologies) as (keyof typeof technologies)[]
const toolCategoryIcons: Record<keyof typeof technologies, LucideIcon> = {
  Development: Code2,
  Design: Layers3,
  'E-commerce': ShoppingBag,
  'Marketing and analytics': ChartNoAxesCombined,
  'Development workflow': GitBranch,
  'AI-assisted workflow': Sparkles,
}
const brandIcons: Record<string, SimpleIcon> = {
  HTML: siHtml5, CSS: siCss, JavaScript: siJavascript, PHP: siPhp, Python: siPython, React: siReact, Laravel: siLaravel,
  'Tailwind CSS': siTailwindcss, Bootstrap: siBootstrap, MySQL: siMysql, Figma: siFigma, Canva: siCanva,
  Shopify: siShopify, WordPress: siWordpress, Square: siSquare, 'Meta Business Suite': siMeta, Mailchimp: siMailchimp,
  GitHub: siGithub, Notion: siNotion, Railway: siRailway, ChatGPT: siOpenai, Claude: siClaude, 'Google Gemini': siGooglegemini, 'Canva AI': siCanva,
}

function magnetic(event: PointerEvent<HTMLElement>) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--push-x', `${(event.clientX - rect.left - rect.width / 2) * .12}px`)
  event.currentTarget.style.setProperty('--push-y', `${(event.clientY - rect.top - rect.height / 2) * .18}px`)
}

function resetMagnet(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--push-x')
  event.currentTarget.style.removeProperty('--push-y')
}

function SectionTitle({ label, title, description }: { label?: string; title: ReactNode; description?: string }) {
  return <div className="section-title reveal">{label && <p className="eyebrow">// {label}</p>}<h2>{title}</h2>{description && <p className="section-description">{description}</p>}</div>
}

function Monogram() {
  return <a href="#home" className="monogram" aria-label="Shaira Mae Umayam, home">Shaira Mae <span>Umayam</span></a>
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const label = nextTheme === 'light' ? 'Switch to light mode' : 'Switch to dark mode'

  function toggle() {
    const page = document.documentElement
    page.dataset.theme = nextTheme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(page).getPropertyValue('--bg').trim())
    setTheme(nextTheme)
    try {
      const storageKey = page.dataset.style ? `portfolio-${page.dataset.style}-theme` : 'portfolio-theme'
      localStorage.setItem(storageKey, nextTheme)
    } catch {
      // Storage restrictions do not prevent switching themes on this page.
    }
  }

  return <button type="button" className="icon-button theme-toggle" aria-label={label} title={label} onClick={toggle}>
    {nextTheme === 'light' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
  </button>
}

function Navigation() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sections = [...navigation.map(([id]) => id), 'contact'].map((id) => document.getElementById(id)!)
    const startingFromBottom = sections.slice().reverse()
    let frame = 0
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`
      const marker = Math.min(window.innerHeight * .34, 220)
      const reachedEnd = total > 0 && window.scrollY >= total - 2
      const current = reachedEnd ? startingFromBottom[0] : startingFromBottom.find((section) => section.getBoundingClientRect().top <= marker)
      setActive(current?.id ?? 'home')
    }
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [])

  function follow(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    if (!open || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    setOpen(false)
    document.getElementById(id)?.focus({ preventScroll: true })
  }

  return <header className="site-header" onKeyDown={(event) => { if (event.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus() } }}>
    <div className="nav-wrap shell">
      <Monogram />
      <nav id="main-navigation" className={open ? 'open' : ''} aria-label="Main navigation">
        {navigation.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={(event) => follow(event, id)}>{name}</a>)}
        <a className="nav-contact" href="#contact" onClick={(event) => follow(event, 'contact')} aria-current={active === 'contact' ? 'location' : undefined}>Let’s Connect <ArrowUpRight size={15} /></a>
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <button ref={menuButton} type="button" className="menu-toggle icon-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    <div className="reading-progress" ref={bar} aria-hidden="true" />
  </header>
}

function CvLink() {
  return profile.cv
    ? <a className="button outline" href={profile.cv} download>Download CV <Download size={17} /></a>
    : <a className="button outline" href={`mailto:${contact.email}?subject=CV%20request`}>Request CV <ArrowUpRight size={17} /></a>
}

function Portrait({ hero = false }: { hero?: boolean }) {
  return <figure className={`portrait-frame ${hero ? 'hero-portrait' : 'about-portrait'} ${profile.portrait ? 'has-portrait' : ''}`}>
    <div className="portrait-plate">
      {hero && profile.portrait && <div className="portrait-atmosphere" aria-hidden="true">
        <span className="portrait-orbit" />
      </div>}
      {profile.portrait ? <img src={profile.portrait} alt={`Portrait of ${profile.name}`} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined} /> :
        hero ? <img src="/images/hero-art.webp" srcSet="/images/hero-art-small.webp 480w, /images/hero-art.webp 900w" sizes="(max-width: 720px) 90vw, 490px" width="900" height="1080" alt="" fetchPriority="high" /> :
          <div className="portrait-placeholder"><Image aria-hidden="true" /><span>Professional portrait pending upload</span></div>}
      {hero && profile.portrait && <>
        <ul className="portrait-roles" aria-label="Selected roles">
          {profile.featuredRoles.map((role) => <li className="portrait-role" key={role}>{role}</li>)}
        </ul>
        <a className="hire-stamp" href="#contact" aria-label="Hire me — go to contact">
          <svg className="hire-stamp-ring" viewBox="0 0 100 100" aria-hidden="true">
            <defs><path id="hire-stamp-track" d="M50 12a38 38 0 1 1 0 76a38 38 0 1 1 0-76" /></defs>
            <text textAnchor="middle">
              <textPath href="#hire-stamp-track" startOffset="16.7%">HIRE ME ·</textPath>
              <textPath href="#hire-stamp-track" startOffset="50%">HIRE ME ·</textPath>
              <textPath href="#hire-stamp-track" startOffset="83.3%">HIRE ME ·</textPath>
            </text>
          </svg>
          <span className="hire-stamp-arrow"><ArrowUpRight size={16} aria-hidden="true" /></span>
        </a>
      </>}
      {!profile.portrait && <>
        <span className="frame-corner top-left" /><span className="frame-corner top-right" /><span className="frame-corner bottom-left" /><span className="frame-corner bottom-right" />
        {hero && <><span className="plate-cross" aria-hidden="true">+</span><span className="plate-cross right" aria-hidden="true">+</span></>}
      </>}
    </div>
    <figcaption><span>{hero ? profile.name : profile.education.major}</span><span>{hero ? (profile.portrait ? 'PH / 2026' : 'PHILIPPINES') : 'CUM LAUDE · 2026'}</span></figcaption>
    {hero && !profile.portrait && <div className="float-label"><Code2 size={17} /><span>Design × Code</span></div>}
  </figure>
}

function Marquee({ items, className, label }: {
  items: readonly string[]
  className: string
  label: string
}) {
  return <div className={`marquee ${className}`} role="region" aria-label={label} tabIndex={0}>
    <p className="sr-only">{items.join(', ')}</p>
    <div className="marquee-track" aria-hidden="true">
      {[0, 1].map((repeat) => <div className="marquee-set" key={repeat}>
        {items.map((item) => <span key={item}>{item}<Asterisk /></span>)}
      </div>)}
    </div>
  </div>
}

const portfolioMetrics = [
  { label: 'Client Satisfaction', value: 4.9, decimals: 1, suffix: '' },
  { label: 'Designs Created', value: 1000, decimals: 0, suffix: '+' },
  { label: 'Web & System Projects Showcased', value: projects.filter((project) => project.categories.includes(categories[0])).length, decimals: 0, suffix: '' },
]

function PortfolioMetrics() {
  const list = useRef<HTMLDListElement>(null)
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    const node = list.current
    if (!node || !('IntersectionObserver' in window)) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return

    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (motion.matches) return

      let start: number | undefined
      const count = (time: number) => {
        start ??= time
        const elapsed = Math.min((time - start) / 1050, 1)
        setProgress(1 - (1 - elapsed) ** 3)
        if (elapsed < 1 && !motion.matches) frame = requestAnimationFrame(count)
        else setProgress(1)
      }
      setProgress(0)
      frame = requestAnimationFrame(count)
    }, { threshold: .35 })

    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return <dl className="portfolio-metrics reveal" ref={list}>
    {portfolioMetrics.map(({ label, value, decimals, suffix }) => {
      const format = (number: number) => number.toLocaleString('en-US', {
        minimumFractionDigits: decimals, maximumFractionDigits: decimals,
      }) + suffix
      return <div className="portfolio-metric" key={label}>
        <dt>{label}</dt>
        <dd>
          <span aria-hidden="true">{format(value * progress)}</span>
          <span className="sr-only">{format(value)}</span>
        </dd>
      </div>
    })}
  </dl>
}

function Hero() {
  return <>
    <section className="hero" id="home" tabIndex={-1}>
      <div className="shell hero-inner">
        <div className="hero-copy">
          <h1>{['Creative thinking.', 'Technical execution.', 'Meaningful impact.'].map((line, index) => <span className="headline-mask" key={line}><span className={index === 2 ? 'gradient-text' : ''} style={{ animationDelay: `${index * 85}ms` }}>{line}</span></span>)}</h1>
          <p className="intro hero-enter">{profile.intro}</p>
          <div className="hero-actions hero-enter">
            <a className="button primary" href="#work" onPointerMove={magnetic} onPointerLeave={resetMagnet}>Explore My Work <ArrowUpRight size={19} /></a>
            <CvLink />
          </div>
        </div>
        <Portrait hero />
        <PortfolioMetrics />
        <div className="hero-footer">
          <a href="#services"><ArrowDown size={16} /> Scroll to explore</a>
          {profile.availability && <span className="availability"><i />{profile.availability}</span>}
        </div>
      </div>
    </section>
    <Marquee items={marquee} className="hero-marquee" label="Portfolio skills" />
  </>
}

function Services() {
  return <section className="section shell services" id="services" tabIndex={-1} aria-labelledby="services-title">
    <h2 id="services-title" className="reveal">Services</h2>
    <div className="services-grid">
      {services.map((service) => <article className="service-card reveal" key={service.title}>
        <h3><Sparkles size={18} aria-hidden="true" />{service.title}</h3>
        <p>{service.description}</p>
        <ul className="service-highlights" role="list">{service.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>)}
    </div>
  </section>
}

function Work({ openProject }: { openProject: (project: Project) => void }) {
  const [filter, setFilter] = useState<string | null>(null)
  const menu = useRef<HTMLDivElement>(null)
  const back = useRef<HTMLButtonElement>(null)
  const lastCategory = useRef<number | null>(null)
  const icons = [Code2, Image, Film]

  useEffect(() => {
    if (filter !== null) back.current?.focus({ preventScroll: true })
    else if (lastCategory.current !== null) {
      menu.current?.querySelectorAll('button')[lastCategory.current]?.focus({ preventScroll: true })
    }
  }, [filter])

  const visible = projects.filter((project) => filter !== null && project.categories.includes(filter))

  return <section className="section work-section" id="work" tabIndex={-1}><div className="shell">
    <SectionTitle title={<>Sample <span className="gradient-text">Works</span></>} />
    {filter === null ? <div className="work-laptops" ref={menu} role="group" aria-label="Sample work categories">
      {categories.map((category, index) => {
        const Icon = icons[index]
        return <button type="button" className="work-laptop" key={category} onClick={() => {
          lastCategory.current = index
          setFilter(category)
        }}>
          <span className="work-laptop-screen">
            <Icon className="work-laptop-icon" size={25} aria-hidden="true" />
            <span>{category}</span>
            <ArrowUpRight className="work-laptop-arrow" size={17} aria-hidden="true" />
          </span>
          <span className="work-laptop-base" aria-hidden="true" />
        </button>
      })}
    </div> : <div className="work-results" aria-label={filter}>
      <div className="work-results-header">
        <button type="button" ref={back} className="button outline" onClick={() => setFilter(null)}>
          <ArrowLeft size={17} aria-hidden="true" /> Back to categories
        </button>
        <h3>{filter}</h3>
      </div>
      {filter === categories[1] ? <PosterGallery /> : filter === categories[2] ? <ReelGallery /> : <>
        <p className="sr-only" role="status">{visible.length} projects</p>
        <div className="project-grid" key={filter}>{visible.map((project) => <article className="project-card" key={project.id}>
          <button type="button" onClick={() => openProject(project)}>
            <div className="project-visual"><Cover project={project} /><span className="project-arrow" aria-hidden="true"><ArrowUpRight /></span></div>
            <div className="project-description"><h3>{project.title}</h3></div>
          </button>
        </article>)}</div>
      </>}
    </div>}
  </div></section>
}

function Niches() {
  const icons = [Sparkles, ShoppingBag, Code2, HeartHandshake]
  return <section className="section shell niches-section" id="niches" tabIndex={-1}>
    <SectionTitle title="My Niches" />
    <div className="niche-grid">
      {niches.map(({ title, description }, index) => {
        const Icon = icons[index]
        return <article className="niche-card reveal" key={title}>
          <Icon size={22} aria-hidden="true" />
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      })}
    </div>
  </section>
}

function About() {
  return <section className="section shell" id="about" tabIndex={-1}>
    <div className="about-grid">
      <div className="about-copy"><SectionTitle label="THE PERSON BEHIND THE WORK" title="A creative mind with a technical perspective." />
        {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <ul className="chips">{profile.strengths.map((item) => <li key={item}>{item}</li>)}</ul>
        <p className="about-education"><GraduationCap size={21} aria-hidden="true" />{profile.education.degree}</p>
      </div>
      <Portrait />
    </div>
  </section>
}

function Tools() {
  const [active, setActive] = useState(0)
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 741px)').matches)
  const category = toolGroups[active]

  useEffect(() => {
    const query = window.matchMedia('(min-width: 741px)')
    const update = () => setWide(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return <section className="section panel-section" id="tools" tabIndex={-1}><div className="shell">
    <SectionTitle title="Tools & Technologies" />
    <div className="tools-panel"><Tabs items={toolGroups} active={active} onChange={setActive} label="Technology categories"
      orientation={wide ? 'vertical' : 'horizontal'} renderLabel={(name, index) => {
        const Icon = toolCategoryIcons[toolGroups[index]]
        return <><Icon size={17} aria-hidden="true" /><span>{name}</span></>
      }}>
      <h3 className="tool-category-heading">{category}</h3>
      <ul className="tool-grid">{technologies[category].map((tool, index) => {
        const brand = brandIcons[tool]
        const Fallback = tool === 'SQL' ? Database : tool === 'Responsive Design' ? Globe2 : toolCategoryIcons[category]
        return <li key={tool} className="reveal" style={{ animationDelay: `${Math.min(index, 8) * 30}ms` }}>
          <span className={brand ? 'tool-icon has-brand-icon' : 'tool-icon'} aria-hidden="true">{brand
            ? <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" style={{ color: `#${brand.hex}` }}><path d={brand.path} /></svg>
            : <Fallback size={23} />}</span>
          <span>{tool}</span>
        </li>
      })}</ul>
    </Tabs></div>
  </div></section>
}

function Credentials({ openMedia }: { openMedia: (item: Media) => void }) {
  const education = profile.education
  return <section className="section shell" id="credentials" tabIndex={-1}>
    <SectionTitle title="Credentials" />
    <article className="education reveal"><div><p className="eyebrow">// EDUCATION</p><h3>{education.degree}</h3><p>{education.major}</p><p>{education.university}<br />{education.campus}</p></div>
      <div className="honor"><Award size={44} strokeWidth={1.3} /><strong>{education.honor}</strong><span>{education.date}</span></div>
    </article>
    <div className="certificate-grid">{certificates.map((item) => <article key={item.title} className="certificate reveal">
      {item.media?.kind === 'image' ? <img src={item.media.src} alt={item.media.alt || item.title} loading="lazy" /> : <div className="certificate-plate"><Award size={32} strokeWidth={1.2} /><span>{item.media ? 'Certificate document' : 'Certificate file pending upload'}</span></div>}
      <p className="eyebrow">{item.date}</p><h3>{item.title}</h3><p>{item.issuer}</p><p>{item.description}</p>
      {item.media && <button className="button outline" type="button" onClick={() => { if (item.media) openMedia(item.media) }}>View Certificate <ArrowUpRight size={16} /></button>}
    </article>)}</div>
  </section>
}

function Workflow() {
  return <section className="section shell" id="workflow" tabIndex={-1}>
    <SectionTitle title="How I Work" />
    <ol className="workflow">{workflow.map(([title, detail], i) => <li key={title} className="reveal"><span className="step-number">0{i + 1}</span><h3>{title}</h3><p>{detail}</p></li>)}</ol>
  </section>
}

function ClientFeedback({ openMedia }: { openMedia: (item: Media) => void }) {
  const [excerpt, setExcerpt] = useState<Testimonial | null>(null)

  function viewMessage(message: Testimonial) {
    if (message.image) {
      openMedia({
        kind: 'image',
        src: message.image,
        title: `${message.role} · Client WhatsApp message`,
        alt: `Original WhatsApp conversation about ${message.role}. Message excerpt: ${message.quote}`,
      })
    } else {
      setExcerpt(message)
    }
  }

  return <section className="section feedback-section" id="feedback" tabIndex={-1}><div className="shell">
    <SectionTitle title="Client Feedback" />
    <div className="feedback-grid" role="region" aria-label="Client feedback cards" tabIndex={0}>
      {testimonials.map((message) => <article className="feedback-card reveal" key={message.id}>
        <header className="feedback-card-header">
          <h3>{message.role}</h3>
          <MessageSquareQuote size={23} aria-hidden="true" />
        </header>
        <div className="feedback-message">
          <blockquote><p>{message.quote}</p></blockquote>
        </div>
        <button type="button" className="button outline feedback-button" aria-label={`View message for ${message.role}`} aria-haspopup="dialog" onClick={() => viewMessage(message)}>
          View Message <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </article>)}
    </div>
  </div>
    {excerpt && <Dialog title="Client WhatsApp message" close={() => setExcerpt(null)} className="feedback-dialog">
      <div className="feedback-dialog-content">
        <p className="eyebrow">{excerpt.role}</p>
        <blockquote><p>{excerpt.quote}</p></blockquote>
        <p className="feedback-screenshot-note">Original conversation screenshot pending upload.</p>
      </div>
    </Dialog>}
  </section>
}

function Faq() {
  const [showQuestions, setShowQuestions] = useState(false)
  const [open, setOpen] = useState<number | null>(null)
  return <section className="section faq-section" id="faq" tabIndex={-1} aria-labelledby="faq-title"><div className="shell">
    <div className="faq-card">
      <h2 id="faq-title">
        <button type="button" className="faq-toggle" aria-expanded={showQuestions} aria-controls="faq-questions" onClick={() => setShowQuestions((visible) => !visible)}>
          <span>Frequently Asked Questions</span>
          <span className="faq-action" aria-hidden="true">
            <span>{showQuestions ? 'Hide questions' : 'View questions'}</span>
            <ChevronDown className="faq-chevron" size={16} />
          </span>
        </button>
      </h2>
      <div className="faq-list" id="faq-questions" hidden={!showQuestions}>{faqs.map(([question, answer], index) => <div className={`faq-item ${open === index ? 'expanded' : ''}`} key={question}>
        <h3><button type="button" id={`faq-q-${index}`} aria-expanded={open === index} aria-controls={`faq-a-${index}`} onClick={() => setOpen(open === index ? null : index)}>{question}<span aria-hidden="true"><i /><i /></span></button></h3>
        <div className="faq-answer" id={`faq-a-${index}`} role="region" aria-labelledby={`faq-q-${index}`} aria-hidden={open !== index}><div><p>{answer}</p></div></div>
      </div>)}</div>
    </div>
  </div></section>
}

function Footer() {
  return <footer className="site-footer" id="contact" tabIndex={-1}>
    <Marquee items={footerTools} className="closing-strip" label="Tools and technologies" />
    <div className="shell closing-copy">
      <SectionTitle label="WORK WITH SHAIRA" title={<>Let’s make something <span className="gradient-text">meaningful.</span></>} description="Tell me what you’re working on and where you could use support. I’d love to hear about your project." />
      <div className="closing-links">
        <a className="closing-link" href={`mailto:${contact.email}`}><div><span>Email me</span><strong>{contact.email}</strong></div><Mail size={19} aria-hidden="true" /></a>
        {contact.whatsapp && <a className="closing-link" href={`https://web.whatsapp.com/send?phone=${contact.whatsapp.replace(/\D/g, '')}&text=${encodeURIComponent('Hi Shaira, I would like to discuss a project.')}`} target="_blank" rel="noreferrer"><div><span>WhatsApp</span><strong>{contact.whatsapp}</strong></div><svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d={siWhatsapp.path} /></svg></a>}
        {contact.linkedin && <a className="closing-link" href={contact.linkedin} target="_blank" rel="noreferrer"><div><span>LinkedIn</span><strong>{profile.name}</strong></div><Linkedin size={19} aria-hidden="true" /></a>}
      </div>
    </div>
    <div className="closing-meta"><div className="shell">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p>Philippines · GMT+8</p>
      <a href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
    </div></div>
  </footer>
}

function App() {
  const [project, setProject] = useState<Project | null>(null)
  const [media, setMedia] = useState<Media | null>(null)
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target) }
    }), { threshold: .17 })
    document.querySelectorAll('.reveal').forEach((node) => observer.observe(node))
    const mutations = new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach((node) => {
      if (!(node instanceof Element)) return
      if (node.matches('.reveal')) observer.observe(node)
      node.querySelectorAll('.reveal').forEach((child) => observer.observe(child))
    })))
    const main = document.querySelector('main')
    if (main) mutations.observe(main, { childList: true, subtree: true })
    return () => { mutations.disconnect(); observer.disconnect() }
  }, [])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <main id="main">
      <Hero />
      <Services />
      <Work openProject={setProject} />
      <Niches />
      <About />
      <ClientFeedback openMedia={setMedia} />
      <Workflow />
      <Tools />
      {showCredentials && <Credentials openMedia={setMedia} />}
      <Faq />
    </main>
    <Footer />
    {project && <CaseStudy project={project} close={() => setProject(null)} />}
    {media && <Lightbox items={[media]} start={0} close={() => setMedia(null)} />}
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)


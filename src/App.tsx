import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  X,
} from 'lucide-react'
import { useEffect, useLayoutEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { menuCategories, menuItems, type MenuCategory, type MenuDietary } from './data/menu'
import KitchenStory from './KitchenStory'

const logoUrl = '/LOGO.svg'
const orderUrl = 'https://zomato.onelink.me/xqzv/lt0u9mlw'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/story' },
  { label: 'Kitchen Story', to: '/the-kitchen-story' },
  { label: 'Menu', to: '/menu' },
  { label: 'Our Philosophy', to: '/#our-philosophy' },
  { label: 'Contact', to: '/contact' },
]

const homePicks = menuItems.filter((item) => item.image).slice(0, 4)
const bestseller = menuItems.find((item) => item.name === 'Buratta Pizza')

function BrandPattern({ className = '', variant = 'blue' }: { className?: string; variant?: 'blue' | 'ivory' }) {
  const stroke = variant === 'blue' ? '#1D5BA8' : '#F9F5EC'

  return (
    <svg
      viewBox="0 0 800 420"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.9">
        <path d="M12 205C62 148 143 118 208 125C272 132 294 189 346 194C396 198 420 166 469 138C524 105 649 101 754 150C781 164 792 186 776 210C760 235 727 239 699 229C675 220 661 197 634 190C599 180 583 211 551 228C507 249 484 216 441 210C396 204 386 260 330 268C280 275 266 219 222 208C174 196 137 232 90 233C58 234 31 220 12 205Z" />
        <path d="M56 253C99 219 163 204 207 225C258 249 271 293 319 300C362 307 418 293 464 275C508 258 555 251 604 266C652 281 694 297 744 295" />
        <path d="M73 145C113 110 170 78 224 72C284 65 343 97 386 118C436 142 485 147 553 134C605 124 678 119 759 147" />
        <path d="M124 316C169 283 234 280 277 298C320 316 330 362 376 367C423 373 483 350 530 334C571 321 624 319 706 341" />
      </g>
    </svg>
  )
}

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      className={className}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  )
}

function IngredientAnatomy() {
  return (
    <figure className="philosophy-anatomy">
      <img src="/anatomy-display.png" alt="An exploded view of the pizza ingredients, from olive oil and basil to tomato sauce and dough" loading="lazy" />
    </figure>
  )
}

function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const philosophyIsActive = location.pathname === '/' && location.hash === '#our-philosophy'

  useLayoutEffect(() => {
    if (location.hash) {
      document.querySelector(location.hash)?.scrollIntoView()
      return
    }

    window.scrollTo(0, 0)
  }, [location.pathname, location.search, location.hash])

  useEffect(() => {
    const loader = document.getElementById('site-loader')
    if (!loader) return

    let cancelled = false
    let minimumTimer = 0
    let exitTimer = 0
    let fallbackTimer = 0
    let removeImageListeners = () => undefined
    let removeVideoListeners = () => undefined
    const heroImage = document.querySelector<HTMLImageElement>('main img[fetchpriority="high"]')
    const imageReady = heroImage
      ? new Promise<void>((resolve) => {
          let settled = false
          const finish = () => {
            if (settled) return
            settled = true
            heroImage.removeEventListener('load', finish)
            heroImage.removeEventListener('error', finish)
            removeImageListeners = () => undefined
            void heroImage.decode().catch(() => undefined).finally(resolve)
          }
          if (heroImage.complete) finish()
          else {
            heroImage.addEventListener('load', finish, { once: true })
            heroImage.addEventListener('error', finish, { once: true })
            removeImageListeners = () => {
              heroImage.removeEventListener('load', finish)
              heroImage.removeEventListener('error', finish)
            }
          }
        })
      : Promise.resolve()
    const loaderVideo = loader.querySelector<HTMLVideoElement>('video')
    const videoReady = loaderVideo
      ? new Promise<void>((resolve) => {
          let settled = false
          const finish = () => {
            if (settled) return
            settled = true
            loaderVideo.removeEventListener('ended', finish)
            loaderVideo.removeEventListener('error', finish)
            removeVideoListeners = () => undefined
            resolve()
          }
          if (loaderVideo.ended || loaderVideo.error) finish()
          else {
            loaderVideo.addEventListener('ended', finish, { once: true })
            loaderVideo.addEventListener('error', finish, { once: true })
            removeVideoListeners = () => {
              loaderVideo.removeEventListener('ended', finish)
              loaderVideo.removeEventListener('error', finish)
            }
            void loaderVideo.play().catch(finish)
          }
        })
      : Promise.resolve()
    const minimumShowTime = new Promise<void>((resolve) => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      minimumTimer = window.setTimeout(resolve, reducedMotion ? 100 : 300)
    })

    const ready = Promise.all([imageReady, videoReady, minimumShowTime])
    const failsafe = new Promise<void>((resolve) => {
      fallbackTimer = window.setTimeout(resolve, 2500)
    })

    void Promise.race([ready, failsafe]).then(() => {
      if (cancelled) return
      window.clearTimeout(fallbackTimer)
      loader.classList.add('is-ready', 'is-exiting')
      document.body.classList.remove('boot-loading')
      exitTimer = window.setTimeout(() => loader.remove(), 420)
    })

    return () => {
      cancelled = true
      window.clearTimeout(minimumTimer)
      window.clearTimeout(exitTimer)
      window.clearTimeout(fallbackTimer)
      removeImageListeners()
      removeVideoListeners()
    }
  }, [])

  return (
    <div className="min-h-screen bg-warmIvory text-charcoal">
      <header className={`site-header sticky top-0 z-50 border-b border-white/15 home-nav${location.pathname === '/' ? ' home-nav-overlay' : ''}`} style={{ background: '#fcf5e9', color: '#1D5BA8' }}>
        <div className="section-shell flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3" aria-label="Ratina Forno home">
            <img src={logoUrl} alt="Ratina Forno logo" className="h-12 w-auto" />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.filter((item) => item.label !== 'Menu').map((item) => item.label === 'Our Philosophy' || item.label === 'Our Story' ? (
              <Link
                key={item.label}
                to={item.label === 'Our Story' ? '/#our-philosophy' : item.to}
                className={`font-sans text-sm font-semibold tracking-[0.18em] uppercase transition-colors${item.label === 'Our Philosophy' && philosophyIsActive ? ' is-current' : ''}`}
              >
                {item.label}
              </Link>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className="font-sans text-sm font-semibold tracking-[0.18em] uppercase transition-colors"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="home-nav-actions hidden items-center gap-3 lg:flex">
            <Link to="/menu" className="home-nav-menu">Menu</Link>
            <a
              href={orderUrl}
              className="home-nav-order inline-flex items-center gap-2 rounded-full border border-[#1D5BA8] bg-[#1D5BA8] px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-[#fcf5e9] transition hover:bg-[#1D5BA8]"
            >
              Order now <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1D5BA8]/35 bg-[#fcf5e9] text-[#1D5BA8] lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden border-t border-[#1D5BA8]/15 bg-[#fcf5e9] lg:hidden"
            >
              <div className="section-shell flex flex-col gap-4 py-5">
                {navItems.map((item) => (
                  item.label === 'Our Philosophy' || item.label === 'Our Story' ? (
                    <Link key={item.label} to={item.label === 'Our Story' ? '/#our-philosophy' : item.to} onClick={() => setMobileOpen(false)} className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-[#1D5BA8]">
                      {item.label}
                    </Link>
                  ) : (
                    <NavLink key={item.label} to={item.to} end={item.to === '/'} onClick={() => setMobileOpen(false)} className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-[#1D5BA8]">
                      {item.label}
                    </NavLink>
                  )
                ))}
                <a
                  href={orderUrl}
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#1D5BA8]"
                >
                  Order now <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/the-kitchen-story" element={<KitchenStory />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

function HomePage() {
  return (
    <div className="home-campaign home-editorial">
      <section className="home-hero" aria-label="Ratina Forno hero banner">
        <img className="home-hero-image" src="/hero-banner.jpg" srcSet="/hero-banner-1440.jpg 1440w, /hero-banner.jpg 2400w" sizes="100vw" alt="Freshly baked Neapolitan pizza topped with basil" fetchPriority="high" decoding="async" />
      </section>
      <div className="home-hero-checker" aria-hidden="true" />

      <section className="home-menu-editorial" id="home-menu" aria-labelledby="home-menu-title">
        <div className="home-menu-heading">
          <h2 id="home-menu-title">A table<br /><i>worth</i> sharing.</h2>
          <Link to="/menu" className="home-all-menu">The full menu <ArrowUpRight size={18} /></Link>
        </div>
        <div className="home-picks">
          {homePicks.map((item, index) => (
            <Link to="/menu" className={`home-pick home-pick-${index + 1}`} key={item.id}>
              <figure><img src={item.image} alt={item.name} loading="lazy" /><span>0{index + 1}</span></figure>
              <div className="home-pick-copy"><span>{item.category}</span><h3>{item.name}</h3><p>{item.description}</p></div>
            </Link>
          ))}
        </div>
      </section>

      {bestseller && (
        <section className="home-bestseller" aria-labelledby="bestseller-title">
          <div className="bestseller-backdrop" aria-hidden="true">BEST<br />SELLER</div>
          <Reveal className="bestseller-visual">
            <figure>
              <img src={bestseller.image} alt={bestseller.name} loading="lazy" />
              <figcaption><span>RATINA</span><span>FORNO</span></figcaption>
            </figure>
          </Reveal>
          <Reveal className="bestseller-copy" delay={0.12}>
            <p className="bestseller-eyebrow">BESTSELLER <span>✳</span></p>
            <h2 id="bestseller-title">Buratta<br /><i>Pizza.</i></h2>
            <p className="bestseller-description">{bestseller.description}</p>
            <div className="bestseller-action">
              <span className="bestseller-price">{bestseller.price}</span>
              <Link to="/menu" aria-label={`Explore ${bestseller.name} on the menu`}>
                Discover the dish <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>
          <span className="bestseller-stamp" aria-hidden="true">01<br />RF</span>
        </section>
      )}

      <section className="home-story-panel" id="our-philosophy">
        <div className="home-story-giant" aria-hidden="true">BUONA<br />TAVOLA</div>
        <div className="home-story-copy">
          <h2>GOOD FOOD<br />BRINGS US<br /><i>TOGETHER.</i></h2>
          <p>Rooted in European food culture, made with patience, quality ingredients and a deep respect for the fire. A little craft, a lot of heart — served fresh at your table.</p>
          <Link to="/story" className="home-story-link">A little more about us <ArrowUpRight size={18} /></Link>
        </div>
        <IngredientAnatomy />
      </section>
    </div>
  )
}

function StoryPage() {
  const storySections = [
    {
      title: 'A modern pizzeria shaped by European food culture.',
      copy:
        'Ratina Forno is a contemporary pizzeria rooted in the rituals of European cooking: patience, good ingredients and a respect for the fire that brings food to life. We bring this spirit into every pizza, every table and every hour of service.',
      image: '/Products/Buratta Pizza.jpg',
    },
    {
      title: 'Our mission is simple: make good food feel everyday and memorable.',
      copy:
        'To bring people closer to authentic European food culture through thoughtfully crafted pizzas, quality ingredients and time-honoured techniques. Ratina Forno aims to make good food an everyday pleasure where tradition meets freshness and every bite reflects a passion for doing things right.',
      image: '/Products/Truffle Mushroom Pizza.jpg',
    },
  ]

  return (
    <>
      <section className="story-cover">
        <figure className="story-cover-photo">
          <img src="/Products/Margherita Pizza.jpg" alt="Margherita pizza with basil and mozzarella" fetchPriority="high" />
          <figcaption>RATINA FORNO · OUR STORY</figcaption>
        </figure>
        <Reveal className="story-cover-words">
          <p>Our story</p>
          <h1>Rooted in craft.<br /><i>Built for sharing.</i></h1>
          <span className="story-cover-ornament" aria-hidden="true">RF</span>
        </Reveal>
      </section>

      <section className="story-manifesto">
        <h2>Ratina<br /><i>Forno.</i></h2>
        <Reveal className="story-manifesto-copy">
          <p>Ratina Forno began with a simple conviction: the best pizza is built on patience, clarity and a strong sense of place. We look to European dining traditions for their generosity, confidence and ritual — not excess or performance, but warmth and honesty.</p>
          <p>The food is expressive and grounded. The atmosphere is welcoming. The pace is unhurried. The purpose is always the same: to serve food that feels considered, satisfying and worth sharing.</p>
        </Reveal>
      </section>

      {storySections.map((section, index) => (
        <section key={section.title} className={`story-chapter story-chapter-${index + 1} ${index % 2 === 0 ? 'section-shell py-16 lg:py-20' : 'bg-charcoal py-16 text-white lg:py-20'}`}>
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div className={index % 2 === 0 ? 'order-1' : 'order-2'}>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-fornoBlue">
                  {index === 0 ? 'European inspiration' : 'Our purpose'}
                </p>
                <h2 className={`mt-3 font-display text-3xl leading-[1.02] sm:text-5xl ${index % 2 === 1 ? 'text-white' : 'text-charcoal'}`}>
                  {section.title}
                </h2>
                <p className={`mt-6 max-w-xl font-sans text-lg leading-relaxed ${index % 2 === 1 ? 'text-warmIvory/80' : 'text-charcoal/75'}`}>
                  {section.copy}
                </p>
              </div>
              <div className={index % 2 === 0 ? 'order-2' : 'order-1'}>
                <div className="overflow-hidden rounded-[2rem] border border-charcoal/10 bg-white p-3 shadow-[0_30px_80px_rgba(25,25,25,0.06)]">
                  <img
                    src={section.image}
                    alt={section.title}
                    className="h-[clamp(240px,60vw,420px)] w-full rounded-[1.5rem] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      ))}

      <section className="story-values section-shell py-16 lg:py-20">
        <Reveal>
          <div className="rounded-[2.5rem] bg-fornoBlue p-8 text-white lg:p-12">
            <div className="grid gap-6 lg:grid-cols-3">
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-warmIvory/75">
                  Ingredients
                </p>
                <h3 className="mt-4 font-display text-3xl leading-none">Thoughtful sourcing.</h3>
              </div>
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-warmIvory/75">
                  Technique
                </p>
                <h3 className="mt-4 font-display text-3xl leading-none">Slow craft.</h3>
              </div>
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-warmIvory/75">
                  Experience
                </p>
                <h3 className="mt-4 font-display text-3xl leading-none">Shared joy.</h3>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}

function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Pizza')
  const [activeDietary, setActiveDietary] = useState<'All' | MenuDietary>('All')

  const visibleItems = useMemo(
    () =>
      menuItems.filter(
        (item) =>
          item.category === activeCategory &&
          (activeDietary === 'All' || item.dietary === activeDietary),
      ),
    [activeCategory, activeDietary],
  )

  return (
    <section className="menu-page section-shell py-12 sm:py-16 lg:py-20">
      <Reveal>
        <div className="max-w-3xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-fornoBlue">
            Menu
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[0.98] text-charcoal sm:text-6xl">
            Good dough. Good fire. Thoughtful plates.
          </h1>
        </div>
      </Reveal>

      <div className="menu-controls sticky top-20 z-40 mt-8 bg-warmIvory py-3 sm:mt-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1 overflow-x-auto">
            <div className="flex w-max flex-nowrap gap-1.5">
            {menuCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-2.5 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.08em] transition sm:px-3 ${
                  activeCategory === category
                    ? 'border-fornoBlue bg-fornoBlue text-white'
                    : 'border-charcoal/15 bg-white text-charcoal hover:border-fornoBlue hover:text-fornoBlue'
                }`}
              >
                {category}
              </button>
            ))}
            </div>
          </div>
          <div
            role="group"
            aria-label="Filter menu by dietary preference"
            className="flex shrink-0 items-center gap-2"
          >
            {(['All', 'Veg', 'Non-Veg'] as const).map((dietary) => (
              <button
                key={dietary}
                type="button"
                aria-pressed={activeDietary === dietary}
                onClick={() => setActiveDietary(dietary)}
                className={`rounded-full border px-2.5 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.08em] transition sm:px-3 ${
                  activeDietary === dietary
                    ? 'border-fornoBlue bg-fornoBlue text-white'
                    : 'border-charcoal/15 bg-white text-charcoal hover:border-fornoBlue hover:text-fornoBlue'
                }`}
              >
                {dietary}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="menu-items mt-10">
        {visibleItems.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.05} className="menu-item-reveal">
            <article className={`menu-item${item.image ? ' has-photo' : ' no-photo'}`}>
              {item.image && (
                <figure className="menu-item-art">
                  <img src={item.image} alt={item.name} className="menu-item-photo" loading="lazy" />
                </figure>
              )}
              <div className="menu-item-copy">
                <div className="menu-item-meta"><span>{item.category}</span><span>{item.dietary}</span></div>
                <div className="menu-item-heading">
                  <h3>{item.name}</h3>
                  <span className="menu-item-price">{item.price}</span>
                </div>
                <p>{item.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
        {visibleItems.length === 0 && (
          <p className="py-8 font-sans text-base text-charcoal/75">
            No {activeDietary === 'Non-Veg' ? 'non-veg' : 'veg'} items in this category.
          </p>
        )}
      </div>
    </section>
  )
}

function ContactPage() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [success, setSuccess] = useState('')

  const validate = () => {
    const nextErrors: { [key: string]: string } = {}

    if (!values.name.trim()) {
      nextErrors.name = 'Please add your name.'
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please add your email.'
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      nextErrors.email = 'Please use a valid email address.'
    }

    if (!values.subject.trim()) {
      nextErrors.subject = 'Please provide a subject.'
    }

    if (!values.message.trim() || values.message.trim().length < 12) {
      nextErrors.message = 'Please share a few more details.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (field: string, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
    setSuccess('')
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()

    if (!validate()) {
      return
    }

    setSuccess('Thanks for getting in touch — your message has been captured and is ready to be sent.')
    setValues({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section className="contact-page section-shell py-12 sm:py-16 lg:py-20">
      <Reveal className="contact-intro">
        <div className="mb-12 max-w-3xl contact-intro-copy">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-fornoBlue">
            Contact
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[0.98] text-charcoal sm:text-6xl">
            Tell us what you’re craving.
          </h1>
        </div>
      </Reveal>

      <div className="contact-layout grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="contact-details-reveal">
          <div className="contact-card space-y-6 rounded-[2rem] bg-charcoal p-8 text-white">
            <div className="contact-card-heading">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-warmIvory/75">
                Visit or get in touch
              </p>
              <h2 className="mt-3 font-display text-4xl leading-none">Ratina Forno</h2>
            </div>

            <div className="contact-facts space-y-4 font-sans text-base text-warmIvory/80">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 text-fornoBlue" />
                <span>Ratina Forno, 02, Shop 06, Ostwal Heights Building, Zone 3, Kanakia Road, Near Mira Road, Mumbai</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 size={18} className="mt-1 text-fornoBlue" />
                <span>8AM to 1AM</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-1 text-fornoBlue" />
                <a href="tel:+919136927636">+91 9136927636</a>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-1 text-fornoBlue" />
                <a href="mailto:thecrustandcompany@gmail.com">thecrustandcompany@gmail.com</a>
              </div>
            </div>

            <div className="contact-map rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-warmIvory/75">
                Map
              </p>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d941.4109027873681!2d72.87645634319226!3d19.297858558603526!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b13c26cb3e01%3A0x5f08ae1aa40bce95!2sRATINA%20FORNO%20_%20BY%20THE%20CRUST%20AND%20COMPANY!5e0!3m2!1sen!2sin!4v1796641138304!5m2!1sen!2sin"
                title="Ratina Forno on Google Maps"
                width="600"
                height="450"
                className="mt-4 h-52 w-full rounded-[1rem] border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <a
                href="https://maps.apple.com/?ll=19.297858558603526,72.87645634319226&q=RATINA%20FORNO"
                className="mt-3 inline-flex items-center gap-1 font-sans text-sm font-semibold text-warmIvory underline underline-offset-4 hover:text-white"
              >
                Open in Apple Maps <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="contact-socials flex gap-4 text-warmIvory">
              <a href="https://www.instagram.com/ratina_forno/" target="_blank" rel="noreferrer" className="rounded-full border border-white/15 p-3 transition hover:border-fornoBlue hover:text-fornoBlue" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="https://wa.me/919136927636" target="_blank" rel="noreferrer" className="rounded-full border border-white/15 p-3 transition hover:border-fornoBlue hover:text-fornoBlue" aria-label="WhatsApp">
                <img src="/whatsapp.svg" alt="" width="18" height="18" />
              </a>
              <a href="mailto:thecrustandcompany@gmail.com" className="rounded-full border border-white/15 p-3 transition hover:border-fornoBlue hover:text-fornoBlue" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="contact-form-reveal">
          <form onSubmit={handleSubmit} noValidate className="contact-form rounded-[1.5rem] border border-charcoal/10 bg-white p-5 shadow-[0_20px_70px_rgba(25,25,25,0.04)] sm:rounded-[2rem] sm:p-8">
            <div className="contact-form-heading">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-fornoBlue">A NOTE TO THE TEAM</p>
              <h2 className="mt-3 font-display text-3xl leading-none text-charcoal">What’s on your mind?</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/70">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={values.name}
                  onChange={(event) => handleChange('name', event.target.value)}
                  className="w-full rounded-full border border-charcoal/15 bg-warmIvory px-4 py-3 font-sans text-base text-charcoal outline-none transition focus:border-fornoBlue"
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-2 font-sans text-sm text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/70">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={(event) => handleChange('email', event.target.value)}
                  className="w-full rounded-full border border-charcoal/15 bg-warmIvory px-4 py-3 font-sans text-base text-charcoal outline-none transition focus:border-fornoBlue"
                  placeholder="your@email.com"
                />
                {errors.email && <p className="mt-2 font-sans text-sm text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="subject" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/70">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                value={values.subject}
                onChange={(event) => handleChange('subject', event.target.value)}
                className="w-full rounded-full border border-charcoal/15 bg-warmIvory px-4 py-3 font-sans text-base text-charcoal outline-none transition focus:border-fornoBlue"
                placeholder="How can we help?"
              />
              {errors.subject && <p className="mt-2 font-sans text-sm text-red-600">{errors.subject}</p>}
            </div>

            <div className="mt-6">
              <label htmlFor="message" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/70">
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                value={values.message}
                onChange={(event) => handleChange('message', event.target.value)}
                className="w-full rounded-[1.5rem] border border-charcoal/15 bg-warmIvory px-4 py-3 font-sans text-base text-charcoal outline-none transition focus:border-fornoBlue"
                placeholder="Tell us about your enquiry."
              />
              {errors.message && <p className="mt-2 font-sans text-sm text-red-600">{errors.message}</p>}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-fornoBlue px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-charcoal"
              >
                Send enquiry
                <Send size={16} />
              </button>

              {success && <p className="font-sans text-sm text-fornoBlue">{success}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-charcoal/10 bg-warmIvory pt-12 pb-8">
      <div className="absolute inset-x-0 bottom-0 opacity-40" aria-hidden="true">
        <BrandPattern className="h-28 w-full" variant="blue" />
      </div>

      <div className="section-shell relative">
        <div className="grid gap-10 pb-10 md:grid-cols-[1.1fr_0.9fr_0.8fr_0.8fr]">
          <div>
            <img src={logoUrl} alt="Ratina Forno logo" className="h-16 w-auto" />
            <p className="mt-4 max-w-xs font-sans text-base leading-relaxed text-charcoal/75">
              AUTHENTIC NEOPOLITAN PIZZA Good fire.
            </p>
          </div>

          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.26em] text-fornoBlue">
              Navigate
            </p>
            <ul className="mt-4 space-y-3 font-sans text-sm text-charcoal/75">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-fornoBlue">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.26em] text-fornoBlue">
              Contact
            </p>
            <ul className="mt-4 space-y-3 font-sans text-sm text-charcoal/75">
              <li>Ratina Forno, 02, Shop 06, Ostwal Heights Building, Zone 3, Kanakia Road, Near Mira Road, Mumbai</li>
              <li>8AM to 1AM</li>
              <li><a href="tel:+919136927636" className="hover:text-fornoBlue">+919136927636</a></li>
              <li><a href="mailto:thecrustandcompany@gmail.com" className="hover:text-fornoBlue">thecrustandcompany@gmail.com</a></li>
            </ul>
          </div>

          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.26em] text-fornoBlue">
              Connect
            </p>
            <ul className="mt-4 space-y-3 font-sans text-sm text-charcoal/75">
              <li>
                <a href="https://www.instagram.com/ratina_forno/" target="_blank" rel="noreferrer" className="hover:text-fornoBlue">
                  Instagram
                </a>
              </li>
              <li>
                <a href="mailto:thecrustandcompany@gmail.com" className="hover:text-fornoBlue">
                  Email
                </a>
              </li>
              <li>
                <a href="https://wa.me/919136927636" target="_blank" rel="noreferrer" className="hover:text-fornoBlue">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-charcoal/10 pt-6 text-xs uppercase tracking-[0.2em] text-charcoal/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Ratina Forno</p>
          <p>Good dough. Good fire. Good company.</p>
        </div>
      </div>
    </footer>
  )
}

export default AppLayout

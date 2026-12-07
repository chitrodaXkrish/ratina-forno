import { useEffect, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './KitchenStory.css'

const menuUrl = '/menu'

const ingredients = [
  {
    number: '01',
    eyebrow: 'THE FOUNDATION',
    title: 'SwissBake',
    ingredient: '00 wheat flour',
    origin: 'THE DOUGH BEGINS HERE',
    copy: 'Our standard flour is 00 wheat flour from SwissBake. The foundation of every great pizza begins with the quality of its dough.',
    image: '/Products/Margherita%20Pizza.jpg',
    alt: 'Ratina Forno Margherita pizza, showing the baked dough foundation',
    className: 'ks-ingredient-flour',
  },
  {
    number: '02',
    eyebrow: 'THE OLIVE OIL',
    title: 'From Spain',
    ingredient: 'Extra virgin olive oil',
    origin: 'SOURCED IN SPAIN',
    copy: 'Carefully sourced imported extra virgin olive oil brings quality and character to the ingredients we work with.',
    image: '/Products/Buratta%20Pizza.jpg',
    alt: 'Ratina Forno Buratta pizza finished with fresh ingredients',
    className: 'ks-ingredient-oil',
  },
  {
    number: '03',
    eyebrow: 'THE TOMATOES',
    title: 'Campania',
    ingredient: 'San Marzano tomatoes',
    origin: 'CAMPANIA, ITALY',
    copy: 'Authentic San Marzano tomatoes sourced from Campania, Italy, form the foundation of our pizza sauce.',
    image: '/Products/Sundried%20Tomato%20Mascarpone.jpg',
    alt: 'Ratina Forno pizza featuring tomato and mascarpone',
    className: 'ks-ingredient-tomato',
  },
  {
    number: '04',
    eyebrow: 'THE CHEESE',
    title: 'Goloka Farms',
    ingredient: 'Cheese from Goloka Farms',
    origin: 'CHOSEN WITH CARE',
    copy: 'We choose cheese from Goloka Farms rather than relying on generic processed cheese.',
    image: '/Products/Four%20Cheese%20Pizza.jpg',
    alt: 'Ratina Forno Four Cheese pizza',
    className: 'ks-ingredient-cheese',
  },
  {
    number: '05',
    eyebrow: 'THE SEA SALT',
    title: 'From Spain',
    ingredient: 'Imported sea salt',
    origin: 'SOURCED IN SPAIN',
    copy: 'Even the smallest ingredients deserve attention. Our sea salt is imported from Spain.',
    image: '/Products/Truffle%20Mushroom%20Pizza.jpg',
    alt: 'Ratina Forno Truffle Mushroom pizza',
    className: 'ks-ingredient-salt',
  },
]

function StoryReveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

function KitchenStory() {
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = description?.content
    document.title = 'The Kitchen Story | Ratina Forno'
    if (description) {
      description.content = 'Discover the ingredients, craft and considered choices behind every Ratina Forno pizza.'
    }
    return () => {
      document.title = previousTitle
      if (description && previousDescription) description.content = previousDescription
    }
  }, [])

  return (
    <div className="kitchen-story">
      <motion.div className="ks-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />

      <section className="ks-opening" aria-labelledby="ks-opening-title">
        <img className="ks-opening-image" src="/Products/Margherita%20Pizza.jpg" alt="Freshly baked Ratina Forno Margherita pizza" fetchPriority="high" />
        <div className="ks-opening-shade" aria-hidden="true" />
        <div className="ks-opening-index"><span>RATINA FORNO</span><i />THE KITCHEN STORY</div>
        <div className="ks-opening-copy">
          <p className="ks-kicker">A STORY OF INGREDIENTS, CRAFT & FIRE</p>
          <h1 id="ks-opening-title">GOOD PIZZA<br /><em>IS NEVER</em><br />AN ACCIDENT.</h1>
          <p className="ks-opening-deck">Behind every pizza is a story of ingredients, craftsmanship and decisions that make all the difference.</p>
        </div>
        <div className="ks-opening-bottom"><span>MADE WITH INTENTION</span><a href="#ks-philosophy">SCROLL TO DISCOVER <ArrowDown size={15} /></a><span>19°17′52.3″N</span></div>
      </section>

      <section className="ks-philosophy" id="ks-philosophy" aria-labelledby="ks-philosophy-title">
        <div className="ks-philosophy-ghost" aria-hidden="true">NEVER<br />JUST</div>
        <div className="ks-philosophy-copy">
          <p className="ks-kicker">A POINT OF VIEW</p>
          <h2 id="ks-philosophy-title">IT'S NEVER<br />JUST A <i>PIZZA.</i></h2>
          <StoryReveal className="ks-philosophy-words">
            <p>We believe a great pizza starts long before it enters the oven.</p>
            <p>It starts with the ingredients we select, the people behind the process, and the standards we refuse to compromise on.</p>
          </StoryReveal>
        </div>
        <div className="ks-philosophy-visual">
          <figure className="ks-philosophy-photo ks-photo-main"><img src="/Products/Buratta%20Pizza.jpg" alt="Buratta pizza from Ratina Forno" loading="lazy" /></figure>
          <figure className="ks-philosophy-photo ks-photo-detail"><img src="/Products/Pesto%20Linguine.jpg" alt="Pesto and fresh ingredients prepared at Ratina Forno" loading="lazy" /></figure>
          <span className="ks-photo-note">THOUGHTFUL BY DESIGN <i>— 01</i></span>
        </div>
      </section>

      <section className="ks-archive" aria-labelledby="ks-archive-title">
        <div className="ks-archive-heading">
          <div><p className="ks-kicker">THE INGREDIENT ARCHIVE · 01—05</p><h2 id="ks-archive-title">EVERY INGREDIENT<br /><em>HAS A STORY.</em></h2></div>
          <div className="ks-archive-controls" aria-label="Ingredient gallery scroll hint"><span>DRAG TO EXPLORE</span><ArrowLeft size={16} /><ArrowRight size={16} /></div>
        </div>
        <div className="ks-ingredient-track" role="region" aria-label="Ingredient archive. Scroll horizontally to explore five ingredients." tabIndex={0}>
          {ingredients.map((item) => (
            <article className={`ks-ingredient ${item.className}`} key={item.number}>
              <figure className="ks-ingredient-image"><img src={item.image} alt={item.alt} loading="lazy" /><span className="ks-ingredient-origin">{item.origin}</span><span className="ks-ingredient-number">{item.number}</span></figure>
              <div className="ks-ingredient-copy"><span className="ks-kicker">{item.eyebrow}</span><h3>{item.title}</h3><p className="ks-ingredient-name">{item.ingredient}</p><p className="ks-ingredient-description">{item.copy}</p></div>
            </article>
          ))}
        </div>
        <div className="ks-archive-foot"><span>QUALITY LIVES IN THE DETAILS.</span><span>01 / 05&nbsp;&nbsp; — &nbsp;&nbsp;05 / 05</span></div>
      </section>

      <section className="ks-sauce" aria-labelledby="ks-sauce-title">
        <div className="ks-sauce-image-wrap"><img src="/Products/Margherita%20Pizza.jpg" alt="Ratina Forno pizza with San Marzano tomato sauce" loading="lazy" /><span>THE ART OF THE SAUCE</span></div>
        <div className="ks-sauce-copy">
          <p className="ks-kicker">A CONVERSATION, NOT A CLAIM</p>
          <h2 id="ks-sauce-title">WE LISTEN.<br />WE LEARN.<br /><em>WE KEEP</em><br />REFINING.</h2>
          <div className="ks-sauce-body"><p>Every customer experiences food differently.</p><p>Some of our customers have shared that our sauce feels less acidic and less tangy than what they are used to.</p><p>We genuinely value this feedback. Because creating a great experience isn't just about choosing good ingredients. It's also about listening to the people who enjoy them.</p></div>
          <span className="ks-sauce-footnote">CUSTOMER FEEDBACK · ALWAYS WELCOME</span>
        </div>
      </section>

      <section className="ks-craft" aria-labelledby="ks-craft-title">
        <div className="ks-craft-top"><p className="ks-kicker">THE CRAFT</p><span>02 / FIRE & TIME</span></div>
        <div className="ks-craft-image"><img src="/Products/Buffalo%20Chicken%20Pizza.jpg" alt="Freshly baked Ratina Forno pizza, ready to be shared" loading="lazy" /><span className="ks-craft-image-label">THE FINISHED MOMENT · RATINA FORNO</span></div>
        <div className="ks-craft-copy"><h2 id="ks-craft-title">FIRE.<br /><em>TIME.</em><br />CRAFT.</h2><div><p className="ks-craft-lead">Great pizza isn't about taking shortcuts.</p><p>Our pizzas are baked in a wood-fired oven, where the process, heat and attention to detail are all part of the experience.</p><span className="ks-craft-rule" /></div></div>
      </section>

      <section className="ks-chef" aria-labelledby="ks-chef-title">
        <div className="ks-chef-numeral" aria-hidden="true">7</div>
        <div className="ks-chef-heading"><p className="ks-kicker">EXPERIENCE MEETS PASSION</p><h2 id="ks-chef-title">SEVEN YEARS.<br /><em>TWO COUNTRIES.</em><br />ONE PASSION<br />FOR FOOD.</h2></div>
        <div className="ks-chef-story"><p>Behind Ratina Forno is a chef who has studied culinary arts and Italian cuisine in Edinburgh and brings seven years of professional experience from Dubai.</p><p>His experience, understanding of ingredients and appreciation for Italian cuisine influence the way we approach every pizza.</p></div>
        <div className="ks-chef-route" aria-label="The chef's culinary journey"><div><span>01</span><b>EDINBURGH</b><small>CULINARY ARTS · ITALIAN CUISINE</small></div><i /><div><span>02</span><b>DUBAI</b><small>7 YEARS · PROFESSIONAL EXPERIENCE</small></div><i /><div><span>03</span><b>MIRA ROAD</b><small>RATINA FORNO</small></div></div>
        <p className="ks-chef-note">A PERSONAL CRAFT, SHAPED BY EVERY KITCHEN ALONG THE WAY.</p>
      </section>

      <section className="ks-beyond" aria-labelledby="ks-beyond-title">
        <div className="ks-package-art" aria-hidden="true"><div className="ks-package-sheet"><span>RF</span><i /><b>RATINA<br />FORNO</b><small>GOOD FOOD, THOUGHTFULLY SERVED.</small></div><div className="ks-package-seal">MADE<br />TO SHARE</div></div>
        <div className="ks-beyond-copy"><p className="ks-kicker">BEYOND THE PLATE</p><h2 id="ks-beyond-title">GOOD FOOD.<br /><em>A LITTLE MORE</em><br />CONSIDERATION.</h2><p>We believe caring about what we serve should extend beyond the plate. That's why we also choose sustainable and eco-friendly materials for our packaging.</p><span>THOUGHTFUL CHOICES, CARRIED THROUGH.</span></div>
      </section>

      <section className="ks-finale" aria-labelledby="ks-finale-title">
        <img src="/Products/Buratta%20Pizza.jpg" alt="Buratta pizza, one of Ratina Forno's signature dishes" loading="lazy" />
        <div className="ks-finale-shade" aria-hidden="true" />
        <div className="ks-finale-top"><span>RATINA FORNO</span><span>THE KITCHEN STORY · 2026</span></div>
        <div className="ks-finale-copy"><p className="ks-kicker">FROM THE FIRST INGREDIENT TO THE FINAL BAKE</p><h2 id="ks-finale-title">QUALITY<br />ISN'T AN<br /><em>UPGRADE.</em><br />IT'S WHERE<br />WE START.</h2><p>At Ratina Forno, every decision matters. From the flour to the final bake, we believe that the details make the difference.</p><Link to={menuUrl}>EXPERIENCE RATINA FORNO <ArrowUpRight size={18} /></Link></div>
        <img className="ks-finale-logo" src="/LOGO.svg" alt="Ratina Forno" loading="lazy" />
      </section>
    </div>
  )
}

export default KitchenStory

import { useEffect, useRef } from 'react'
import { Analytics } from '@vercel/analytics/react'
import './App.css'

const WHATSAPP_URL = "https://wa.me/254740401110?text=Hi!%20I%27d%20like%20to%20order%20a%20Peking%20duck."

function WhatsAppButton({ children, className }) {
  return (
    <a className={className} href={WHATSAPP_URL} target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.92 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.16c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.8-.11a11.4 11.4 0 0 1-1.65-.62c-2.9-1.26-4.79-4.16-4.94-4.35-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.28.58-.35.77-.35h.55c.18 0 .42-.03.65.5.24.56.81 1.94.88 2.08.07.14.12.31.02.5-.09.19-.14.31-.28.47-.14.16-.29.36-.42.48-.14.14-.28.29-.12.57.16.28.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.24 1.38.28.14.44.12.6-.07.16-.19.7-.82.89-1.1.19-.28.37-.23.63-.14.26.09 1.63.77 1.91.91.28.14.47.21.53.33.07.12.07.68-.17 1.36z"/>
      </svg>
      {children}
    </a>
  )
}

function Header() {
  return (
    <header>
      <nav className="nav">
        <a className="brand" href="#top">
          <img src="logo.png" alt="The Duck House logo" height="42" />
          <span className="brand-text">
            <span className="n1">The Duck House</span><br />
            <span className="n2">Cloud Kitchen</span>
          </span>
        </a>
        <WhatsAppButton className="nav-cta"><span>Order on WhatsApp</span></WhatsAppButton>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">Cloud Kitchen · Nairobi</p>
          <h1>Peking duck,<br />lacquered and <em>carried to your door.</em></h1>
          <p className="lede">No dining room, no shortcuts. Just duck that's air-dried, roasted until the skin shatters, and plated the way it's meant to be — hoisin, pancakes, chilli oil, cucumber, spring onion.</p>
          <div className="hero-actions">
            <WhatsAppButton className="btn-primary order-btn">Order on WhatsApp</WhatsAppButton>
          </div>
        </div>
        <div className="hero-photo">
          <div className="torn-frame">
            <img src="duck-photo.jpg" alt="Whole roasted Peking duck on wooden board with pancakes, spring onion, cucumber and sauces" width="600" height="400" />
          </div>
          <div className="hero-tag"><b>Free delivery</b>Roasted whole, sliced fresh, boxed hot.</div>
        </div>
      </div>
    </section>
  )
}

function KnifeDivider() {
  return (
    <div className="divider">
      <svg viewBox="0 0 700 90" xmlns="http://www.w3.org/2000/svg">
        <path className="blade" d="M40 66 L 430 30 C 460 27 480 20 510 15 C 540 10 570 8 610 12 L 645 18" />
        <path className="fill" d="M40 66 L430 30 C455 27 470 22 490 18 L 500 34 C 470 36 450 40 425 44 L 40 76 Z" />
      </svg>
    </div>
  )
}

function CraftSection() {
  return (
    <section className="craft">
      <div className="wrap craft-grid">
        <div className="craft-copy">
          <p className="label">The craft</p>
          <h2>Three days,<br />one duck.</h2>
          <p>Peking duck earns its reputation the slow way. The skin is separated from the fat, the bird is air-dried until it's taut as parchment, then brushed with a maltose glaze that turns mahogany-dark in the oven — that's the lacquer you see on the plate.</p>
          <p>We do the version most Nairobi kitchens don't bother with: the long dry, the proper glaze, the crackling skin. Then we carve it, box it while it's still hot, and get it to you before it loses that.</p>
        </div>
        <div className="beats">
          <div className="beat">
            <span className="beat-mark">i.</span>
            <div><h3>Air-dried, not rushed</h3><p>The skin needs time to tighten on its own — no shortcuts, no fans forcing it.</p></div>
          </div>
          <div className="beat">
            <span className="beat-mark">ii.</span>
            <div><h3>Glazed in maltose</h3><p>What gives the skin its shine and its shatter, and that deep lacquered colour.</p></div>
          </div>
          <div className="beat">
            <span className="beat-mark">iii.</span>
            <div><h3>Carved and boxed hot</h3><p>Sliced right before it leaves the kitchen, so it reaches you the way it left the oven.</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function PlateSection() {
  return (
    <section className="plate-section">
      <div className="wrap plate-grid">
        <div className="plate-photo">
          <div className="torn-frame">
            <img src="spread-photo.jpg" alt="Peking duck spread with pancakes, sliced duck, cucumber, spring onion, hoisin and chilli oil" width="600" height="400" />
          </div>
        </div>
        <div>
          <p className="label">The plate</p>
          <h2>Everything you need to wrap it yourself.</h2>
          <p className="plate-desc">Every order comes with the full spread laid out — you build each wrap at your own table, the way it's supposed to be eaten.</p>
          <ul className="accompaniments">
            <li><b>Steamed pancakes</b><span>thin, warm, made to fold</span></li>
            <li><b>Hoisin sauce</b><span>sweet, dark, classic pairing</span></li>
            <li><b>Chilli oil</b><span>for those who want the heat</span></li>
            <li><b>Cucumber & spring onion</b><span>julienned, for crunch and bite</span></li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function OrderSection() {
  return (
    <section className="order-section">
      <div className="wrap">
        <p className="label">Order</p>
        <h2>One dish, done properly.</h2>
        <p className="lede">Half or whole, straight to your door — free of charge, anywhere within delivery reach.</p>
        <div className="price-cards">
          <div className="price-card">
            <span className="pc-label">Half Duck</span>
            <div className="pc-name">Serves 2–3</div>
            <div className="pc-price"><sup>KSh</sup> 3,500</div>
            <p className="pc-note">Half a roasted duck, sliced, with the full spread of pancakes and sauces.</p>
          </div>
          <div className="price-card full">
            <span className="pc-label">Full Duck</span>
            <div className="pc-name">Serves 4–5</div>
            <div className="pc-price"><sup>KSh</sup> 6,000</div>
            <p className="pc-note">The whole bird, carved and boxed, for the table or the family group chat.</p>
          </div>
        </div>
        <div className="order-foot">
          <p className="of-copy"><span className="free-tag">Free delivery</span>Message us your order and address — we'll confirm timing on WhatsApp.</p>
          <WhatsAppButton className="btn-primary">Order on WhatsApp</WhatsAppButton>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <img src="logo.png" alt="The Duck House logo" height="42" />
            <div className="fb-text">
              <div className="n1">The Duck House</div>
              <div className="n2">Cloud Kitchen</div>
            </div>
          </div>
          <div className="foot-links">
            <div className="foot-col">
              <p className="fc-label">Order</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp</a>
              <a href="tel:+254740401110">+254 740 401110</a>
            </div>
            <div className="foot-col">
              <p className="fc-label">Follow</p>
              <a href="https://instagram.com/theduckhouseke" target="_blank" rel="noopener">@theduckhouseke</a>
            </div>
            <div className="foot-col">
              <p className="fc-label">Service</p>
              <p>Nairobi · Free delivery</p>
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <span>THE DUCK HOUSE — CLOUD KITCHEN</span>
          <span>PEKING DUCK, MADE PROPERLY</span>
        </div>
      </div>
    </footer>
  )
}

function RevealOnScroll({ children }) {
  const ref = useRef(null)
  
  useEffect(() => {
    const el = ref.current
    if (!el) return
    
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view')
        }
      })
    }, { threshold: 0.35 })
    
    io.observe(el)
    return () => io.disconnect()
  }, [])
  
  return <div ref={ref} className="reveal">{children}</div>
}

function App() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view')
        }
      })
    }, { threshold: 0.35 })
    
    document.querySelectorAll('.divider').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <KnifeDivider />
        <RevealOnScroll><CraftSection /></RevealOnScroll>
        <KnifeDivider />
        <RevealOnScroll><PlateSection /></RevealOnScroll>
        <KnifeDivider />
        <RevealOnScroll><OrderSection /></RevealOnScroll>
      </main>
      <Footer />
      <Analytics />
    </>
  )
}

export default App
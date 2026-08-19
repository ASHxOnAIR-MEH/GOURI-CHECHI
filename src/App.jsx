import { useState, useEffect, useRef } from 'react'
import scrapbookImg from './assets/gouri_scrapbook.jpg'
import backgroundsBg from './assets/backgrounds_bg.jpg'
import traditionalArtsDiamond from './assets/traditional_arts_diamond.jpg'
import graphicDesignBg from './assets/graphic_design_bg.jpg'
import logoDesignBg from './assets/logo_design_bg.jpg'
import illustrationsBg from './assets/illustrations_bg.jpg'
import storyboardBg from './assets/storyboard_bg.jpg'

// Real Illustrations by Gouri
import illust1 from './assets/illustrations/art_1.png'
import illust2 from './assets/illustrations/art_2.jpg'
import illust3 from './assets/illustrations/art_3.jpg'
import illust4 from './assets/illustrations/art_4.png'
import illust5 from './assets/illustrations/art_5.png'

import './App.css'

const illustrationsList = [
  {
    id: 1,
    title: 'Kamalam • Lotus Serenity',
    category: 'DIGITAL PORTRAIT',
    year: '2024',
    medium: 'Procreate • Digital Line & Color',
    image: illust1,
    desc: 'Emotive portrait enveloped in blooming lotuses, exploring traditional elegance, intricate ornamentation, and warm gold hues.',
    tags: ['Portrait', 'Lotus', 'Procreate', 'Folk Modern']
  },
  {
    id: 2,
    title: 'Suryamukhi • Solar Reverie',
    category: 'STYLIZED ARTWORK',
    year: '2024',
    medium: 'Photoshop • Textured Brushwork',
    image: illust2,
    desc: 'Vibrant monochromatic crimson exploration capturing warmth, flowing curly tresses, and a swirling radiating sun.',
    tags: ['Sun', 'Crimson', 'Minimalist', 'Expressionism']
  },
  {
    id: 3,
    title: 'Psychedelic Groove',
    category: 'POP SURREALISM',
    year: '2023',
    medium: 'Digital Illustration • Custom Gradients',
    image: illust3,
    desc: 'High-energy urban character study surrounded by swirling waves of cobalt blue, bright amber, and billows of smoke.',
    tags: ['Urban', 'Surrealism', 'Streetwear', 'Vibrant']
  },
  {
    id: 4,
    title: 'Hey You • Submerged Echoes',
    category: 'CONCEPTUAL TYPOGRAPHY',
    year: '2024',
    medium: 'Mixed Digital Media',
    image: illust4,
    desc: 'Surreal dual-layer visual poem combining intense gaze, rippling water reflections, and bubbly typographic play.',
    tags: ['Typography', 'Water Flow', 'Atmosphere', 'Emotion']
  },
  {
    id: 5,
    title: 'Nocturne Fireflies',
    category: 'ATMOSPHERIC ART',
    year: '2023',
    medium: 'Digital Painting • Lighting Study',
    image: illust5,
    desc: 'Moody twilight portrait adorned with glowing golden glasses and dancing fireflies amidst deep indigo shadow tones.',
    tags: ['Nocturne', 'Fireflies', 'Lighting', 'Chiaroscuro']
  }
]

function App() {
  const [navScrolled, setNavScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedArtModal, setSelectedArtModal] = useState(null)

  const spotlightRef = useRef(null)
  const dotRef = useRef(null)
  const illustScrollRef = useRef(null)

  // Performance-optimized global cursor spotlight (0 re-renders)
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
        spotlightRef.current.style.opacity = '1'
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
        dotRef.current.style.opacity = '0.85'
      }
    }
    const handleMouseLeave = () => {
      if (spotlightRef.current) spotlightRef.current.style.opacity = '0'
      if (dotRef.current) dotRef.current.style.opacity = '0'
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.body.addEventListener('mouseleave', handleMouseLeave)

    const handleScroll = () => {
      if (window.scrollY > 30) {
        setNavScrolled(true)
      } else {
        setNavScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Card Mouse Follow spotlight
  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--card-mouse-x', `${x}px`)
    e.currentTarget.style.setProperty('--card-mouse-y', `${y}px`)
  }

  // Horizontal scroll buttons for Illustrations
  const scrollIllustrations = (direction) => {
    if (illustScrollRef.current) {
      const scrollAmount = direction === 'left' ? -420 : 420
      illustScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  const closeMobile = () => setMobileMenuOpen(false)

  return (
    <>
      {/* ── AMBIENT ARTIST CURSOR SPOTLIGHT ── */}
      <div ref={spotlightRef} className="art-cursor-spotlight" aria-hidden="true" />
      <div ref={dotRef} className="art-cursor-dot" aria-hidden="true" />

      {/* ── ARTISTIC NAVBAR ── */}
      <header className={`art-navbar-wrapper ${navScrolled ? 'scrolled' : ''}`}>
        <nav className="art-navbar">
          {/* Logo / Brand Tag */}
          <a href="#about-scrapbook" className="nav-brand-tag glow-interactive" onClick={closeMobile}>
            <div className="nav-tape-accent" />
            <span className="nav-brand-title">GOURI S S</span>
            <span className="nav-brand-sub">✦ Artist</span>
          </a>

          {/* Desktop Nav Links */}
          <div className="nav-links-desktop">
            <a href="#about-scrapbook" className="nav-link-item">About</a>
            <a href="#backgrounds-section" className="nav-link-item">Backgrounds</a>
            <a href="#traditional-arts-section" className="nav-link-item">Traditional Arts</a>
            <a href="#graphic-design-section" className="nav-link-item">Graphic Design</a>
            <a href="#logo-design-section" className="nav-link-item">Logo Design</a>
            <a href="#illustrations-section" className="nav-link-item">Illustrations</a>
            <a href="#storyboard-section" className="nav-link-item">Storyboards</a>
          </div>

          {/* Contact CTA */}
          <div className="nav-cta-box">
            <a href="#portfolio-footer" className="nav-contact-btn glow-btn" onClick={closeMobile}>
              <span>✉</span> Contact
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              className="nav-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation"
            >
              <span className={`toggle-bar ${mobileMenuOpen ? 'open' : ''}`} />
              <span className={`toggle-bar ${mobileMenuOpen ? 'open' : ''}`} />
              <span className={`toggle-bar ${mobileMenuOpen ? 'open' : ''}`} />
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        <div className={`nav-mobile-drawer ${mobileMenuOpen ? 'active' : ''}`}>
          <a href="#about-scrapbook" className="mobile-nav-link" onClick={closeMobile}>About</a>
          <a href="#backgrounds-section" className="mobile-nav-link" onClick={closeMobile}>Backgrounds</a>
          <a href="#traditional-arts-section" className="mobile-nav-link" onClick={closeMobile}>Traditional Arts</a>
          <a href="#graphic-design-section" className="mobile-nav-link" onClick={closeMobile}>Graphic Design</a>
          <a href="#logo-design-section" className="mobile-nav-link" onClick={closeMobile}>Logo Design</a>
          <a href="#illustrations-section" className="mobile-nav-link" onClick={closeMobile}>Illustrations</a>
          <a href="#storyboard-section" className="mobile-nav-link" onClick={closeMobile}>Storyboards</a>
          <a href="#portfolio-footer" className="mobile-nav-link contact-mobile" onClick={closeMobile}>✉ Get in Touch</a>
        </div>
      </header>

      {/* ── SECTION 1: ABOUT / SCRAPBOOK SECTION (IAM GOURI) ── */}
      <section id="about-scrapbook">
        <img
          src={scrapbookImg}
          alt="About Gouri SS — Digital Illustrator & Graphic Designer"
          className="scrapbook-img"
        />
      </section>

      {/* ── SECTION 2: BACKGROUNDS / RESUME SECTION ── */}
      <section id="backgrounds-section" style={{ backgroundImage: `url(${backgroundsBg})` }}>
        <div className="bg-dark-overlay" />

        {/* Top bar with paper header, tape & clip */}
        <div className="bg-top-bar">
          <div className="bg-tag-wrapper glow-interactive">
            <div className="tape-strip" />
            <div className="paper-clip-top">
              <svg width="24" height="48" viewBox="0 0 24 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 12V34C7 37.3 9.7 40 13 40C16.3 40 19 37.3 19 34V8C19 4.7 16.3 2 13 2C9.7 2 7 4.7 7 8V32C7 33.7 8.3 35 10 35C11.7 35 13 33.7 13 32V12" stroke="#d5d0c8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="bg-tag">
              <span className="bg-tag-title">Backgrounds</span>
            </div>
          </div>

          <div className="bg-top-role">
            <span>Multimedia <em>Artist</em></span>
          </div>
        </div>

        {/* 3-Column Content Layout */}
        <div className="bg-grid-container">

          {/* COLUMN 1: Education, Awards, Contact */}
          <div className="bg-col bg-col-1">
            {/* EDUCATION */}
            <div className="bg-group glow-card-item" onMouseMove={handleCardMouseMove}>
              <h3 className="bg-heading">EDUCATION</h3>
              <div className="bg-entry">
                <h4 className="bg-entry-title">Bachelor of Multimedia Arts</h4>
                <p className="bg-entry-sub">National University PH</p>
                <p className="bg-entry-date">2021-2025</p>
              </div>
            </div>

            {/* AWARDS */}
            <div className="bg-group glow-card-item" onMouseMove={handleCardMouseMove}>
              <h3 className="bg-heading">AWARDS</h3>
              <div className="bg-entry">
                <h4 className="bg-entry-title">Adobe Certified Professional</h4>
                <p className="bg-entry-sub">Photoshop</p>
                <p className="bg-entry-date">2024</p>
              </div>
              <div className="bg-entry">
                <h4 className="bg-entry-title">Dean's Lister</h4>
                <p className="bg-entry-date">2021 – 2025</p>
              </div>
              <div className="bg-entry">
                <h4 className="bg-entry-title uppercase-title">CUM LAUDE</h4>
                <p className="bg-entry-date font-italic-serif">Class of 2025</p>
              </div>
            </div>

            {/* CONTACT */}
            <div className="bg-group glow-card-item" onMouseMove={handleCardMouseMove}>
              <h3 className="bg-heading">CONTACT</h3>
              <div className="bg-entry">
                <h4 className="bg-entry-title">Email</h4>
                <a href="mailto:prenprincessangel@gmail.com" className="bg-entry-link">
                  prenprincessangel@gmail.com
                </a>
              </div>
            </div>

            <div className="bg-left-author">
              <span>Angel Pren</span>
            </div>
          </div>

          {/* COLUMN 2: Work Experience (2x2 Grid) */}
          <div className="bg-col bg-col-2">
            <div className="bg-group">
              <h3 className="bg-heading">WORK EXPERIENCE</h3>
              
              <div className="experience-grid">
                {/* Exp 1 */}
                <div className="exp-card spotlight-card" onMouseMove={handleCardMouseMove}>
                  <div className="card-pin" />
                  <h4 className="bg-entry-title">Multimedia Artist - Internship</h4>
                  <p className="bg-entry-sub font-semibold">SAGA PH</p>
                  <p className="bg-entry-date">March 2025 – June 2025</p>
                  <p className="bg-entry-desc">
                    Contributed to the execution of brand events, serving as both a graphic artist and part of the production team.
                  </p>
                </div>

                {/* Exp 2 */}
                <div className="exp-card spotlight-card" onMouseMove={handleCardMouseMove}>
                  <div className="card-pin" />
                  <h4 className="bg-entry-title">Creative Committee</h4>
                  <p className="bg-entry-sub font-semibold">NU LAGUNA SAS Council</p>
                  <p className="bg-entry-date">2023 – 2024</p>
                  <p className="bg-entry-desc">
                    Contributed as one of the creatives in designing non-events and events publication materials.
                  </p>
                </div>

                {/* Exp 3 */}
                <div className="exp-card spotlight-card" onMouseMove={handleCardMouseMove}>
                  <div className="card-pin" />
                  <h4 className="bg-entry-title">Graphic Designer and Artist</h4>
                  <p className="bg-entry-sub font-semibold">PrenZone Clothing Brand</p>
                  <p className="bg-entry-date">2023 – Present</p>
                  <p className="bg-entry-desc">
                    Designed product visuals using painting techniques, crafted cohesive branding systems, and produced marketing publications to support product promotion.
                  </p>
                </div>

                {/* Exp 4 */}
                <div className="exp-card spotlight-card" onMouseMove={handleCardMouseMove}>
                  <div className="card-pin" />
                  <h4 className="bg-entry-title">Traditional and Digital Artist</h4>
                  <p className="bg-entry-sub font-semibold">Commissions</p>
                  <p className="bg-entry-date">2021 – Present</p>
                  <p className="bg-entry-desc">
                    Produce artworks for a client through both traditional and digital methods.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 3: Skills (Software Skills + Multimedia Skills) */}
          <div className="bg-col bg-col-3">
            <div className="bg-group glow-card-item" onMouseMove={handleCardMouseMove}>
              <h3 className="bg-heading">SKILLS</h3>

              {/* Software Skills */}
              <div className="skill-category">
                <h4 className="skill-cat-title">Software Skills</h4>
                <ul className="skill-plain-list">
                  <li>Adobe Photoshop</li>
                  <li>Adobe Illustrator</li>
                  <li>Adobe InDesign</li>
                  <li>Adobe Lightroom</li>
                  <li>Figma</li>
                  <li>Canva</li>
                </ul>
              </div>

              {/* Multimedia Skills */}
              <div className="skill-category">
                <h4 className="skill-cat-title">Multimedia Skills</h4>
                <ul className="skill-plain-list">
                  <li>Traditional Drawing</li>
                  <li>Digital Drawing</li>
                  <li>Graphic Designs</li>
                  <li>Illustration</li>
                  <li>Animation</li>
                  <li>Filmmaking</li>
                  <li>Photography</li>
                </ul>
              </div>
            </div>

            {/* Bottom right decorative paperclip */}
            <div className="paper-clip-bottom">
              <svg width="28" height="56" viewBox="0 0 24 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 12V34C7 37.3 9.7 40 13 40C16.3 40 19 37.3 19 34V8C19 4.7 16.3 2 13 2C9.7 2 7 4.7 7 8V32C7 33.7 8.3 35 10 35C11.7 35 13 33.7 13 32V12" stroke="#e0dbd3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

        </div>
      </section>

      {/* ── SECTION 3: TRADITIONAL ARTS SECTION ── */}
      <section id="traditional-arts-section" style={{ backgroundImage: `url(${traditionalArtsDiamond})` }}>
        <div className="trad-dark-overlay" />

        <div className="trad-center-wrapper">
          <div className="trad-title-box glow-title-container">
            <span className="trad-sparkle t-s1">✦</span>
            <span className="trad-sparkle t-s2">✶</span>
            <span className="trad-sparkle t-s3">✦</span>

            <h2 className="trad-title">
              <span className="trad-word-traditional glow-text-yellow">TRADITIONAL</span>
              <span className="trad-word-arts glow-text-white">ARTS</span>
            </h2>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: GRAPHIC DESIGN SECTION ── */}
      <section id="graphic-design-section" className="portfolio-showcase-section" style={{ backgroundImage: `url(${graphicDesignBg})` }}>
        <div className="section-dark-overlay" />

        {/* Top bar */}
        <div className="section-top-bar">
          <div className="bg-tag-wrapper glow-interactive">
            <div className="tape-strip" />
            <div className="paper-clip-top">
              <svg width="24" height="48" viewBox="0 0 24 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 12V34C7 37.3 9.7 40 13 40C16.3 40 19 37.3 19 34V8C19 4.7 16.3 2 13 2C9.7 2 7 4.7 7 8V32C7 33.7 8.3 35 10 35C11.7 35 13 33.7 13 32V12" stroke="#d5d0c8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="bg-tag">
              <span className="bg-tag-title">Print &amp; Layout</span>
            </div>
          </div>
          <div className="bg-top-role">
            <span>Visual <em>Communication</em></span>
          </div>
        </div>

        {/* Title Banner */}
        <div className="section-title-banner glow-title-container">
          <span className="trad-sparkle t-s1">✦</span>
          <span className="trad-sparkle t-s2">✶</span>
          <h2 className="section-grunge-title">
            <span className="grunge-word-yellow glow-text-yellow">GRAPHIC</span>
            <span className="grunge-word-white glow-text-white">DESIGN</span>
          </h2>
          <p className="section-tagline">"Visual systems, bold typography &amp; editorial compositions that speak"</p>
        </div>

        {/* Showcase Grid */}
        <div className="showcase-card-grid">
          {/* Card 1 */}
          <div className="showcase-card spotlight-card" onMouseMove={handleCardMouseMove}>
            <div className="card-pin" />
            <div className="card-header">
              <span className="card-category">POSTER &amp; TYPOGRAPHY</span>
              <span className="card-year">2024</span>
            </div>
            <h3 className="card-title">Chaos + Order Poster Series</h3>
            <p className="card-desc">
              High-contrast Swiss typography system exploring balance between structural grids and expressive expressive linework.
            </p>
            <div className="card-tags">
              <span>Typography</span>
              <span>Swiss Grid</span>
              <span>InDesign</span>
              <span>Print</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="showcase-card spotlight-card" onMouseMove={handleCardMouseMove}>
            <div className="card-pin" />
            <div className="card-header">
              <span className="card-category">BRAND CAMPAIGN</span>
              <span className="card-year">2024</span>
            </div>
            <h3 className="card-title">PrenZone Lookbook &amp; Identity</h3>
            <p className="card-desc">
              Comprehensive apparel campaign, digital lookbook publication, social media marketing kits and packaging collateral.
            </p>
            <div className="card-tags">
              <span>Lookbook</span>
              <span>Branding</span>
              <span>Social Kit</span>
              <span>Photoshop</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="showcase-card spotlight-card" onMouseMove={handleCardMouseMove}>
            <div className="card-pin" />
            <div className="card-header">
              <span className="card-category">EDITORIAL DESIGN</span>
              <span className="card-year">2023</span>
            </div>
            <h3 className="card-title">Editorial Issue No. 14</h3>
            <p className="card-desc">
              Multi-page publication layout featuring custom hierarchy, experimental type placement, and curated photographic spreads.
            </p>
            <div className="card-tags">
              <span>Editorial</span>
              <span>Layout</span>
              <span>Magazine</span>
              <span>Color Harmony</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="showcase-card spotlight-card" onMouseMove={handleCardMouseMove}>
            <div className="card-pin" />
            <div className="card-header">
              <span className="card-category">EVENT KEY VISUAL</span>
              <span className="card-year">2023</span>
            </div>
            <h3 className="card-title">Visual Stories Art Festival</h3>
            <p className="card-desc">
              Key visual identity, large-format event banners, attendee merchandise, and promotional teaser collateral.
            </p>
            <div className="card-tags">
              <span>Key Visual</span>
              <span>Banners</span>
              <span>Merchandise</span>
              <span>Illustrator</span>
            </div>
          </div>
        </div>

        {/* Studio note annotation */}
        <div className="section-bottom-note">
          <span className="handwrite-annotation glow-note">composition • hierarchy • impact ✦</span>
        </div>
      </section>

      {/* ── SECTION 5: LOGO DESIGN SECTION ── */}
      <section id="logo-design-section" className="portfolio-showcase-section" style={{ backgroundImage: `url(${logoDesignBg})` }}>
        <div className="section-dark-overlay" />

        {/* Top bar */}
        <div className="section-top-bar">
          <div className="bg-tag-wrapper glow-interactive">
            <div className="tape-strip" />
            <div className="paper-clip-top">
              <svg width="24" height="48" viewBox="0 0 24 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 12V34C7 37.3 9.7 40 13 40C16.3 40 19 37.3 19 34V8C19 4.7 16.3 2 13 2C9.7 2 7 4.7 7 8V32C7 33.7 8.3 35 10 35C11.7 35 13 33.7 13 32V12" stroke="#d5d0c8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="bg-tag">
              <span className="bg-tag-title">Identity &amp; Marks</span>
            </div>
          </div>
          <div className="bg-top-role">
            <span>Brand <em>Architect</em></span>
          </div>
        </div>

        {/* Title Banner */}
        <div className="section-title-banner glow-title-container">
          <span className="trad-sparkle t-s1">✦</span>
          <span className="trad-sparkle t-s2">✶</span>
          <h2 className="section-grunge-title">
            <span className="grunge-word-yellow glow-text-yellow">LOGO</span>
            <span className="grunge-word-white glow-text-white">DESIGN</span>
          </h2>
          <p className="section-tagline">"Crafting memorable marks through geometry, meaning &amp; precision"</p>
        </div>

        {/* Showcase Grid */}
        <div className="showcase-card-grid">
          {/* Card 1 */}
          <div className="showcase-card logo-card spotlight-card" onMouseMove={handleCardMouseMove}>
            <div className="card-pin" />
            <div className="card-header">
              <span className="card-category">ISOMETRIC GEOMETRY</span>
              <span className="card-year">2024</span>
            </div>
            <h3 className="card-title">Hexa Studio Monogram</h3>
            <p className="card-desc">
              Precision-crafted isometric hexagon mark constructed with golden ratio proportions for an architectural design collective.
            </p>
            <div className="card-tags">
              <span>Golden Ratio</span>
              <span>Monogram</span>
              <span>Embossing</span>
              <span>Vector</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="showcase-card logo-card spotlight-card" onMouseMove={handleCardMouseMove}>
            <div className="card-pin" />
            <div className="card-header">
              <span className="card-category">VINTAGE EMBLEM</span>
              <span className="card-year">2024</span>
            </div>
            <h3 className="card-title">Solstice Roastery</h3>
            <p className="card-desc">
              Hand-drawn artisanal coffee emblem blending celestial sun iconography with custom rustic typography for stamp packaging.
            </p>
            <div className="card-tags">
              <span>Emblem</span>
              <span>Handcrafted</span>
              <span>Packaging Stamp</span>
              <span>Badge</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="showcase-card logo-card spotlight-card" onMouseMove={handleCardMouseMove}>
            <div className="card-pin" />
            <div className="card-header">
              <span className="card-category">MINIMALIST LUXURY</span>
              <span className="card-year">2023</span>
            </div>
            <h3 className="card-title">Aura Apparel Wordmark</h3>
            <p className="card-desc">
              Ultra-clean geometric letterforms with tailored negative-space ligatures designed for high-end sustainable streetwear.
            </p>
            <div className="card-tags">
              <span>Wordmark</span>
              <span>Ligatures</span>
              <span>Brand Guidelines</span>
              <span>Minimal</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="showcase-card logo-card spotlight-card" onMouseMove={handleCardMouseMove}>
            <div className="card-pin" />
            <div className="card-header">
              <span className="card-category">BOTANICAL LINE-ART</span>
              <span className="card-year">2023</span>
            </div>
            <h3 className="card-title">Verdant Botanical House</h3>
            <p className="card-desc">
              Organic monoline floral symbol designed to scale seamlessly across digital favicons, wax seals, and store signage.
            </p>
            <div className="card-tags">
              <span>Monoline</span>
              <span>Organic</span>
              <span>Wax Seal</span>
              <span>Signage</span>
            </div>
          </div>
        </div>

        {/* Studio note annotation */}
        <div className="section-bottom-note">
          <span className="handwrite-annotation glow-note">concept → grid sketch → vector perfection ♡</span>
        </div>
      </section>

      {/* ── SECTION 6: DIGITAL ILLUSTRATIONS (HORIZONTAL SCROLL GALLERY) ── */}
      <section id="illustrations-section" className="portfolio-showcase-section" style={{ backgroundImage: `url(${illustrationsBg})` }}>
        <div className="section-dark-overlay" />

        {/* Top bar */}
        <div className="section-top-bar">
          <div className="bg-tag-wrapper glow-interactive">
            <div className="tape-strip" />
            <div className="paper-clip-top">
              <svg width="24" height="48" viewBox="0 0 24 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 12V34C7 37.3 9.7 40 13 40C16.3 40 19 37.3 19 34V8C19 4.7 16.3 2 13 2C9.7 2 7 4.7 7 8V32C7 33.7 8.3 35 10 35C11.7 35 13 33.7 13 32V12" stroke="#d5d0c8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="bg-tag">
              <span className="bg-tag-title">Digital &amp; Concept Art</span>
            </div>
          </div>
          <div className="bg-top-role">
            <span>Visual <em>Storyteller</em></span>
          </div>
        </div>

        {/* Title Banner */}
        <div className="section-title-banner glow-title-container">
          <span className="trad-sparkle t-s1">✦</span>
          <span className="trad-sparkle t-s2">✶</span>
          <h2 className="section-grunge-title">
            <span className="grunge-word-yellow glow-text-yellow">DIGITAL</span>
            <span className="grunge-word-white glow-text-white">ILLUSTRATIONS</span>
          </h2>
          <p className="section-tagline">"Imaginative worlds, emotive characters &amp; painterly digital strokes"</p>
        </div>

        {/* Horizontal Gallery Navigation Controls */}
        <div className="gallery-nav-controls">
          <button
            type="button"
            className="gallery-arrow-btn left-arrow"
            onClick={() => scrollIllustrations('left')}
            aria-label="Scroll illustrations left"
          >
            ←
          </button>
          <span className="gallery-scroll-hint">✦ Scroll or drag horizontally to explore full artworks ✦</span>
          <button
            type="button"
            className="gallery-arrow-btn right-arrow"
            onClick={() => scrollIllustrations('right')}
            aria-label="Scroll illustrations right"
          >
            →
          </button>
        </div>

        {/* Horizontal Scroll Track */}
        <div ref={illustScrollRef} className="illustrations-horizontal-track">
          {illustrationsList.map((art) => (
            <div
              key={art.id}
              className="art-polaroid-card spotlight-card"
              onMouseMove={handleCardMouseMove}
              onClick={() => setSelectedArtModal(art)}
            >
              {/* Pushpin on top */}
              <div className="card-pin" />
              
              {/* Corner tape accent */}
              <div className="polaroid-tape" />

              {/* Artwork Image Frame */}
              <div className="polaroid-img-frame">
                <img src={art.image} alt={art.title} className="polaroid-img" />
                <div className="img-hover-overlay">
                  <span className="zoom-label">🔍 Click to View Full Size</span>
                </div>
              </div>

              {/* Artwork Metadata */}
              <div className="polaroid-meta">
                <div className="card-header">
                  <span className="card-category">{art.category}</span>
                  <span className="card-year">{art.year}</span>
                </div>
                <h3 className="art-card-title">{art.title}</h3>
                <p className="art-card-desc">{art.desc}</p>
                
                <div className="card-tags">
                  {art.tags.map((tag, i) => (
                    <span key={i}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Studio note annotation */}
        <div className="section-bottom-note">
          <span className="handwrite-annotation glow-note">every brushstroke carries emotion &amp; story ✳</span>
        </div>
      </section>

      {/* ── ARTWORK LIGHTBOX / MODAL ── */}
      {selectedArtModal && (
        <div className="art-lightbox-overlay" onClick={() => setSelectedArtModal(null)}>
          <div className="art-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setSelectedArtModal(null)}
              aria-label="Close artwork view"
            >
              ✕
            </button>
            <div className="lightbox-img-wrapper">
              <img src={selectedArtModal.image} alt={selectedArtModal.title} className="lightbox-img" />
            </div>
            <div className="lightbox-details">
              <span className="lightbox-cat">{selectedArtModal.category} • {selectedArtModal.year}</span>
              <h2 className="lightbox-title">{selectedArtModal.title}</h2>
              <p className="lightbox-medium"><em>Medium:</em> {selectedArtModal.medium}</p>
              <p className="lightbox-desc">{selectedArtModal.desc}</p>
              <div className="card-tags">
                {selectedArtModal.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── SECTION 7: STORYBOARD DESIGN SECTION ── */}
      <section id="storyboard-section" className="portfolio-showcase-section" style={{ backgroundImage: `url(${storyboardBg})` }}>
        <div className="section-dark-overlay" />

        {/* Top bar */}
        <div className="section-top-bar">
          <div className="bg-tag-wrapper glow-interactive">
            <div className="tape-strip" />
            <div className="paper-clip-top">
              <svg width="24" height="48" viewBox="0 0 24 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 12V34C7 37.3 9.7 40 13 40C16.3 40 19 37.3 19 34V8C19 4.7 16.3 2 13 2C9.7 2 7 4.7 7 8V32C7 33.7 8.3 35 10 35C11.7 35 13 33.7 13 32V12" stroke="#d5d0c8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="bg-tag">
              <span className="bg-tag-title">Cinema &amp; Animation</span>
            </div>
          </div>
          <div className="bg-top-role">
            <span>Visual <em>Director</em></span>
          </div>
        </div>

        {/* Title Banner */}
        <div className="section-title-banner glow-title-container">
          <span className="trad-sparkle t-s1">✦</span>
          <span className="trad-sparkle t-s2">✶</span>
          <h2 className="section-grunge-title">
            <span className="grunge-word-yellow glow-text-yellow">STORYBOARD</span>
            <span className="grunge-word-white glow-text-white">DESIGN</span>
          </h2>
          <p className="section-tagline">"Pacing, emotion &amp; camera choreography translated into sequential frames"</p>
        </div>

        {/* Storyboard Panels Grid */}
        <div className="showcase-card-grid storyboard-grid">
          {/* Panel 1 */}
          <div className="showcase-card storyboard-card spotlight-card" onMouseMove={handleCardMouseMove}>
            <div className="storyboard-frame-badge">SCENE 24 • SHOT 01</div>
            <div className="card-header">
              <span className="card-category">CAMERA: TRACKING / PAN LEFT</span>
              <span className="card-year">EXT. ROOFTOP - NIGHT</span>
            </div>
            <h3 className="card-title">The Pursuit - Opening Hook</h3>
            <p className="card-desc">
              Low-angle tracking shot following protagonist at full sprint across rain-slicked rooftops. Speed lines emphasize momentum and tension.
            </p>
            <div className="card-tags">
              <span>Low Angle</span>
              <span>Pacing</span>
              <span>Action Beat</span>
              <span>Speed Lines</span>
            </div>
          </div>

          {/* Panel 2 */}
          <div className="showcase-card storyboard-card spotlight-card" onMouseMove={handleCardMouseMove}>
            <div className="storyboard-frame-badge">SCENE 24 • SHOT 02</div>
            <div className="card-header">
              <span className="card-category">CAMERA: EXTREME CLOSE UP</span>
              <span className="card-year">REACTION BEAT</span>
            </div>
            <h3 className="card-title">The Discovery - Tight Focus</h3>
            <p className="card-desc">
              Abrupt snap zoom into character's eyes. Chiaroscuro lighting shift as headlights wash across their face, signaling imminent confrontation.
            </p>
            <div className="card-tags">
              <span>Extreme CU</span>
              <span>Snap Zoom</span>
              <span>Lighting Shift</span>
              <span>Key Pose</span>
            </div>
          </div>

          {/* Panel 3 */}
          <div className="showcase-card storyboard-card spotlight-card" onMouseMove={handleCardMouseMove}>
            <div className="storyboard-frame-badge">SCENE 24 • SHOT 03</div>
            <div className="card-header">
              <span className="card-category">CAMERA: DUTCH ANGLE / TILT</span>
              <span className="card-year">ALLEYWAY CORNER</span>
            </div>
            <h3 className="card-title">The Leap - Climax Frame</h3>
            <p className="card-desc">
              Dynamic 15-degree Dutch angle framing the character mid-air between buildings. High visual rhythm preceding the sudden blackout cut.
            </p>
            <div className="card-tags">
              <span>Dutch Angle</span>
              <span>Motion Arc</span>
              <span>Climax Cut</span>
              <span>Continuity</span>
            </div>
          </div>

          {/* Panel 4 */}
          <div className="showcase-card storyboard-card spotlight-card" onMouseMove={handleCardMouseMove}>
            <div className="storyboard-frame-badge">SCENE 24 • SHOT 04</div>
            <div className="card-header">
              <span className="card-category">CAMERA: WIDE ESTABLISHING</span>
              <span className="card-year">CITYSCAPE DAWN</span>
            </div>
            <h3 className="card-title">Aftermath - Silent Resolution</h3>
            <p className="card-desc">
              Slow upward crane shot revealing the sprawling neon metropolis as dawn breaks. Pacing decelerates from frenetic action to quiet suspense.
            </p>
            <div className="card-tags">
              <span>Crane Shot</span>
              <span>Atmosphere</span>
              <span>Pacing Reset</span>
              <span>Wide Shot</span>
            </div>
          </div>
        </div>

        {/* Studio note annotation */}
        <div className="section-bottom-note">
          <span className="handwrite-annotation glow-note">framing • camera movement • cinematic rhythm ✦</span>
        </div>
      </section>

      {/* ── FOOTER: ARTIST SIGN-OFF ── */}
      <footer id="portfolio-footer">
        <div className="footer-content">
          <div className="footer-title-block">
            <h3 className="footer-name">GOURI S S</h3>
            <p className="footer-role">Multimedia Artist • Digital Illustrator • Graphic Designer</p>
          </div>

          <div className="footer-links">
            <a href="mailto:prenprincessangel@gmail.com" className="footer-btn glow-btn">
              <span>✉</span> Get in Touch
            </a>
            <a href="https://behance.net/gouri" target="_blank" rel="noreferrer" className="footer-btn glow-btn">
              Behance Portfolio
            </a>
            <a href="https://linkedin.com/in/gouri" target="_blank" rel="noreferrer" className="footer-btn glow-btn">
              LinkedIn Profile
            </a>
          </div>

          <div className="footer-bottom-row">
            <span className="handwrite-annotation glow-note">Thank you for visiting my creative space! ♡</span>
            <p className="footer-copyright">© 2025 GOURI SS • Angel Pren • All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App

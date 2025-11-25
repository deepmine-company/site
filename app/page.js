'use client'

import { useEffect, useRef, useState } from 'react'

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const heroRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const heroHeight = heroRef.current.offsetHeight
        const scrolled = window.scrollY
        const progress = Math.min(scrolled / (heroHeight * 0.5), 1)
        setScrollProgress(progress)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main>
      {/* Hero Section with Scroll Animation */}
      <section className="hero" ref={heroRef}>
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-line">How deep is</span>
            <span
              className="title-line title-reveal"
              style={{
                opacity: scrollProgress,
                transform: `translateY(${(1 - scrollProgress) * 50}px)`
              }}
            >
              your mine?
            </span>
          </h1>
          <p className="hero-subtitle">
            Leveraging advanced artificial intelligence to extract rare earth minerals
            from unprecedented depths beneath Greenland's surface.
          </p>
        </div>
        <div className="scroll-indicator">
          <span>Scroll to explore</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section mission-section">
        <div className="container">
          <h2>Our Mission</h2>
          <div className="mission-content">
            <p className="mission-statement">
              DeepMine is pioneering the future of mineral extraction through the strategic
              deployment of artificial intelligence systems. Our proprietary AI models analyze
              geological data at scales previously thought impossible, enabling us to dig deeper
              than any mining operation in history.
            </p>
            <div className="mission-stats">
              <div className="stat">
                <div className="stat-number">15km</div>
                <div className="stat-label">Target Depth</div>
              </div>
              <div className="stat">
                <div className="stat-number">99.7%</div>
                <div className="stat-label">AI Accuracy</div>
              </div>
              <div className="stat">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Autonomous Operation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="section tech-section">
        <div className="container">
          <h2>AI-Powered Mining Technology</h2>
          <div className="tech-grid">
            <div className="tech-card">
              <h3>Neural Geological Mapping</h3>
              <p>
                Our deep learning models process seismic data in real-time, creating
                unprecedented 3D maps of mineral deposits thousands of meters below the surface.
              </p>
            </div>
            <div className="tech-card">
              <h3>Autonomous Drilling Intelligence</h3>
              <p>
                AI-driven drilling systems make microsecond decisions, optimizing drill
                trajectories and pressure in conditions no human operator could manage.
              </p>
            </div>
            <div className="tech-card">
              <h3>Predictive Resource Modeling</h3>
              <p>
                Machine learning algorithms forecast mineral concentrations with unprecedented
                accuracy, maximizing yield while minimizing environmental impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Backstory Section */}
      <section className="section backstory-section">
        <div className="container">
          <h2>The DeepMine Story</h2>
          <div className="backstory-content">
            <p>
              Founded in 2024, DeepMine emerged from a simple question: what if we could go deeper?
              Traditional mining operations have barely scratched the surface of Earth's mineral wealth.
              The deepest mines reach only 4 kilometers. We asked ourselves—why stop there?
            </p>
            <p>
              The answer, of course, was artificial intelligence. While others saw insurmountable
              engineering challenges, we saw a machine learning problem. By training neural networks
              on decades of geological data, we've developed systems capable of navigating the extreme
              pressures and temperatures found at depths of 15 kilometers and beyond.
            </p>
            <p>
              Greenland, with its unique geological formations and vast untapped mineral reserves,
              represents the perfect proving ground for our technology. Our AI doesn't just dig—it
              thinks, learns, and adapts to conditions that would be impossible for human-operated
              equipment to handle.
            </p>
            <p className="backstory-quote">
              "The future of mining isn't about bigger machines. It's about smarter ones."
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

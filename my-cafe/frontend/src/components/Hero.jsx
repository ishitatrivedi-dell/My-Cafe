import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="hero-kicker"><span aria-hidden="true">✳</span> A table for every kind of day</span>
          <h1 className="hero-title">A little<br />café, a lot<br /><em>of heart.</em></h1>
          <p>Come as you are. Stay for the coffee, the comfort food, and the kind of company that makes an ordinary day feel lovely.</p>
          <div className="hero-actions">
            <Link className="button" to="/menu">Explore the menu <span className="arrow" aria-hidden="true">↗</span></Link>
            <a className="text-link" href="#our-story">Our little story <span aria-hidden="true">↓</span></a>
          </div>
          <span className="hero-note">good things take time</span>
        </div>
        <div className="hero-visual">
          <span className="hero-side-note">freshly made, always</span>
          <div className="hero-photo-frame">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1100&q=85"
              alt="A freshly brewed cup of coffee on a cozy café table"
              fetchPriority="high"
            />
          </div>
          <div className="hero-stamp">made with<br />a little <span>♥</span><br />every day</div>
        </div>
      </div>
    </section>
  )
}

export default Hero

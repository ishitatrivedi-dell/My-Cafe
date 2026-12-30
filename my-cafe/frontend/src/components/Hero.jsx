import { Link } from 'react-router-dom'
import imageUrls from '../data/imageUrls.js'
import { useAuth } from '../context/useAuth.js'



function Hero() {
  const { user } = useAuth()
  return (
    <section className="hero-section">
      <div className="hero-grid">
        <div className="hero-copy">
          {user && (
            <p className="hero-greeting">
              Hello, {user.name}!
            </p>
          )}
          <span className="hero-kicker"><span aria-hidden="true">✳</span> Vegetarian café • made fresh</span>
          <h1 className="hero-title">Taste the<br />good <em>life.</em></h1>
          <p>A colourful table of café favourites, world cuisines, and plant-powered comfort — all made with a little more heart.</p>
          <div className="hero-actions">
            <Link className="button" to="/#our-menu">Explore the menu <span className="arrow" aria-hidden="true">↗</span></Link>
            <a className="text-link" href="#our-story">Meet our café <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-dish-card">
            <img
              src={imageUrls.home.multicuisineCategory}
              alt="A colourful vegetarian café plate"
              fetchPriority="high"
            />
          </div>
          <span className="hero-float hero-float-one">Fresh & vegetarian</span>
          <span className="hero-float hero-float-two">Big flavour, no fuss</span>
          <div className="hero-stamp">plant<br />powered<br /><span>♥</span></div>
        </div>
      </div>
    </section>
  )
}

export default Hero

import { Link } from 'react-router-dom'

const currentYear = new Date().getFullYear()

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Café Placeholder home">
      <span className="brand-mark" aria-hidden="true">c.</span>
      <span>
        <span className="brand-name">Café Placeholder</span>
        <span className="brand-caption">a neighbourhood kind of place</span>
      </span>
    </Link>
  )
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <Brand footer />
          <p>A warm little corner for slow mornings, shared plates, and one more cup of coffee.</p>
        </div>
        <div className="footer-col">
          <h3>Wander around</h3>
          <Link to="/">Home</Link>
          <Link to="/#our-menu">Our menu</Link>
          <a href="/#our-story">Our story</a>
        </div>
        <div className="footer-col">
          <h3>Come say hello</h3>
          <p>12 Example Lane, Your City</p>
          <a href="mailto:hello@example.cafe">hello@example.cafe</a>
          <a href="tel:+910000000000">+91 00000 00000</a>
        </div>
        <div className="footer-col">
          <h3>Find our little corner</h3>
          <p>Open every day<br />9:00 am — 10:00 pm</p>
          <div className="social-links" aria-label="Social media">
            <a href="https://instagram.com" aria-label="Instagram">ig</a>
            <a href="https://pinterest.com" aria-label="Pinterest">p</a>
            <a href="https://facebook.com" aria-label="Facebook">f</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {currentYear} Café Placeholder. A little love, always.</span>
        <span>Made for lingering.</span>
      </div>
    </footer>
  )
}

export default Footer

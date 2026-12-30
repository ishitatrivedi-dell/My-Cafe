import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart.js'

const menuItems = [
  'Veg Burrito',
  'Mexican Rice Bowl',
  'Bean Burrito Bowl',
  'Veg Quesadilla',
  'Cheese Quesadilla',
  'Veg Tacos',
  'Loaded Nachos',
  'Mexican Rice',
  'Veg Enchiladas',
  'Veg Fajitas',
  'Paneer Fajita Wrap',
  'Mexican Sizzler',
  'Mexican Veg Sandwich',
  'Breakfast Burrito',
  'Crunchy Veg Tacos',
  'Veg Spring-Style Wrap',
]

const combos = [
  'Burrito + Beverage',
  'Nachos + Salsa',
  'Quesadilla + Mexican Rice',
  'Taco Trio Combo',
]

function MexicanMenu() {
  const { addItem } = useCart()
  function order(name) {
    addItem({ id: `mexican-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, name, cuisine: 'Mexican', price: 'TBC' })
  }
  return (
    <div className="mexican-page">
      <section className="mexican-hero">
        <div className="mexican-hero-copy">
          <span className="mexican-kicker">Vegetarian Mexican café • made fresh</span>
          <h1>A colourful<br />Mexican <em>table.</em></h1>
          <p>Bright flavours, generous plates, and a little street-food energy — all made vegetarian and ready to share.</p>
          <a className="mexican-button" href="#mexican-menu">See the menu <span aria-hidden="true">↓</span></a>
        </div>
        <div className="mexican-hero-visual">
          <div className="mexican-hero-photo mexican-css-plate" aria-hidden="true">
            <span className="mexican-css-lime" />
            <span className="mexican-css-taco" />
            <span className="mexican-css-salsa" />
          </div>
          <span className="mexican-float mexican-float-one">Fresh salsa</span>
          <span className="mexican-float mexican-float-two">All vegetarian</span>
          <div className="mexican-hero-seal">made<br />with<br /><strong>♥</strong></div>
        </div>
      </section>

      <section className="mexican-favourites">
        <div className="container">
          <div className="mexican-section-heading">
            <span>Choose your craving</span>
            <h2>Three ways to<br /><em>feel the fiesta.</em></h2>
          </div>
          <div className="mexican-tile-grid">
            <article className="mexican-tile mexican-tile-tacos">
              <div className="mexican-tile-photo">
                <span>01</span>
                <strong>TA</strong>
              </div>
              <h3>Tacos</h3>
              <p>Crunchy, colourful, and packed with fresh vegetarian fillings.</p>
            </article>
            <article className="mexican-tile mexican-tile-bowls">
              <div className="mexican-tile-photo">
                <span>02</span>
                <strong>BO</strong>
              </div>
              <h3>Bowls</h3>
              <p>Big, comforting bowls of rice, beans, salsa, and satisfying crunch.</p>
            </article>
            <article className="mexican-tile mexican-tile-wraps">
              <div className="mexican-tile-photo">
                <span>03</span>
                <strong>WR</strong>
              </div>
              <h3>Wraps</h3>
              <p>Warm handheld favourites with bold spices and plenty of zing.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="mexican-menu-section" id="mexican-menu">
        <div className="container">
          <div className="mexican-menu-heading">
            <span className="eyebrow">The full Mexican menu</span>
            <h2>Pick a favourite.<br /><em>Stay for another.</em></h2>
            <p>Every dish is vegetarian. Choose a quick bite, a full plate, or a combo for the table.</p>
          </div>
          <div className="mexican-menu-grid">
            {menuItems.map((item, index) => (
              <article className="mexican-menu-card" key={item}>
                <span className="mexican-menu-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item}</h3>
                  <span>Vegetarian</span>
                  <button type="button" onClick={() => order(item)}>Order now</button>
                </div>
              </article>
            ))}
          </div>

          <div className="mexican-combos">
            <div className="mexican-combos-title">
              <span>Make it a combo</span>
              <h2>Mexican<br /><em>Combos</em></h2>
            </div>
            <div className="mexican-combo-list">
              {combos.map((combo, index) => (
                <div className="mexican-combo" key={combo}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{combo}</h3>
                </div>
              ))}
            </div>
          </div>

          <div className="mexican-menu-footer">
            <p>Looking for another cuisine?</p>
            <Link className="mexican-button mexican-button-dark" to="/menu/multicuisine">Explore all cuisines <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default MexicanMenu

import { useCart } from '../context/useCart.js'

function CuisineMenu({ cuisine, eyebrow, title, description, items, combos, palette = 'green' }) {
  const { addItem } = useCart()
  const itemId = (name) => `${cuisine.toLowerCase()}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  function order(name) {
    addItem({ id: itemId(name), name, cuisine, price: 'TBC' })
  }

  return (
    <div className={`mexican-page cuisine-page cuisine-${palette}`}>
      <section className="mexican-hero">
        <div className="mexican-hero-copy">
          <a className="cuisine-back-link" href="/#our-menu"><span aria-hidden="true">←</span> Back to menu</a>
          <span className="mexican-kicker">Vegetarian {cuisine} café • made fresh</span>
          <h1>A colourful<br />{cuisine} <em>table.</em></h1>
          <p>{description}</p>
          <a className="mexican-button" href="#cuisine-menu">See the menu <span aria-hidden="true">↓</span></a>
        </div>
        <div className="mexican-hero-visual">
          <div className="cuisine-css-art" aria-hidden="true"><span>{cuisine.slice(0, 2).toUpperCase()}</span></div>
          <span className="mexican-float mexican-float-one">Fresh & vegetarian</span>
          <span className="mexican-float mexican-float-two">Made to share</span>
        </div>
      </section>
      <section className="mexican-menu-section" id="cuisine-menu">
        <div className="container">
          <div className="mexican-menu-heading">
            <span className="eyebrow">{eyebrow}</span>
            <h2>{title}<br /><em>Stay for another.</em></h2>
            <p>Every dish is vegetarian. Choose a favourite and add it to your separate cart.</p>
          </div>
          <div className="mexican-menu-grid">
            {items.map((item, index) => (
              <article className="mexican-menu-card cuisine-menu-card" key={item}>
                <div className="menu-card-visual">
                  <span className="mexican-menu-number">{String(index + 1).padStart(2, '0')}</span>
                  <strong>{item.slice(0, 2).toUpperCase()}</strong>
                </div>
                <div className="menu-card-body">
                  <h3>{item}</h3>
                  <p>Fresh vegetarian favourite made for sharing.</p>
                  <span>Vegetarian</span>
                  <button type="button" onClick={() => order(item)}>Order now</button>
                </div>
              </article>
            ))}
          </div>
          {combos.length > 0 && (
            <div className="mexican-combos">
              <div className="mexican-combos-title"><span>Make it a combo</span><h2>{cuisine}<br /><em>Combos</em></h2></div>
              <div className="mexican-combo-list">
                {combos.map((combo, index) => (
                  <div className="mexican-combo" key={combo}><span>{String(index + 1).padStart(2, '0')}</span><h3>{combo}</h3></div>
                ))}
              </div>
            </div>
          )}
          <div className="mexican-menu-footer">
            <p>Want to see the full menu?</p>
            <a className="mexican-button mexican-button-dark" href="/#our-menu">Back to menu <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CuisineMenu

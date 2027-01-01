import { useCart } from '../context/useCart.js'
// carts menu
const menuItems = [
  'Margherita Pizza',
  'Farmhouse Pizza',
  'Four Cheese Pizza',
  'Paneer Tikka Pizza',
  'Veggie Supreme Pizza',
  'White Sauce Pasta',
  'Red Sauce Pasta',
  'Pink Sauce Pasta',
  'Penne Arrabbiata',
  'Alfredo Pasta',
  'Pesto Pasta',
  'Vegetable Lasagna',
  'Baked Mac and Cheese',
  'Garlic Bread',
  'Cheesy Garlic Bread',
  'Bruschetta',
  'Mushroom Cheese Toast',
  'Stuffed Mushroom',
  'Tomato Basil Toast',
  'Italian Herb Rice',
]

const combos = [
  'Pizza + Garlic Bread',
  'Pasta + Garlic Bread',
  'Pizza + Cold Beverage',
  'Pasta + Dessert',
]

function ItalianMenu() {
  const { addItem } = useCart()
  function order(name) {
    addItem({ id: `italian-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, name, cuisine: 'Italian', price: 'TBC' })
  }
  return (
    <div className="mexican-page italian-page">
      <section className="mexican-hero">
        <div className="mexican-hero-copy">
          <a className="cuisine-back-link" href="/#our-menu"><span aria-hidden="true">←</span> Back to menu</a>
          <span className="mexican-kicker">Vegetarian Italian café • made fresh</span>
          <h1>A warm Italian<br /><em>table.</em></h1>
          <p>Comforting pizzas, silky pastas, and cosy baked favourites — all vegetarian and made for lingering.</p>
          <a className="mexican-button" href="#italian-menu">See the menu <span aria-hidden="true">↓</span></a>
        </div>
        <div className="mexican-hero-visual">
          <div className="mexican-hero-photo mexican-css-plate italian-css-plate" aria-hidden="true">
            <span className="italian-css-pizza" />
            <span className="italian-css-tomato" />
            <span className="italian-css-basil" />
          </div>
          <span className="mexican-float mexican-float-one">Fresh basil</span>
          <span className="mexican-float mexican-float-two">All vegetarian</span>
          <div className="mexican-hero-seal">made<br />with<br /><strong>♥</strong></div>
        </div>
      </section>

      <section className="mexican-favourites">
        <div className="container">
          <div className="mexican-section-heading">
            <span>Choose your craving</span>
            <h2>Three ways to<br /><em>feel at home.</em></h2>
          </div>
          <div className="mexican-tile-grid">
            <article className="mexican-tile mexican-tile-tacos italian-tile-pizza">
              <div className="mexican-tile-photo"><span>01</span><strong>PZ</strong></div>
              <h3>Pizza</h3>
              <p>Golden bases, colourful vegetables, cheeses, and slow-cooked sauces.</p>
            </article>
            <article className="mexican-tile mexican-tile-bowls italian-tile-pasta">
              <div className="mexican-tile-photo"><span>02</span><strong>PA</strong></div>
              <h3>Pasta</h3>
              <p>Silky, saucy, and comforting — from bright tomato to creamy pesto.</p>
            </article>
            <article className="mexican-tile mexican-tile-wraps italian-tile-bakes">
              <div className="mexican-tile-photo"><span>03</span><strong>BK</strong></div>
              <h3>Bakes</h3>
              <p>Warm breads, crisp bruschetta, cheesy bakes, and cosy toasted favourites.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="mexican-menu-section" id="italian-menu">
        <div className="container">
          <div className="mexican-menu-heading">
            <span className="eyebrow">The full Italian menu</span>
            <h2>Pick a favourite.<br /><em>Stay for another.</em></h2>
            <p>Every dish is vegetarian. Choose a pizza, pasta, baked favourite, or a combo for the table.</p>
          </div>
          <div className="mexican-menu-grid">
            {menuItems.map((item, index) => (
              <article className="mexican-menu-card" key={item}>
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

          <div className="mexican-combos">
            <div className="mexican-combos-title">
              <span>Make it a combo</span>
              <h2>Italian<br /><em>Combos</em></h2>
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
            <p>Want to see the full menu?</p>
            <a className="mexican-button mexican-button-dark" href="/#our-menu">Back to menu <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ItalianMenu

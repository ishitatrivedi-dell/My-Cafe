import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import imageUrls from '../data/imageUrls.js'

const cuisineCategories = [
  { category: 'Italian', label: 'Pasta • pizza • cosy classics', description: 'Slow lunches, cheesy comforts, and a little romance in every bowl.', image: imageUrls.multicuisineMenu.italian, to: '/menu/italian', tone: 'orange' },
  { category: 'Mexican', label: 'Bright • lively • full of zest', description: 'Colourful vegetarian plates with lime, salsa, and plenty of sparkle.', image: imageUrls.multicuisineMenu.mexican, to: '/menu/mexican', tone: 'lime' },
  { category: 'Chinese', label: 'Wok-fresh • savoury • shareable', description: 'Wok-tossed favourites and bold flavours made for passing around.', image: imageUrls.multicuisineMenu.chinese, to: '/menu/chinese', tone: 'coral' },
  { category: 'American', label: 'Big-hearted café classics', description: 'Burgers, brunches, and familiar favourites with a plant-powered twist.', image: imageUrls.multicuisineMenu.american, to: '/menu/american', tone: 'blue' },
  { category: 'Indian', label: 'Indian • snacks • street food', description: 'Home-style favourites, crisp snacks, and lively street-food energy.', image: imageUrls.home.desiCategory, to: '/menu/indian', tone: 'yellow' },
]

function Home() {
  return (
    <>
      <Hero />

      <section className="menu-preview" id="our-menu">
        <div className="container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="Good things on the table"
              title={<>A menu with<br /><em>many moods.</em></>}
              description="A little something for every appetite, every hour, and every kind of company."
            />
            <Link className="text-link" to="/menu">Explore the menu <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="landing-cuisine-grid">
            {cuisineCategories.map((item) => (
              <Link className={`landing-cuisine-card ${item.tone}`} key={item.category} to={item.to}>
                <div className="landing-cuisine-photo">
                  <img src={item.image} alt="" loading="lazy" />
                  <span>{item.category}</span>
                </div>
                <div className="landing-cuisine-copy">
                  <small>{item.label}</small>
                  <h3>{item.category}</h3>
                  <p>{item.description}</p>
                  <span className="category-explore">Explore {item.category} <span aria-hidden="true">↗</span></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="snack-section">
        <div className="container snack-grid">
          <div className="snack-copy">
            <span className="eyebrow">Indian snacks & street food</span>
            <h2>Small plates.<br /><em>Big energy.</em></h2>
            <p>Chaat, crisp bites, spicy wraps, and the kind of snacks that turn a quick stop into a happy gathering.</p>
            <Link className="button" to="/menu/desi">Explore Indian food <span className="arrow" aria-hidden="true">↗</span></Link>
          </div>
          <div className="snack-board">
            <div className="snack-board-card snack-board-one"><span>Chaat</span><small>sweet • tangy • crunchy</small></div>
            <div className="snack-board-card snack-board-two"><span>Street wraps</span><small>spiced • fresh • handheld</small></div>
            <div className="snack-board-card snack-board-three"><span>Crisp bites</span><small>hot • golden • shareable</small></div>
          </div>
        </div>
      </section>

      <section className="sips-sweets-section">
        <div className="container">
          <SectionHeading eyebrow="More to love" title={<>Sip something.<br /><em>Save room for sweet.</em></>} />
          <div className="sips-sweets-grid">
            <Link className="sips-card drinks-card" to="/menu">
              <span className="sips-card-number">01</span>
              <div>
                <small>Fresh • fizzy • comforting</small>
                <h3>Drinks</h3>
                <p>Coffees, teas, coolers, and colourful sips for every kind of pause.</p>
                <span className="category-explore">See drinks <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
            <Link className="sips-card desserts-card" to="/menu">
              <span className="sips-card-number">02</span>
              <div>
                <small>Sweet • dreamy • joyful</small>
                <h3>Desserts</h3>
                <p>Warm bakes, chilled treats, and little celebrations for the end of the meal.</p>
                <span className="category-explore">See desserts <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

    </>
  )
}

export default Home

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

const toneStyles = {
  orange: {
    overlay: 'bg-[#ef6a24]/35',
    badge: 'bg-[#f1b83f] text-[#493127]',
    border: 'border-t-[#ef6a24]',
    action: 'text-[#8d4a32]',
  },
  lime: {
    overlay: 'bg-[#91b83c]/35',
    badge: 'bg-[#91b83c] text-[#fffdf4]',
    border: 'border-t-[#91b83c]',
    action: 'text-[#5f7926]',
  },
  coral: {
    overlay: 'bg-[#d75a48]/35',
    badge: 'bg-[#d75a48] text-[#fffdf4]',
    border: 'border-t-[#d75a48]',
    action: 'text-[#a13d31]',
  },
  blue: {
    overlay: 'bg-[#3eaaa2]/35',
    badge: 'bg-[#3eaaa2] text-[#fffdf4]',
    border: 'border-t-[#3eaaa2]',
    action: 'text-[#247d77]',
  },
  yellow: {
    overlay: 'bg-[#f1b83f]/35',
    badge: 'bg-[#f1b83f] text-[#493127]',
    border: 'border-t-[#f1b83f]',
    action: 'text-[#9a6810]',
  },
}

function Home() {
  return (
    <>
      <Hero />

      <section className="intro-section" id="our-story">
        <div className="container intro-grid">
          <div className="intro-art">
            <img src={imageUrls.home.multicuisineCategory} alt="A colourful vegetarian café table" loading="lazy" />
            <span className="intro-tag">Freshly made<br />with heart</span>
          </div>
          <div className="intro-copy">
            <span className="eyebrow">Meet our café</span>
            <h2 className="section-title">A warm table.<br /><em>A happy appetite.</em></h2>
            <p>Mivora Café brings colourful vegetarian food, familiar comforts, and world-inspired flavours together in one relaxed place. Everything is made for sharing, lingering, and returning for another favourite.</p>
            <a className="text-link" href="#our-menu">See what’s on the menu <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>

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
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cuisineCategories.map((item) => (
              <Link
                className="group block overflow-hidden rounded-[18px] bg-[#fffdf4] shadow-[0_10px_28px_rgba(73,49,39,.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(73,49,39,.18)]"
                key={item.category}
                to={item.to}
              >
                <div className="relative h-[230px] overflow-hidden bg-[#493127]">
                  <img className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" src={item.image} alt="" loading="lazy" />
                  <div className={`absolute inset-0 ${toneStyles[item.tone].overlay}`} />
                  <span className={`absolute left-4 top-4 px-3 py-2 text-[10px] font-bold uppercase tracking-[.12em] ${toneStyles[item.tone].badge}`}>{item.category}</span>
                </div>
                <div className={`min-h-[235px] border-t-[7px] px-6 py-6 ${toneStyles[item.tone].border}`}>
                  <small className="block text-[9px] font-bold uppercase tracking-[.12em] text-[#8d4a32]">{item.label}</small>
                  <h3 className="my-2 font-[var(--serif)] text-[30px] font-normal leading-tight text-[#70283e]">{item.category}</h3>
                  <p className="min-h-[52px] text-[13px] leading-[1.7] text-[#756456]">{item.description}</p>
                  <span className={`mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.12em] ${toneStyles[item.tone].action}`}>
                    Explore {item.category} <span aria-hidden="true">↗</span>
                  </span>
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

import CuisineCard from '../components/CuisineCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import imageUrls from '../data/imageUrls.js'

const cuisines = [
  {
    cuisine: 'Italian',
    description: 'Pasta, pizza, and a little romance on every plate.',
    image: imageUrls.multicuisineMenu.italian,
    number: '01',
    tone: 'pink',
  },
  {
    cuisine: 'Mexican',
    description: 'Bright, lively bites with a squeeze of lime.',
    image: imageUrls.multicuisineMenu.mexican,
    number: '02',
    tone: 'yellow',
  },
  {
    cuisine: 'American',
    description: 'Big-hearted classics, from burgers to brunch.',
    image: imageUrls.multicuisineMenu.american,
    number: '03',
    tone: 'blue',
  },
  {
    cuisine: 'Chinese',
    description: 'Wok-tossed, shared generously, gone in a flash.',
    image: imageUrls.multicuisineMenu.chinese,
    number: '04',
    tone: 'rose',
  },
  {
    cuisine: 'English',
    description: 'Cosy afternoon teas and proper feel-good plates.',
    image: imageUrls.multicuisineMenu.english,
    number: '05',
    tone: 'lavender',
  },
]

function MulticuisineMenu() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">Around the world, one table</span>
          <h1>Good food<br /><em>travels well.</em></h1>
          <p>Little trips for your tastebuds, from the familiar to the wonderfully new. No passport required.</p>
        </div>
      </section>
      <section className="cuisine-section">
        <div className="container">
          <div className="multicuisine-intro">
            <SectionHeading eyebrow="Take your pick" title={<>Five places.<br /><em>One happy table.</em></>} />
            <p className="section-intro">Each corner of the world has a story to tell. Start wherever you like — we’ll save you a seat.</p>
          </div>
          <div className="cuisine-grid">
            {cuisines.map((cuisine) => <CuisineCard key={cuisine.cuisine} {...cuisine} />)}
          </div>
        </div>
      </section>
    </>
  )
}

export default MulticuisineMenu

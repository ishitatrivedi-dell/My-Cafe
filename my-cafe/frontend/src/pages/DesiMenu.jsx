import CuisineCard from '../components/CuisineCard.jsx'

const sections = [
  {
    cuisine: 'North Indian',
    description: 'Slow-cooked comforts, fragrant rice, warm breads, and a little extra ghee.',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=85',
    number: '01',
    tone: 'pink',
  },
  {
    cuisine: 'South Indian',
    description: 'Crisp dosas, comforting bowls, and coconut-bright flavours worth slowing down for.',
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=85',
    number: '02',
    tone: 'yellow',
  },
]

function DesiMenu() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">The comfort-food chapter</span>
          <h1>Desi, with<br /><em>all our heart.</em></h1>
          <p>A little warmth, plenty of flavour, and the sort of food that makes the table feel like home.</p>
        </div>
      </section>
      <section className="desi-banner">
        <div className="container desi-banner-inner">
          <div>
            <span className="eyebrow">From north to south</span>
            <h2>Rooted in home. Made for sharing.</h2>
          </div>
          <p>Find your favourites across two much-loved traditions, brought together with care and a generous helping of nostalgia.</p>
        </div>
      </section>
      <section className="cuisine-section">
        <div className="container">
          <div className="cuisine-grid">
            {sections.map((section) => <CuisineCard key={section.cuisine} {...section} to="/menu/desi" />)}
          </div>
        </div>
      </section>
    </>
  )
}

export default DesiMenu

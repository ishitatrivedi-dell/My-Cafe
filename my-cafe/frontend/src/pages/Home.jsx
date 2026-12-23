import { Link } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard.jsx'
import Hero from '../components/Hero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import imageUrls from '../data/imageUrls.js'

const foodCategories = [
  {
    category: 'Desi',
    label: 'Comfort with a little masala',
    description: 'From slow-simmered favourites to crisp, golden bites — familiar flavours, made for sharing.',
    image: imageUrls.home.desiCategory,
    to: '/menu/desi',
  },
  {
    category: 'Multicuisine',
    label: 'A little taste of elsewhere',
    description: 'A curious little collection of Italian, Mexican, American, Chinese, and English comforts.',
    image: imageUrls.home.multicuisineCategory,
    to: '/menu/multicuisine',
  },
]

function Home() {
  return (
    <>
      <Hero />

      <section className="intro-section" id="our-story">
        <div className="container intro-grid">
          <div className="intro-art">
            <img
              src={imageUrls.home.cafeInterior}
              alt="A sunny, welcoming café dining room"
              loading="lazy"
            />
            <span className="intro-tag">stay a<br />little longer</span>
          </div>
          <div className="intro-copy">
            <SectionHeading eyebrow="A place to exhale" title={<>Not just a café.<br /><em>Your little pause.</em></>} />
            <p>We believe the best days have room for one more coffee and one more story. So we made a place for both: thoughtful plates, familiar flavours, and a chair that’s always yours.</p>
            <Link className="text-link" to="/#our-menu">Find your favourite <span aria-hidden="true">↗</span></Link>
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
            <Link className="text-link" to="/menu/desi">Explore the Desi menu <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="category-grid">
            {foodCategories.map((item) => <CategoryCard key={item.category} {...item} />)}
          </div>
        </div>
      </section>

      <section className="experience-section">
        <div className="container experience-grid">
          <div className="experience-photo">
            <img src={imageUrls.home.cafeCounter} alt="Warm light falling across the café counter" loading="lazy" />
          </div>
          <div className="experience-copy">
            <span className="eyebrow">Take your time</span>
            <h2 className="section-title">Come for a cup.<br /><em>Make a day of it.</em></h2>
            <p>Pull up a chair by the window, bring your favourite people, or just bring yourself. There’s always something good on the table and nowhere else you need to be.</p>
            <Link className="button button-light" to="/#our-menu">See what’s on <span className="arrow" aria-hidden="true">↗</span></Link>
            <div className="experience-signoff">With love, from our little café</div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

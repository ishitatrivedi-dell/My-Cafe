import { Link } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard.jsx'
import FeaturedCard from '../components/FeaturedCard.jsx'
import Hero from '../components/Hero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const foodCategories = [
  {
    category: 'Desi',
    label: 'Comfort with a little masala',
    description: 'From slow-simmered favourites to crisp, golden bites — familiar flavours, made for sharing.',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1100&q=85',
    to: '/menu/desi',
  },
  {
    category: 'Multicuisine',
    label: 'A little taste of elsewhere',
    description: 'A curious little collection of Italian, Mexican, American, Chinese, and English comforts.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85',
    to: '/menu/multicuisine',
  },
]

const highlights = [
  {
    name: 'The Sunday Stack',
    description: 'Fluffy pancakes, berries, and a very good drizzle.',
    tag: 'A slow morning',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Little Olive Toast',
    description: 'Sourdough, ripe tomatoes, and herby green things.',
    tag: 'House favourite',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Rose & Cardamom',
    description: 'A fragrant, creamy cup with a hint of the unexpected.',
    tag: 'Something sweet',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'The Daily Pour',
    description: 'Carefully brewed, best enjoyed without a hurry.',
    tag: 'Made with care',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=700&q=80',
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
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=85"
              alt="A sunny, welcoming café dining room"
              loading="lazy"
            />
            <span className="intro-tag">stay a<br />little longer</span>
          </div>
          <div className="intro-copy">
            <SectionHeading eyebrow="A place to exhale" title={<>Not just a café.<br /><em>Your little pause.</em></>} />
            <p>We believe the best days have room for one more coffee and one more story. So we made a place for both: thoughtful plates, familiar flavours, and a chair that’s always yours.</p>
            <Link className="text-link" to="/menu">Find your favourite <span aria-hidden="true">↗</span></Link>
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
            <Link className="text-link" to="/menu">See the whole menu <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="category-grid">
            {foodCategories.map((item) => <CategoryCard key={item.category} {...item} />)}
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <div className="section-topline">
            <SectionHeading eyebrow="A few things we love" title={<>Little <em>favourites.</em></>} />
            <p className="section-intro">Just a taste of the things waiting for you. The real menu has room for many more.</p>
          </div>
          <div className="featured-grid">
            {highlights.map((item) => <FeaturedCard key={item.name} {...item} />)}
          </div>
        </div>
      </section>

      <section className="experience-section">
        <div className="container experience-grid">
          <div className="experience-photo">
            <img src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=85" alt="Warm light falling across the café counter" loading="lazy" />
          </div>
          <div className="experience-copy">
            <span className="eyebrow">Take your time</span>
            <h2 className="section-title">Come for a cup.<br /><em>Make a day of it.</em></h2>
            <p>Pull up a chair by the window, bring your favourite people, or just bring yourself. There’s always something good on the table and nowhere else you need to be.</p>
            <Link className="button button-light" to="/menu">See what’s on <span className="arrow" aria-hidden="true">↗</span></Link>
            <div className="experience-signoff">With love, from our little café</div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

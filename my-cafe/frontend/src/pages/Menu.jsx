import CategoryCard from '../components/CategoryCard.jsx'

function Menu() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">Something for every craving</span>
          <h1>Pull up a chair.<br />Find your <em>favourite.</em></h1>
          <p>Comforting classics, curious flavours, and a few lovely surprises. Take a little look around.</p>
        </div>
      </section>
      <section className="menu-landing">
        <div className="container">
          <div className="category-grid">
            <CategoryCard
              category="Desi"
              label="A little taste of home"
              description="Regional favourites, bright spices, and the kind of comfort that brings everyone to the table."
              image="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1100&q=85"
              to="/menu/desi"
            />
            <CategoryCard
              category="Multicuisine"
              label="A table without borders"
              description="A thoughtful mix of beloved dishes from around the world, all with our own little touch."
              image="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1100&q=85"
              to="/menu/multicuisine"
            />
          </div>
        </div>
      </section>
    </>
  )
}

export default Menu

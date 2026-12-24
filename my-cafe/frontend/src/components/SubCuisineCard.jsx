import { Link } from 'react-router-dom'

function SubCuisineCard({ subCuisine, image, description, number, tone = 'pink' }) {
  return (
    <Link
      className={`cuisine-card sub-cuisine-card ${tone}`}
      to={`/menu/${subCuisine.cuisine.slug}/${subCuisine.slug}`}
    >
      <div className="cuisine-image">
        <img src={image} alt={`${subCuisine.name} inspired food`} loading="lazy" />
        <span className="cuisine-number">{number}</span>
      </div>
      <div className="cuisine-info">
        <h2>{subCuisine.name}</h2>
        <p>{description}</p>
        <span className="text-link">Choose a meal <span aria-hidden="true">↗</span></span>
      </div>
    </Link>
  )
}

export default SubCuisineCard

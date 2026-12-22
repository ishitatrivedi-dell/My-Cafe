import { Link } from 'react-router-dom'

function CategoryCard({ category, image, label, description, to, className = '' }) {
  return (
    <Link className={`category-card ${className}`} to={to}>
      <img src={image} alt="" loading="lazy" />
      <div className="category-card-content">
        <span className="card-label">{label}</span>
        <h3>{category}</h3>
        <p>{description}</p>
        <span className="category-explore">Explore {category} <span aria-hidden="true">↗</span></span>
      </div>
    </Link>
  )
}

export default CategoryCard

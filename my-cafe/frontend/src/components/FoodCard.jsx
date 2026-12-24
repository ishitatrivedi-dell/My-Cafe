import { Link } from 'react-router-dom'

function FoodCard({ item, fallbackImage }) {
  return (
    <Link className="food-card" to={`/menu/items/${encodeURIComponent(item.id)}`}>
      <div className="food-card-photo">
        <img src={item.image ?? fallbackImage} alt={item.name} loading="lazy" />
      </div>
      <div className="food-card-content">
        <div className="food-card-heading">
          <h3>{item.name}</h3>
          <span className="food-card-price">₹{item.price}</span>
        </div>
        <p>{item.description}</p>
        <span className="food-card-periods">
          {item.mealPeriods.map((mealPeriod) => mealPeriod.name).join(' · ')}
        </span>
        <span className="text-link">View dish <span aria-hidden="true">↗</span></span>
      </div>
    </Link>
  )
}

export default FoodCard

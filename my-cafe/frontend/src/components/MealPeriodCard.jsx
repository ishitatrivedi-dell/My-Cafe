import { Link } from 'react-router-dom'

function MealPeriodCard({ mealPeriod, to, active = false }) {
  return (
    <Link
      className={`meal-period-card${active ? ' is-active' : ''}`}
      to={to}
      aria-current={active ? 'page' : undefined}
    >
      <span className="meal-period-eyebrow">Take your pick</span>
      <strong>{mealPeriod.name}</strong>
      <span className="meal-period-action">See dishes <span aria-hidden="true">↗</span></span>
    </Link>
  )
}

export default MealPeriodCard

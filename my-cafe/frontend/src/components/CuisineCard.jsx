import { Link } from 'react-router-dom'

function CuisineCard({ cuisine, image, description, number, tone = 'pink', to }) {
  return (
    <article className={`cuisine-card ${tone}`}>
      <div className="cuisine-image">
        <img src={image} alt={`${cuisine} inspired food`} loading="lazy" />
        <span className="cuisine-number">{number}</span>
      </div>
      <div className="cuisine-info">
        <h2>{cuisine}</h2>
        <p>{description}</p>
        {to
          ? <Link className="text-link" to={to}>See what’s cooking <span aria-hidden="true">↗</span></Link>
          : <span className="text-link cuisine-coming-soon">Coming soon</span>}
      </div>
    </article>
  )
}

export default CuisineCard

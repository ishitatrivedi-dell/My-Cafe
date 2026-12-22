function FeaturedCard({ name, description, image, tag }) {
  return (
    <article className="featured-card">
      <div className="featured-photo">
        <img src={image} alt={name} loading="lazy" />
        <span className="featured-ribbon">{tag}</span>
      </div>
      <div className="featured-info">
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}

export default FeaturedCard

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ApiStatus from '../components/ApiStatus.jsx'
import { getMenuApiErrorMessage, getMenuItem } from '../api-routes/menu.api.js'
import imageUrls from '../data/imageUrls.js'

const itemFallbackImages = {
  'north-indian': imageUrls.desiMenu.northIndian,
  'south-indian': imageUrls.desiMenu.southIndian,
  italian: imageUrls.multicuisineMenu.italian,
  mexican: imageUrls.multicuisineMenu.mexican,
  american: imageUrls.multicuisineMenu.american,
  chinese: imageUrls.multicuisineMenu.chinese,
}

function MenuItemDetail() {
  const { itemId } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')

    getMenuItem(itemId, { signal: controller.signal })
      .then(setItem)
      .catch((requestError) => {
        if (!controller.signal.aborted) setError(getMenuApiErrorMessage(requestError))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [itemId, retry])

  const fallbackImage = itemFallbackImages[item?.subCuisine.slug] ?? imageUrls.home.multicuisineCategory

  return (
    <section className="cuisine-section">
      <div className="container">
        <ApiStatus loading={loading} error={error} onRetry={() => setRetry((value) => value + 1)} />
        {!loading && !error && item && (
          <article className="menu-item-detail">
            <div className="menu-item-detail-photo">
              <img src={item.image ?? fallbackImage} alt={item.name} />
            </div>
            <div className="menu-item-detail-content">
              <span className="eyebrow">{item.subCuisine.cuisine.name} · {item.subCuisine.name}</span>
              <h1>{item.name}</h1>
              <p>{item.description}</p>
              <strong className="menu-item-detail-price">₹{item.price}</strong>
              <div className="menu-item-period-list">
                <span>Available for</span>
                {item.mealPeriods.map((mealPeriod) => <span key={mealPeriod.id}>{mealPeriod.name}</span>)}
              </div>
              <Link
                className="text-link"
                to={`/menu/${item.subCuisine.cuisine.slug}/${item.subCuisine.slug}`}
              >
                Back to {item.subCuisine.name} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        )}
      </div>
    </section>
  )
}

export default MenuItemDetail

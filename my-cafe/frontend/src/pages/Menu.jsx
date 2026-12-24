import { useEffect, useState } from 'react'
import ApiStatus from '../components/ApiStatus.jsx'
import CategoryCard from '../components/CategoryCard.jsx'
import { getCuisines, getMenuApiErrorMessage } from '../api-routes/menu.api.js'
import menuCategories from '../data/menuCategories.js'
import imageUrls from '../data/imageUrls.js'

function Menu() {
  const [cuisines, setCuisines] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')

    getCuisines({ signal: controller.signal })
      .then(setCuisines)
      .catch((requestError) => {
        if (!controller.signal.aborted) setError(getMenuApiErrorMessage(requestError))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [retry])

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
          <ApiStatus loading={loading} error={error} onRetry={() => setRetry((value) => value + 1)} />
          {!loading && !error && (
            cuisines.length
              ? (
                <div className="category-grid">
                  {cuisines.map((cuisine) => {
                    const presentation = menuCategories[cuisine.slug] ?? {
                      category: cuisine.name,
                      label: 'A little taste of elsewhere',
                      description: 'A thoughtful collection of dishes, made with care.',
                      image: imageUrls.home.multicuisineCategory,
                    }

                    return (
                      <CategoryCard
                        key={cuisine.id}
                        {...presentation}
                        to={`/menu/${cuisine.slug}`}
                      />
                    )
                  })}
                </div>
              )
              : <p className="api-empty">The menu is being prepared. Please check back soon.</p>
          )}
        </div>
      </section>
    </>
  )
}

export default Menu

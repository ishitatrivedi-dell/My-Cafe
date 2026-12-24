import { useEffect, useState } from 'react'
import ApiStatus from '../components/ApiStatus.jsx'
import SubCuisineCard from '../components/SubCuisineCard.jsx'
import { getCuisine, getMenuApiErrorMessage } from '../api-routes/menu.api.js'
import imageUrls from '../data/imageUrls.js'

const subCuisinePresentations = {
  'north-indian': {
    description: 'Slow-cooked comforts, fragrant rice, warm breads, and a little extra ghee.',
    image: imageUrls.desiMenu.northIndian,
    tone: 'pink',
  },
  'south-indian': {
    description: 'Crisp dosas, comforting bowls, and coconut-bright flavours worth slowing down for.',
    image: imageUrls.desiMenu.southIndian,
    tone: 'yellow',
  },
}

function DesiMenu() {
  const [cuisine, setCuisine] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')

    getCuisine('desi', { signal: controller.signal })
      .then(setCuisine)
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
          <span className="eyebrow">The comfort-food chapter</span>
          <h1>Desi, with<br /><em>all our heart.</em></h1>
          <p>A little warmth, plenty of flavour, and the sort of food that makes the table feel like home.</p>
        </div>
      </section>
      <section className="desi-banner">
        <div className="container desi-banner-inner">
          <div>
            <span className="eyebrow">From north to south</span>
            <h2>Rooted in home. Made for sharing.</h2>
          </div>
          <p>Find your favourites across two much-loved traditions, brought together with care and a generous helping of nostalgia.</p>
        </div>
      </section>
      <section className="cuisine-section">
        <div className="container">
          <ApiStatus loading={loading} error={error} onRetry={() => setRetry((value) => value + 1)} />
          {!loading && !error && (
            cuisine?.subCuisines.length
              ? (
                <div className="sub-cuisine-grid">
                  {cuisine.subCuisines.map((subCuisine, index) => {
                    const presentation = subCuisinePresentations[subCuisine.slug] ?? {
                      description: 'Explore a regional collection of comforting dishes.',
                      image: imageUrls.home.multicuisineCategory,
                      tone: 'blue',
                    }

                    return (
                      <SubCuisineCard
                        key={subCuisine.id}
                        subCuisine={subCuisine}
                        cuisineSlug={cuisine.slug}
                        number={String(index + 1).padStart(2, '0')}
                        {...presentation}
                      />
                    )
                  })}
                </div>
              )
              : <p className="api-empty">No regional menus are available yet.</p>
          )}
        </div>
      </section>
    </>
  )
}

export default DesiMenu

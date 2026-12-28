import { useEffect, useState } from 'react'
import ApiStatus from '../components/ApiStatus.jsx'
import CuisineCard from '../components/CuisineCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { getCuisine, getMenuApiErrorMessage } from '../api-routes/menu.api.js'
import imageUrls from '../data/imageUrls.js'

const cuisines = [
  {
    cuisine: 'Italian',
    slug: 'italian',
    description: 'Pasta, pizza, and a little romance on every plate.',
    image: imageUrls.multicuisineMenu.italian,
    number: '01',
    tone: 'pink',
  },
  {
    cuisine: 'Mexican',
    slug: 'mexican',
    description: 'Bright, lively bites with a squeeze of lime.',
    image: imageUrls.multicuisineMenu.mexican,
    number: '02',
    tone: 'yellow',
  },
  {
    cuisine: 'American',
    slug: 'american',
    description: 'Big-hearted classics, from burgers to brunch.',
    image: imageUrls.multicuisineMenu.american,
    number: '03',
    tone: 'blue',
  },
  {
    cuisine: 'Chinese',
    slug: 'chinese',
    description: 'Wok-tossed, shared generously, gone in a flash.',
    image: imageUrls.multicuisineMenu.chinese,
    number: '04',
    tone: 'rose',
  },
]

function MulticuisineMenu() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')

    getCuisine('multicuisine', { signal: controller.signal })
      .then((result) => {
        if (!result) setError('The Multicuisine menu could not be found.')
      })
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
          <span className="eyebrow">Around the world, one table</span>
          <h1>Good food<br /><em>travels well.</em></h1>
          <p>Little trips for your tastebuds, from the familiar to the wonderfully new. No passport required.</p>
        </div>
      </section>
      <section className="cuisine-section">
        <div className="container">
          <div className="multicuisine-intro">
            <SectionHeading eyebrow="Take your pick" title={<>Four places.<br /><em>One happy table.</em></>} />
            <p className="section-intro">Each corner of the world has a story to tell. Start wherever you like — we’ll save you a seat.</p>
          </div>
          <ApiStatus loading={loading} error={error} onRetry={() => setRetry((value) => value + 1)} />
          {!loading && (
            <div className="cuisine-grid">
              {cuisines.map((item) => (
                <CuisineCard
                  key={item.cuisine}
                  {...item}
                  to={`/menu/multicuisine/${item.slug}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default MulticuisineMenu

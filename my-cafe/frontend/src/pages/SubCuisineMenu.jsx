import { useEffect, useState } from 'react'
import { useLocation, useParams, useSearchParams } from 'react-router-dom'
import ApiStatus from '../components/ApiStatus.jsx'
import FoodCard from '../components/FoodCard.jsx'
import MealPeriodCard from '../components/MealPeriodCard.jsx'
import { getMenuApiErrorMessage, getSubCuisine, getSubCuisineItems } from '../api-routes/menu.api.js'
import imageUrls from '../data/imageUrls.js'

function SubCuisineMenu() {
  const { cuisineSlug, subCuisineSlug } = useParams()
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const selectedMealPeriod = searchParams.get('mealPeriod')
  const [subCuisine, setSubCuisine] = useState(null)
  const [subCuisineLoading, setSubCuisineLoading] = useState(true)
  const [subCuisineError, setSubCuisineError] = useState('')
  const [items, setItems] = useState([])
  const [itemsLoading, setItemsLoading] = useState(false)
  const [itemsError, setItemsError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setSubCuisineLoading(true)
    setSubCuisineError('')
    setSubCuisine(null)

    getSubCuisine(subCuisineSlug, { signal: controller.signal })
      .then((result) => {
        if (result.cuisine.slug !== cuisineSlug) {
          setSubCuisineError('This regional menu does not belong to the selected cuisine.')
          return
        }
        setSubCuisine(result)
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) setSubCuisineError(getMenuApiErrorMessage(requestError))
      })
      .finally(() => {
        if (!controller.signal.aborted) setSubCuisineLoading(false)
      })

    return () => controller.abort()
  }, [cuisineSlug, subCuisineSlug, retry])

  useEffect(() => {
    if (!selectedMealPeriod) {
      setItems([])
      setItemsError('')
      setItemsLoading(false)
      return undefined
    }

    const controller = new AbortController()
    setItemsLoading(true)
    setItemsError('')

    getSubCuisineItems(subCuisineSlug, selectedMealPeriod, { signal: controller.signal })
      .then(setItems)
      .catch((requestError) => {
        if (!controller.signal.aborted) setItemsError(getMenuApiErrorMessage(requestError))
      })
      .finally(() => {
        if (!controller.signal.aborted) setItemsLoading(false)
      })

    return () => controller.abort()
  }, [subCuisineSlug, selectedMealPeriod, retry])

  const fallbackImage = subCuisineSlug === 'north-indian'
    ? imageUrls.desiMenu.northIndian
    : imageUrls.desiMenu.southIndian

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">Choose a time to gather</span>
          <h1>{subCuisine?.name ?? 'A regional favourite'}<br /><em>made for sharing.</em></h1>
          <p>Breakfast, lunch, or dinner — find something lovely for the table.</p>
        </div>
      </section>
      <section className="cuisine-section">
        <div className="container">
          <ApiStatus
            loading={subCuisineLoading}
            error={subCuisineError}
            onRetry={() => setRetry((value) => value + 1)}
          />
          {!subCuisineLoading && !subCuisineError && subCuisine && (
            <>
              {subCuisine.mealPeriods.length
                ? (
                  <div className="meal-period-grid">
                    {subCuisine.mealPeriods.map((mealPeriod) => (
                      <MealPeriodCard
                        key={mealPeriod.id}
                        mealPeriod={mealPeriod}
                        active={mealPeriod.slug === selectedMealPeriod}
                        to={`${location.pathname}?mealPeriod=${encodeURIComponent(mealPeriod.slug)}`}
                      />
                    ))}
                  </div>
                )
                : <p className="api-empty">No meal periods are available for this menu yet.</p>}

              {selectedMealPeriod && (
                <>
                  <h2 className="menu-items-heading">
                    {subCuisine.name} for {selectedMealPeriod.replaceAll('-', ' ')}
                  </h2>
                  {!itemsLoading && !itemsError && items.length > 0 && (
                    <p className="menu-items-count">
                      {items.length} {items.length === 1 ? 'dish' : 'dishes'} available
                    </p>
                  )}
                  <ApiStatus
                    loading={itemsLoading}
                    error={itemsError}
                    onRetry={() => setRetry((value) => value + 1)}
                  />
                  {!itemsLoading && !itemsError && (
                    items.length
                      ? (
                        <div className="food-grid">
                          {items.map((item) => (
                            <FoodCard key={item.id} item={item} fallbackImage={fallbackImage} />
                          ))}
                        </div>
                      )
                      : <p className="api-empty">No dishes are available for this meal period yet.</p>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}

export default SubCuisineMenu

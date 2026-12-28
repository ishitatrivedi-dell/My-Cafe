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

    if (!['north-indian', 'south-indian', 'italian', 'mexican', 'american', 'chinese'].includes(subCuisineSlug)) {
      setSubCuisineLoading(false)
      setSubCuisineError('This regional menu is not available for now.')
      setSubCuisine(null)
      return undefined
    }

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
    if (!['north-indian', 'south-indian', 'italian', 'mexican', 'american', 'chinese'].includes(subCuisineSlug)) {
      setItems([])
      setItemsError('')
      setItemsLoading(false)
      return undefined
    }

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


  const groupedItems = items.reduce((groups, item) => {
    const categoryName = item.category?.name
      || item.description?.split(' — ')[0]
      || 'Other Items'

    if (!groups[categoryName]) {
      groups[categoryName] = []
    }

    groups[categoryName].push(item)

    return groups
  }, {})
  const fallbackImage = subCuisineSlug === 'north-indian'
    ? imageUrls.desiMenu.northIndian
    : subCuisineSlug === 'south-indian'
      ? imageUrls.desiMenu.southIndian
      : imageUrls.multicuisineMenu[subCuisineSlug]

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
                        subCuisineSlug === 'south-indian'
                          ? (
                            <div className="menu-category-list">
                              {Object.entries(groupedItems).map(([categoryName, categoryItems]) => (
                                <section className="menu-category" key={categoryName}>
                                  <h3 className="menu-category-title">{categoryName}</h3>
                                  <div className="food-grid south-menu-grid">
                                    {categoryItems.map((item) => (
                                      <article className="south-menu-item" key={item.id}>
                                        <img
                                          className="south-menu-item-photo"
                                          src={item.image ?? fallbackImage}
                                          alt={item.name}
                                          loading="lazy"
                                        />
                                        <div className="south-menu-item-details">
                                          <div className="south-menu-item-heading">
                                            <h4>{item.name}</h4>
                                            <span className="veg-indicator" aria-label="Vegetarian">Vegetarian</span>
                                          </div>
                                          {item.description && <p>{item.description}</p>}
                                        </div>
                                        <span className="south-menu-price">
                                          {Number(item.price) === 0 ? 'Price TBC' : `₹${Number(item.price).toFixed(0)}`}
                                        </span>
                                      </article>
                                    ))}
                                  </div>
                                </section>
                              ))}
                            </div>
                          )
                          : (
                            <div className="food-grid">
                              {items.map((item) => (
                                <FoodCard
                                  key={item.id}
                                  item={item}
                                  fallbackImage={fallbackImage}
                                  vegetarian={cuisineSlug === 'multicuisine'}
                                />
                              ))}
                            </div>
                          )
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

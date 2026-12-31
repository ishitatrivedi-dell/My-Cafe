import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ApiStatus from '../components/ApiStatus.jsx'
import { getMenuApiErrorMessage, getSubCuisineItems } from '../api-routes/menu.api.js'
import { useCart } from '../context/useCart.js'
import imageUrls from '../data/imageUrls.js'

const categoryDetails = {
  pizza: { name: 'Pizza', description: 'Golden crusts, slow tomato sauce, garden vegetables, and vegetarian cheeses.' },
  'italian-breads': { name: 'Italian Breads', description: 'Warm breads, crisp bruschetta, focaccia, and garlic favourites.' },
  pasta: { name: 'Pasta', description: 'Silky vegetarian pasta with tomato, cream, pesto, and herb sauces.' },
  'baked-dishes': { name: 'Baked Dishes', description: 'Comforting oven-baked lasagna, ziti, cannelloni, and stuffed pasta.' },
  'risotto-rice': { name: 'Risotto & Rice', description: 'Creamy risotto and fragrant Italian rice for a relaxed table.' },
  gnocchi: { name: 'Gnocchi', description: 'Soft potato gnocchi paired with tomato, cream, pesto, and herbs.' },
  starters: { name: 'Starters', description: 'Fresh antipasti, crisp bites, salads, and little table-openers.' },
  desserts: { name: 'Desserts', description: 'Eggless Italian sweets, chilled desserts, gelato, and affogato.' },
}

function ItalianCategoryMenu() {
  const { categorySlug } = useParams()
  const { addItem } = useCart()
  const category = categoryDetails[categorySlug]
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    if (!category) return undefined
    getSubCuisineItems('italian', undefined, { signal: controller.signal, params: { category: categorySlug } })
      .then(setItems)
      .catch((requestError) => {
        if (!controller.signal.aborted) setError(getMenuApiErrorMessage(requestError))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [category, categorySlug, retry])

  if (!category) return <div className="min-h-[60vh] px-6 py-24 text-center text-[#70283e]">This Italian category could not be found.</div>

  return (
    <main className="min-h-screen bg-[#FFF4DF] text-[#543B2D]">
      <section className="relative overflow-hidden bg-[#244C3A] px-6 py-20 text-[#FFF4DF] sm:px-10 lg:px-[8vw] lg:py-28">
        <img className="absolute inset-0 h-full w-full object-cover opacity-25" src={imageUrls.multicuisineMenu.italian} alt="" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#244C3A] via-[#244C3A]/90 to-[#D94A32]/35" />
        <div className="relative mx-auto max-w-[1380px]">
          <nav aria-label="Breadcrumb" className="mb-8 text-[10px] font-bold uppercase tracking-[.12em] text-[#FFF4DF]/75">
            <Link to="/" className="hover:text-[#ffe365]">Home</Link> <span>→</span>
            <Link to="/menu/multicuisine" className="hover:text-[#ffe365]">Multicuisine</Link> <span>→</span>
            <Link to="/menu/italian" className="hover:text-[#ffe365]">Italian</Link> <span>→</span>
            <span>{category.name}</span>
          </nav>
          <span className="text-[11px] font-bold uppercase tracking-[.18em] text-[#ffe365]">Italian · {category.name}</span>
          <h1 className="mt-4 max-w-[900px] font-[var(--serif)] text-[clamp(52px,8vw,104px)] font-normal leading-[.9]">{category.name}</h1>
          <p className="mt-6 max-w-[620px] text-[14px] leading-7 text-[#FFF4DF]/80">{category.description}</p>
          <Link className="mt-8 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.12em] text-[#ffe365]" to="/menu/italian">← Back to Italian flavours</Link>
        </div>
      </section>
      <section className="px-6 py-20 sm:px-10 lg:px-[7vw] lg:py-28">
        <div className="mx-auto max-w-[1380px]">
          <ApiStatus
            loading={loading}
            error={error}
            onRetry={() => {
              setLoading(true)
              setError('')
              setRetry((value) => value + 1)
            }}
          />
          {!loading && !error && (
            items.length ? (
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item, index) => (
                  <article key={item.id} className="overflow-hidden rounded-[22px] bg-[#FFFDF8] shadow-[0_12px_34px_rgba(84,59,45,.12)]">
                    <div className="relative h-[230px] overflow-hidden bg-[#244C3A]">
                      <img className="h-full w-full object-cover transition duration-500 hover:scale-105" src={item.image ?? imageUrls.multicuisineMenu.italian} alt={item.name} loading="lazy" />
                      <span className="absolute left-4 top-4 rounded-full bg-[#FFF4DF] px-3 py-2 text-[10px] font-bold text-[#244C3A]">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="font-[var(--serif)] text-[25px] font-normal leading-tight text-[#244C3A]">{item.name}</h2>
                        <strong className="whitespace-nowrap text-[15px] text-[#D94A32]">{Number(item.price) === 0 ? 'Price TBC' : `₹${Number(item.price).toFixed(0)}`}</strong>
                      </div>
                      <p className="mt-4 min-h-[60px] text-[12px] leading-6 text-[#543B2D]/70">{item.description}</p>
                      <span className="mt-4 inline-block rounded-full border border-[#687A35] px-3 py-1 text-[9px] font-bold uppercase tracking-[.1em] text-[#687A35]">Vegetarian</span>
                      <button
                        type="button"
                        onClick={() => addItem({ id: item.id, name: item.name, cuisine: 'Italian', price: Number(item.price) })}
                        className="mt-5 w-full rounded-full bg-[#D94A32] px-5 py-3 text-[10px] font-bold uppercase tracking-[.12em] text-[#FFF4DF] transition hover:bg-[#244C3A]"
                      >
                        Add to cart
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : <p className="rounded-[18px] bg-[#FFFDF8] p-10 text-center text-[#543B2D]/70">No dishes are available in this category yet.</p>
          )}
        </div>
      </section>
    </main>
  )
}

export default ItalianCategoryMenu

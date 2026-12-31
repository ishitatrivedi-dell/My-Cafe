import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ApiStatus from '../components/ApiStatus.jsx'
import { getMenuApiErrorMessage, getSubCuisineItems } from '../api-routes/menu.api.js'
import { useCart } from '../context/useCart.js'
import mexicanCategories from '../data/mexicanCategories.js'

function MexicanCategoryMenu() {
  const { categorySlug } = useParams()
  const { addItem } = useCart()
  const category = mexicanCategories.find((entry) => entry.slug === categorySlug)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    if (!category) return undefined
    setLoading(true)
    setError('')
    getSubCuisineItems('mexican', undefined, { signal: controller.signal, params: { category: categorySlug } })
      .then(setItems)
      .catch((requestError) => {
        if (!controller.signal.aborted) setError(getMenuApiErrorMessage(requestError))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [category, categorySlug, retry])

  if (!category) return <div className="min-h-[60vh] px-6 py-24 text-center text-[#443329]">This Mexican category could not be found.</div>

  return (
    <main className="min-h-screen bg-[#FFF4DF] text-[#443329]">
      <section className="relative overflow-hidden bg-[#244C3A] px-6 py-20 text-[#FFF4DF] sm:px-10 lg:px-[8vw] lg:py-28">
        <img className="absolute inset-0 h-full w-full object-cover opacity-25" src={category.image} alt="" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#244C3A] via-[#244C3A]/90 to-[#D94B35]/35" />
        <div className="relative mx-auto max-w-[1380px]">
          <nav aria-label="Breadcrumb" className="mb-8 text-[10px] font-bold uppercase tracking-[.12em] text-[#FFF4DF]/75">
            <Link to="/" className="hover:text-[#E6B83F]">Home</Link> <span>→</span>
            <Link to="/menu/multicuisine" className="hover:text-[#E6B83F]">Multicuisine</Link> <span>→</span>
            <Link to="/menu/mexican" className="hover:text-[#E6B83F]">Mexican</Link> <span>→</span>
            <span>{category.name}</span>
          </nav>
          <span className="text-[11px] font-bold uppercase tracking-[.18em] text-[#E6B83F]">Mexican · {category.name}</span>
          <h1 className="mt-4 max-w-[900px] font-[var(--serif)] text-[clamp(52px,8vw,104px)] font-normal leading-[.9]">{category.name}</h1>
          <p className="mt-6 max-w-[620px] text-[14px] leading-7 text-[#FFF4DF]/80">{category.description}</p>
          <Link className="mt-8 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.12em] text-[#E6B83F]" to="/menu/mexican">← Back to Mexican flavours</Link>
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
                  <article key={item.id} className="overflow-hidden rounded-[22px] bg-[#FFFDF8] shadow-[0_12px_34px_rgba(68,51,41,.12)]">
                    <div className="relative h-[230px] overflow-hidden bg-[#244C3A]">
                      <img className="h-full w-full object-cover transition duration-500 hover:scale-105" src={item.image ?? category.image} alt={item.name} loading="lazy" />
                      <span className="absolute left-4 top-4 rounded-full bg-[#FFF4DF] px-3 py-2 text-[10px] font-bold text-[#244C3A]">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="font-[var(--serif)] text-[25px] font-normal leading-tight text-[#244C3A]">{item.name}</h2>
                        <strong className="whitespace-nowrap text-[15px] text-[#D94B35]">{Number(item.price) === 0 ? 'Price TBC' : `₹${Number(item.price).toFixed(0)}`}</strong>
                      </div>
                      <p className="mt-4 min-h-[60px] text-[12px] leading-6 text-[#443329]/70">{item.description}</p>
                      <span className="mt-4 inline-block rounded-full border border-[#658B3F] px-3 py-1 text-[9px] font-bold uppercase tracking-[.1em] text-[#658B3F]">Vegetarian</span>
                      <button
                        type="button"
                        onClick={() => addItem({ id: item.id, name: item.name, cuisine: 'Mexican', price: Number(item.price) })}
                        className="mt-5 w-full rounded-full bg-[#D94B35] px-5 py-3 text-[10px] font-bold uppercase tracking-[.12em] text-[#FFF4DF] transition hover:bg-[#244C3A]"
                      >
                        Add to cart
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : <p className="rounded-[18px] bg-[#FFFDF8] p-10 text-center text-[#443329]/70">No dishes are available in this category yet.</p>
          )}
        </div>
      </section>
    </main>
  )
}

export default MexicanCategoryMenu

import { Link } from 'react-router-dom'
import imageUrls from '../data/imageUrls.js'

const categories = [
  { name: 'Pizza', slug: 'pizza', description: 'Wood-fired spirit, crisp bases, tomato, herbs, and generous vegetarian toppings.', tone: 'bg-[#D94A32]' },
  { name: 'Italian Breads', slug: 'italian-breads', description: 'Garlic breads, focaccia, bruschetta, and warm bakery favourites.', tone: 'bg-[#C56A43]' },
  { name: 'Pasta', slug: 'pasta', description: 'Silky, saucy, and comforting pasta made for slow Italian lunches.', tone: 'bg-[#687A35]' },
  { name: 'Baked Dishes', slug: 'baked-dishes', description: 'Golden lasagna, cannelloni, ziti, and cosy oven-baked favourites.', tone: 'bg-[#244C3A]' },
  { name: 'Risotto & Rice', slug: 'risotto-rice', description: 'Creamy risotto and fragrant Italian herb rice with seasonal vegetables.', tone: 'bg-[#C56A43]' },
  { name: 'Gnocchi', slug: 'gnocchi', description: 'Soft potato gnocchi with tomato, cream, pesto, and herb sauces.', tone: 'bg-[#687A35]' },
  { name: 'Starters', slug: 'starters', description: 'Bright antipasti, crisp croquettes, salads, and little table-openers.', tone: 'bg-[#D94A32]' },
  { name: 'Desserts', slug: 'desserts', description: 'Eggless tiramisu, panna cotta, cheesecake, cannoli, gelato, and affogato.', tone: 'bg-[#543B2D]' },
]

function ItalianLanding() {
  return (
    <main className="overflow-hidden bg-[#FFF4DF] text-[#543B2D]">
      <section className="relative grid min-h-[720px] grid-cols-1 overflow-hidden lg:grid-cols-[1.05fr_.95fr]">
        <div className="relative z-10 flex flex-col justify-center px-6 py-20 sm:px-10 lg:px-[8vw]">
          <span className="mb-5 text-[11px] font-bold uppercase tracking-[.22em] text-[#687A35]">Mivora Café · Italian kitchen</span>
          <h1 className="max-w-[760px] font-[var(--serif)] text-[clamp(54px,8vw,112px)] font-normal leading-[.88] tracking-[-.045em] text-[#244C3A]">
            A Taste of <em className="font-normal text-[#D94A32]">Italy</em> at Mivora
          </h1>
          <p className="mt-7 max-w-[590px] text-[15px] leading-7 text-[#543B2D]/80">
            A warm Italian table of handmade pasta, crisp pizza, slow sauces, garden herbs, and eggless desserts — made vegetarian for Mivora Café.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a className="inline-flex items-center gap-3 rounded-full bg-[#D94A32] px-7 py-4 text-[11px] font-bold uppercase tracking-[.14em] text-[#FFF4DF] transition hover:-translate-y-1 hover:bg-[#244C3A]" href="#explore-italian">
              Explore menu <span aria-hidden="true">↓</span>
            </a>
            <Link className="inline-flex items-center rounded-full border border-[#244C3A] px-7 py-4 text-[11px] font-bold uppercase tracking-[.14em] text-[#244C3A] transition hover:bg-[#244C3A] hover:text-[#FFF4DF]" to="/menu/multicuisine">
              Multicuisine
            </Link>
          </div>
        </div>
        <div className="relative min-h-[520px] overflow-hidden bg-[#244C3A] lg:min-h-full">
          <img className="absolute inset-0 h-full w-full object-cover" src={imageUrls.multicuisineMenu.italian} alt="Italian pasta with tomato herbs" fetchPriority="high" />
          <div className="absolute inset-0 bg-[#244C3A]/20" />
          <div className="absolute bottom-8 left-8 rounded-[24px] border border-[#FFF4DF]/40 bg-[#FFF4DF]/90 px-6 py-5 text-[#244C3A] shadow-xl backdrop-blur">
            <span className="block text-[9px] font-bold uppercase tracking-[.16em] text-[#D94A32]">Made with heart</span>
            <strong className="mt-2 block font-[var(--serif)] text-[24px] font-normal">Fresh pasta · Garden herbs · Vegetarian</strong>
          </div>
        </div>
      </section>

      <section className="border-y border-[#543B2D]/15 bg-[#244C3A] py-5 text-center text-[#FFF4DF]">
        <p className="text-[11px] font-bold uppercase tracking-[.18em]">Authentic Italian spirit · Vegetarian kitchen · Made for sharing</p>
      </section>

      <section id="explore-italian" className="px-6 py-24 sm:px-10 lg:px-[7vw] lg:py-32">
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-14 max-w-[760px]">
            <span className="text-[11px] font-bold uppercase tracking-[.18em] text-[#D94A32]">Choose a craving</span>
            <h2 className="mt-4 font-[var(--serif)] text-[clamp(42px,6vw,76px)] font-normal leading-[.95] text-[#244C3A]">Explore Italian <em className="font-normal text-[#D94A32]">Flavours</em></h2>
            <p className="mt-6 max-w-[620px] text-[14px] leading-7 text-[#543B2D]/75">Eight Italian moods, from crisp pizza to eggless desserts. Select a category to open its dedicated menu.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <Link
                key={category.slug}
                to={`/menu/italian/${category.slug}`}
                className="group overflow-hidden rounded-[24px] bg-[#FFFDF8] shadow-[0_12px_34px_rgba(84,59,45,.12)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_42px_rgba(84,59,45,.18)]"
              >
                <div className={`relative h-[230px] overflow-hidden ${category.tone}`}>
                  <img className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105" src={imageUrls.multicuisineMenu.italian} alt="" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#244C3A]/70 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-[#FFF4DF] px-3 py-2 text-[10px] font-bold text-[#244C3A]">{String(index + 1).padStart(2, '0')}</span>
                  <strong className="absolute bottom-5 left-5 font-[var(--serif)] text-[54px] font-normal text-[#FFF4DF]/90">{category.name.slice(0, 2).toUpperCase()}</strong>
                </div>
                <div className="p-6">
                  <h3 className="font-[var(--serif)] text-[27px] font-normal text-[#244C3A]">{category.name}</h3>
                  <p className="mt-3 min-h-[68px] text-[12px] leading-6 text-[#543B2D]/70">{category.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.12em] text-[#D94A32]">Explore {category.name} <span aria-hidden="true">↗</span></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default ItalianLanding

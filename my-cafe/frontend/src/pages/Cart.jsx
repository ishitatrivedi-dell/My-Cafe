import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart.js'

function Cart() {
  const { items, updateQuantity, removeItem, clearCart } = useCart()

  return (
    <section className="min-h-[650px] bg-[#fff8e6] px-0 py-[80px] pb-[110px]">
      <div className="mx-auto w-[min(1160px,calc(100%-64px))] max-[900px]:w-[min(100%-40px,720px)] max-[620px]:w-[calc(100%-36px)]">
        <div className="mb-[45px] max-w-[650px]">
          <span className="inline-flex items-center gap-[10px] text-[11px] font-bold uppercase tracking-[.06em] text-[#70283e]">Your separate cart</span>
          <h1 className="my-[13px] text-[clamp(48px,6vw,76px)] font-normal leading-none text-[#70283e]">
            Your <em className="font-normal text-[#ef6823]">order.</em>
          </h1>
          <p className="text-[#756456]">Review your vegetarian picks before you order.</p>
        </div>
        {items.length ? (
          <>
            <div className="grid gap-[12px]">
              {items.map((item) => (
                <article className="grid grid-cols-[1fr_auto_auto] items-center gap-[25px] rounded-[16px] border-l-[6px] border-l-[#ef6823] bg-[#f7ead0] p-[22px] shadow-[0_8px_22px_rgba(73,49,39,.08)] max-[560px]:grid-cols-1 max-[560px]:gap-[14px]" key={item.id}>
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-[.12em] text-[#168c83]">{item.cuisine}</span>
                    <h2 className="my-[7px] font-[var(--serif)] text-[24px] font-normal text-[#70283e]">{item.name}</h2>
                    <p className="m-0 text-[11px] text-[#756456]">{item.price === 'TBC' ? 'Price to be confirmed' : `₹${item.price}`}</p>
                  </div>
                  <div className="flex items-center gap-[9px]">
                    <button className="h-[32px] w-[32px] border border-[#70283e] bg-transparent text-[#70283e] transition hover:bg-[#70283e] hover:text-[#fffdf8]" type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label={`Decrease ${item.name}`}>−</button>
                    <span className="min-w-[20px] text-center font-bold text-[#70283e]">{item.quantity}</span>
                    <button className="h-[32px] w-[32px] border border-[#70283e] bg-transparent text-[#70283e] transition hover:bg-[#70283e] hover:text-[#fffdf8]" type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label={`Increase ${item.name}`}>+</button>
                  </div>
                  <button className="px-[10px] py-[8px] text-[10px] font-bold text-[#70283e] underline hover:text-[#ef6823]" type="button" onClick={() => removeItem(item.id)}>Remove</button>
                </article>
              ))}
            </div>
            <div className="mt-[30px] flex items-center justify-between gap-[20px] max-[560px]:flex-col max-[560px]:items-start">
              <button className="px-[10px] py-[8px] text-[10px] font-bold text-[#70283e] underline hover:text-[#ef6823]" type="button" onClick={clearCart}>Clear cart</button>
              <Link className="inline-flex w-fit items-center gap-2 border border-[#70283e] bg-[#70283e] px-[18px] py-[12px] text-[10px] font-bold uppercase tracking-[.12em] text-[#fffdf4] no-underline transition hover:bg-transparent hover:text-[#70283e]" to="/menu/multicuisine">Add another cuisine <span aria-hidden="true">↗</span></Link>
            </div>
          </>
        ) : (
          <div className="rounded-[18px] bg-[#f7ead0] p-[55px] shadow-[0_10px_28px_rgba(73,49,39,.10)] max-[560px]:p-[30px]">
            <h2 className="mb-[25px] font-[var(--serif)] text-[34px] font-normal text-[#70283e]">Your cart is ready for something delicious.</h2>
            <Link className="inline-flex w-fit items-center gap-2 border border-[#70283e] bg-[#70283e] px-[18px] py-[12px] text-[10px] font-bold uppercase tracking-[.12em] text-[#fffdf4] no-underline transition hover:bg-transparent hover:text-[#70283e]" to="/menu/multicuisine">Explore cuisines <span aria-hidden="true">↗</span></Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default Cart

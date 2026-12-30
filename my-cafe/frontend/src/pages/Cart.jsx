import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart.js'

function Cart() {
  const { items, updateQuantity, removeItem, clearCart } = useCart()

  return (
    <section className="cart-page">
      <div className="container">
        <div className="cart-heading">
          <span className="eyebrow">Your separate cart</span>
          <h1>Your <em>order.</em></h1>
          <p>Review your vegetarian picks before you order.</p>
        </div>
        {items.length ? (
          <>
            <div className="cart-list">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <div>
                    <span className="cart-cuisine">{item.cuisine}</span>
                    <h2>{item.name}</h2>
                    <p>{item.price === 'TBC' ? 'Price to be confirmed' : `₹${item.price}`}</p>
                  </div>
                  <div className="cart-controls">
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label={`Decrease ${item.name}`}>−</button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label={`Increase ${item.name}`}>+</button>
                  </div>
                  <button className="cart-remove" type="button" onClick={() => removeItem(item.id)}>Remove</button>
                </article>
              ))}
            </div>
            <div className="cart-actions">
              <button type="button" onClick={clearCart}>Clear cart</button>
              <Link className="mexican-button mexican-button-dark" to="/menu/multicuisine">Add another cuisine <span aria-hidden="true">↗</span></Link>
            </div>
          </>
        ) : (
          <div className="cart-empty">
            <h2>Your cart is ready for something delicious.</h2>
            <Link className="mexican-button mexican-button-dark" to="/menu/multicuisine">Explore cuisines <span aria-hidden="true">↗</span></Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default Cart

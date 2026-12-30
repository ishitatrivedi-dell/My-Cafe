import { createContext, useEffect, useMemo, useState } from 'react'

export const CartContext = createContext(null)

const CART_KEY = 'mivora_cart'

function readCart() {
  try {
    return JSON.parse(window.localStorage.getItem(CART_KEY)) ?? []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart)

  useEffect(() => {
    window.localStorage.setItem(CART_KEY, JSON.stringify(items))
  }, [items])

  function addItem(item) {
    setItems((current) => {
      const existing = current.find((entry) => entry.id === item.id)
      if (existing) {
        return current.map((entry) => entry.id === item.id
          ? { ...entry, quantity: entry.quantity + 1 }
          : entry)
      }
      return [...current, { ...item, quantity: 1 }]
    })
  }

  function updateQuantity(id, quantity) {
    setItems((current) => quantity < 1
      ? current.filter((item) => item.id !== id)
      : current.map((item) => item.id === id ? { ...item, quantity } : item))
  }

  function removeItem(id) {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  function clearCart() {
    setItems([])
  }

  const value = useMemo(() => ({
    items,
    itemCount: items.reduce((total, item) => total + item.quantity, 0),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  }), [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

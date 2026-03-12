import { createContext, useContext, useMemo, useReducer } from 'react'

function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { item, qty = 1 } = action
      const existing = state.items[item.id]
      const nextQty = (existing?.qty ?? 0) + qty
      return {
        ...state,
        items: {
          ...state.items,
          [item.id]: { item, qty: nextQty },
        },
      }
    }
    case 'setQty': {
      const { id, qty } = action
      if (qty <= 0) {
        const { [id]: _removed, ...rest } = state.items
        return { ...state, items: rest }
      }
      const existing = state.items[id]
      if (!existing) return state
      return {
        ...state,
        items: { ...state.items, [id]: { ...existing, qty } },
      }
    }
    case 'remove': {
      const { id } = action
      const { [id]: _removed, ...rest } = state.items
      return { ...state, items: rest }
    }
    case 'clear':
      return { ...state, items: {} }
    default:
      return state
  }
}

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: {} })

  const api = useMemo(() => {
    const lines = Object.values(state.items)
    const count = lines.reduce((sum, l) => sum + l.qty, 0)
    const subtotal = lines.reduce((sum, l) => sum + l.qty * (l.item.price ?? 0), 0)
    return {
      itemsById: state.items,
      lines,
      count,
      subtotal,
      add: (item, qty = 1) => dispatch({ type: 'add', item, qty }),
      setQty: (id, qty) => dispatch({ type: 'setQty', id, qty }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [state.items])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}


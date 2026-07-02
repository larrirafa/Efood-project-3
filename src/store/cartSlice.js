import { createSlice } from '@reduxjs/toolkit'

// items: { id, nome, preco, foto, restauranteId, quantidade }[]
const initialState = {
  items: []
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { produto, restauranteId } = action.payload

      const existente = state.items.find(
        (item) => item.id === produto.id && item.restauranteId === restauranteId
      )

      if (existente) {
        existente.quantidade += 1
        return
      }

      state.items.push({
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        foto: produto.foto,
        restauranteId,
        quantidade: 1
      })
    },
    removeItem: (state, action) => {
      const { id, restauranteId } = action.payload
      state.items = state.items.filter(
        (item) => !(item.id === id && item.restauranteId === restauranteId)
      )
    },
    changeQuantidade: (state, action) => {
      const { id, restauranteId, delta } = action.payload
      state.items = state.items
        .map((item) =>
          item.id === id && item.restauranteId === restauranteId
            ? { ...item, quantidade: item.quantidade + delta }
            : item
        )
        .filter((item) => item.quantidade > 0)
    },
    clearCart: (state) => {
      state.items = []
    }
  }
})

export const { addItem, removeItem, changeQuantidade, clearCart } = cartSlice.actions

// Selectors
export const selectCartItems = (state) => state.cart.items

// O valor da compra é a soma do preço (x quantidade) de cada produto do carrinho
export const selectCartTotal = (state) =>
  state.cart.items.reduce((soma, item) => soma + item.preco * item.quantidade, 0)

export const selectCartQuantidade = (state) =>
  state.cart.items.reduce((soma, item) => soma + item.quantidade, 0)

export default cartSlice.reducer

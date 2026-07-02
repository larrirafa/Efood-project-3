import React from 'react'
import { useSelector } from 'react-redux'
import { selectCartQuantidade, selectCartTotal } from '../store/cartSlice.js'

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function Header({ onAbrirCarrinho }) {
  const quantidadeTotal = useSelector(selectCartQuantidade)
  const total = useSelector(selectCartTotal)

  return (
    <header className="header">
      <div className="header__conteudo">
        <span className="header__logo">
          ef<span className="header__logo-destaque">ood</span>
        </span>

        <button
          className="header__carrinho"
          onClick={onAbrirCarrinho}
          aria-label="Abrir carrinho de compras"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M3 4h2l2.4 12.4a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L21 8H6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="10" cy="21" r="1.4" fill="currentColor" />
            <circle cx="18" cy="21" r="1.4" fill="currentColor" />
          </svg>
          <span className="header__carrinho-texto">
            {quantidadeTotal > 0 ? (
              <>
                {quantidadeTotal} {quantidadeTotal === 1 ? 'item' : 'itens'} · {formatarPreco(total)}
              </>
            ) : (
              'Carrinho vazio'
            )}
          </span>
        </button>
      </div>
    </header>
  )
}

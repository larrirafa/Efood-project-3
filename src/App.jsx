import React, { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import RestaurantList from './components/RestaurantList.jsx'
import RestaurantModal from './components/RestaurantModal.jsx'
import CartModal from './components/CartModal.jsx'
import { getRestaurantes } from './services/api.js'

export default function App() {
  const [restaurantes, setRestaurantes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  const [restauranteSelecionado, setRestauranteSelecionado] = useState(null)
  const [modalRestauranteAberto, setModalRestauranteAberto] = useState(false)
  const [modalCarrinhoAberto, setModalCarrinhoAberto] = useState(false)

  useEffect(() => {
    let ativo = true

    getRestaurantes()
      .then((dados) => {
        if (ativo) setRestaurantes(dados)
      })
      .catch((e) => {
        if (ativo) setErro(e.message)
      })
      .finally(() => {
        if (ativo) setCarregando(false)
      })

    return () => {
      ativo = false
    }
  }, [])

  function abrirRestaurante(restaurante) {
    setRestauranteSelecionado(restaurante)
    setModalRestauranteAberto(true)
  }

  return (
    <>
      <Header onAbrirCarrinho={() => setModalCarrinhoAberto(true)} />

      <main className="pagina">
        <section className="hero">
          <h1>Peça já o seu prato favorito</h1>
          <p>Restaurantes parceiros selecionados a dedo, entregues na sua porta.</p>
        </section>

        {carregando && <p className="estado">Carregando restaurantes…</p>}
        {erro && <p className="estado estado--erro">Não foi possível carregar os restaurantes: {erro}</p>}

        {!carregando && !erro && (
          <RestaurantList restaurantes={restaurantes} onAbrirRestaurante={abrirRestaurante} />
        )}
      </main>

      <RestaurantModal
        restaurante={restauranteSelecionado}
        aberto={modalRestauranteAberto}
        onFechar={() => setModalRestauranteAberto(false)}
      />

      <CartModal aberto={modalCarrinhoAberto} onFechar={() => setModalCarrinhoAberto(false)} />
    </>
  )
}

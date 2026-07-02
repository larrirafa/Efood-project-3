import React from 'react'
import RestaurantCard from './RestaurantCard.jsx'

export default function RestaurantList({ restaurantes, onAbrirRestaurante }) {
  return (
    <section className="lista" aria-label="Lista de restaurantes parceiros">
      {restaurantes.map((restaurante) => (
        <RestaurantCard
          key={restaurante.id}
          restaurante={restaurante}
          onAbrir={onAbrirRestaurante}
        />
      ))}
    </section>
  )
}

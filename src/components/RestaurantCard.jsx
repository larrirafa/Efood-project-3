import React from 'react'

export default function RestaurantCard({ restaurante, onAbrir }) {
  return (
    <article className="card">
      {restaurante.destacado && <span className="card__selo">Destaque da semana</span>}

      <div className="card__capa">
        <img src={restaurante.capa} alt={`Foto do restaurante ${restaurante.titulo}`} loading="lazy" />
      </div>

      <div className="card__corpo">
        <div className="card__topo">
          <h3 className="card__titulo">{restaurante.titulo}</h3>
          <span className="card__nota" aria-label={`Avaliação ${restaurante.avaliacao} de 5`}>
            ★ {restaurante.avaliacao.toFixed(1)}
          </span>
        </div>

        <span className="card__tipo">{restaurante.tipo}</span>
        <p className="card__descricao">{restaurante.descricao}</p>

        <button className="botao botao--secundario" onClick={() => onAbrir(restaurante)}>
          Ver cardápio
        </button>
      </div>
    </article>
  )
}

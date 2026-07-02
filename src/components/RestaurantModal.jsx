import React from 'react'
import { useDispatch } from 'react-redux'
import Modal from './Modal.jsx'
import { addItem } from '../store/cartSlice.js'

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function RestaurantModal({ restaurante, aberto, onFechar }) {
  const dispatch = useDispatch()

  if (!restaurante) return null

  return (
    <Modal aberto={aberto} onFechar={onFechar} labelledBy="titulo-restaurante">
      <div className="modal-restaurante">
        <img
          className="modal-restaurante__capa"
          src={restaurante.capa}
          alt={`Foto do restaurante ${restaurante.titulo}`}
        />

        <div className="modal-restaurante__cabecalho">
          <h2 id="titulo-restaurante">{restaurante.titulo}</h2>
          <span className="card__nota">★ {restaurante.avaliacao.toFixed(1)}</span>
        </div>
        <span className="card__tipo">{restaurante.tipo}</span>
        <p className="modal-restaurante__descricao">{restaurante.descricao}</p>

        <h3 className="modal-restaurante__subtitulo">Cardápio</h3>

        <ul className="cardapio">
          {restaurante.cardapio.map((prato) => (
            <li key={prato.id} className="prato">
              <img className="prato__foto" src={prato.foto} alt={prato.nome} loading="lazy" />
              <div className="prato__info">
                <h4>{prato.nome}</h4>
                <p>{prato.descricao}</p>
                <span className="prato__porcao">Serve: {prato.porcao}</span>
              </div>
              <div className="prato__acao">
                <strong>{formatarPreco(prato.preco)}</strong>
                <button
                  className="botao botao--primario botao--pequeno"
                  onClick={() => dispatch(addItem({ produto: prato, restauranteId: restaurante.id }))}
                >
                  Adicionar ao carrinho
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  )
}

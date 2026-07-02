import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Modal from './Modal.jsx'
import {
  selectCartItems,
  selectCartTotal,
  changeQuantidade,
  removeItem,
  clearCart
} from '../store/cartSlice.js'

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

const ETAPAS = {
  CARRINHO: 'carrinho',
  ENTREGA: 'entrega',
  PAGAMENTO: 'pagamento',
  CONFIRMACAO: 'confirmacao'
}

const ENTREGA_INICIAL = {
  receberEm: '',
  endereco: '',
  cidade: '',
  cep: '',
  numero: '',
  complemento: ''
}

const PAGAMENTO_INICIAL = {
  nomeCartao: '',
  numeroCartao: '',
  codigoVerificador: '',
  mesVencimento: '',
  anoVencimento: ''
}

export default function CartModal({ aberto, onFechar }) {
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)
  const dispatch = useDispatch()
  const [etapa, setEtapa] = useState(ETAPAS.CARRINHO)
  const [entrega, setEntrega] = useState(ENTREGA_INICIAL)
  const [pagamento, setPagamento] = useState(PAGAMENTO_INICIAL)
  const [numeroPedido, setNumeroPedido] = useState(null)

  function fecharTudo() {
    setEtapa(ETAPAS.CARRINHO)
    onFechar()
  }

  function aoEnviarEntrega(evento) {
    evento.preventDefault()
    setEtapa(ETAPAS.PAGAMENTO)
  }

  function aoEnviarPagamento(evento) {
    evento.preventDefault()
    const pedido = Math.floor(1000 + Math.random() * 9000)
    setNumeroPedido(pedido)
    setEtapa(ETAPAS.CONFIRMACAO)
    dispatch(clearCart())
  }

  function finalizarConfirmacao() {
    setEntrega(ENTREGA_INICIAL)
    setPagamento(PAGAMENTO_INICIAL)
    setNumeroPedido(null)
    fecharTudo()
  }

  return (
    <Modal aberto={aberto} onFechar={fecharTudo} labelledBy="titulo-carrinho">
      {etapa === ETAPAS.CARRINHO && (
        <div className="carrinho">
          <h2 id="titulo-carrinho">Seu carrinho</h2>

          {items.length === 0 ? (
            <p className="carrinho__vazio">Você ainda não adicionou nenhum prato :(</p>
          ) : (
            <>
              <ul className="carrinho__lista">
                {items.map((item) => (
                  <li key={`${item.restauranteId}-${item.id}`} className="carrinho__item">
                    <img src={item.foto} alt={item.nome} />
                    <div className="carrinho__item-info">
                      <span>{item.nome}</span>
                      <strong>{formatarPreco(item.preco * item.quantidade)}</strong>
                    </div>
                    <div className="carrinho__quantidade">
                      <button
                        aria-label={`Diminuir quantidade de ${item.nome}`}
                        onClick={() =>
                          dispatch(
                            changeQuantidade({ id: item.id, restauranteId: item.restauranteId, delta: -1 })
                          )
                        }
                      >
                        −
                      </button>
                      <span>{item.quantidade}</span>
                      <button
                        aria-label={`Aumentar quantidade de ${item.nome}`}
                        onClick={() =>
                          dispatch(
                            changeQuantidade({ id: item.id, restauranteId: item.restauranteId, delta: 1 })
                          )
                        }
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="carrinho__remover"
                      aria-label={`Remover ${item.nome} do carrinho`}
                      onClick={() => dispatch(removeItem({ id: item.id, restauranteId: item.restauranteId }))}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>

              <div className="carrinho__total">
                <span>Total</span>
                <strong>{formatarPreco(total)}</strong>
              </div>

              <button
                className="botao botao--primario"
                onClick={() => setEtapa(ETAPAS.ENTREGA)}
              >
                Continuar com a entrega
              </button>
            </>
          )}
        </div>
      )}

      {etapa === ETAPAS.ENTREGA && (
        <form className="formulario" onSubmit={aoEnviarEntrega}>
          <h2>Entrega</h2>

          <label>
            Quem irá receber
            <input
              required
              value={entrega.receberEm}
              onChange={(e) => setEntrega({ ...entrega, receberEm: e.target.value })}
            />
          </label>

          <label>
            Endereço
            <input
              required
              value={entrega.endereco}
              onChange={(e) => setEntrega({ ...entrega, endereco: e.target.value })}
            />
          </label>

          <div className="formulario__linha">
            <label>
              Cidade
              <input
                required
                value={entrega.cidade}
                onChange={(e) => setEntrega({ ...entrega, cidade: e.target.value })}
              />
            </label>
            <label>
              CEP
              <input
                required
                value={entrega.cep}
                onChange={(e) => setEntrega({ ...entrega, cep: e.target.value })}
              />
            </label>
          </div>

          <div className="formulario__linha">
            <label>
              Número
              <input
                required
                value={entrega.numero}
                onChange={(e) => setEntrega({ ...entrega, numero: e.target.value })}
              />
            </label>
            <label>
              Complemento (opcional)
              <input
                value={entrega.complemento}
                onChange={(e) => setEntrega({ ...entrega, complemento: e.target.value })}
              />
            </label>
          </div>

          <div className="formulario__acoes">
            <button
              type="button"
              className="botao botao--secundario"
              onClick={() => setEtapa(ETAPAS.CARRINHO)}
            >
              Voltar para o carrinho
            </button>
            <button type="submit" className="botao botao--primario">
              Continuar com o pagamento
            </button>
          </div>
        </form>
      )}

      {etapa === ETAPAS.PAGAMENTO && (
        <form className="formulario" onSubmit={aoEnviarPagamento}>
          <h2>Pagamento</h2>
          <p className="formulario__resumo">Valor a pagar: <strong>{formatarPreco(total)}</strong></p>

          <label>
            Nome no cartão
            <input
              required
              value={pagamento.nomeCartao}
              onChange={(e) => setPagamento({ ...pagamento, nomeCartao: e.target.value })}
            />
          </label>

          <div className="formulario__linha">
            <label>
              Número do cartão
              <input
                required
                value={pagamento.numeroCartao}
                onChange={(e) => setPagamento({ ...pagamento, numeroCartao: e.target.value })}
              />
            </label>
            <label>
              CVV
              <input
                required
                maxLength={4}
                value={pagamento.codigoVerificador}
                onChange={(e) => setPagamento({ ...pagamento, codigoVerificador: e.target.value })}
              />
            </label>
          </div>

          <div className="formulario__linha">
            <label>
              Mês de vencimento
              <input
                required
                placeholder="MM"
                maxLength={2}
                value={pagamento.mesVencimento}
                onChange={(e) => setPagamento({ ...pagamento, mesVencimento: e.target.value })}
              />
            </label>
            <label>
              Ano de vencimento
              <input
                required
                placeholder="AA"
                maxLength={2}
                value={pagamento.anoVencimento}
                onChange={(e) => setPagamento({ ...pagamento, anoVencimento: e.target.value })}
              />
            </label>
          </div>

          <div className="formulario__acoes">
            <button
              type="button"
              className="botao botao--secundario"
              onClick={() => setEtapa(ETAPAS.ENTREGA)}
            >
              Voltar para a entrega
            </button>
            <button type="submit" className="botao botao--primario">
              Finalizar pagamento
            </button>
          </div>
        </form>
      )}

      {etapa === ETAPAS.CONFIRMACAO && (
        <div className="confirmacao">
          <h2>Pedido realizado — {numeroPedido}</h2>
          <p>
            Estamos felizes em informar que seu pedido já está a caminho da sua
            residência. Agradecemos por escolher a efood!
          </p>
          <p>
            O prazo de entrega estimado é de 30 a 45 minutos, e ele será entregue
            no endereço fornecido durante a compra.
          </p>
          <button className="botao botao--primario" onClick={finalizarConfirmacao}>
            Concluir
          </button>
        </div>
      )}
    </Modal>
  )
}

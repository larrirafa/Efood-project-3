import React, { useEffect } from 'react'

export default function Modal({ aberto, onFechar, children, labelledBy }) {
  useEffect(() => {
    function aoApertarEsc(evento) {
      if (evento.key === 'Escape') onFechar()
    }

    if (aberto) {
      document.addEventListener('keydown', aoApertarEsc)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', aoApertarEsc)
      document.body.style.overflow = ''
    }
  }, [aberto, onFechar])

  if (!aberto) return null

  return (
    <div className="modal-overlay" role="presentation" onClick={onFechar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        onClick={(evento) => evento.stopPropagation()}
      >
        <button className="modal__fechar" onClick={onFechar} aria-label="Fechar">
          ×
        </button>
        {children}
      </div>
    </div>
  )
}

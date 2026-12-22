import React from 'react'
import { Cartao } from '../styles'

export default function Contato({ item, onEditar, onRemover }) {
  return <Cartao>
    <p><strong>{item.nome}</strong><br/>{item.email}<br/>{item.telefone}</p>
    <div>
      <button onClick={() => onEditar(item)}>Editar</button>
      <button data-delete onClick={() => onRemover(item.id)}>Remover</button>
    </div>
  </Cartao>
}
